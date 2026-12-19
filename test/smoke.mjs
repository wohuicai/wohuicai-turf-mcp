// Smoke test: drives the worker fetch handler with real MCP JSON-RPC requests.
import worker from "../dist/worker.mjs";

const BASE = "https://mcp.wohuicai.com";
let failures = 0;

function check(name, cond, extra = "") {
  if (cond) {
    console.log(`PASS  ${name}`);
  } else {
    failures++;
    console.log(`FAIL  ${name} ${extra}`);
  }
}

async function rpc(body) {
  const res = await worker.fetch(
    new Request(`${BASE}/mcp`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
      },
      body: JSON.stringify(body),
    })
  );
  const text = await res.text();
  let json = null;
  try {
    json = JSON.parse(text);
  } catch {
    // SSE fallback: grab last data: line
    const lines = text.split("\n").filter((l) => l.startsWith("data:"));
    if (lines.length) json = JSON.parse(lines[lines.length - 1].slice(5).trim());
  }
  return { status: res.status, json, text };
}

function toolText(resp) {
  const content = resp?.json?.result?.content;
  if (!Array.isArray(content)) return "";
  return content.map((c) => c.text ?? "").join("\n");
}

// 1. initialize
const init = await rpc({
  jsonrpc: "2.0",
  id: 1,
  method: "initialize",
  params: {
    protocolVersion: "2025-03-26",
    capabilities: {},
    clientInfo: { name: "smoke-test", version: "1.0.0" },
  },
});
check("initialize returns serverInfo", init.json?.result?.serverInfo?.name === "wohuicai-artificial-grass", JSON.stringify(init.json).slice(0, 300));

// 2. notifications/initialized
const notif = await rpc({ jsonrpc: "2.0", method: "notifications/initialized" });
check("notifications/initialized accepted (202 or 200)", [200, 202].includes(notif.status), `status=${notif.status}`);

// 3. tools/list
const list = await rpc({ jsonrpc: "2.0", id: 2, method: "tools/list", params: {} });
const toolNames = (list.json?.result?.tools ?? []).map((t) => t.name);
const expected = [
  "get_company_overview",
  "list_product_series",
  "get_series_detail",
  "search_products",
  "get_quote_process",
  "get_trade_terms",
  "prepare_inquiry",
  "get_faq",
];
check("tools/list returns all 8 tools", expected.every((n) => toolNames.includes(n)), `got: ${toolNames.join(",")}`);

// 4. tools/call get_quote_process (30mm, 5000 m², Jebel Ali)
const quote = await rpc({
  jsonrpc: "2.0",
  id: 3,
  method: "tools/call",
  params: {
    name: "get_quote_process",
    arguments: { pileHeightMm: 30, quantityM2: 5000, destinationPort: "Jebel Ali" },
  },
});
const quoteText = toolText(quote);
check("quote: loading 2,800 m² per 20GP at 30mm", quoteText.includes("2,800 m²"), quoteText.slice(0, 200));
check("quote: containers needed = 2 (5000/2800)", quoteText.includes('"containersNeeded20GP": 2'), quoteText.slice(0, 200));
check("quote: pricing policy states no published prices", quoteText.includes("does not publish price lists"));
check("quote: steps present", quoteText.includes('"steps"'));
check("quote: NO price figures (no USD/m², no FOB ranges)", !/USD\s?[\d.,]+\s?\/\s?m²/.test(quoteText) && !/FOB[^"]*\d+\.\d+/.test(quoteText), quoteText.slice(0, 300));

// 5. tools/call prepare_inquiry
const inquiry = await rpc({
  jsonrpc: "2.0",
  id: 4,
  method: "tools/call",
  params: {
    name: "prepare_inquiry",
    arguments: {
      companyName: "Test Trading LLC",
      country: "UAE",
      contactName: "Ahmed",
      seriesOrSpec: "Mesh M 5-Year Warranty, 35 mm",
      quantityM2: 3000,
      destinationPort: "Jebel Ali",
      application: "hotel landscaping",
    },
  },
});
const inquiryText = toolText(inquiry);
check("inquiry: mailto to sales@wohuicai.com", inquiryText.includes("mailto:sales@wohuicai.com"));
check("inquiry: WhatsApp link", inquiryText.includes("wa.me/8615615970855"));
check("inquiry: subject mentions quantity", inquiryText.includes("3,000 m²"));

// 6. tools/call list_product_series filter
const series = await rpc({
  jsonrpc: "2.0",
  id: 5,
  method: "tools/call",
  params: { name: "list_product_series", arguments: { category: "putting-green" } },
});
const seriesText = toolText(series);
check("series filter: 3 putting-green series", seriesText.includes('"count": 3'), seriesText.slice(0, 200));

// 7. resources/list
const resources = await rpc({ jsonrpc: "2.0", id: 6, method: "resources/list", params: {} });
const uris = (resources.json?.result?.resources ?? []).map((r) => r.uri);
check("resources: catalog + trade-terms", uris.includes("wohuicai://catalog") && uris.includes("wohuicai://trade-terms"), uris.join(","));

// 8. HTTP routes
const health = await worker.fetch(new Request(`${BASE}/health`));
check("GET /health ok", health.status === 200 && (await health.text()).includes('"ok"'));

const catalog = await worker.fetch(new Request(`${BASE}/catalog.json`));
const catalogRaw = await catalog.text();
const catalogJson = JSON.parse(catalogRaw);
check("GET /catalog.json has 22 series", catalogJson.series?.length === 22);
check("catalog.json: NO price figures", !/USD\s?[\d.,]+\s?\/\s?m²/.test(catalogRaw) && !catalogRaw.includes("indicativeFob"));

const landing = await worker.fetch(new Request(`${BASE}/`));
check("GET / landing page", landing.status === 200 && (await landing.text()).includes("MCP"));

const get405 = await worker.fetch(new Request(`${BASE}/mcp`, { method: "GET" }));
check("GET /mcp returns 405", get405.status === 405);

console.log(failures === 0 ? "\nALL TESTS PASSED" : `\n${failures} TEST(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);

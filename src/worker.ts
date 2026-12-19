// WOHUICAI Artificial Grass — public read-only MCP server.
// Zero-dependency implementation of the Model Context Protocol
// (Streamable HTTP transport, stateless JSON mode) for Cloudflare Workers.
import {
  COMPANY,
  SERIES,
  TRADE_TERMS,
  FAQ,
  PRICING_POLICY,
  LOADING_TABLE,
  loadingPer20GP,
  type Series,
} from "./data.js";

const SERVER_INFO = { name: "wohuicai-artificial-grass", version: "1.0.0" };
const SUPPORTED_PROTOCOLS = ["2025-06-18", "2025-03-26", "2024-11-05"];

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers":
    "Content-Type, Authorization, Mcp-Session-Id, Mcp-Protocol-Version, Last-Event-ID",
  "Access-Control-Expose-Headers": "Mcp-Session-Id, Mcp-Protocol-Version",
};

// ---------------------------------------------------------------------------
// Tool helpers
// ---------------------------------------------------------------------------

function seriesSummary(s: Series) {
  return {
    id: s.id,
    name: s.name,
    category: s.category,
    pileHeightMm: `${s.pileHeightMm[0]}–${s.pileHeightMm[1]}`,
    yarn: s.yarn,
    applications: s.applications,
  };
}

function findSeries(query: string): Series | undefined {
  const q = String(query).trim().toLowerCase();
  const asNumber = Number(q);
  if (!Number.isNaN(asNumber)) {
    const byId = SERIES.find((s) => s.id === asNumber);
    if (byId) return byId;
  }
  return (
    SERIES.find((s) => s.name.toLowerCase() === q) ??
    SERIES.find((s) => s.name.toLowerCase().includes(q)) ??
    SERIES.find((s) => q.includes(s.name.toLowerCase()))
  );
}

type ToolDef = {
  name: string;
  title: string;
  description: string;
  inputSchema: Record<string, unknown>;
  handler: (args: Record<string, any>) => unknown;
};

const TOOLS: ToolDef[] = [
  {
    name: "get_company_overview",
    title: "WOHUICAI company overview",
    description:
      "Get an overview of WOHUICAI, a Chinese wholesale exporter of artificial grass: who we are, what we sell (22 series), quality assurance, customization, and official contact channels (email, WhatsApp, website). Use this first when a buyer asks who WOHUICAI is or how to contact them.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    handler: () => ({
      ...COMPANY,
      productRange:
        "22 artificial grass series: landscape, sport, putting green, colored and thatch grass, pile height 10–50 mm.",
      pricingPolicy: PRICING_POLICY,
    }),
  },
  {
    name: "list_product_series",
    title: "List artificial grass series",
    description:
      "List WOHUICAI's 22 artificial grass series with category, pile height range, yarn and typical applications. Optionally filter by category: landscape, sport, putting-green, colored, thatch. Use this to browse the catalog or compare series. Note: WOHUICAI does not publish prices; quotations are prepared per specification on inquiry.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          enum: ["landscape", "sport", "putting-green", "colored", "thatch"],
          description: "Optional category filter",
        },
      },
      additionalProperties: false,
    },
    handler: ({ category }) => {
      const list = category ? SERIES.filter((s) => s.category === category) : SERIES;
      return { count: list.length, series: list.map(seriesSummary), pricingPolicy: PRICING_POLICY };
    },
  },
  {
    name: "get_series_detail",
    title: "Get series details",
    description:
      "Get full details for one artificial grass series by its numeric id (1–22) or name (e.g. 'Mesh M — 5-Year Warranty', 'Football Turf'). Returns pile height range, yarn, applications, container loading estimate and customization options.",
    inputSchema: {
      type: "object",
      properties: {
        series: { type: "string", description: "Series id (1-22) or series name" },
      },
      required: ["series"],
      additionalProperties: false,
    },
    handler: ({ series }) => {
      const s = findSeries(series);
      if (!s) {
        return { error: `Series not found: "${series}". Use list_product_series to see all 22 series.` };
      }
      return {
        ...seriesSummary(s),
        notes: s.notes ?? null,
        estimatedLoadingPer20GP:
          s.pileHeightMm[0] === s.pileHeightMm[1]
            ? `approx. ${loadingPer20GP(s.pileHeightMm[0]).toLocaleString()} m²`
            : `approx. ${loadingPer20GP(s.pileHeightMm[1]).toLocaleString()}–${loadingPer20GP(s.pileHeightMm[0]).toLocaleString()} m² depending on pile height`,
        customization: COMPANY.customization,
        moq: TRADE_TERMS.moq,
        pricingPolicy: PRICING_POLICY,
      };
    },
  },
  {
    name: "search_products",
    title: "Search products by application or pile height",
    description:
      "Find artificial grass series matching a buyer's need. Filter by application keyword (e.g. 'playground', 'hotel', 'putting green', 'football', 'roof', 'school', 'event') and/or a pile height range in mm. Use this when a buyer describes a project or use case rather than a series name.",
    inputSchema: {
      type: "object",
      properties: {
        application: {
          type: "string",
          description:
            "Application keyword, e.g. playground, hotel, putting green, football, school, event, roof",
        },
        minPileHeightMm: { type: "number", minimum: 5, maximum: 60, description: "Minimum pile height in mm" },
        maxPileHeightMm: { type: "number", minimum: 5, maximum: 60, description: "Maximum pile height in mm" },
      },
      additionalProperties: false,
    },
    handler: ({ application, minPileHeightMm, maxPileHeightMm }) => {
      let results = SERIES;
      if (application) {
        const kw = String(application).toLowerCase();
        results = results.filter(
          (s) =>
            s.applications.some((a) => a.toLowerCase().includes(kw)) ||
            s.name.toLowerCase().includes(kw) ||
            s.category.includes(kw.replace(/\s+/g, "-"))
        );
      }
      if (minPileHeightMm !== undefined) {
        results = results.filter((s) => s.pileHeightMm[1] >= minPileHeightMm);
      }
      if (maxPileHeightMm !== undefined) {
        results = results.filter((s) => s.pileHeightMm[0] <= maxPileHeightMm);
      }
      return {
        count: results.length,
        matches: results.map(seriesSummary),
        hint:
          results.length === 0
            ? "No exact match. Try list_product_series, or describe the project to sales@wohuicai.com — OEM/ODM customization is available."
            : "Use get_series_detail for full specs, or prepare_inquiry to draft an inquiry.",
        pricingPolicy: PRICING_POLICY,
      };
    },
  },
  {
    name: "get_quote_process",
    title: "How to get a firm quotation + container loading estimate",
    description:
      "Explain how to obtain a firm quotation from WOHUICAI (prices are not published; every quote is prepared per specification, quantity and destination port). Optionally given a pile height (mm) and quantity (m²), also returns logistics estimates: approximate m² per 20GP container and containers needed. Use this whenever a buyer asks about price, cost, or how to order.",
    inputSchema: {
      type: "object",
      properties: {
        pileHeightMm: { type: "number", minimum: 5, maximum: 60, description: "Optional pile height in mm, e.g. 30" },
        quantityM2: { type: "number", exclusiveMinimum: 0, description: "Optional quantity in square meters, e.g. 5000" },
        destinationPort: {
          type: "string",
          description: "Optional destination port, e.g. Jebel Ali, Khalifa, Hamburg",
        },
      },
      additionalProperties: false,
    },
    handler: ({ pileHeightMm, quantityM2, destinationPort }) => {
      const result: Record<string, unknown> = {
        pricingPolicy: PRICING_POLICY,
        steps: [
          "1. Choose a series/specification (use search_products or list_product_series).",
          "2. Send an inquiry with the details below — use prepare_inquiry to generate it, then send by email or WhatsApp.",
          "3. Receive a formal quotation (FOB Xingang, and CFR/CIF to your port on request) with lead time and sample options.",
          "4. Approve samples if needed (samples are free; freight paid by buyer), then confirm the order.",
        ],
        detailsToSend: [
          "Series or specification: pile height, color, backing, roll size (e.g. 2 m × 25 m)",
          "Quantity in m² (MOQ: one 20' container; mixed series in one container allowed)",
          "Destination port" + (destinationPort ? ` (you specified: ${destinationPort})` : ""),
          "Application/project type (landscaping, playground, sports, putting green...)",
          "Required delivery date, if any",
          "Any test report requirements of your market",
        ],
        moq: TRADE_TERMS.moq,
        payment: TRADE_TERMS.payment,
        leadTime: TRADE_TERMS.leadTime,
        contact: {
          email: COMPANY.email,
          whatsapp: COMPANY.whatsapp,
          salesContact: COMPANY.salesContact,
          languages: COMPANY.languages,
        },
      };
      if (pileHeightMm !== undefined) {
        const loading = loadingPer20GP(pileHeightMm);
        result.containerEstimate = {
          pileHeightMm,
          approxLoadingPer20GP: `${loading.toLocaleString()} m²`,
          ...(quantityM2 !== undefined
            ? {
                quantityM2,
                containersNeeded20GP: Math.max(1, Math.ceil(quantityM2 / loading)),
                note:
                  quantityM2 < loading
                    ? `Your quantity is below one full 20GP at this pile height (approx. ${loading.toLocaleString()} m²). You can mix series/pile heights to fill the container — full containers reduce freight cost per m².`
                    : "Mixed series loading across containers is allowed.",
              }
            : {}),
        };
      } else {
        result.loadingTablePer20GP = LOADING_TABLE;
      }
      result.nextStep =
        "Use prepare_inquiry to generate a ready-to-send inquiry with prefilled email and WhatsApp links.";
      return result;
    },
  },
  {
    name: "get_trade_terms",
    title: "Trade terms (MOQ, payment, lead time, samples)",
    description:
      "Get WOHUICAI's standard export trade terms: MOQ (one 20' container, mixed loading allowed), container loading table, payment terms, lead times, sample policy, shipping documents, HS code, warranty options, quality control, and UAE-specific duty/VAT/freight notes.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    handler: () => TRADE_TERMS,
  },
  {
    name: "prepare_inquiry",
    title: "Prepare a ready-to-send inquiry",
    description:
      "Generate a complete, ready-to-send purchase inquiry for WOHUICAI artificial grass. Returns: a structured inquiry text, a mailto link to sales@wohuicai.com with prefilled subject and body, a WhatsApp link with prefilled message, and a checklist of details that speed up quoting. Use this when a buyer is ready to request a firm quotation — present the mailto/WhatsApp links so they can send it in one click.",
    inputSchema: {
      type: "object",
      properties: {
        companyName: { type: "string", description: "Buyer's company name" },
        country: { type: "string", description: "Buyer's country" },
        contactName: { type: "string", description: "Contact person's name" },
        seriesOrSpec: {
          type: "string",
          description: "Series name or specification, e.g. 'Mesh M 5-Year Warranty, 35 mm' or '30 mm landscape grass'",
        },
        quantityM2: { type: "number", exclusiveMinimum: 0, description: "Quantity in square meters" },
        destinationPort: {
          type: "string",
          description: "Destination port, e.g. Jebel Ali, Khalifa, Hamburg",
        },
        application: {
          type: "string",
          description: "Application/project, e.g. hotel landscaping, school playground",
        },
      },
      required: ["companyName", "country", "seriesOrSpec", "quantityM2"],
      additionalProperties: false,
    },
    handler: (args) => {
      const port = args.destinationPort ?? "(to be confirmed)";
      const qty = Number(args.quantityM2);
      const subject = `Artificial Grass Inquiry — ${qty.toLocaleString()} m² ${args.seriesOrSpec} to ${port}`;
      const lines = [
        `Hello Hailey and WOHUICAI team,`,
        ``,
        `We would like a firm quotation for artificial grass:`,
        ``,
        `- Company: ${args.companyName} (${args.country})`,
        ...(args.contactName ? [`- Contact: ${args.contactName}`] : []),
        `- Product / spec: ${args.seriesOrSpec}`,
        `- Quantity: ${qty.toLocaleString()} m²`,
        `- Destination port: ${port}`,
        ...(args.application ? [`- Application: ${args.application}`] : []),
        ``,
        `Please quote FOB Xingang and CFR ${port}, with lead time and sample options.`,
        ``,
        `Thank you,`,
        args.contactName ?? args.companyName,
      ];
      const body = lines.join("\n");
      const mailto = `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      const whatsappText = `Hello WOHUICAI, this is ${args.companyName} (${args.country}). We need ${qty.toLocaleString()} m² of ${args.seriesOrSpec} delivered to ${port}. Please send a firm quotation (FOB + CFR), lead time and sample options.`;
      const whatsapp = `https://wa.me/8615615970855?text=${encodeURIComponent(whatsappText)}`;
      return {
        subject,
        inquiryText: body,
        sendByEmail: mailto,
        sendByWhatsApp: whatsapp,
        checklistToSpeedUpQuoting: [
          "Exact spec: pile height, color, backing, roll size (e.g. 2 m × 25 m)",
          "Quantity in m² and whether mixed series in one container is acceptable",
          "Destination port and required delivery date",
          "Application (landscaping, playground, sports, putting green...)",
          "Whether you need samples first (samples are free, freight paid by buyer)",
          "Any test report or certification requirements of your market",
        ],
        notes: [
          "MOQ: one 20' container, mixed series allowed.",
          "Payment: 30% T/T deposit + 70% against B/L copy; under USD 5,000: 100% prepayment.",
          "Lead time is confirmed at quotation.",
        ],
      };
    },
  },
  {
    name: "get_faq",
    title: "Frequently asked questions",
    description:
      "Get answers to common buyer questions about WOHUICAI artificial grass: MOQ, container loading, samples, customization, payment, lead time, quality control, warranty, shipping documents, UAE duty/VAT, and how to get a firm quote.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    handler: () => ({ faq: FAQ }),
  },
];

const RESOURCES = [
  {
    uri: "wohuicai://catalog",
    name: "catalog",
    title: "WOHUICAI artificial grass catalog (JSON)",
    description:
      "Full public catalog: company info, all 22 series, and trade terms. (No prices — quotations are prepared on inquiry.)",
    mimeType: "application/json",
    read: () =>
      JSON.stringify(
        {
          company: COMPANY,
          series: SERIES.map(seriesSummary),
          tradeTerms: TRADE_TERMS,
          pricingPolicy: PRICING_POLICY,
        },
        null,
        2
      ),
  },
  {
    uri: "wohuicai://trade-terms",
    name: "trade-terms",
    title: "WOHUICAI trade terms (JSON)",
    description: "MOQ, payment, lead time, samples, documents, UAE duty/VAT and freight notes.",
    mimeType: "application/json",
    read: () => JSON.stringify(TRADE_TERMS, null, 2),
  },
];

// ---------------------------------------------------------------------------
// MCP JSON-RPC dispatch (stateless, JSON responses)
// ---------------------------------------------------------------------------

type JsonRpcRequest = {
  jsonrpc?: string;
  id?: string | number | null;
  method?: string;
  params?: Record<string, any>;
};

function rpcResult(id: JsonRpcRequest["id"], result: unknown) {
  return { jsonrpc: "2.0", id: id ?? null, result };
}

function rpcError(id: JsonRpcRequest["id"], code: number, message: string) {
  return { jsonrpc: "2.0", id: id ?? null, error: { code, message } };
}

function handleRpc(req: JsonRpcRequest): unknown | null {
  const { id, method, params } = req;
  const isNotification = id === undefined || id === null;

  switch (method) {
    case "initialize": {
      const requested = params?.protocolVersion as string | undefined;
      const protocolVersion =
        requested && SUPPORTED_PROTOCOLS.includes(requested) ? requested : "2025-03-26";
      return rpcResult(id, {
        protocolVersion,
        capabilities: { tools: {}, resources: {} },
        serverInfo: SERVER_INFO,
        instructions:
          "WOHUICAI artificial grass wholesale export catalog. Browse the 22 series, check trade terms and container loading, and use prepare_inquiry to generate a ready-to-send inquiry. Prices are not published; firm quotations are prepared per specification on inquiry (sales@wohuicai.com / WhatsApp +86 156 1597 0855).",
      });
    }
    case "ping":
      return rpcResult(id, {});
    case "tools/list":
      return rpcResult(id, {
        tools: TOOLS.map((t) => ({
          name: t.name,
          title: t.title,
          description: t.description,
          inputSchema: t.inputSchema,
          annotations: { readOnlyHint: true },
        })),
      });
    case "tools/call": {
      const name = params?.name as string;
      const tool = TOOLS.find((t) => t.name === name);
      if (!tool) return rpcError(id, -32602, `Unknown tool: ${name}`);
      const args = (params?.arguments ?? {}) as Record<string, any>;
      const required = (tool.inputSchema as any).required as string[] | undefined;
      if (required) {
        const missing = required.filter((k) => args[k] === undefined || args[k] === "");
        if (missing.length) {
          return rpcResult(id, {
            content: [{ type: "text", text: `Missing required argument(s): ${missing.join(", ")}` }],
            isError: true,
          });
        }
      }
      try {
        const data = tool.handler(args);
        return rpcResult(id, {
          content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
          structuredContent: data as Record<string, unknown>,
        });
      } catch (err) {
        return rpcResult(id, {
          content: [{ type: "text", text: `Tool error: ${(err as Error).message}` }],
          isError: true,
        });
      }
    }
    case "resources/list":
      return rpcResult(id, {
        resources: RESOURCES.map(({ uri, name, title, description, mimeType }) => ({
          uri,
          name,
          title,
          description,
          mimeType,
        })),
      });
    case "resources/read": {
      const uri = params?.uri as string;
      const res = RESOURCES.find((r) => r.uri === uri);
      if (!res) return rpcError(id, -32602, `Unknown resource: ${uri}`);
      return rpcResult(id, {
        contents: [{ uri: res.uri, mimeType: res.mimeType, text: res.read() }],
      });
    }
    case "prompts/list":
      return rpcResult(id, { prompts: [] });
    default:
      if (isNotification) return null; // e.g. notifications/initialized, notifications/cancelled
      return rpcError(id, -32601, `Method not found: ${method}`);
  }
}

// ---------------------------------------------------------------------------
// HTTP surface
// ---------------------------------------------------------------------------

function catalogJson(): string {
  return JSON.stringify(
    {
      company: COMPANY,
      series: SERIES.map(seriesSummary),
      tradeTerms: TRADE_TERMS,
      pricingPolicy: PRICING_POLICY,
    },
    null,
    2
  );
}

const LANDING_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>WOHUICAI Artificial Grass — MCP Server</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; max-width: 760px; margin: 2rem auto; padding: 0 1rem; line-height: 1.6; color: #1a2b1e; }
  h1 { color: #14632f; }
  code, pre { background: #f0f5f0; border-radius: 6px; }
  code { padding: 0.1em 0.35em; }
  pre { padding: 1rem; overflow-x: auto; font-size: 0.85rem; }
  table { border-collapse: collapse; width: 100%; font-size: 0.92rem; }
  td, th { border: 1px solid #cfe0d2; padding: 0.4rem 0.6rem; text-align: left; }
  th { background: #e7f2e9; }
  .cta { background: #14632f; color: #fff; padding: 1rem; border-radius: 8px; }
  .cta a { color: #bfe8c9; }
</style>
</head>
<body>
<h1>WOHUICAI Artificial Grass — Public MCP Server</h1>
<p>This is a <strong>read-only</strong> <a href="https://modelcontextprotocol.io">Model Context Protocol</a> server for
<strong>WOHUICAI</strong> artificial grass wholesale export. AI assistants and procurement agents can query our
22-series catalog, container loading estimates, trade terms, and generate a ready-to-send inquiry.
Prices are not published here — every quotation is prepared per specification, quantity and destination port.</p>

<p><strong>MCP endpoint:</strong> <code>POST /mcp</code> (Streamable HTTP, stateless JSON mode)<br>
<strong>Plain JSON catalog:</strong> <a href="/catalog.json">/catalog.json</a></p>

<h2>Tools</h2>
<table>
<tr><th>Tool</th><th>What it does</th></tr>
<tr><td><code>get_company_overview</code></td><td>Who WOHUICAI is, contacts, QA, customization</td></tr>
<tr><td><code>list_product_series</code></td><td>All 22 series, optional category filter</td></tr>
<tr><td><code>get_series_detail</code></td><td>Full specs for one series</td></tr>
<tr><td><code>search_products</code></td><td>Find series by application / pile height</td></tr>
<tr><td><code>get_quote_process</code></td><td>How to get a firm quote + container loading estimate</td></tr>
<tr><td><code>get_trade_terms</code></td><td>MOQ, payment, lead time, samples, UAE duty/VAT</td></tr>
<tr><td><code>prepare_inquiry</code></td><td>Ready-to-send inquiry (mailto + WhatsApp links)</td></tr>
<tr><td><code>get_faq</code></td><td>Common buyer questions</td></tr>
</table>

<h2>Connect</h2>
<p>Remote MCP clients (ChatGPT custom connectors, Claude, Cursor, etc.) — add this server URL:</p>
<pre>https://mcp.wohuicai.com/mcp</pre>
<p>Example client config (JSON):</p>
<pre>{
  "mcpServers": {
    "wohuicai-artificial-grass": {
      "url": "https://mcp.wohuicai.com/mcp"
    }
  }
}</pre>
<p>Try asking your AI assistant: <em>"Find artificial grass for a school playground in Dubai, check how 3,000 m² of 35 mm grass loads into containers, and prepare an inquiry to WOHUICAI."</em></p>

<div class="cta">
<strong>Get a firm quotation:</strong> email <a href="mailto:sales@wohuicai.com">sales@wohuicai.com</a>
or WhatsApp <a href="https://wa.me/8615615970855">+86 156 1597 0855</a> (English / Arabic).
Website: <a href="https://www.wohuicai.com">www.wohuicai.com</a>
</div>

<p><small>WOHUICAI does not publish price lists. Firm quotations are prepared per specification, quantity and destination port, and provided by email/WhatsApp.
WOHUICAI is the export brand of Jining Huicai Trading Co., Ltd., Jining, Shandong, China.</small></p>
</body>
</html>`;

export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    if (url.pathname === "/mcp") {
      if (request.method !== "POST") {
        return new Response(
          JSON.stringify({
            jsonrpc: "2.0",
            error: { code: -32000, message: "Method not allowed: this stateless MCP endpoint accepts POST." },
            id: null,
          }),
          { status: 405, headers: { "Content-Type": "application/json", ...CORS_HEADERS } }
        );
      }
      let payload: unknown;
      try {
        payload = await request.json();
      } catch {
        return new Response(JSON.stringify(rpcError(null, -32700, "Parse error: invalid JSON")), {
          status: 400,
          headers: { "Content-Type": "application/json", ...CORS_HEADERS },
        });
      }
      const messages = Array.isArray(payload) ? payload : [payload];
      const responses = messages
        .map((m) => handleRpc(m as JsonRpcRequest))
        .filter((r) => r !== null);
      if (responses.length === 0) {
        return new Response(null, { status: 202, headers: CORS_HEADERS });
      }
      const body = Array.isArray(payload) ? responses : responses[0];
      return new Response(JSON.stringify(body), {
        headers: { "Content-Type": "application/json", ...CORS_HEADERS },
      });
    }

    if (url.pathname === "/catalog.json") {
      return new Response(catalogJson(), {
        headers: { "Content-Type": "application/json", ...CORS_HEADERS },
      });
    }

    if (url.pathname === "/health") {
      return new Response(JSON.stringify({ status: "ok", server: "wohuicai-artificial-grass-mcp" }), {
        headers: { "Content-Type": "application/json", ...CORS_HEADERS },
      });
    }

    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(LANDING_HTML, {
        headers: { "Content-Type": "text/html; charset=utf-8", ...CORS_HEADERS },
      });
    }

    return new Response("Not found. MCP endpoint: POST /mcp · Catalog: GET /catalog.json", {
      status: 404,
      headers: { "Content-Type": "text/plain", ...CORS_HEADERS },
    });
  },
};

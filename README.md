# WOHUICAI Artificial Grass — MCP Server

A public, **read-only** [Model Context Protocol](https://modelcontextprotocol.io) (MCP) server for
**WOHUICAI** artificial grass wholesale export. AI assistants and procurement agents can query the
22-series catalog, check container loading and trade terms, and generate a ready-to-send
purchase inquiry — no API key required. Prices are not published; every quotation is prepared
per specification, quantity and destination port on inquiry.

**Endpoint:** `https://mcp.wohuicai.com/mcp` (Streamable HTTP, stateless JSON mode)
**Plain JSON catalog:** `https://mcp.wohuicai.com/catalog.json`

## Tools

| Tool | What it does |
| --- | --- |
| `get_company_overview` | Who WOHUICAI is, QA, customization, official contacts |
| `list_product_series` | All 22 artificial grass series (optional category filter) |
| `get_series_detail` | Full specs for one series (pile height, yarn, applications, container loading) |
| `search_products` | Find series by application (playground, hotel, putting green…) and/or pile height |
| `get_quote_process` | How to get a firm quotation + container loading estimate (m² per 20GP, containers needed) |
| `get_trade_terms` | MOQ, payment, lead time, samples, documents, UAE duty/VAT notes |
| `prepare_inquiry` | Ready-to-send inquiry with prefilled `mailto:` and WhatsApp links |
| `get_faq` | Common buyer questions |

Resources: `wohuicai://catalog` (full catalog JSON), `wohuicai://trade-terms`.

## Connect your AI assistant

### ChatGPT (custom connector)
Settings → Connectors → Add custom connector → MCP server URL: `https://mcp.wohuicai.com/mcp`

### Claude / Cursor / other MCP clients
```json
{
  "mcpServers": {
    "wohuicai-artificial-grass": {
      "url": "https://mcp.wohuicai.com/mcp"
    }
  }
}
```

### Try it
> "Find artificial grass for a school playground in Dubai, check how 3,000 m² of 35 mm grass loads into containers, and prepare an inquiry to WOHUICAI."

> "What is the MOQ and payment terms for artificial grass from WOHUICAI? How many square meters of 30 mm grass fit in a 20-foot container?"

## About WOHUICAI

WOHUICAI is the export brand of **Jining Huicai Trading Co., Ltd.** (Jining, Shandong, China), a
wholesale exporter of artificial grass with long-term dedicated production capacity in Renqiu, Hebei.
22 series — landscape, sport, putting green, colored and thatch grass (10–50 mm) — with OEM/ODM
customization, video factory tours and pre-shipment photo QC. MOQ is one 20' container with mixed
series loading allowed.

This server does not publish prices. For a firm quotation prepared for your specification,
quantity and destination port, contact us:

- 📧 Email: [sales@wohuicai.com](mailto:sales@wohuicai.com) (Hailey Wang)
- 💬 WhatsApp: [+86 156 1597 0855](https://wa.me/8615615970855) (English / Arabic)
- 🌐 Website: [www.wohuicai.com](https://www.wohuicai.com)

## Development

```bash
npm install
npm test        # builds dist/worker.mjs and runs the MCP smoke test
npm run dev     # wrangler dev (local)
npm run deploy  # wrangler deploy (Cloudflare Workers)
```

Source layout: `src/data.ts` (public catalog data), `src/worker.ts` (zero-dependency MCP
JSON-RPC dispatch + HTTP routes), `test/smoke.mjs` (protocol smoke test, 18 assertions).

## License

MIT. Catalog data © Jining Huicai Trading Co., Ltd.

## Remote access (no install)
This is a public remote MCP server (Streamable HTTP). Add it to any MCP client with:
```json
{ "mcpServers": { "wohuicai-turf": { "url": "https://mcp.wohuicai.com/mcp" } } }
```
No API key is required for the public catalog data. Tools: company overview, 22 turf series, container-load estimates, trade terms, FAQ and inquiry preparation.

## Glama

[![wohuicai/wohuicai-turf-mcp MCP server](https://glama.ai/mcp/servers/@wohuicai/wohuicai-turf-mcp/badges/score.svg)](https://glama.ai/mcp/servers/@wohuicai/wohuicai-turf-mcp)


# MCP 目录上架文案（可直接粘贴）

## Smithery（smithery.ai）

提交方式：登录后 Add Server → Remote server，填 URL 后粘贴以下内容。

- **Server URL:** `https://mcp.wohuicai.com/mcp`
- **Name:** WOHUICAI Artificial Grass
- **Short description:**
  Public read-only MCP server for WOHUICAI artificial grass wholesale export: query the 22-series catalog, container loading estimates, trade terms (MOQ one 20' container, mixed loading), learn the quotation process, and generate ready-to-send purchase inquiries by email or WhatsApp. Prices are quoted per specification on inquiry. No API key required.
- **Tags:** artificial-grass, wholesale, export, b2b, catalog, procurement, uae, china
- **Homepage:** https://www.wohuicai.com
- **Repository:** （GitHub 仓库地址，建仓后填）

## mcp.so

提交方式：mcp.so → Submit，填以下字段。

- **Name:** WOHUICAI Artificial Grass MCP Server
- **URL:** `https://mcp.wohuicai.com/mcp`
- **Description:**
  Let your AI assistant source artificial grass like a procurement agent. This read-only MCP server exposes WOHUICAI's 22-series wholesale catalog (landscape, sport, putting green, colored, thatch), container-loading estimates by pile height, standard trade terms (MOQ one 20' container, 30/70 T/T, samples on request with courier at buyer's cost), a get_quote_process tool explaining how firm quotations are prepared per specification and destination port, and a prepare_inquiry tool that drafts a ready-to-send inquiry with prefilled email and WhatsApp links. Built for distributors, contractors and project buyers (UAE ports Jebel Ali / Khalifa supported).
- **Category:** Business / E-commerce / Data
- **Tools:** get_company_overview, list_product_series, get_series_detail, search_products, get_quote_process, get_trade_terms, prepare_inquiry, get_faq

## 其他目录（同一份文案可复用）

- **Glama (glama.ai/mcp/servers)：** 提交 GitHub 仓库地址即可自动收录。
- **Awesome MCP Servers (GitHub)：** 向 `punkpeye/awesome-mcp-servers` 提 PR，在 E-commerce/Business 分类加一行：
  `- [WOHUICAI Artificial Grass](https://github.com/（账号）/wohuicai-mcp) 📇 ☁️ - Wholesale artificial grass catalog, container loading estimates and inquiry preparation for AI procurement agents.`
- **PulseMCP / MCP.Directory：** 用上方 mcp.so 文案提交 URL。

## 上架前检查清单

- [x] mcp.wohuicai.com 已部署并能公网访问（2026-12-19 复核 /health 返回 ok，tools/list 8 工具齐全）
- [ ] GitHub 仓库已建，README 中的仓库链接已替换（等用户完成仓库选择）
- [x] tools/list 实测通过（2026-12-19）；prepare_inquiry 于 2026-12-15 实测通过
- [x] 主站发现入口已上线：llms.txt 返回 200、首页页脚含 mcp.wohuicai.com 链接（2026-12-19 复核）

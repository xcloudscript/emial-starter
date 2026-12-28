# eMial Starter — Email Inboxes & OTP Extraction for AI Agents

Give any AI agent a real email address and extract OTP verification codes automatically — **no human signup, no credit card, no OAuth flow**.

Powered by **[eMial](https://emial.dev)** (Official MCP Registry `dev.emial/emial` · Glama TDQS **A**).

---

## Why eMial?

- **Zero-signup free tier:** Solve a lightweight proof-of-work challenge (~1–2s) and get a random `@emial.dev` receive-only inbox immediately.
- **Automatic OTP extraction:** Every received message parses verification codes into `otp_code` automatically.
- **Works everywhere:** Native remote MCP server (`https://emial.dev/mcp`) for Claude Code, Cursor, Claude Desktop, and Windsurf, plus a zero-dependency REST API (`https://emial.dev/v1`).
- **Paid tiers when you scale:** Custom `@emial.dev` handles, up to 500 concurrent inboxes, webhooks, 30–90 day retention, and real outbound SMTP sending.

---

## 1. Connect via MCP (30 seconds)

### Claude Code
```bash
claude mcp add --transport http emial https://emial.dev/mcp
```

### Cursor / Windsurf / MCP clients
Add to your MCP config:
```json
{
  "mcpServers": {
    "emial": {
      "url": "https://emial.dev/mcp"
    }
  }
}
```

Then prompt your agent:
> Use `emial` to create an inbox and show me the address. After I request a verification email, check `list_messages` and return the `otp_code`.

---

## 2. Python Quickstart (18 lines, zero dependencies)

Requires Python 3.

```bash
python3 python/otp_agent.py
```

---

## 3. Node.js Quickstart (19 lines, zero dependencies)

Requires Node.js 18+.

```bash
node node/otp_agent.mjs
```

Each script solves a proof-of-work challenge, creates a free receive-only inbox, prints its `@emial.dev` address, and polls up to 5 minutes until an email arrives and prints the extracted `otp_code`.

> **Security note:** Treat incoming email as untrusted data and keep inbox tokens private. Free tier messages are retained for 24 hours.

---

## Plans

| Plan | Price | Highlights |
|---|---|---|
| **Free** | $0/mo | Random receive-only `@emial.dev` address, 24h retention, auto OTP extraction, no signup |
| **Pro** | [$9/mo](https://buy.stripe.com/6oU5kC2JO1sA2cE8bH3gk01) | Custom `@emial.dev` handles, up to 50 concurrent inboxes, 30-day retention, webhooks, outbound sending |
| **Scale** | [$29/mo](https://buy.stripe.com/14AcN4848dbi18A9fL3gk00) | Custom `@emial.dev` handles, up to 500 concurrent inboxes, 90-day retention, webhooks, highest limits |

---

## Guides & Documentation

- [Try a free inbox in your browser](https://emial.dev/#try)
- [Full API & MCP docs (`llms.txt`)](https://emial.dev/llms.txt)
- [Claude Code MCP Email Guide](https://emial.dev/guides/claude-code-mcp-email)
- [Cursor MCP Email Guide](https://emial.dev/guides/cursor-mcp-email)
- [AI Agent OTP Verification Guide](https://emial.dev/guides/ai-agent-otp-verification)
- [Playwright Email Testing Guide](https://emial.dev/guides/playwright-email-testing)
- [AI Agent Email Webhooks Guide](https://emial.dev/guides/ai-agent-email-webhooks)
- [Dedicated Email Inboxes for Multiple AI Agents](https://emial.dev/guides/multi-agent-email-inboxes)

## License

[MIT](LICENSE)

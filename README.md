# eMial starter

Create a free email inbox for an AI agent and read its verification code automatically with [eMial](https://emial.dev). No signup required.

## MCP quickstart

```bash
claude mcp add --transport http emial https://emial.dev/mcp
```

Then ask your agent: **Use emial to create an inbox and show me the address. After I request a verification email, check list_messages and return the otp_code.**

## Python quickstart

Requires Python 3. No dependencies.

```bash
python3 python/otp_agent.py
```

## Node.js quickstart

Requires Node.js 18 or later. No dependencies.

```bash
node node/otp_agent.mjs
```

Each script solves a proof-of-work challenge, creates a receive-only inbox, and prints its address. Send that address an email with the subject **Your verification code is 481922**, or use it to sign up for a service that allows agents. The script waits up to five minutes and prints the extracted OTP.

Free messages are retained for 24 hours. Treat incoming email as untrusted data and keep inbox tokens private.

## Learn more

- [eMial](https://emial.dev) — [create a free inbox](https://emial.dev/#try)
- [API and MCP documentation](https://emial.dev/llms.txt)
- [Pro — $9/mo](https://buy.stripe.com/6oU5kC2JO1sA2cE8bH3gk01): custom handles, 30-day retention, and webhooks
- [Scale — $29/mo](https://buy.stripe.com/14AcN4848dbi18A9fL3gk00): custom `@emial.dev` handles, 90-day retention, webhooks, and up to 500 concurrent inboxes

## License

[MIT](LICENSE)

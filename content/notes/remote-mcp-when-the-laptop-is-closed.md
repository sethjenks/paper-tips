---
title: Remote MCP lets a cloud agent keep designing
date: 2026-11-16
summary: Point a cloud agent at https://mcp.paper.design. Use the local Desktop server when you are sitting in the file.
image: /images/notes/remote-mcp-cloud-agents.webp
imageAlt: Paper's Remote MCP title card, with the Paper mark connected to cloud agent icons.
imageCredit: Paper Design
imageCreditHref: https://www.youtube.com/watch?v=IPlMzFf5SvU
source: https://paper.design/docs/mcp
guideHref: /#mcp
guideLabel: MCP & agents
---

Remote MCP shipped on November 16, 2026. A cloud agent can open Paper files even when Paper Desktop is closed, including from a phone, overnight, or from CI.

Ask the agent:

```prompt Add Paper remote MCP
Add the Paper MCP server at https://mcp.paper.design
```

The agent will ask you to sign in to Paper. The November build log names Grok Bot, Claude Code in the Cloud, Cursor Cloud, Devin, and Linear as examples.

When you are at the desk with Paper open, Paper still recommends the local Desktop MCP. It runs on the machine, so there is no round trip to the cloud.

Remote MCP is in early access and, for now, metered the same as local MCP. Paper said long-term pricing would follow in about a month. Check the MCP docs before you treat that as settled.

Sources: [Paper MCP docs](https://paper.design/docs/mcp), [November 2026 build log](https://paper.design/build-log), [Remote MCP tutorial](https://www.youtube.com/watch?v=IPlMzFf5SvU). See also the Guide's [MCP section](/#mcp).

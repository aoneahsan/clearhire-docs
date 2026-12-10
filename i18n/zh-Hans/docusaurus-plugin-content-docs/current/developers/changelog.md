---
id: changelog
title: "ClearHire 开发者更新记录：v1 API 的每项变更"
description: "按时间倒序查看 ClearHire v1 API、MCP 服务器、Webhook、日历订阅和两步验证的变更，包括创建路由接受的 Idempotency-Key 请求头。"
slug: /developers/changelog
sidebar_label: 开发者更新记录
keywords: [clearhire api changelog, clearhire api changes, api versions, idempotency-key]
last_update:
  date: 2026-12-04
  author: The ClearHire team
---

# 开发者更新记录

本页按时间倒序列出 ClearHire API、MCP 服务器、Webhook、日历订阅和两步验证的所有变更。目前有两项：2026 年 11 月 20 日首次推出，以及六天后开始接受的 `Idempotency-Key` 请求头。API 版本包含在地址的 `/v1` 中；[OpenAPI 文件](./api.md#where-is-the-full-reference)始终描述它所在的版本。

## 2026 年 11 月 26 日

- **所有创建路由都接受 `Idempotency-Key` 请求头。** 它是可选的，可以是 1 至 128 个可打印字符组成的任意唯一字符串。在 24 小时内，使用相同密钥和相同请求体重试会返回第一次创建的记录，而不会再创建一条，并附带 `Idempotent-Replayed: true` 响应头。相同密钥配不同请求体，或第一次请求尚在执行时重试，会返回 `409`；密钥格式错误会返回 `400`。密钥按访问密钥或已连接应用分别保存，因此两个不同凭据使用相同字符串，仍视作两个不同的幂等密钥。
- 这对您意味着：脚本记录申请时即使超时，也能安全地重新发送请求，不会在[申请看板](/features/applications-tracking)上留下两条相同职位。

## 2026 年 11 月 20 日

- 在**设置 → 其他应用**中推出访问密钥、带 OpenAPI 文件的 `/v1` API、面向 AI 助手的 [MCP 服务器](./mcp.md)、用于申请、面试、提醒和职位提醒的 [Webhook](./webhooks.md)、面试与提醒的[日历订阅](./calendar-feed.md)，以及**设置 → 安全**中的[两步验证](./two-step-sign-in.md)。
- 公司管理员和成员可以读取本公司发布的职位及收到的申请。应用外的工具不能发布职位、调整申请人的阶段或更改公司信息。
- 没有任何路由、事件或工具可以代替公司签字确认任职记录。确认必须由公司指定的人员在 ClearHire 内回复。

## 其他变更在哪里查看？

- **应用本身：**[主要更新记录](/changelog)列出 ClearHire 用户可见的变更。
- **当前所有路由和字段：**[OpenAPI 文件](./api.md#where-is-the-full-reference)与 API 从同一源定义生成，因此不会落后于 API。

> 由 [ClearHire 团队](/about-the-author)开发和维护 — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan)。

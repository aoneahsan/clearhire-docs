---
id: index
title: "ClearHire 开发者指南：在自己的工具中管理求职记录"
description: "把 ClearHire 求职记录接入脚本、AI 助手、自己的服务器或日历应用。每种连接都由您开启，且都不能代替公司签字确认。"
slug: /developers
sidebar_label: 概览
keywords: [clearhire api, clearhire mcp, clearhire webhooks, clearhire calendar feed, job search api]
last_update:
  date: 2026-12-04
  author: The ClearHire team
---

# 面向开发者的 ClearHire

求职过程中会积累许多小记录：周一提交的申请、周四的第二轮面试、如果招聘方没有回复就要跟进的提醒。ClearHire 将它们放在同一个看板上。如果您还想在别处使用这些记录，本章节会告诉您怎么做：把每份申请及其阶段放进电子表格，在手机日历中查看面试，或直接问助手“哪些申请已经两周没有动静？”，无须打开追踪器。

每种连接都由您在**设置 → 其他应用**中开启，也能在同一处关闭。

## 您需要哪一种？

| 您想做什么 | 使用什么 | 可执行范围 | 从哪里开始 |
|---|---|---|---|
| 从自己的代码读取或修改申请、面试和提醒 | 访问密钥与 API | 密钥授权范围内的操作 | [访问密钥](./authentication.md)，然后阅读 [API](./api.md) |
| 向 Claude、ChatGPT、Claude Code 或 Cursor 询问求职进展 | MCP 服务器 | 您在授权页面批准的操作 | [AI 助手](./mcp.md) |
| 阶段变化时立即通知您的服务器 | Webhook | 仅接收事件 | [Webhook](./webhooks.md) |
| 在 Google Calendar、Apple Calendar 或 Outlook 中查看面试与提醒 | 日历订阅 | 仅读取这两类记录 | [日历订阅](./calendar-feed.md) |

## 实际使用时会是什么样？

如果您已经设置 Webhook 地址、日历订阅并连接助手，一周可能这样进行：

- **周一。** 您在其他网站找到职位并将其记入 ClearHire。您的服务器收到 `application.created`，其中 `source` 为 `external`。
- **周三。** 您通过 ClearHire 申请的公司把申请移到 `screening` 阶段。这个操作由公司在 ClearHire 中完成；由于申请属于您，您的服务器仍会收到 `application.stage_changed`。
- **周四。** 同一家公司安排面试。在您接受之前，日历和服务器都不会收到这场面试；接受后，它才会进入您的[日历订阅](./calendar-feed.md)。
- **周五。** 您询问助手哪些申请两周没有回复，助手读取它获准查看的阶段和日期。

全部 `stage` 值及其所属的五个看板阶段，见 [Webhook 文档](./webhooks.md)。

## 可以访问什么？

**您自己的账号：**申请、面试、提醒、联系人、简历、职位提醒、履历资料和个人资料。有些内容无论您授予什么权限，都只能留在应用内；[MCP 页面列出了这些边界](./mcp.md#what-can-an-assistant-do-in-your-clearhire-account)。

**您所在的公司，仅限读取。** 如果您是 ClearHire 中某家公司的管理员或成员，密钥或助手可以读取该公司的职位及收到的申请。应用外的工具不能发布职位、调整申请人的阶段或更改公司信息。这些操作须由人在 ClearHire 中完成。

**绝不能访问**其他人的账号，也不能代替公司签字确认。任职核实只能由公司指定的人员在 ClearHire 内回复，密钥不能代答。

## 无论使用哪种方式，都有哪些规则？

- **新账号不会自动开放连接。** 您创建密钥、连接、Webhook 或订阅之前，它们都不存在。
- **删除权限不会被默认授予。** 写入权限不包括删除。删除是一项单独权限，在您主动勾选前保持关闭；即使授予，助手也必须等您在 ClearHire 内确认，才能删除内容。
- **所有连接都可查看。** 设置 → 其他应用列出每个密钥、已连接应用、Webhook 和日历订阅，并显示上次使用时间。
- **每个请求都以您的身份执行，**遵循决定您在应用内可见内容的同一套规则。

[两步验证](./two-step-sign-in.md)保护这些连接：开启后，再次显示密钥或批准新连接时需要输入验证码。相关变更列在[开发者更新记录](./changelog.md)中。

> 由 [ClearHire 团队](/about-the-author)开发和维护 — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan)。

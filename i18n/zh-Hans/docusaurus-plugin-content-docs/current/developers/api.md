---
id: api
title: "ClearHire API：基础地址、OpenAPI 与分页"
description: "ClearHire REST API 使用一个带版本号的基础地址。列表默认每页 20 条、最多 50 条，使用游标分页；OpenAPI 文件列出所有路由。"
slug: /developers/api
sidebar_label: API
keywords: [clearhire api, clearhire rest api, openapi, api pagination, next_cursor]
last_update:
  date: 2026-11-20
  author: The ClearHire team
---

# ClearHire API

ClearHire API 是一个使用单一基础地址的 REST API。它提供的每条路由、每个字段和每种错误都记录在 OpenAPI 文件中。完整参考以该文件为准；本页说明文件的位置、阅读方式，以及所有列表共同遵循的规则。

## 基础地址是什么？

```text
https://lxvdadoeyghxqyanpyla.supabase.co/functions/v1/api/v1
```

末尾的 `v1` 是 API 版本号。每个请求都需要访问密钥或应用连接，详见[访问密钥](./authentication.md)。

```bash
curl -H "Authorization: Bearer $CLEARHIRE_KEY" \
  https://lxvdadoeyghxqyanpyla.supabase.co/functions/v1/api/v1/openapi.json
```

## 完整参考在哪里？ {#where-is-the-full-reference}

| 文件 | 地址 | 可使用的阅读工具 |
|---|---|---|
| OpenAPI 3.1，JSON 格式 | [`/v1/openapi.json`](https://lxvdadoeyghxqyanpyla.supabase.co/functions/v1/api/v1/openapi.json) | Swagger UI、Redocly、Postman、Insomnia 或客户端生成工具 |
| 相同内容，Markdown 格式 | [`/v1/openapi.md`](https://lxvdadoeyghxqyanpyla.supabase.co/functions/v1/api/v1/openapi.md) | 浏览器、文本编辑器，或您将内容粘贴给它的 AI 助手 |

两种格式都从与 API 相同的源定义生成，因此不会列出不存在的路由，也不会漏掉现有路由。

## 如何阅读 OpenAPI 文件？

- **`paths`：**列出每条路由、请求方法和所需权限范围。
- **`components.schemas`：**列出响应可能包含的每个字段及其类型。未列出的字段不会发送。
- **`components.securitySchemes`：**列出两种访问方式：Bearer 访问密钥和 OAuth。
- **错误响应：**按路由列出[错误响应结构](./authentication.md#what-does-an-error-look-like)可能包含的每个 `code`。

API 的访问范围以文件列出的内容为准：您自己的申请、面试、提醒、联系人、简历、职位提醒、履历资料与个人资料；以及您所属公司的职位和相关申请，但公司数据只可读取。文件中没有的内容，是有意不开放的。

## 分页如何工作？

每个列表都分成多页：

- 默认**每页 20 条**，**最多 50 条**。
- 如果后面还有数据，响应会包含 `next_cursor`。把该值传回即可获取下一页。
- 没有 `next_cursor` 就表示已到最后一页。

游标是一个位置标记，不是页码。因此，脚本读取列表期间即使您新增了一份申请，后续每条记录也不会因此整体错位。各列表路由的参数名称见 OpenAPI 文件。

## 请求频率限制和错误如何处理？

所有路由遵循相同规则，详见[访问密钥](./authentication.md#what-are-the-rate-limits)。

> 由 [ClearHire 团队](/about-the-author)开发和维护 — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan)。

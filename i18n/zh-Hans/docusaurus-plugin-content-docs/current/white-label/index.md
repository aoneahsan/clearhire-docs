---
id: index
title: "ClearHire 白标授权：简历、职位与公司签字确认的任职记录"
description: "以您的品牌运营 ClearHire：简历制作器、职业工具、职位板和公司签字确认的任职记录，覆盖网页与 Android，由我们托管和更新。"
slug: /white-label
sidebar_label: 概览
last_update:
  date: 2026-12-04
  author: ClearHire team
---

# ClearHire 白标授权

**获得 ClearHire 白标授权后，您可以在自己的域名上，以自己机构的名称运营 ClearHire；托管和更新由我们负责。** 您可以向自己的学生、求职者或会员提供这项服务。源代码仍归我们所有；若要取得源代码，需要单独购买源码买断。

如果大学就业服务部门、招聘机构或人力资源公司希望以自己的品牌提供职业工具、简历制作和公司签字确认的任职记录，这种授权适合他们。

## 各平台交付内容

授权覆盖您购买的平台。ClearHire 目前提供两个平台，您可以选择授权其中一个或两个。

| 平台 | 您将获得 |
| --- | --- |
| 网页应用 | 在您的域名上通过 HTTPS 运行完整的 ClearHire 网页应用，包括职业工具、简历制作器和公司签字确认的任职记录。每个页面和应用发送的每封邮件都会显示您的名称、标志和品牌颜色。 |
| Android + iOS 应用 | 以您的名称发布在您自己的 Play 账号中的 Android 应用。您提供或资助 Apple 开发者账号后，才会推出 iOS 应用。 |

ClearHire 没有可供授权的浏览器扩展、npm 软件包或桌面应用，因为目前并未提供这些产品。

## 授权副本包含什么

授权副本是以您的品牌运行的 ClearHire，因此您的用户获得的是 ClearHire 目前提供的功能，也受现有限制约束。

- **公司签字确认的任职记录。** 用户申报一段任职经历，并提供能够核实该经历的联系人及其公司域名下的工作邮箱。公司通过邮件中的链接回复，无须创建账号。七天内无人回复的请求会标为“未确认”，不会标为“已拒绝”。详见[任职核实](/features/employment-verification)。
- **可被软件读取的简历。** [简历制作器](/features/resume-builder)可导出 PDF、DOCX、Markdown、HTML、JSON 和 HR-XML。PDF 保留真实文本，方便招聘管理系统读取。
- **职业工具。** 包括 ATS 检查器、STAR 方法生成器、薪资计算器和职业方向测验等[工具](/features/career-tools)。大多数工具无需账号。
- **职位与申请。** 计划稍后发布的职位，会在设定时间后的一分钟内上线。已关闭的职位停止接受申请，但职位页面仍会保留，避免正在申请的人遇到 404 页面。用户也可以在同一列表中追踪通过其他渠道提交的申请。
- **雇主功能。** 认领公司资料后，公司可以编辑简介、添加办公地点、发布职位，并指定由谁接收任职核实请求。公司不能修改、隐藏或删除任何人的任职记录。
- **开发者平台。** [REST API](/developers/api) 和供 Claude、ChatGPT、Claude Code、Cursor 使用的 [MCP 服务器](/developers/mcp)，都以连接它们的用户身份执行操作；另有[签名 Webhook](/developers/webhooks) 和日历订阅。API 与 Webhook 均不提供任职记录；用户未在 ClearHire 确认之前，模型不能删除任何内容。

## 品牌更换涉及什么

品牌更换会让授权副本的每个页面、每封邮件显示您的名称、标志和品牌颜色。前雇主打开的任职确认请求也包括在内，因此页面顶部显示的是您的机构名称。

在 ClearHire 代码中，邮件从同一个品牌模块读取名称、地址、标志和颜色。邮件客户端无法读取应用的颜色变量，所以每种颜色会转换一次为十六进制值，并配有深色模式对应色；标志则使用 PNG，因为 Gmail 会丢弃 SVG 图片。名称、标志和颜色以外的需求，例如新功能或其他登录方式，属于定制开发。

## 授权还是买断

- **授权**是非独占的。我们负责托管和更新；在有人买断之前，我们也可以向其他买家授权 ClearHire。授权不包含源代码。
- **源码买断**会移交构建网页和 Android 应用所需的所有代码仓库，并提供六个月更新。买断后，我们不再向其他人销售 ClearHire；只要产品产生收入，买家就须按季度向我们支付总收入的 7% 作为许可分成。

价格、组合折扣和买断金额见[价格页面](https://clearhire.aoneahsan.com/white-label/pricing)。该页面直接从我们的授权服务读取价格；此处不重复列出，以免两处信息不一致。

## 仅供您使用的改动

只有您的用户需要的功能，或与您现有系统的集成，属于定制开发。我们会单独报价和收费，不将其纳入授权。如有需要，请通过[定制开发页面](https://clearhire.aoneahsan.com/white-label/custom-work)提出请求。

## 接着阅读

- [设置、更新与续期](/white-label/setup-and-updates)
- [核验授权](/white-label/verify-a-licence)
- [白标授权常见问题](/white-label/faq)
- 通俗说明的[授权条款](https://clearhire.aoneahsan.com/white-label/license-terms)及具有约束力的[服务条款](https://clearhire.aoneahsan.com/terms#c14)

> 由 [ClearHire 团队](/about-the-author)开发和维护 — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan)。

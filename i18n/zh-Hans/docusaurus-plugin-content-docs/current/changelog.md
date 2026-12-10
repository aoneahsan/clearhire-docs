---
id: changelog
title: "ClearHire 更新记录：版本与重要发布"
description: "ClearHire 的发布历史：2026 年 10 月 27 日上架 Google Play 的 2.15.0 重建版、新增与移除的功能，以及此前的 1.12.x 系列。"
slug: /changelog
sidebar_label: 更新记录
---

# ClearHire 更新记录

ClearHire 目前运行重建版：2.15.0 于 2026 年 10 月 27 日上架 Google Play，网页版也使用同一版本。重建版使用不同的数据库，因此没有带入早期版本的数据。本文记录重建版新增与移除的内容、此前的 1.12.x 系列，以及 ClearHire 未提供的 iOS 应用和浏览器扩展程序。单项功能的用法见[功能页面](/features/resume-builder)。

## 当前版本

### 2.15.0 — 重建版

重建版于 2026 年 10 月 27 日以 2.15.0 版本上架 Google Play，网页版也使用同一版本。早期记录曾称它为 2.0.0；后来调整了版本号的中间一位，以便与 Android 构建编号一致，发布内容本身没有因此改变。

> **此版本更换了后端。现有安装会从空账户开始：早期版本的数据不会带入。更新前，请先导出需要保留的内容。**

对以前使用过 ClearHire 的人来说，这句话概括了最重要的变化。这是有意决定，并非故障：2.0 是基于不同数据库的重建版本，没有迁移旧数据。

**底层变化：**产品现在运行在 Supabase 上，使用带行级安全控制的 Postgres 数据库，取代 Firestore。每个页面都按获批设计重新制作，而非直接移植。因此，即使功能相同，有些页面的文字和布局也不同。

**新增的可用功能：**

- **[手机应用视图](/features/phone-app-view)：**在手机上，ClearHire 显示顶部栏、底部标签栏，以及拇指容易触及的操作（2026 年 10 月）。
- **[申请付费方案](/features/paid-plans)：**Pro 和 Team 在应用中提出申请，再由 ClearHire 团队为账户开通（2026 年 10 月）。
- **[挑战、徽章与等级](/features/gamification)：**包含主动开启的排行榜；也要说清未包含的内容——没有连续签到。积分来自完成事项，不来自打开应用。
- **[系统公告](/features/notifications)：**分为三种显著程度，其中一种不能自行关闭。
- **[分析](/features/analytics)：**涵盖个人资料浏览来源、申请在各阶段的时长，以及简历表现。
- **邀请计划：**每次获确认的邀请都有邀请链接、积分和徽章。

**移除的功能：**[浏览器扩展程序](/features/browser-extension)不属于 ClearHire 2.0。它从未发布；该页面说明可用的替代方式。

### 1.x 系列

**1.12.x，2026 年。** 这一系列包含基于个人资料的简历制作工具、任职经历确认、职位搜索和申请追踪、双向评价、职业工具、挑战积分和分析。网页版自 2026 年 9 月运行重建版；Android 应用于 2026 年 10 月 27 日以 2.15.0 加入。

Android 应用已在 [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.clearhire) 上线，但商店中的版本可能在更新审核期间落后于网页版。**Play 商店条目是当前已发布 Android 版本的权威来源**；请在那里核对，不要假定与本文相同。早期曾在内部准备的版本号 1.9.0 和 1.9.1 从未发布，因此本文不将它们列作正式版本。

### 近期新增

当前版本增加了几种接收信息的方式、开发者平台，以及内部交付改进：

- **[应用内通知](/features/notifications)：**申请状态、任职确认结果、评价和偶尔发布的管理员公告。
- **可选的[推送通知](/features/notifications)：**您可在通知设置中开启。默认关闭；不开启也能完整使用应用。
- **[事务性邮件](/features/notifications)：**只涉及您的账户，例如申请回执、已保存的职位提醒、任职确认答复、团队邀请及安全通知。没有营销邮件。
- **匿名[个人资料浏览计数](/features/analytics)：**现包含未登录访客；每次浏览计数一次，不存储访客身份。
- **Android 无线更新：**网页层修复可送达已安装的应用，无需等待商店版本发布。
- **[页面导览及“ClearHire 如何运作”](/features/page-tours-and-walkthrough)：**通过各页页眉按钮导览当前页面，并有公开的六步产品介绍。
- **[开发者平台](/developers)：**2026 年 11 月 20 日上线，包含访问密钥和 API、面向 AI 助手的 MCP 服务器、Webhook、日历订阅及两步登录。相关变化见[开发者更新记录](/developers/changelog)。

## 已发布的能力

下列内容按领域归类，说明目前 ClearHire 提供什么；不代表精确发布日期。

### 求职者

- **个人资料管理：**七个部分。见[个人资料管理](/features/profile-management)。
- **简历制作工具：**从个人资料生成简历，提供准确分页预览、PDF 和 DOCX 到 JSON 和 XML 的六种导出格式，以及可撤销的分享链接。见[简历制作工具](/features/resume-builder)。
- **任职经历确认：**五种状态、两段时限：公司有 7 天答复，您有 3 天。见[任职经历确认](/features/employment-verification)。
- **职位搜索：**按雇主确认状态、地点、远程工作、薪酬和级别筛选，并可保存搜索和提醒。见[职位搜索](/features/job-search)。
- **申请追踪：**五个阶段组、十二个阶段，既可追踪通过 ClearHire 提交的申请，也可记录其他地方的申请。见[求职申请追踪](/features/applications-tracking)。
- **职业工具：**ATS 检查、面试练习、薪资计算器、信件和指南，大部分无需账户。四项工具会转到 ZTools。见[职业工具](/features/career-tools)。
- **挑战与等级：**五项挑战、八枚徽章、六个等级、主动开启的排行榜，没有连续签到。见[挑战与等级](/features/gamification)。
- **分析：**四个页面，每个数字标为“实测”“推算”或“未统计”。见[分析](/features/analytics)。
- **开发者平台：**访问密钥、`/v1` API、面向 AI 助手的 MCP 服务器、Webhook 和日历订阅。见[面向开发者的 ClearHire](/developers)及[开发者更新记录](/developers/changelog)。
- **通知与邮件：**应用内通知、可选推送和少量事务性邮件。见[通知与邮件](/features/notifications)。

### 公司

- **公司页面：**可填写简介、行业、规模、地点、标志和颜色。认领需要公司自有域名下的邮箱；确认前只能修改简介和标志。
- **职位发布：**包含要求和薪酬区间。
- **申请者管理、人才搜索及雇主端任职确认。**见[面向公司](/features/for-companies)。
- **双向评价：**每个方向只能回复一次，没有总分。见[公司评价](/features/company-reviews)。

## 平台

| 平台 | 状态 |
| --- | --- |
| 网页（PWA） | 已在 [clearhire.aoneahsan.com](https://clearhire.aoneahsan.com) 上线 |
| Android | 已在 [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.clearhire) 上线；商店条目显示已发布版本 |
| iOS | 尚未开发，没有计划或确定发布日期 |
| 浏览器扩展程序 | **2.0 已取消。** 1.x 原型（1.2.0）从未发布；见[浏览器扩展程序](/features/browser-extension) |

## 尚未提供

- **iOS 应用：**没有 iOS 构建版本，未进入审核或测试，也没有目标日期。
- **浏览器扩展程序：**1.x 原型从未上架任何商店，**不属于 ClearHire 2.0**。见[浏览器扩展程序](/features/browser-extension)。

如果其中任何一项未来发布，本文和相关页面会在有真实商店链接时更新。

## 常见问题

### ClearHire 当前是什么版本？

本文介绍重建版，即版本 2 及之后的版本，网页版已使用。当前发布的 Android 版本请核对 [Google Play 条目](https://play.google.com/store/apps/details?id=com.aoneahsan.clearhire)。它是权威来源；更新审核期间可能落后于网页版。

### 为什么有些条目没有日期？

有记录时才写日期：2.15.0 于 2026 年 10 月 27 日上架 Google Play，网页版自 2026 年 9 月运行重建版，开发者平台于 2026 年 11 月 20 日上线。其他能力按领域归类，不编造发布日期。

### 这个版本包含 iOS 吗？

不包含。没有 iOS 构建版本，也未进入审核，没有目标日期。ClearHire 目前提供网页和 Android 版本。

### 在哪里报告问题或提出功能建议？

通过 [aoneahsan.com](https://aoneahsan.com) 或[团队页面](/about-the-author)上的链接联系 ClearHire 团队。

> 由 [ClearHire 团队](/about-the-author)开发和维护 — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan)。

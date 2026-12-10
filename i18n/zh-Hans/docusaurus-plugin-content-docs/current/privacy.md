---
id: privacy
title: "ClearHire 隐私摘要：存储、任职确认与数据导出"
description: "了解 ClearHire 保存什么、使用哪些服务、公司收到任职确认请求时能看到什么，以及如何导出或按三个步骤删除账户。"
slug: /privacy
sidebar_label: 隐私
---

# ClearHire 隐私摘要

ClearHire 将个人资料、简历、申请、评价和任职确认记录保存在 Supabase 的 Postgres 数据库中；您上传的文件和 Speak 录音保存在 FilesHub。产品不使用第三方广告网络。分析服务对所有人运行，应用中没有关闭产品分析的开关。本文是便于阅读的摘要，不是具有法律效力的政策。关于保留期限、处理方式和您权利的正式政策见应用中的[隐私政策](https://clearhire.aoneahsan.com/privacy)。若本文与该政策不一致，以应用中的政策为准。

## ClearHire 保存什么

ClearHire 在 Supabase 的 Postgres 数据库中保存运行产品所需的数据，包括：

- 您的[个人资料](/features/profile-management)：工作经历、教育经历、项目、技能、语言、证书和奖项
- 您制作的简历及相关设置
- 您追踪的[求职申请](/features/applications-tracking)及其阶段
- 与已获公司签字确认的任职相关的[评价](/features/company-reviews)
- [任职确认](/features/employment-verification)请求与结果
- 您运行的简历评阅和职位匹配结果；保留到相关简历或账户被删除为止。职位匹配只保留招聘信息的第一行作为标题，不保留全文

您上传的文件（简历文件、作品集文件、个人照片）以及 Speak 录音和转写文字保存在 **FilesHub**，不在数据库中。

ClearHire 还保存汇总的[个人资料浏览次数](/features/analytics)。未登录访客的每次浏览会记录一条不带任何身份标识的事件，只标明“未登录”和大致来源，因此不会形成该访客的画像。重新加载或以后再次访问会重新计数。

## ClearHire 使用的服务

运行 ClearHire 需要以下服务提供商：

| 服务提供商 | 用途 |
| --- | --- |
| Google Sign-In | 登录。ClearHire 接收您的姓名、邮箱和头像，绝不接收密码 |
| Supabase | 数据库、身份验证和应用使用的服务器函数 |
| FilesHub | 您上传的文件、Speak 录音及转写文字，以及事务性邮件 |
| Cloudflare | 提供网站服务；与任何网站托管方一样，会看到每次请求的 IP 地址 |
| OneSignal | 您主动开启时的推送通知 |
| Google Play | 分发和更新 Android 应用 |
| Sentry | 崩溃和错误报告 |
| Amplitude | 产品分析：哪些功能被使用、流程在哪里中断 |
| Microsoft Clarity | 仅在无需登录即可打开的页面记录会话和热力图；您登录后停止 |
| Google Analytics 4 | 汇总流量：访问了哪些页面、来源和设备类型 |
| Anthropic | AI 功能：您发送给 AI 工具的文字（供评阅的简历、供匹配的招聘信息）和 Speak 转写文字；它不会用这些内容训练模型 |
| Groq | 将 Speak 录音转为文字；它不会用音频或文字训练模型 |
| OpenAI | Anthropic 不可用时的 AI 备用服务；使用您自己的 OpenAI 密钥时也会处理每次 AI 请求。它不会用 API 请求训练模型 |
| 浏览器的语音识别 | Speak 录音的首次转写。Chrome 会将音频发送给 Google 的语音服务；ClearHire 只接收文字 |

此列表会与应用的[隐私政策](https://clearhire.aoneahsan.com/privacy)中的提供商表保持一致；后者具有法律效力。如有差异，以该政策为准，本文则需要更新。

ClearHire 通过 FilesHub 发送事务性邮件，每封都与您的账户或操作有关：申请回执、您保存的提醒、任职确认请求和答复、团队邀请及安全通知。它不发送营销邮件。完整列表见[通知与邮件](/features/notifications)。

这些服务帮助应用运行、了解使用情况并维持可靠性。ClearHire **不使用**第三方广告网络；唯一的推广内容是开发者其他应用的自有广告。

## 任职确认数据如何分享

[任职经历确认](/features/employment-verification)涉及您和受请求的公司两方。作答者只会看到您请求确认的那段任职、附注和主动附上的文件，不会看到个人资料中的其他内容。文件在请求结束后删除。确认会在您的任职记录中留下确认者姓名、职务和日期。公司也会保留自己确认内容的副本；即使您后来删除账户，这份副本仍由公司保留。到期或遭拒绝确认的请求只存在于您与公司之间，不会在人才搜索中向其他雇主显示。

## 只展示自有推广

ClearHire 仅推广开发者的其他应用，包括启动后不久显示的一张推广卡片。产品没有第三方广告网络，因此不会为外部广告定向出售或分享您的数据。

无论您看到哪些推广内容，上表中的分析服务都会对所有人运行。Microsoft Clarity 只在无需登录的页面记录会话；您登录后便停止。应用内没有关闭产品分析的开关。

## 您的权利：导出与删除

- 在 `/settings/export` **导出**账户数据，可生成一份 JSON 文件或包含 CSV 文件的易读文件夹。导出不会删除内容，所有方案均可使用。
- 确认后立即按顺序分三步**删除**账户：上传文件、账户及应删除的数据、在此设备上退出登录。已删除的账户无法恢复；上文链接的应用内隐私政策所述保留规则仍然适用。
- 不删除数据也能**停止公开展示**：关闭公开个人资料和已发布的简历链接。

导出包含与不包含的内容，以及完整删除步骤，见[数据导出与删除](/guides/data-export-and-deletion)。

## 常见问题

### 这是正式隐私政策吗？

不是。本文是便于阅读的摘要。具有法律效力的正式政策见应用中的[隐私政策](https://clearhire.aoneahsan.com/privacy)。

### ClearHire 会出售我的数据或使用广告网络吗？

不会。ClearHire 不使用第三方广告网络，只展示开发者其他应用的自有推广。

### 上传文件保存在哪里？

上传文件保存在 FilesHub。个人资料、简历、申请和评价等数据保存在 Supabase 数据库中。

### ClearHire 会把我的简历发送给 AI 服务提供商吗？

只有您主动运行 AI 工具时才会。简历评阅和职位匹配会将您选择的文字发送给 Anthropic；Anthropic 不可用，或您使用自己的 OpenAI 密钥时，则发送给 OpenAI。Anthropic 不用这些内容训练模型，OpenAI 也不用 API 请求训练模型。结果保留到相关简历或账户被删除为止。

### 任职确认时会分享什么？

只向作答者分享您请求确认的一段任职、附注和主动附上的文件。请求结束后文件会删除。见[任职经历确认](/features/employment-verification)。

### 如何删除我的数据？

进入**设置 → 危险操作 → 删除我的账户**。确认后立即分三步执行，且无法撤销。如果需要副本，请先导出，见[数据导出与删除](/guides/data-export-and-deletion)。

> 由 [ClearHire 团队](/about-the-author)开发和维护 — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan)。

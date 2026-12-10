---
id: calendar-feed
title: "ClearHire 日历订阅：以 ICS 查看面试与提醒"
description: "在 Google Calendar、Apple Calendar 或 Outlook 中订阅 ClearHire 的面试、提醒或两者。每场面试都会显示您的标签和公司名称。"
slug: /developers/calendar-feed
sidebar_label: 日历订阅
keywords: [clearhire calendar feed, interview calendar subscription, ics feed, google calendar subscription]
last_update:
  date: 2026-12-04
  author: The ClearHire team
---

# 日历订阅

ClearHire 日历订阅是一个私有 `.ics` 地址。它会将您的面试、提醒或两者放进您平时使用的日历，与工作安排、看牙医和其他事项显示在一起。您可以在**设置 → 其他应用**中创建订阅，复制地址，再到 Google Calendar、Apple Calendar、Outlook 或任何支持 `.ics` 订阅的应用中添加它。订阅仅供读取：日历应用可以显示 ClearHire 中的记录，不能修改它们。

## 如何订阅？

1. 在 ClearHire 中打开**设置 → 其他应用**，点击**创建日历订阅**。
2. 在“包含哪些内容”下选择面试、提醒或两者。
3. 复制生成的地址。
4. 在日历应用中选择通过 URL 添加日历。Google Calendar 将该选项称为“通过网址添加”；Apple Calendar 称为“新建日历订阅”。粘贴地址即可。

检查更新的频率由您的日历应用决定，而不是 ClearHire。有些应用每隔几分钟检查一次，Google Calendar 则可能需要数小时。因此，在 ClearHire 中更改面试时间后，日历里可能稍后才会同步。

## 事件会是什么样？

**面试**会以您在 ClearHire 中设置的标签显示在对应时间，根据您记录的时长确定结束时间，并在事件说明中显示公司名称。您记录的第二轮面试会成为单独的事件，较长的招聘流程也就能按实际发生日期呈现。

**提醒**会以自身标签显示在到期时刻。它可以与面试相关，也可以独立存在，例如“周四跟进招聘方”。

有两类内容不会出现。公司通过 ClearHire 安排的面试，在您接受之前不会进入订阅，也不会进入 API。此外，申请、联系人、简历、消息及任何公司端内容都不会出现在订阅中。若要获取申请阶段，请使用 [API](./api.md) 或 [Webhook](./webhooks.md)。

每次响应都带有 `ETag`。日历应用用 `If-None-Match` 回传该值时，如果没有变化，就会收到 `304 Not Modified`；频繁检查也不会造成不必要的数据传输。

## 订阅地址需要保密吗？

需要。日历应用无法发送访问密钥，因此订阅凭据包含在地址中；任何拿到地址的人都可以读取订阅内容。这也是为什么订阅只提供最少的信息：

- 仅可读取面试和提醒，不能访问其他内容；
- 它不是访问密钥，不能用于 [API](./api.md)；
- 与密钥一样，只有符合[十分钟规则](./authentication.md#can-you-see-a-key-again)时才能再次查看地址。

套餐决定您能持有多少个订阅；设置 → 其他应用会显示已使用的数量。

## 如何停止订阅？

在对应行撤销即可。此后该地址会返回 `404`，日历应用下次检查时会移除事件。如果地址到了不该出现的地方，请撤销它并创建新订阅。为每个日历应用单独创建订阅，可以在撤销其中一个时保留其他订阅。

## 常见问题

### 日历应用能修改 ClearHire 中的面试吗？
不能。订阅仅供读取。请在 ClearHire 中调整或取消面试；日历应用下次检查时会同步变化。

### 为什么公司安排的面试没有出现？
这场面试正在等待您答复。在 ClearHire 中接受后，它才会加入订阅；如果您拒绝，它就不会加入。

### 可以将面试和提醒放在不同日历中吗？
可以。分别创建一个只包含面试、一个只包含提醒的订阅，并将它们各自添加为日历，但须遵守套餐的订阅数量上限。

> 由 [ClearHire 团队](/about-the-author)开发和维护 — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan)。

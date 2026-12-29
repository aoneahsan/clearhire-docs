---
id: two-step-sign-in
title: "ClearHire 账号的两步验证说明"
description: "ClearHire 两步验证使用身份验证器应用和一次性恢复码，可记住浏览器 30 天，并且所有管理员账号都必须开启。"
slug: /developers/two-step-sign-in
sidebar_label: 两步验证
keywords: [clearhire two-step sign-in, two-factor authentication, authenticator app, recovery codes]
last_update:
  date: 2026-12-29
  author: The ClearHire team
---

# 两步验证

使用 Google 登录后，两步验证还会要求您输入身份验证器应用生成的六位验证码。您的 ClearHire 账号保存着经公司签字确认的任职经历，以及正在进行的每份申请。开启两步验证后，即使有人进入了您的 Google 账号，没有您的手机也无法进入 ClearHire。普通账号可以自行选择；管理员账号则必须开启。

## 如何开启？

1. 打开**设置 → 安全**。
2. 用身份验证器应用扫描二维码，例如 Google Authenticator、Microsoft Authenticator、1Password、Bitwarden，或其他可生成六位验证码的应用。如果无法扫描，请手动输入二维码下方显示的密钥。
3. 输入应用显示的验证码。ClearHire 验证通过后，两步验证即开启。

## 恢复码有什么用？

开启时会显示一组**恢复码**，仅此一次。如果手机丢失、被清除或更换，它们就是备用登录方式。请下载恢复码，或将它们复制到手机以外的安全位置。

- 每个恢复码只能使用一次，可代替应用生成的验证码登录。
- 使用恢复码后，两步验证仍然开启。下次登录仍须提供验证码。
- 生成新的一组恢复码会使旧码失效。生成前须先输入当前验证码。

## “记住此浏览器”有什么作用？

输入验证码后，登录页面会提供 **30 天内记住此浏览器**的选项。默认不勾选，除非您主动选择。

| 您的选择 | 下次登录时 |
|---|---|
| 不勾选 | ClearHire 再次要求验证码 |
| 勾选 | 此设备上的此浏览器在 30 天内可跳过验证码；其他浏览器和设备仍须输入 |

退出登录会终止该浏览器的记住状态；关闭两步验证会忘记所有已记住的浏览器。**设置 → 安全**会列出每个浏览器的记住时间和到期时间，您可以逐个或全部移除。

即使浏览器已被记住，再次显示访问密钥或 Webhook 签名密钥、修改两步验证设置以及打开管理员面板时，仍须输入验证码。

## 还有哪些操作需要验证码？

- **再次显示密钥、Webhook 签名密钥或日历订阅地址。** 详见[访问密钥](./authentication.md#can-you-see-a-key-again)。
- **在授权页面批准新的应用或 AI 助手。** 详见 [AI 助手](./mcp.md#what-does-the-consent-page-ask)。
- **关闭两步验证。** 关闭前须输入当前验证码。

## 手机和恢复码都丢失了怎么办？

请使用您登录账号的邮箱，向 ClearHire 团队发送邮件至 [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com)。团队在关闭任何账号的两步验证前，都会核实该账号确实属于您。这个过程有意比使用恢复码更慢：试图冒用账号的人也必须通过同样的核验。

## 管理员必须使用吗？

必须。未在当前会话中输入验证码，任何人都不能打开 ClearHire 管理员面板；已记住的浏览器在这里不算数。

> 由 [ClearHire 团队](/about-the-author)开发和维护 — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan)。

---
id: webhooks
title: "ClearHire Webhook：阶段变化、签名与重试"
description: "申请阶段变化、面试或提醒调整、职位提醒修改时，ClearHire Webhook 会向您的服务器发送签名请求，并在失败后按计划重试数天。"
slug: /developers/webhooks
sidebar_label: Webhook
keywords: [clearhire webhooks, standard webhooks, webhook signature verification, webhook retries]
last_update:
  date: 2026-12-04
  author: The ClearHire team
---

# Webhook

ClearHire Webhook 是发往您自有地址的签名 `POST` 请求，与它所报告的变更在同一个事务中记录。您把申请移到“获得录用意向”，关闭页面之前，电子表格就可能收到通知；没有成功保存的变更不会触发请求。请在**设置 → 其他应用**中添加地址，选择要接收的事件，并核验每个请求的签名，确认它确实来自 ClearHire。

## 有哪些事件？

Webhook 覆盖您自己的账号。公司端的操作本身不会单独发送事件。

| 事件 | 发送时机 |
|---|---|
| `application.created` · `application.updated` · `application.deleted` | 您记录、编辑或删除申请时 |
| `application.stage_changed` | 申请转到其他阶段时 |
| `interview.created` · `interview.updated` · `interview.deleted` | 您添加、修改或删除面试时 |
| `interview.outcome_recorded` | 您记录面试结果时 |
| `reminder.created` · `reminder.updated` · `reminder.deleted` | 您添加、修改或删除提醒时 |
| `job_alert.created` · `job_alert.updated` · `job_alert.deleted` | 您添加、修改或删除职位提醒时 |
| `webhook.test` | 您发送测试事件时 |

这张表还受以下规则约束：

- `.deleted` 事件只包含 `id`。其他记录事件包含完整记录，但绝不包含 [API](./api.md#where-is-the-full-reference) 不会返回的字段。
- 公司安排的面试在等待您答复期间不会发送事件。您接受后，因记录已存在，它首次以 `interview.updated` 事件出现；您拒绝则不会发送事件。
- 只有您设置的职位提醒内容发生变化时，才会触发 `job_alert.updated`。提醒按计划执行不算变化。
- 公司签字确认不是 Webhook 事件。公司的答复会通过邮件和应用告知您，详见[任职核实](/features/employment-verification)，不会发送到 Webhook 地址。

## 申请事件包含什么？

事件包含 API 返回的申请记录。`stage` 有十二个可能值，[申请看板](/features/applications-tracking)将它们归入五个阶段。事件数据不包含看板阶段，需要根据 `stage` 自行映射：

| 看板阶段 | `stage` 值 |
|---|---|
| 考虑中 | `saved`, `preparing` |
| 已申请 | `applied`, `acknowledged`, `screening` |
| 面试中 | `assessment`, `interview-1`, `interview-2`, `final` |
| 等待决定 | `offer` |
| 已结束 | `closed`, `archived` |

`status` 是另一个独立字段，有九个值：`draft`、`submitted`、`received`、`in-review`、`shortlisted`、`interviewing`、`offer`、`rejected` 和 `withdrawn`。通过 ClearHire 提交的申请，其 `source` 为 `clearhire`；您从其他网站记录的申请，其值为 `external`。

申请阶段变化时，`application.stage_changed` 与 `application.updated` 会一起发送。如果您通过 ClearHire 申请的公司调整了该申请的阶段，也会发送，因为申请属于您。公司可将申请移到除 `saved` 和 `preparing` 以外的任意阶段；这两个阶段只由您控制。若要确认是谁调整的，请通过 API 查看申请的阶段历史：每条记录都有 `by_employer` 字段。

## 接受哪些地址？

- 仅接受 `https://`，端口为 443 或 8443，地址中不能包含用户名或密码。
- 不接受私有或本地地址，包括 `localhost`、`127.0.0.1`、`10.x.x.x`、`192.168.x.x`、链路本地地址，或指向这些地址的域名。保存地址时及每次发送前都会检查；重定向到私有地址也会被拒绝。
- 您的服务器须在十秒内响应。

## 如何核验请求？

### 请求包含什么？

ClearHire 遵循 [Standard Webhooks](https://www.standardwebhooks.com/) 规范。每个请求带有三个请求头：

| 请求头 | 内容 |
|---|---|
| `webhook-id` | 事件的 id。重试时保持不变，可用于忽略重复事件 |
| `webhook-timestamp` | 发送时间，以自 1970 年起的秒数表示 |
| `webhook-signature` | `v1,` 加上 base64 编码的 HMAC-SHA256 签名；可能有多个，以空格分隔 |

签名密钥以 `whsec_` 开头。您可以按访问密钥的[十分钟规则](./authentication.md#can-you-see-a-key-again)再次查看。轮换密钥会签发新密钥，并在 24 小时内同时使用新旧密钥签名；接收端在替换期间接受其中任意一个，就能持续工作。

### 核验签名

在解析请求体之前，针对收到的原始字节进行核验。将请求体解析后再重新序列化为 JSON，会改变字节内容，导致签名不匹配。以下使用 Standard Webhooks 提供的库：npm 和 PyPI 上的 `standardwebhooks`，以及 Packagist 上的 `standard-webhooks/standard-webhooks`。

### Node

```js
import { Webhook } from 'standardwebhooks';

const wh = new Webhook(process.env.CLEARHIRE_WEBHOOK_SECRET); // the whsec_… value

app.post('/hooks/clearhire', express.raw({ type: 'application/json' }), (req, res) => {
  let event;
  try {
    event = wh.verify(req.body, req.headers); // throws on a bad signature or an old timestamp
  } catch {
    return res.sendStatus(400);
  }
  if (alreadyHandled(req.headers['webhook-id'])) return res.sendStatus(200);
  queue.add(event); // answer fast, do the work later
  res.sendStatus(200);
});
```

### Python

```python
import os
from standardwebhooks.webhooks import Webhook

wh = Webhook(os.environ["CLEARHIRE_WEBHOOK_SECRET"])
payload = wh.verify(request.get_data(), dict(request.headers))
```

### PHP

```php
$wh = new \StandardWebhooks\Webhook(getenv('CLEARHIRE_WEBHOOK_SECRET'));
$payload = $wh->verify(file_get_contents('php://input'), getallheaders());
```

### 其他语言

1. `secret = base64decode(the whsec value without its "whsec_" prefix)`。
2. `signed = webhook-id + "." + webhook-timestamp + "." + raw body`。
3. `expected = base64(HMAC_SHA256(secret, signed))`。
4. 以固定时间比较 `expected` 与 `webhook-signature` 中的每个 `v1,` 值。任意一个匹配即通过。
5. 如果 `|now − webhook-timestamp| > 300`，拒绝请求。

## 您的服务器未响应怎么办？

任何 `2xx` 状态码都表示投递成功。其他状态码、超时或连接被拒绝均视为失败，ClearHire 会按以下时间表重试：

| 尝试次数 | 发送时间 |
|---|---|
| 1 | 立即 |
| 2 | 五秒后 |
| 3 | 五分钟后 |
| 4 | 三十分钟后 |
| 5 | 两小时后 |
| 6 | 五小时后 |
| 7 | 十小时后 |
| 8 | 十小时后 |

两种情况会停用地址：

- **收到 `410 Gone`：**立即停用。如果您有意弃用地址，请返回此状态码。
- **连续五天投递失败，且没有一次成功：**ClearHire 会通过邮件告知最后一次错误，并提供重新启用地址的方法。

## 如何测试、重放和暂停？

- **发送测试事件：**立即向地址发送 `webhook.test`。
- 每个地址的**投递日志**列出每次尝试的状态、尝试序号、响应码、耗时和下次重试时间。
- **重放**会使用相同的 `webhook-id` 再次发送投递，因此您的去重检查仍然有效。服务中断后，可以重放失败的事件来补齐记录。
- **暂停**会停止向地址发送，直到您恢复。暂停期间的变更不会排队等待该地址；恢复后，请通过 API 按最近更新时间倒序读取申请，以补齐记录。

> 由 [ClearHire 团队](/about-the-author)开发和维护 — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan)。

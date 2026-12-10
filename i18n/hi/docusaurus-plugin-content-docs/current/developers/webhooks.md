---
id: webhooks
title: "ClearHire वेबहुक: चरण बदलाव, हस्ताक्षर और दोबारा भेजना"
description: "आवेदन का चरण बदलने, इंटरव्यू या अनुस्मारक में बदलाव, या नौकरी अलर्ट संपादित होने पर ClearHire वेबहुक आपके सर्वर पर POST भेजते हैं। उन पर हस्ताक्षर होते हैं और कई दिनों तक दोबारा कोशिश होती है।"
slug: /developers/webhooks
sidebar_label: वेबहुक
keywords: [clearhire webhooks, standard webhooks, webhook signature verification, webhook retries]
last_update:
  date: 2026-12-04
  author: The ClearHire team
---

# वेबहुक

ClearHire वेबहुक आपके अपने पते पर हस्ताक्षरित `POST` है। यह जिस बदलाव की सूचना देता है, उसी लेनदेन में लिखा जाता है। आप आवेदन को *प्रस्ताव* में ले जाते हैं तो टैब बंद करने से पहले स्प्रेडशीट को खबर मिल सकती है; जो बदलाव सहेजा ही नहीं गया, उसकी सूचना नहीं जाती। **सेटिंग्स → दूसरे ऐप** में पता जोड़ें, घटनाएँ चुनें और हर अनुरोध का हस्ताक्षर जाँचें, ताकि पता हो कि वह सच में ClearHire से आया है।

## कौन सी घटनाएँ हैं?

वेबहुक आपके अपने खाते की घटनाएँ भेजते हैं। कंपनी पक्ष की कोई घटना नहीं भेजी जाती।

| घटना | कब भेजी जाती है |
|---|---|
| `application.created` · `application.updated` · `application.deleted` | आवेदन दर्ज, संपादित या हटाने पर |
| `application.stage_changed` | आवेदन दूसरे चरण में जाने पर |
| `interview.created` · `interview.updated` · `interview.deleted` | इंटरव्यू जोड़ने, बदलने या हटाने पर |
| `interview.outcome_recorded` | इंटरव्यू का परिणाम दर्ज करने पर |
| `reminder.created` · `reminder.updated` · `reminder.deleted` | अनुस्मारक जोड़ने, बदलने या हटाने पर |
| `job_alert.created` · `job_alert.updated` · `job_alert.deleted` | नौकरी अलर्ट जोड़ने, बदलने या हटाने पर |
| `webhook.test` | परीक्षण घटना भेजने पर |

इस तालिका के पीछे कुछ नियम हैं:

- `.deleted` घटना केवल `id` रखती है। दूसरे रिकॉर्ड की घटनाओं में पूरा रिकॉर्ड आता है, पर [API](./api.md#where-is-the-full-reference) में न लौटने वाला फ़ील्ड कभी नहीं।
- कंपनी का तय इंटरव्यू आपके जवाब की प्रतीक्षा में हो तो कोई घटना नहीं जाती। स्वीकार करने पर पहली घटना `interview.updated` है, क्योंकि रिकॉर्ड पहले से है। अस्वीकार करने पर कोई घटना नहीं।
- `job_alert.updated` तब आता है जब आपकी सेट की बात बदलती है। तय समय पर अलर्ट चलना बदलाव नहीं है।
- प्रति-हस्ताक्षर घटना नहीं है। कंपनी का जवाब [रोज़गार सत्यापन](/features/employment-verification) के अनुसार ईमेल और ऐप में मिलता है, वेबहुक पते पर नहीं।

## आवेदन की घटना में क्या होता है?

वही आवेदन जो API लौटाता है। उसके `stage` का मान बारह में से एक है और [आवेदन बोर्ड](/features/applications-tracking) उन्हें पाँच समूहों में रखता है। समूह पेलोड में नहीं आता, इसलिए चरण से तय करें:

| बोर्ड समूह | `stage` के मान |
|---|---|
| विचार | `saved`, `preparing` |
| आवेदन भेजा | `applied`, `acknowledged`, `screening` |
| इंटरव्यू | `assessment`, `interview-1`, `interview-2`, `final` |
| निर्णय | `offer` |
| समाप्त | `closed`, `archived` |

`status` अलग फ़ील्ड है जिसके नौ मान हैं: `draft`, `submitted`, `received`, `in-review`, `shortlisted`, `interviewing`, `offer`, `rejected` और `withdrawn`। ClearHire से भेजे आवेदन में `source` `clearhire` है; दूसरी साइट से दर्ज आवेदन में `external`।

चरण बदलने पर `application.updated` के साथ `application.stage_changed` भी आता है। ClearHire में कंपनी आपके भेजे आवेदन का चरण बदले, तब भी, क्योंकि आवेदन आपका है। कंपनी `saved` और `preparing` के अलावा किसी भी चरण में ले जा सकती है; वे दो चरण केवल आपके हैं। बदलाव किसने किया, यह API से आवेदन के चरण इतिहास में देखें: हर प्रविष्टि में `by_employer` है।

## कौन से पते स्वीकार होते हैं?

- केवल `https://`, पोर्ट 443 या 8443 पर; पते में उपयोगकर्ता नाम या पासवर्ड नहीं।
- निजी या स्थानीय पता कभी नहीं: `localhost`, `127.0.0.1`, `10.x.x.x`, `192.168.x.x`, लिंक-लोकल पता या उनकी ओर जाने वाला नाम। पता सहेजते समय और हर भेजने से पहले जाँच होती है। निजी पते पर रीडायरेक्ट भी अस्वीकार होता है।
- आपके सर्वर को जवाब देने के लिए 10 सेकंड मिलते हैं।

## अनुरोध कैसे जाँचें?

### अनुरोध में क्या होता है?

ClearHire [Standard Webhooks](https://www.standardwebhooks.com/) विनिर्देश का पालन करता है। हर अनुरोध में तीन हेडर हैं:

| हेडर | क्या होता है |
|---|---|
| `webhook-id` | घटना की id। दोबारा कोशिश में वही रहती है, इसलिए दोहराव पहचान सकते हैं |
| `webhook-timestamp` | भेजने का समय, 1970 से सेकंड में |
| `webhook-signature` | `v1,` और base64 HMAC-SHA256 हस्ताक्षर; रिक्ति से अलग एक से अधिक हो सकते हैं |

हस्ताक्षर का रहस्य `whsec_` से शुरू होता है। पहुँच कुंजी वाला ही [10 मिनट का नियम](./authentication.md#can-you-see-a-key-again) लागू करके उसे फिर देख सकते हैं। बदलने पर नया रहस्य जारी होता है और 24 घंटे तक दोनों से हस्ताक्षर होते हैं। इनमें से कोई भी स्वीकार करने वाला रिसीवर नई कुंजी लगाने तक काम करता रहता है।

### हस्ताक्षर की जाँच

पाठ को पार्स करने से पहले मिले हुए ठीक उन्हीं बाइट पर जाँचें। JSON को पढ़कर फिर लिखी बॉडी अपने हस्ताक्षर से मेल नहीं खाएगी। नीचे Standard Webhooks की लाइब्रेरी हैं: npm और PyPI पर `standardwebhooks`, और Packagist पर `standard-webhooks/standard-webhooks`।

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

### दूसरी भाषा

1. `secret = base64decode(the whsec value without its "whsec_" prefix)`।
2. `signed = webhook-id + "." + webhook-timestamp + "." + raw body`।
3. `expected = base64(HMAC_SHA256(secret, signed))`।
4. `expected` की `webhook-signature` के हर `v1,` मान से एक समान समय वाली विधि से तुलना करें। कोई एक मेल काफ़ी है।
5. `|now − webhook-timestamp| > 300` हो तो अनुरोध अस्वीकार करें।

## सर्वर जवाब न दे तो?

हर `2xx` जवाब डिलीवरी माना जाता है। दूसरा जवाब, समय समाप्त होना या कनेक्शन अस्वीकार होना विफल प्रयास है। ClearHire इस क्रम में फिर कोशिश करता है:

| प्रयास | कब |
|---|---|
| 1 | तुरंत |
| 2 | 5 सेकंड बाद |
| 3 | 5 मिनट बाद |
| 4 | 30 मिनट बाद |
| 5 | 2 घंटे बाद |
| 6 | 5 घंटे बाद |
| 7 | 10 घंटे बाद |
| 8 | 10 घंटे बाद |

दो स्थितियों में पता बंद हो जाता है:

- **`410 Gone`**, तुरंत। जानबूझकर पता हटाते समय यही जवाब दें।
- **5 दिन तक विफलता** और एक भी डिलीवरी सफल नहीं। ClearHire आख़िरी त्रुटि के साथ ईमेल भेजता है और पता फिर चालू करने का रास्ता देता है।

## परीक्षण, दोबारा भेजना और रोकना कैसे?

- **परीक्षण घटना भेजें** से अभी `webhook.test` भेजें।
- हर पते का **डिलीवरी लॉग** हर प्रयास की स्थिति, प्रयास संख्या, जवाब कोड, लगा समय और अगली कोशिश का समय बताता है।
- **दोबारा भेजें** उसी `webhook-id` से डिलीवरी फिर भेजता है। आपकी दोहराव जाँच काम करती रहती है। सेवा रुकने के बाद विफल घटनाएँ फिर भेजकर पिछला काम पूरा करें।
- **रोकें** से उस पते पर भेजना आपके फिर चालू करने तक रुकता है। रुके समय के बदलाव उस पते के लिए जमा नहीं होते। फिर चालू करने पर API से नए बदले आवेदनों को पहले पढ़कर छूटी जानकारी लें।

> [ClearHire टीम](/about-the-author) ने बनाया और संभाला है — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).

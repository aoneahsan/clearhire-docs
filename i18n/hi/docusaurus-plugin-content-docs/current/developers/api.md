---
id: api
title: "ClearHire API: मूल पता, OpenAPI और पेजों में सूची"
description: "ClearHire REST API एक संस्करण वाले मूल पते पर है। सूची डिफ़ॉल्ट रूप से 20 और अधिकतम 50 पंक्तियों के पेज में आती है। हर रास्ते की OpenAPI फ़ाइल है।"
slug: /developers/api
sidebar_label: API
keywords: [clearhire api, clearhire rest api, openapi, api pagination, next_cursor]
last_update:
  date: 2026-11-20
  author: The ClearHire team
---

# ClearHire API

ClearHire API एक मूल पते वाला REST API है। इसके हर रास्ते, फ़ील्ड और त्रुटि का विवरण OpenAPI फ़ाइल में है। संदर्भ वही फ़ाइल है, यह पेज नहीं। यहाँ बताया गया है कि वह कहाँ है, कैसे पढ़ें और हर सूची का नियम क्या है।

## मूल पता क्या है?

```text
https://lxvdadoeyghxqyanpyla.supabase.co/functions/v1/api/v1
```

अंत का `v1` API का संस्करण है। हर अनुरोध को पहुँच कुंजी या ऐप कनेक्शन चाहिए; [पहुँच कुंजियाँ](./authentication.md) देखें।

```bash
curl -H "Authorization: Bearer $CLEARHIRE_KEY" \
  https://lxvdadoeyghxqyanpyla.supabase.co/functions/v1/api/v1/openapi.json
```

<a id="where-is-the-full-reference"></a>
## पूरा संदर्भ कहाँ है?

| फ़ाइल | पता | किससे पढ़ें |
|---|---|---|
| OpenAPI 3.1, JSON | [`/v1/openapi.json`](https://lxvdadoeyghxqyanpyla.supabase.co/functions/v1/api/v1/openapi.json) | Swagger UI, Redocly, Postman, Insomnia या क्लाइंट जनरेटर |
| वही Markdown में | [`/v1/openapi.md`](https://lxvdadoeyghxqyanpyla.supabase.co/functions/v1/api/v1/openapi.md) | ब्राउज़र, पाठ संपादक या वह AI सहायक जिसमें आप इसे चिपकाएँ |

दोनों API वाले स्रोत से ही बनते हैं। इसलिए वे ऐसा रास्ता नहीं दिखा सकते जो मौजूद नहीं, और मौजूद रास्ता छूट भी नहीं सकता।

## OpenAPI फ़ाइल कैसे पढ़ें?

- **`paths`**: हर रास्ता, उसका तरीका और आवश्यक अनुमति।
- **`components.schemas`**: जवाब में आने वाला हर फ़ील्ड और उसका प्रकार। सूची में न दिया फ़ील्ड कभी नहीं भेजा जाता।
- **`components.securitySchemes`**: प्रवेश के दो रास्ते—bearer पहुँच कुंजी और OAuth।
- **त्रुटि वाले जवाब**: [त्रुटि प्रारूप](./authentication.md#what-does-an-error-look-like) में आने वाला हर `code`, रास्ते के हिसाब से।

API केवल वही पहुँच देता है जो फ़ाइल में है: आपके आवेदन, इंटरव्यू, अनुस्मारक, संपर्क, रिज़्यूमे, नौकरी अलर्ट, CV और प्रोफ़ाइल। आपकी सदस्यता वाली कंपनी की नौकरियाँ और उनके आवेदन भी केवल पढ़ने के लिए हैं। जो फ़ाइल में नहीं है, वह जानबूझकर पहुँच से बाहर है।

## सूची के पेज कैसे काम करते हैं?

हर सूची पेजों में आती है:

- डिफ़ॉल्ट रूप से **20 पंक्तियाँ प्रति पेज**, अधिकतम **50**।
- आगे और पेज हों तो जवाब में `next_cursor` आता है। अगला पेज पाने के लिए वही मान वापस भेजें।
- यह मान न हो तो आख़िरी पेज है।

कर्सर पेज नंबर नहीं, बुकमार्क है। स्क्रिप्ट के पढ़ते समय आप नया आवेदन दर्ज करें, तो हर पंक्ति एक स्थान नहीं खिसकती। हर सूची वाले रास्ते पर पैरामीटर के नाम OpenAPI फ़ाइल में हैं।

## अनुरोध सीमा और त्रुटियाँ?

हर रास्ते पर एक ही नियम हैं। दोनों [पहुँच कुंजियाँ](./authentication.md#what-are-the-rate-limits) पेज पर हैं।

> [ClearHire टीम](/about-the-author) ने बनाया और संभाला है — [aoneahsan.com](https://aoneahsan.com) · [GitHub](https://github.com/aoneahsan).


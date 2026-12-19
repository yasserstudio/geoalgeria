[English](README.md) | [Français](README.fr.md) | **العربية**

<div align="center">

# @geoalgeria/transport

**قطاع النقل في الجزائر، تثبيت واحد لكل الأنماط.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/transport)](https://www.npmjs.com/package/@geoalgeria/transport)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

<div dir="rtl">

حزمة جامعة تُعيد تصدير كل مجموعات بيانات النقل في GeoAlgeria، لتثبّتها كلها دفعة واحدة. جزء من [GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

</div>

```bash
npm install @geoalgeria/transport
```

```js
import transport from "@geoalgeria/transport";

transport.aviation.airports();          // المطارات المدنية (ANAC)
transport.aviation.routes();            // الرحلات الدولية المباشرة للخطوط الجوية الجزائرية
transport.ferroviaire.stations();       // السكك / الترامواي / المترو (SNTF / SETRAM / SEMA)
transport.garesRoutieres.stations();    // المحطات البرية (SOGRAL)
transport.buses.lines();                // شبكات الحافلات الحضرية وشبه الحضرية (16 مشغلًا)
transport.autoroutes.motorways();       // الطرق السيارة الثمانية المرقمة، خطوطًا (من A1 إلى A102)

// أو استيراد عضو مباشرةً:
import { ferroviaire } from "@geoalgeria/transport";
```

<div dir="rtl">

## الأعضاء

| فضاء الأسماء | الحزمة | المحتوى |
| --- | --- | --- |
| `aviation` | [`@geoalgeria/aviation`](https://www.npmjs.com/package/@geoalgeria/aviation) | المطارات المدنية (ANAC) وشبكة الخطوط الجوية الجزائرية الدولية: 178 رحلة مباشرة و21 مبرمجة |
| `ferroviaire` | [`@geoalgeria/ferroviaire`](https://www.npmjs.com/package/@geoalgeria/ferroviaire) | السكك والترامواي والمترو (SNTF / SETRAM / SEMA) |
| `garesRoutieres` | [`@geoalgeria/gares-routieres`](https://www.npmjs.com/package/@geoalgeria/gares-routieres) | المحطات البرية (SOGRAL) |
| `buses` | [`@geoalgeria/buses`](https://www.npmjs.com/package/@geoalgeria/buses) | شبكات الحافلات الحضرية وشبه الحضرية (16 مشغلًا) |
| `autoroutes` | [`@geoalgeria/autoroutes`](https://www.npmjs.com/package/@geoalgeria/autoroutes) | الطرق السيارة الثمانية المرقمة خطوطًا (قرار 29 مارس 2022، OpenStreetMap) |

تكفيك مجموعة بيانات واحدة؟ ثبّت ذلك العضو وحده. هذه الحزمة الجامعة لمن يريد القطاع كله.

## الرخصة

الشيفرة تحت [MIT](LICENSE). كل عضو يحمل رخصة بياناته ونسبته الخاصة، راجع ملفات README المعنية.

[تصفّح كل الحزم →](https://geoalgeria.com/data)

</div>

---

<div dir="rtl">

من إنجاز [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

المشروع مجاني ويبقى كذلك، والاستوديو نفسه ينجز لعملائه خرائط ومواقع ويب وتطبيقات هاتف وبيانات مفتوحة.

</div>

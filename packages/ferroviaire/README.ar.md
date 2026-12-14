[English](README.md) | [Français](README.fr.md) | **العربية**

<div align="center" dir="rtl">

# @geoalgeria/ferroviaire

**النقل بالسكك الحديدية والحضري في الجزائر، كل محطة وموقف، كبيانات جاهزة للتثبيت.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/ferroviaire)](https://www.npmjs.com/package/@geoalgeria/ferroviaire)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/ferroviaire)](https://www.npmjs.com/package/@geoalgeria/ferroviaire)
[![License: MIT AND ODbL-1.0](https://img.shields.io/badge/License-MIT%20AND%20ODbL--1.0-green.svg)](LICENSE)

</div>

<div dir="rtl">

691 عقدة للنقل بالسكك الحديدية والنقل الحضري في الجزائر: **محطات القطار، محطات الترامواي،
محطات المترو، التلفريك والتلفريك المعلّق** – مع أسماء ثنائية اللغة (فر/عر)، المُشغّل
(SNTF / SETRAM / SEMA)، الخط، الإحداثيات، والربط بالولاية/البلدية. تجميعة من Wikidata و
OpenStreetMap، بصيغ JSON و CSV و GeoJSON. جزء من
[GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

> **المشغّلون (المصادر):** SNTF (السكك)، SETRAM (الترامواي)، SEMA/EMA (مترو الجزائر).
> أما **المحطات البرية للحافلات** ففي [`@geoalgeria/gares-routieres`](https://www.npmjs.com/package/@geoalgeria/gares-routieres).

</div>

```bash
npm install @geoalgeria/ferroviaire
```

```js
import ferroviaire from "@geoalgeria/ferroviaire";

const all = ferroviaire.stations();               // 691
const trams = ferroviaire.stationsByType("tram");  // 190
const alger = ferroviaire.stationsByWilaya(16);
```

<div dir="rtl">

## المحتوى

| النوع | العدد | المُشغّل |
| --- | --- | --- |
| سكك حديدية (قطار) | **427** | SNTF |
| ترامواي | **190** | SETRAM (7 شبكات) |
| مترو | **40** | SEMA, مترو الجزائر |
| تلفريك | **24** | – |
| تلفريك معلّق | **10** | – |

تغطي **50 ولاية**، وكلها مُحدّدة جغرافيًا. يرتبط `wilaya_code` بنموذج الـ69 ولاية في
[`geoalgeria`](https://www.npmjs.com/package/geoalgeria).

**حالة الأحرف.** تُكتب أسماء المحطات بالحروف اللاتينية بحالة أحرف عادية: "Cité
Universitaire CUBE 1" يصبح "Cité Universitaire Cube 1". وتبقى المختصرات مثل SNTF
أو IGMO أو USTO بأحرف كبيرة.

**تصحيحات مُراجَعة.** يمكن أن يتلقّى السجل تصحيحًا مُراجَعًا من سجل تصحيحات المشروع (`quality/overrides/ferroviaire.json` في المستودع)، مثل اسم أضافه مساهمو OpenStreetMap بعد سحبنا للبيانات. ويحمل السجل المصحَّح أيضًا `review_status` و`reviewed_at` و`reviewed_by` و`review_evidence` (الروابط العامة التي يستند إليها التصحيح)، وفي ملف CSV هذه الأعمدة الأربعة.

الأسماء بالعربية. المحطة ذات الاسم اللاتيني التي لا اسم عربي لها في Wikidata ولا OpenStreetMap تحمل ترجمتنا المراجَعة في `name_ar`، موسومة `"translation"` في `name_ar_source` (ADR 0007).

الأسماء بالفرنسية والإنجليزية. السجل الذي اسمه بالعربية فقط يحمل ترجمتنا المراجعة في `name_fr` و`name_en`، موسومة `"translation"` في `name_fr_source` و`name_en_source` (ADR 0007).

## المصدر والرخصة

تجميعة من **Wikidata** (CC0) و**OpenStreetMap** (© مساهمو OpenStreetMap، ODbL 1.0)، مع
المشغّلين **SNTF** و**SETRAM** و**SEMA/EMA**. الشيفرة تحت [MIT](LICENSE)؛ وتبقى بيانات
OSM تحت ODbL – احتفظ بالإسناد. تحقّق من المشغّلين للمعلومات الرسمية.

[تصفّح كل الحزم →](https://geoalgeria.com/data)

</div>

---

<div dir="rtl">

من إنجاز [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

المشروع مجاني ويبقى كذلك، والاستوديو نفسه ينجز لعملائه خرائط ومواقع ويب وتطبيقات هاتف وبيانات مفتوحة.

</div>

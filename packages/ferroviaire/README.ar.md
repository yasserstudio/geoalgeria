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
محطات المترو، التلفريك والتلفريك المعلّق**، مع أسماء ثنائية اللغة (فر/عر)، المُشغّل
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

## ما يمكنك بناؤه

- **خرائط متعددة الوسائط**: طبقة GeoJSON واحدة فيها عقد القطار والترامواي والمترو والنقل بالكابل.
- **البحث عن أقرب محطة**: إحداثيات على كل سجل.
- **عروض حسب الشبكة**: رشّح حسب `type` أو `operator` أو `network` (مدن الترامواي، مترو الجزائر).
- **واجهات ثنائية اللغة**: أسماء بالفرنسية والعربية على معظم السجلات.

## المحتوى

| النوع | العدد | المُشغّل |
| --- | --- | --- |
| سكك حديدية (قطار) | **427** | SNTF |
| ترامواي | **190** | SETRAM (7 شبكات) |
| مترو | **40** | SEMA, مترو الجزائر |
| تلفريك | **24** | لا يوجد |
| تلفريك معلّق | **10** | لا يوجد |

تغطي **52 ولاية**، وكلها مُحدّدة جغرافيًا. يرتبط `wilaya_code` بنموذج الـ69 ولاية في
[`geoalgeria`](https://www.npmjs.com/package/geoalgeria).

> ملاحظة التغطية: هذه **مجموعة العقد** من Wikidata وOpenStreetMap. تشغّل SETRAM
> 172 محطة ترامواي في 7 شبكات؛ ولمترو الجزائر (SEMA) **19 محطة قيد التشغيل**
> (تذكر Wikidata عقد مترو أكثر، منها المداخل والتمديدات). أما حالة كل خط في السكك
> الثقيلة (SNTF) فلم تُنمذج بعد.

## الصيغ

</div>

```js
import stations from "@geoalgeria/ferroviaire/data/stations.json" with { type: "json" };
// أو عبر CDN: https://cdn.jsdelivr.net/npm/@geoalgeria/ferroviaire/data/stations.json
```

```ts
import ferroviaire, { type Station } from "@geoalgeria/ferroviaire";
const stations: Station[] = ferroviaire.stations();
```

<div dir="rtl">

تتضمن حزمة npm ملفات **CSV وGeoJSON** ضمن [`data/`](data). لتنزيلها دون npm، خذ ملف zip من آخر
[إصدار على GitHub](https://github.com/yasserstudio/geoalgeria/releases) غيّر هذه الحزمة:

</div>

```
data/
  stations.json            # 691 عقدة (مصفوفة)
  metadata.json            # المصادر، الأعداد، الرخصة، تاريخ التحديث
  csv/stations.csv
  geojson/stations.geojson # عناصر Point (كلها مُحدّدة جغرافيًا)
```

<div dir="rtl">

## شكل السجل

</div>

```json
{
  "id": "16-062",
  "name": "Place des Martyrs",
  "name_fr": "Place des Martyrs",
  "name_ar": "محطة مترو ساحة الشهداء",
  "name_ar_source": "publisher",
  "wilaya_code": "16",
  "commune_code": "1607",
  "commune": "Casbah",
  "commune_ar": "القصبة",
  "commune_ar_source": "derived",
  "lat": 36.785556,
  "lng": 3.062222,
  "geo_precision": "exact",
  "geo_method": "osm_node",
  "source": "wikidata+osm",
  "refs": {
    "wikidata": "Q52230167",
    "osm": "node/966535035"
  },
  "type": "metro",
  "line": "ligne 1",
  "operator": "SEMA",
  "network": "Métro d'Alger"
}
```

<div dir="rtl">

قيمة `type` واحدة من `rail | tram | metro | aerial_tram | gondola`. وقيمة `source` هي
`wikidata` أو `osm` أو `wikidata+osm` (مطابقة ضمن نحو 150 م). قد يكون `name` يساوي `null`
لبعض المحطات الموجودة في OSM فقط (22 سجلًا). يأتي `wilaya_code` و`commune` من ربط بأقرب
مركز بلدية في `geoalgeria`. و`id` سلسلة معتمة وفريدة داخل `stations.json`، فلا تحلّلها.
وقيمة `geo_precision` هي `exact` أو `approximate` (كل السجلات الـ691 مُحدّدة جغرافيًا،
فلا تظهر `null` هنا)؛ ويبيّن `geo_method` كيف جاء الإحداثي (مثل `osm_node` أو `wikidata`).
المعرّفات الخارجية في `refs`. وقيمة `operator` تساوي `null` في محطات التلفريك والتلفريك
المعلّق الـ34، أما `line` و`network` فتساويان `null` حين لا يُعرفان.

**حالة الأحرف.** تُكتب أسماء المحطات بالحروف اللاتينية بحالة أحرف عادية: "Cité
Universitaire CUBE 1" يصبح "Cité Universitaire Cube 1". وتبقى المختصرات مثل SNTF
أو IGMO أو USTO بأحرف كبيرة.

**تصحيحات مُراجَعة.** يمكن أن يتلقّى السجل تصحيحًا مُراجَعًا من سجل تصحيحات المشروع (`quality/overrides/ferroviaire.json` في المستودع)، مثل اسم أضافه مساهمو OpenStreetMap بعد سحبنا للبيانات. ويحمل السجل المصحَّح أيضًا `review_status` و`reviewed_at` و`reviewed_by` و`review_evidence` (الروابط العامة التي يستند إليها التصحيح)، وفي ملف CSV هذه الأعمدة الأربعة.

**الأسماء بالعربية.** الاسم العربي القادم من Wikidata أو OpenStreetMap موسوم `"publisher"` في `name_ar_source` (556 سجلًا). والمحطة ذات الاسم اللاتيني التي لا اسم عربي لها هناك تحمل ترجمتنا المراجَعة في `name_ar`، موسومة `"translation"` (109 سجلات، ADR 0007). وحين يكون `name` نفسه بالعربية يغيب `name_ar_source` وتكون القيمة من المصدر (4 سجلات).

**الأسماء بالفرنسية والإنجليزية.** السجل الذي اسمه بالعربية فقط يحمل ترجمتنا المراجَعة في `name_fr` و`name_en`، موسومة `"translation"` في `name_fr_source` و`name_en_source` (4 سجلات، ADR 0007). والاسم غير الموسوم هو اسم المصدر.

## المصدر والرخصة

تجميعة من **Wikidata** (CC0) و**OpenStreetMap** (© مساهمو OpenStreetMap، ODbL 1.0)، مع
المشغّلين **SNTF** و**SETRAM** و**SEMA/EMA**. الشيفرة تحت [MIT](LICENSE)؛ وتبقى بيانات
OSM تحت ODbL، فاحتفظ بالإسناد. شغّل `npm run fetch` لإعادة التوليد. وللمعلومات الرسمية الآنية تحقّق من المشغّلين.

[تصفّح كل الحزم →](https://geoalgeria.com/data)

</div>

---

<div dir="rtl">

من إنجاز [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

المشروع مجاني ويبقى كذلك، والاستوديو نفسه ينجز لعملائه خرائط ومواقع ويب وتطبيقات هاتف وبيانات مفتوحة.

</div>

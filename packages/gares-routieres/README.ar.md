[English](README.md) | [Français](README.fr.md) | **العربية**

<div align="center" dir="rtl">

# @geoalgeria/gares-routieres

**كل المحطات البرية للحافلات في الجزائر، كبيانات جاهزة للتثبيت.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/gares-routieres)](https://www.npmjs.com/package/@geoalgeria/gares-routieres)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/gares-routieres)](https://www.npmjs.com/package/@geoalgeria/gares-routieres)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

<div dir="rtl">

74 محطة برية للنقل بين الولايات عبر الجزائر، مع الأسماء الرسمية والعناوين والإحداثيات
والمساحات والربط بالولاية/البلدية. المصدر **سوقرال (SOGRAL)**، المؤسسة العمومية المسيّرة
للمحطات البرية، بصيغ JSON و CSV و GeoJSON. جزء من
[GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

> **يُعرف أيضًا بـ:** شبكة سوقرال. سوقرال هو *المصدر*؛ الحزمة مُسمّاة حسب المجال
> (`gares-routieres`) ويمكن العثور عليها عبر الكلمة المفتاحية `sogral`.

</div>

```bash
npm install @geoalgeria/gares-routieres
```

```js
import gares from "@geoalgeria/gares-routieres";

const all = gares.stations();                 // 74
const alger = gares.stationById("16-01");      // الجزائر، الأنفاليد الكبرى
const setif = gares.stationsByWilaya(19);      // محطات الولاية 19
```

<div dir="rtl">

## ما يمكنك بناؤه

- **البحث عن أقرب محطة**: إحداثيات في كل سجل.
- **السفر والنقل**: ربط ولاية أو نقطة بالمحطة البرية التي تخدمها.
- **الخرائط**: طبقة نقاط GeoJSON جاهزة للاستعمال.
- **الطاقة الاستيعابية**: المساحة الإجمالية والمبنية لكل محطة.

## المحتوى

| مجموعة البيانات | العدد | ملاحظات |
| --- | --- | --- |
| المحطات البرية | **74** | الاسم الرسمي، العنوان، الإحداثيات، المساحات |

تغطي **52 ولاية**، وكلها مُحدّدة جغرافيًا. يرتبط `wilaya_code` بنموذج الـ69 ولاية في
[`geoalgeria`](https://www.npmjs.com/package/geoalgeria).

### المعرّفات المتقاعدة

يتضمن المعرّف رمز الولاية، لذلك قد يؤدي تصحيح إحداثيات محطة إلى نقلها إلى ولاية
أخرى ومنحها معرّفًا جديدًا. أما المعرّف الذي تتركه فيُسجَّل في
`data/retired-ids.json` ولا يُعاد استعماله أبدًا، حتى لا ترث محطة لاحقة مفتاح ربط
كان يشير إلى شيء آخر. سبعة معرّفات حتى الآن، جميعها بسبب خط طول في المصدر وضع
المحطة في الولاية الخاطئة:

| المتقاعد | المحطة | صار |
| --- | --- | --- |
| `33-01` | تندوف | `37-01` |
| `14-01` | سبدو | `13-02` |
| `14-03` | مغنية | `13-03` |
| `31-01` | غليزان | `48-01` |
| `32-02` | الوادي | `39-01` |
| `69-01` | عين الصفراء | `45-02` |
| `69-02` | النعامة | `45-03` |

**حالة الأحرف.** تُكتب أسماء المحطات البرية وعناوينها بالحروف اللاتينية بحالة
أحرف عادية: "CONSTANTINE - POLE D'ECHANGE" يصبح "Constantine - Pole d'Echange".
وتبقى المختصرات مثل BBA أو ALN بأحرف كبيرة.

**العناوين.** يكون `address` مساويًا `null` إذا لم يذكر سوى بلدية المحطة نفسها (محطتان: بوحجار وجانت)، لأنه لا يضيف شيئًا إلى `commune`. أما الـ72 الأخرى فتحتفظ بعنوان سوقرال كما نُشر، بشارعه أو حيّه.

**الأسماء والعناوين بالعربية.** تنشر SOGRAL بالفرنسية فقط، لذا فإن `name_ar` (74 محطة) و`address_ar` (72، موجود حيثما وُجد `address`) ترجمتنا المراجَعة، موسومة `"translation"` في `name_ar_source` و`address_ar_source` (ADR 0007).

## الصيغ

تضم الحزمة **JSON** (يمكن استيراده مباشرة):

</div>

```js
import stations from "@geoalgeria/gares-routieres/data/stations.json" with { type: "json" };
// أو عبر CDN دون تثبيت:
// https://cdn.jsdelivr.net/npm/@geoalgeria/gares-routieres/data/stations.json
```

<div dir="rtl">

المحمّلات وأشكال السجلات **مُعرَّفة الأنواع** بالكامل:

</div>

```ts
import gares, { type Station } from "@geoalgeria/gares-routieres";
const stations: Station[] = gares.stations();
```

<div dir="rtl">

تتضمن حزمة npm ملفات **CSV وGeoJSON** ضمن [`data/`](data). لتنزيلها دون npm، خذ ملف zip من آخر
[إصدار على GitHub](https://github.com/yasserstudio/geoalgeria/releases) غيّر هذه الحزمة.

</div>

```
data/
  stations.json            # 74 محطة (مصفوفة)
  metadata.json            # المصادر، الأعداد، الرخصة، التحديث
  csv/stations.csv
  geojson/stations.geojson # عناصر Point (الـ74 كلها مُحدّدة جغرافيًا)
```

<div dir="rtl">

## شكل السجل

</div>

```json
{
  "id": "16-01",
  "name": "Alger",
  "name_ar": "الجزائر",
  "name_ar_source": "translation",
  "wilaya_code": "16",
  "commune_code": "1617",
  "commune": "Hussein Dey",
  "commune_ar": "حسين داي",
  "commune_ar_source": "derived",
  "lat": 36.7425,
  "lng": 3.108,
  "geo_precision": "exact",
  "geo_method": "exact",
  "source": "sogral",
  "refs": {
    "sogral": "213-000016000",
    "mahatati_agency": "1"
  },
  "official_name": "La gare routière des Grands Invalides de la guerre de libération nationale",
  "address": "Avenue de l’ALN B.P n°412 - 16040 - Hussein Dey (Alger)",
  "address_ar": "شارع جيش التحرير الوطني صندوق بريد رقم 412 - 16040 - حسين داي (الجزائر)",
  "address_ar_source": "translation",
  "surface_total_m2": 13000,
  "surface_built_m2": 8000
}
```

<div dir="rtl">

`id` سلسلة معتمة على شكل `{wilaya_code}-{seq}` لكنها فريدة داخل `stations.json`،
فلا تحلّلها. يأتي `wilaya_code` و`commune` من ربط بأقرب مركز في `geoalgeria` (الذي
يوفّق أيضًا رموز سوقرال القديمة ذات الـ48 ولاية). 73 محطة من 74 دقتها
`geo_precision: "exact"`، وواحدة `"approximate"` (إيليزي). رمز موقع سوقرال في
`refs.sogral` معرّف **على مستوى المدينة** تتشاركه المحطات التوأم في المدينة الواحدة
(عنابة وسيدي إبراهيم، ومحطات قسنطينة الثلاث)، فلا تعامله كمفتاح للمحطة.
`refs.mahatati_agency` معرّف وكالة المغادرة في «محطتي» لكل محطة (يغيب فقط عند إن صالح
لأنها ليست وكالة مغادرة).

## تحتاج التقسيمات الإدارية أيضًا؟

للولايات والدوائر والبلديات المطلوب الربط بها، استعمل الحزمة الرئيسية
**[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)**: تضم المجموعة الكاملة
للولايات الـ69 التي يشير إليها `wilaya_code` هنا.

## المصدر

البيانات من **سوقرال (EPE SOGRAL Spa)**، اعتمادًا على نسخة سجل سوقرال التي جُلبت من
`live.sogral.com` بتاريخ 2026/07/01؛ وقد توقّف هذا الموقع عن العمل. أُعيد التحقق في
2026/08/28 من قيم `refs.mahatati_agency` الـ73، وطابقت جميعها قائمة محطات المغادرة
العلنية في [محطتي](https://mahatati.sogral.com/). تبقى إن صالح المحطة الوحيدة التي
لا تظهر كمحطة مغادرة. يُحدّد `wilaya_code`/`commune` عبر أقرب مركز بلدية من مجموعة
`geoalgeria`.

## الرخصة والإسناد

الشيفرة تحت رخصة [MIT](LICENSE). البيانات ملك © **سوقرال**، يُعاد نشرها للاستئناس ولدعم
[GeoAlgeria](https://geoalgeria.com). تحقّق من سوقرال للمعلومات الرسمية والمحدّثة. ثماني إحداثيات لمحطات
تنشرها سوقرال ناقصة أو خاطئة مأخوذة من OpenStreetMap (`COORD_FIX` في `scripts/fetch.mjs`):
© مساهمو OpenStreetMap، بموجب رخصة [ODbL 1.0](https://opendatacommons.org/licenses/odbl/).

[تصفّح كل الحزم →](https://geoalgeria.com/data)

</div>

---

<div dir="rtl">

من إنجاز [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

المشروع مجاني ويبقى كذلك، والاستوديو نفسه ينجز لعملائه خرائط ومواقع ويب وتطبيقات هاتف وبيانات مفتوحة.

</div>

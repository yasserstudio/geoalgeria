[English](README.md) | [Français](README.fr.md) | **العربية**

<div align="center" dir="rtl">

# @geoalgeria/autoroutes

**الطرق السيارة المرقمة في الجزائر، من A1 إلى A102، خطوطًا جاهزة للرسم على الخريطة.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/autoroutes)](https://www.npmjs.com/package/@geoalgeria/autoroutes)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)
[![Data: ODbL](https://img.shields.io/badge/Geometry-ODbL%201.0-blue.svg)](LICENSE)

</div>

<div dir="rtl">

الطرق السيارة الثمانية التي رقّمها القرار المؤرخ في 29 مارس 2022 (الجريدة الرسمية عدد 36):
المحاور الرئيسية الثلاثة A1 وA2 وA3، والطرق السيارة الخمسة الأخرى A20 وA60 وA62 وA100 وA102.
يحمل كل طريق رقمه الرسمي واسمه ونقطتي بدايته ونهايته بالفرنسية والعربية والإنجليزية،
والولايات التي يعبرها، ومساره المرسوم انطلاقًا من OpenStreetMap:
1,421 كم من الطريق عبر 23 ولاية. جزء من [GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

</div>

```bash
npm install @geoalgeria/autoroutes
```

```js
import autoroutes from "@geoalgeria/autoroutes";

const all = autoroutes.motorways();          // 8
const a2 = autoroutes.motorwayByRef("A2");   // الجزائر - الطارف، 604.2 كم مرسومة
a2.wilaya_codes;                             // ["09", "10", "16", ...] 12 ولاية
a2.geometry;                                 // MultiLineString، جاهزة لطبقة خريطة
```

<div dir="rtl">

## ما يمكنك بناؤه

- **خرائط الطرق**: طبقة خطوط لكل طريق سيار، موسومة برقمه الرسمي.
- **سياق الرحلة**: إخبار المسافر بالطريق السيار الذي يخدم ولاية، وأين يبدأ وأين ينتهي.
- **عروض البنية التحتية**: مقارنة الطول الوارد في القرار بالطول المرسوم اليوم.

## المحتوى

| المرجع | الاسم (القرار) | كم القرار | كم المرسوم | الولايات |
| --- | --- | ---: | ---: | ---: |
| A1 | Autoroute Nord-Sud Alger - Boughezoul | 173 | 167.8 | 4 |
| A2 | Autoroute Alger - El Tarf | 614 | 604.2 | 12 |
| A3 | Autoroute Blida - Tlemcen | 511 | 509.1 | 8 |
| A20 | Pénétrante de Béjaïa | 52 | 54.7 | 2 |
| A60 | Pénétrante de Mostaganem | 31 | 30.8 | 1 |
| A62 | Pénétrante d'Oran | 24 | 23.8 | 2 |
| A100 | Pénétrante de Zéralda | 20 | 18.3 | 1 |
| A102 | Pénétrante de Boudouaou | 13 | 12.7 | 1 |

`length_km` هو الطول الوارد في القرار. `measured_km` هو طول الهندسة التي تضمها هذه
الحزمة، محسوبًا بالمسافة على سطح الأرض بين نقاطه (haversine)، ويُحتسب كل زوج من المسارين أحاديي الاتجاه مرة واحدة.
يتوقف الخط حيث يتوقف المقطع الوارد في القرار، وتُستبعد مسارات OSM التي تتجاوز ذلك
(35.2 كم على A20 و30.1 كم على A60). يسرد [`OSM-REPORT.md`](OSM-REPORT.md)
كل قطع وكل فرق رُصد في آخر سحب للبيانات.

## الصيغ

تضم حزمة npm ملفات JSON وCSV وGeoJSON، مع تعريفات الأنواع:

</div>

```ts
import autoroutes, { type Motorway } from "@geoalgeria/autoroutes";
const all: Motorway[] = autoroutes.motorways();
```

```
data/
  motorways.json             # 8 طرق سيارة، مع الهندسة
  metadata.json              # المصادر، الأعداد، الرخصة، وقت لقطة OSM
  csv/motorways.csv          # سطر لكل طريق، دون هندسة (osm_way_count بدلًا منها)
  geojson/motorways.geojson  # عناصر MultiLineString
```

<div dir="rtl">

لا حاجة إلى تثبيت لإلقاء نظرة سريعة:
`https://cdn.jsdelivr.net/npm/@geoalgeria/autoroutes/data/geojson/motorways.geojson`

## شكل السجل

</div>

```json
{
  "id": "a2",
  "ref": "A2",
  "name": "Autoroute Alger - El Tarf",
  "name_ar": "الطريق السيار الجزائر - الطارف",
  "name_ar_source": "translation",
  "name_en": "Algiers - El Tarf Motorway",
  "name_en_source": "translation",
  "start": "jonction autoroute Nord-Sud, Birtouta (Alger)",
  "start_en": "Junction with the North-South Motorway, Bir Touta (Algiers)",
  "end": "limite Est wilaya d'El Tarf",
  "end_en": "Eastern boundary of El Tarf wilaya",
  "length_km": 614,
  "measured_km": 604.2,
  "wilaya_codes": ["09", "10", "16", "19", "21", "23", "24", "25", "34", "35", "36", "43"],
  "osm_ways": [39611998, 41770254],
  "osm_ref_mismatch": [],
  "sources": [{ "key": "joradp-2022-036", "title": "Arrêté du 29 mars 2022 …", "url": "http://www.joradp.dz/…" }],
  "geometry": { "type": "MultiLineString", "coordinates": [] }
}
```

<div dir="rtl">

مختصر للقراءة: حقول `start_ar` و`end_ar` وحقول `*_source` الخاصة بها تأتي بجانب الحقول
الفرنسية والإنجليزية، ويسرد `osm_ways` كل مسار (1,167 لـ A2)، ويسرد `sources`
المصادر الخمسة كلها. `ref` هو الرقم الرسمي والمفتاح الثابت. يستعمل `wilaya_codes`
رموز الولايات الـ69 الحالية في [`geoalgeria`](https://www.npmjs.com/package/geoalgeria)،
ويضم كل ولاية يعبرها الخط إضافة إلى الولايات التي يذكرها القرار، ولذلك يحتفظ A2
ببليدة (09) مع أن أقل من 0.5 كم من الطريق المرسوم يقع فيها.

**الأسماء.** الاسم بالفرنسية ونقطتا البداية والنهاية هما صياغة القرار نفسها. لا ينشر القرار
ترجمة عربية ولا إنجليزية، لذا فإن `name_ar` و`name_en` و`start_ar` و`start_en`
و`end_ar` و`end_en` ترجماتنا المراجَعة، موسومة `"translation"` في حقل
`*_source` الخاص بها (ADR 0007).

## المصادر

- **الترقيم والأسماء ونقطتا البداية والنهاية والأطوال:** القرار المؤرخ في 29 مارس 2022
  المحدد لترقيم الطرق السيارة، الجريدة الرسمية عدد 36 المؤرخة في 26 ماي 2022، الملحق ص 21،
  المتخذ بموجب المرسوم التنفيذي 20-390 المؤرخ في 19 ديسمبر 2020.
- **الترقيم، مؤكَّدًا:** Algérienne des Autoroutes (ADA)، [ada.dz](https://ada.dz).
- **الهندسة:** مسارات OpenStreetMap الحاملة لكل `ref`، سُحبت في التاريخ المدوَّن في
  `metadata.json` (`osm_base`). شغّل `npm run fetch` للسحب من جديد، أو
  `npm run fetch -- --cache` لإعادة البناء من السحب المحفوظ.

## الرخصة والإسناد

الشيفرة تحت رخصة [MIT](LICENSE). الهندسة © مساهمو OpenStreetMap، بموجب رخصة
[ODbL 1.0](https://opendatacommons.org/licenses/odbl/). أما معطيات الترقيم فمصدرها
القرار المؤرخ في 29 مارس 2022 (الجريدة الرسمية عدد 36) وAlgérienne des Autoroutes (ADA):
اذكر المصدرين عند إعادة الاستعمال. الشروط الكاملة في [LICENSE](LICENSE).

[تصفّح كل الحزم →](https://geoalgeria.com/data)

</div>

---

<div dir="rtl">

من إنجاز [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

المشروع مجاني ويبقى كذلك، والاستوديو نفسه ينجز لعملائه خرائط ومواقع ويب وتطبيقات هاتف وبيانات مفتوحة.

</div>

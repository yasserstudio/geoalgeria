[English](README.md) | [Français](README.fr.md) | **العربية**

<div align="center" dir="rtl">

# @geoalgeria/roads

**الطرق السيارة المرقمة والطرق الوطنية في الجزائر، خطوطًا جاهزة للرسم على الخريطة.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/roads)](https://www.npmjs.com/package/@geoalgeria/roads)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)
[![Data: ODbL](https://img.shields.io/badge/Geometry-ODbL%201.0-blue.svg)](LICENSE)

</div>

<div dir="rtl">

الطرق السيارة الثمانية التي رقّمها القرار المؤرخ في 29 مارس 2022 (الجريدة الرسمية عدد 36):
المحاور الرئيسية الثلاثة A1 وA2 وA3، والطرق السيارة الخمسة الأخرى A20 وA60 وA62 وA100 وA102.
يحمل كل طريق رقمه الرسمي واسمه ونقطتي بدايته ونهايته بالفرنسية والعربية والإنجليزية،
والولايات التي يعبرها، ومساره المرسوم انطلاقًا من OpenStreetMap:
1,421 كم من الطريق عبر 23 ولاية. وتضم الحزمة أيضًا 198 طريقًا وطنيًا، مرسومة بالطريقة نفسها، و10 طرق قيد الإنجاز.
جزء من [GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

</div>

```bash
npm install @geoalgeria/roads
```

```js
import roads from "@geoalgeria/roads";

const all = roads.motorways();          // 8
const a2 = roads.motorwayByRef("A2");   // الجزائر - الطارف، 604.2 كم مرسومة
a2.wilaya_codes;                             // ["09", "10", "16", ...] 12 ولاية
a2.geometry;                                 // MultiLineString، جاهزة لطبقة خريطة

const rn = roads.nationalRoads();       // 198
roads.nationalRoadByRef("RN 5");        // الجزائر - قسنطينة، 428.8 كم

roads.roadWorks();                      // 10 طرق قيد الإنجاز، بمعلومات مؤرخة
```

<div dir="rtl">

## ما يمكنك بناؤه

- **خرائط الطرق**: طبقة خطوط لكل طريق سيار، موسومة برقمه الرسمي.
- **سياق الرحلة**: إخبار المسافر بالطريق السيار الذي يخدم ولاية، وأين يبدأ وأين ينتهي.
- **عروض البنية التحتية**: مقارنة الطول الوارد في القرار بالطول المرسوم اليوم.

## المحتوى

| المرجع | الاسم (القرار) | كم القرار | كم المرسوم | الولايات |
| --- | --- | ---: | ---: | ---: |
| A1 | Autoroute Nord-Sud Alger - Boughezoul | 173 | 167.5 | 4 |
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
(0.3 كم على A1 و35.2 كم على A20 و30.1 كم على A60 و45 م على A62). يسرد [`OSM-REPORT.md`](OSM-REPORT.md)
كل قطع وكل فرق رُصد في آخر سحب للبيانات.

## الطرق الوطنية

198 طريقًا وطنيًا، من RN 1 إلى RN 127، بمجموع 32,067 كم، عبر الولايات الـ69.
يحمل كل سجل رقمه واسمه بالفرنسية والعربية والإنجليزية، والولايات التي يعبرها،
وخطه المأخوذ من OpenStreetMap، مبسَّطًا إلى 50 م حتى تتسع الشبكة كلها في ملف
GeoJSON واحد حجمه 1.5 ميغابايت. يُحسب `measured_km` قبل التبسيط.

لا يُضمّ الطريق إلى الحزمة إلا إذا تأكد رقمه، إما بالمرسوم التنفيذي الذي أنشأه
(02-185 أو 11-21 أو 24-201 أو 26-379، مذكور في `classified_by`)، وإما بقائمتنا المراجَعة
للأرقام المستعملة [`scripts/national-roads-2026.json`](scripts/national-roads-2026.json).
أما رقم OSM الذي لا يؤكده أي مصدر، مثل RN 9 bis، فيبقى خارج الخريطة. و14 رقمًا
مؤكدًا ليس لها خط في OSM بعد، منها RN 128 وRN 129.
يسرد [`OSM-REPORT-NATIONAL.md`](OSM-REPORT-NATIONAL.md) المجموعتين.

وتحمل بعض مسارات OSM رقم طريق بعيدًا عن الطريق نفسه: أقل من 2 كم في مجموعها، وعلى بُعد
أكثر من 50 كم من بقيته، مثل ستة مسارات قصيرة في وهران تحمل الرقم RN 24. وتُستبعد هذه
المسارات من الخط ومن `osm_ways` و`measured_km`، ويسردها التقرير أيضًا.

ولا تحمل بعض المقاطع أي رقم في OSM، فكان الخط ينقطع عندها. فإذا وصلت طريق رئيسية بلا رقم
مباشرةً بين طرفي الانقطاع، رسمناها جزءًا من الطريق: 1,512 مسارًا يسردها التقرير. ويبقى الانقطاع
مفتوحًا إذا كانت الطريق الواصلة تحمل رقمًا آخر أو تلتف مسافة طويلة أو تعبر منطقة عسكرية.

ويُخرج المرسوم التنفيذي 26-379 كذلك 33 مقطعًا من الشبكة، أغلبها داخل المدن، محددة
بالنقطة الكيلومترية. وما زالت الخطوط تتضمنها، ويسردها التقرير واحدًا واحدًا.

</div>

```json
{
  "id": "rn-52a",
  "ref": "RN 52A",
  "number": "52A",
  "name": "Route nationale 52A",
  "name_ar": "الطريق الوطني رقم 52 أ",
  "name_en": "National Road 52A",
  "measured_km": 190.5,
  "wilaya_codes": ["01"],
  "classified_by": "decret-26-379",
  "osm_ways": [],
  "sources": [{ "key": "decret-26-379", "title": "Décret exécutif n° 26-379 …", "url": "https://www.joradp.dz/…" }],
  "geometry": { "type": "MultiLineString", "coordinates": [] }
}
```

<div dir="rtl">

الاسم بالفرنسية يتبع الصيغة الرسمية. أما `name_ar` و`name_en` فترجماتنا، موسومة
`"translation"`.

## طرق قيد الإنجاز

10 طرق من صنف الطرق السيارة قيد الإنجاز: تسعة منافذ والجزء الأول من الطريق الاجتنابي
الرابع للجزائر. لا تدخل في مجموع الطرق السيارة ولا في مجموع الطرق الوطنية.
لا تجمع أطوالها مع أطوال الطرق السيارة: طول منفذ بجاية، 100 كم، يشمل 52 كم من الطريق السيار A20.

| الطريق | الطريق كاملًا، كم | المنجز، كم | الأشغال | تاريخ حالة الأشغال |
| --- | ---: | ---: | --- | --- |
| Pénétrante Djen Djen - El Eulma | 110 | 27 | جارية | 2026-04-18 |
| Pénétrante Batna - Chelghoum Laïd | 62 | 20.9 | جارية | 2026-09-09 |
| Pénétrante Tizi Ouzou - Djebahia | 48 | 15 | جارية | 2025-11-04 |
| Pénétrante Skikda - El Harrouch | 31 | 0 | متوقفة | 2026-02-09 |
| Pénétrante de Guelma | 36 | 0 | متوقفة | 2026-02-14 |
| Pénétrante Sig - Mascara | 43 | 22.7 | جارية | 2025-08-05 |
| 4e rocade d'Alger, Khemis Miliana - Berrouaghia | 67 | 27 | جارية | 2026-01-13 |
| Pénétrante de Béjaïa | 100 | 89 | جارية | 2026-03-12 |
| Pénétrante de Ghazaouet | 41 | 11.6 | جارية | 2026-08-16 |
| Pénétrante de Ténès, Bouzghaia - Oued Sly | 25 | 0 | متوقفة | 2026-01-13 |

لا يُدرج الطريق إلا بدليلين: خط يرسمه OpenStreetMap على أنه قيد الإنجاز، ومصدر رسمي هو
الجزائرية للطرق السيارة (ADA) أو وزارة الأشغال العمومية كما نقلت عنها الصحافة. `length_km`
هو الطول الرسمي للطريق كاملًا. وتغطي الهندسة الجزء الذي ما زال مرسومًا قيد الإنجاز، وطوله
`drawn_km`. قد يتأخر OpenStreetMap عن فتح مقطع، لذلك لا يساوي مجموع الطولين المنجز
والمرسوم طول الطريق دائمًا.

لكل معلومة تاريخها، ولكل مقطع منجز تاريخه. تكون قيمة `progress_pct` فارغة (null) إذا لم يُنشر رقم رسمي، ولا نذكر أي تاريخ متوقع للفتح. وتبقى الطرق
المبرمجة فقط خارج القائمة. تُراجَع القائمة عند كل إصدار للبيانات، ويخرج منها كل طريق فُتح كاملًا.
يسرد [`OSM-REPORT-WORKS.md`](OSM-REPORT-WORKS.md) ما يرسمه OpenStreetMap قيد الإنجاز ولا تضمه هذه القائمة.

</div>

```json
{
  "id": "djen-djen-el-eulma",
  "name": "Pénétrante Djen Djen - El Eulma",
  "name_ar": "منفذ جن جن - العلمة",
  "name_en": "Djen Djen - El Eulma Link Motorway",
  "length_km": 110,
  "finished_sections": [
    { "km": 14, "as_of": "2025-01-21", "source": "mtp-2025-01-22" },
    { "km": 13, "as_of": "2025-01-21", "source": "mtp-2025-01-23" }
  ],
  "progress_pct": 68,
  "progress_date": "2026-11-12",
  "works_status": "in_progress",
  "works_status_date": "2026-04-18",
  "drawn_km": 85.2,
  "wilaya_codes": ["18", "19", "43"],
  "osm_ways": [],
  "sources": [{ "key": "aps-2026-11-12", "title": "APS, …", "url": "https://…" }],
  "geometry": { "type": "MultiLineString", "coordinates": [] }
}
```

<div dir="rtl">

الأسماء الفرنسية تتبع استعمال ADA. أما `name_ar` و`name_en` فترجماتنا، موسومة `"translation"`.

## الصيغ

تضم حزمة npm ملفات JSON وCSV وGeoJSON، مع تعريفات الأنواع:

</div>

```ts
import roads, { type Motorway } from "@geoalgeria/roads";
const all: Motorway[] = roads.motorways();
```

```
data/
  motorways.json                  # 8 طرق سيارة، مع الهندسة
  national-roads.json             # 198 طريقًا وطنيًا، مع الهندسة
  road-works.json                 # 10 طرق قيد الإنجاز، مع الهندسة
  metadata.json                   # المصادر، الأعداد، الرخصة، أوقات لقطات OSM
  csv/motorways.csv               # سطر لكل طريق، دون هندسة (osm_way_count بدلًا منها)
  csv/national-roads.csv          # سطر لكل طريق، دون هندسة
  csv/road-works.csv              # سطر لكل طريق، دون هندسة
  geojson/motorways.geojson       # عناصر MultiLineString
  geojson/national-roads.geojson  # عناصر MultiLineString، دون osm_ways
  geojson/road-works.geojson      # عناصر MultiLineString، دون osm_ways
```

<div dir="rtl">

لا حاجة إلى تثبيت لإلقاء نظرة سريعة:
`https://cdn.jsdelivr.net/npm/@geoalgeria/roads/data/geojson/motorways.geojson`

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
- **أرقام الطرق الوطنية:** المراسيم التنفيذية 02-185 (الجريدة الرسمية عدد 38 لسنة 2002)
  و11-21 (عدد 6 لسنة 2011) و24-201 (عدد 45 لسنة 2024) و26-379 (عدد 83 لسنة 2026)،
  وقائمتنا المراجَعة للأرقام.
- **خطوط الطرق الوطنية:** مسارات OpenStreetMap التي يحمل `ref` فيها رقم RN، سُحبت في
  التاريخ المدوَّن في `metadata.json` (`national_roads_osm_base`). أعد البناء بالأمر
  `node scripts/fetch-national.mjs --cache`.
- **الطرق قيد الإنجاز:** معلومات من ADA ووزارة الأشغال العمومية، مع رابط في كل سجل، محفوظة في
  [`scripts/road-works-2026.json`](scripts/road-works-2026.json). والخطوط من مسارات OpenStreetMap
  الموسومة `highway=construction`، بتاريخ `road_works_osm_base` في `metadata.json`. أعد البناء بالأمر
  `node scripts/fetch-works.mjs --cache`.

## الرخصة والإسناد

الشيفرة تحت رخصة [MIT](LICENSE). الهندسة © مساهمو OpenStreetMap، بموجب رخصة
[ODbL 1.0](https://opendatacommons.org/licenses/odbl/). أما معطيات الترقيم فمصدرها
القرار المؤرخ في 29 مارس 2022 (الجريدة الرسمية عدد 36) وAlgérienne des Autoroutes (ADA):
اذكر المصدرين عند إعادة الاستعمال. وأرقام الطرق الوطنية مصدرها المراسيم المذكورة أعلاه:
اذكر الجريدة الرسمية (JORADP). ومعطيات الطرق قيد الإنجاز مصدرها ADA ووزارة الأشغال العمومية،
وبعضها منقول عن الصحافة: اذكر المصدر المرتبط بالسجل. الشروط الكاملة في [LICENSE](LICENSE).

يمكنك استعمال البيانات في أي مشروع، بما في ذلك المشاريع التجارية. وإذا نشرت نسخة معدّلة من قاعدة البيانات،
فأبقها تحت رخصة ODbL. أما الخريطة أو الصورة المنجزة منها فيمكن أن تكون لها رخصتها الخاصة،
بشرط إظهار الإسناد.

[تصفّح كل الحزم →](https://geoalgeria.com/data)

</div>

---

<div dir="rtl">

من إنجاز [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

المشروع مجاني ويبقى كذلك، والاستوديو نفسه ينجز لعملائه خرائط ومواقع ويب وتطبيقات هاتف وبيانات مفتوحة.

</div>

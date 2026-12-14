[English](README.md) | [Français](README.fr.md) | **العربية**

<div align="center">

# @geoalgeria/agriculture

**مؤسسات القطاع الفلاحي في الجزائر، كبيانات قابلة للتثبيت.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/agriculture)](https://www.npmjs.com/package/@geoalgeria/agriculture)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/agriculture)](https://www.npmjs.com/package/@geoalgeria/agriculture)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

# نظرة عامة

196 مؤسسة من القطاع الفلاحي مستخرجة من دليل **وزارة الفلاحة والتنمية الريفية والصيد البحري**: مديريات المصالح الفلاحية، محافظات الغابات، المعاهد التقنية ومراكز البحث، مراكز التكوين، الغرف الفلاحية، الدواوين والمجمعات العمومية. الأسماء والتسميات بالعربية والفرنسية والإنجليزية، مصنّفة، مع ربط بالولاية/البلدية وإحداثيات.

## التثبيت

```bash
npm install @geoalgeria/agriculture
```

## بداية سريعة

```js
import {
  agriculture,
  institutionById,
  institutionsByWilaya,
  institutionsByType,
  metadata,
} from "@geoalgeria/agriculture";

agriculture().length; // 196

// كل مديريات المصالح الفلاحية (واحدة لكل ولاية)
institutionsByType("dsa").length; // 58

// كل شيء في الجزائر العاصمة (الرمز 16)
institutionsByWilaya(16).map((r) => r.name);

// سجل واحد، وبيانات المجموعة الوصفية
institutionById("16-office_public-01")?.abbreviation; // "OAIC"
metadata().wilayas_covered; // 58
```

## ماذا يمكنك أن تبني

- دليل/محدّد مواقع للمؤسسات الفلاحية حسب الولاية
- دفتر اتصالات للمعاهد والدواوين والمجمعات الوطنية (هاتف/فاكس)
- طبقة خرائطية للبصمة الإدارية للقطاع الفلاحي

## المحتوى

| مجموعة البيانات | العدد | الإحداثيات | ملاحظات |
| --- | --- | --- | --- |
| `agriculture` | 196 | الـ196 كلها | دليل الوزارة، مُحدَّد بمركز البلدية/الولاية |

**حسب الشبكة (`type`)**

| النوع | العدد | المعنى |
| --- | --- | --- |
| `dsa` | 58 | مديريات المصالح الفلاحية (واحدة لكل ولاية) |
| `conservation_forets` | 48 | محافظات الغابات |
| `chambre_agriculture` | 49 | الغرف الفلاحية (+ الغرفة الوطنية) |
| `institut_recherche` | 16 | المعاهد التقنية ومراكز البحث (INRAA، INRF، ITGC، ITDAS…) |
| `centre_formation` | 11 | معاهد ومراكز التكوين (ITMAS/CFATSF/CFVA) |
| `groupe_public` | 10 | المجمعات العمومية (GVAPRO، AGROLOG، GIPLAIT…) |
| `office_public` | 4 | الدواوين العمومية (OAIC، ONIL، ONILEV، ONTA) |

**حسب طريقة تحديد الموقع** (`geo_method`)

| القيمة | العدد | المعنى |
| --- | --- | --- |
| `commune_centroid` | 87 | العنوان يطابق بلدية؛ مركز تلك البلدية |
| `wilaya_centroid` | 103 | لا بلدية في العنوان؛ مركز مقرّ الولاية |
| `osm_point` | 6 | تصحيح مُراجَع: موقع المؤسسة نفسها على OpenStreetMap (`geo_precision: "exact"`) |

> تغطّي مديريات المصالح الفلاحية كل **58 ولاية**. أما محافظات الغابات (48) والغرف الفلاحية (49) فتستعمل التقسيم القديم لـ**48 ولاية** (ما قبل 2019)، حيث تُدمج ولايات الجنوب في ولاياتها الأم.

## الصيغ

- `data/agriculture.json`: المصفوفة الكاملة (مع أنواع `types/index.d.ts`)
- `data/csv/agriculture.csv`: ملف CSV
- `data/geojson/agriculture.geojson`: `FeatureCollection` (كل السجلات)
- `data/metadata.json`: الأعداد والمصادر وتاريخ التوليد

**حالة الأحرف.** تُكتب أسماء المؤسسات بالحروف اللاتينية بحالة أحرف عادية
("Filiale Sarbo")، وتبقى المختصرات مثل GVAPRO أو ANDI أو AGF بأحرف كبيرة.

## كيف بُنيت البيانات

استُخرجت من دليل الوزارة (`madr.gov.dz/contact/دليل-الهاتف/`، النسخة العربية المحدَّثة؛ و`fr.madr.gov.dz/contact/annuaire/` للعناوين الثنائية للفئات)، ثم طُبِّعت إلى رموز الولايات الرسمية، ثم حُدِّدت مواقعها اعتمادًا على مجموعة بلديات geoalgeria. انظر `research/agriculture/` في المستودع.

## حول الدقة

> الأسماء والولاية والعنوان والهاتف/الفاكس **رسمية** (دليل الوزارة). الدليل لا يحتوي على **أي إحداثيات**: يُوضَع كل سجل في مركز البلدية المذكورة في عنوانه، أو، عند تعذّر ذلك، في مركز مقرّ الولاية (انظر `geo_method`؛ قيمة `geo_precision` هي `"approximate"`). الاستثناء: 6 مؤسسات وضعها تصحيح مُراجَع على موقعها نفسه في OpenStreetMap (`geo_method: "osm_point"`، `geo_precision: "exact"`). هذه مواقع تقريبية للـ*ولاية/البلدية* وليست نقاطًا مساحية للمباني.

**الأسماء بالفرنسية والإنجليزية.** 38 سجلًا اسمه بالعربية فقط يحمل ترجمتنا المراجعة في `name_fr` و`name_en`، موسومة `"translation"` في `name_fr_source` و`name_en_source` (ADR 0007). الاسم غير الموسوم هو اسم المصدر نفسه.

**تسميات النوع والبلديات بثلاث لغات.** لكل سجل `type_label_fr` و`type_label_ar` و`type_label_en`. التسميات العربية والإنجليزية من عندنا، من جدول مراجَع، وهي موسومة `"translation"` في `type_label_ar_source` و`type_label_en_source`. والسجلات الـ93 التي لها بلدية تحمل أيضًا `commune_ar`، وهو اسم البلدية بالعربية، و`commune_ar_source: "derived"` (الاسم من السجل الوطني للبلديات حسب `commune_code`).

**التصحيحات المراجَعة.** السجلات الستة ذات `osm_point` تحمل أيضًا `review_status` و`reviewed_at` و`reviewed_by` و`review_evidence`.

في ملف CSV، اقرأ الأعمدة بأسمائها لا بترتيبها.

## المصدر والترخيص

بيانات من **وزارة الفلاحة والتنمية الريفية والصيد البحري (MADR)**: قائمة عمومية واقعية كما تنشرها الوزارة. لا تدّعي GeoAlgeria أي حقوق على هذه الوقائع. أعد استعمالها مع ذكر MADR كمصدر وذكر [GeoAlgeria](https://geoalgeria.com) للتجميع. لا تذكر MADR أي رخصة مفتوحة، ولذلك لا تُمنح أي رخصة هنا. يستعمل الربط بالولاية/البلدية مجموعة بيانات geoalgeria الأساسية. كود الحزمة تحت رخصة MIT (انظر [LICENSE](LICENSE)).

## أسئلة؟

افتح issue: https://github.com/yasserstudio/geoalgeria/issues

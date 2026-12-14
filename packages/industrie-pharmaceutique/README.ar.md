[English](README.md) | [Français](README.fr.md) | **العربية**

<div align="center">

# @geoalgeria/industrie-pharmaceutique

**المصنّعون الصيدلانيون المعتمدون في الجزائر، كبيانات قابلة للتثبيت.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/industrie-pharmaceutique)](https://www.npmjs.com/package/@geoalgeria/industrie-pharmaceutique)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

# نظرة عامة

171 **مصنّعًا** صيدلانيًا معتمدًا من سجل التصنيع لدى **وزارة الصناعة الصيدلانية** (اعتماد التصنيع، محدّث في 28/06/2026): مصنّعو الأدوية (PP)، ومصنّعو الأجهزة الطبية (DM)، والمنتجون المختلطون، مصنّفون حسب الطبيعة بتسمية بالفرنسية والعربية والإنجليزية، مع ربط بالولاية/البلدية وإحداثيات.

## التثبيت

```bash
npm install @geoalgeria/industrie-pharmaceutique
```

## بداية سريعة

```js
import {
  manufacturers,
  manufacturersByNature,
  manufacturersByWilaya,
  metadata,
} from "@geoalgeria/industrie-pharmaceutique";

manufacturers().length; // 171
manufacturersByNature("pp").length; // 120 (أدوية)
manufacturersByWilaya(16).map((r) => r.name); // الجزائر العاصمة
metadata().wilayas_covered; // 25
```

## المحتوى

| الطبيعة | العدد | المعنى |
| --- | --- | --- |
| `pp` | 120 | منتجات صيدلانية: مصنّعو الأدوية |
| `dm` | 48 | أجهزة طبية: مصنّعو الأجهزة |
| `mixte` | 3 | كلاهما (PP + DM) |

**طريقة تحديد الإحداثيات** (`geo_method`): `commune_centroid` (125) · `wilaya_centroid` (45) · `osm_point` (1).
لا يتضمّن السجل إحداثيات حقيقية: 170 سجلًا موضوعة في مركز جغرافي (`geo_precision: "approximate"`)؛
وتصحيح مُراجَع واحد يضع مصنّعًا على موقعه نفسه في OpenStreetMap (`"exact"`).

**حالة الأحرف.** تُكتب أسماء المصنّعين بالحروف اللاتينية بحالة أحرف عادية
("EPE SPA Groupe Industriel Saidal Dar El Beida")، وتبقى الأشكال القانونية
والمختصرات مثل SPA أو SARL أو EURL أو EPE بأحرف كبيرة. ويحتفظ `operateur` بكتابة السجل كما نُشرت.

**التسميات والبلديات.** يعطي `nature_label_fr` و`nature_label_ar` و`nature_label_en` الطبيعة بثلاث لغات. التسميتان العربية والإنجليزية ترجمتنا المراجَعة، موسومتان `"translation"` في `nature_label_ar_source` و`nature_label_en_source` (ADR 0007). يحمل 126 سجلًا `commune_code` و`commune` و`commune_ar` (الاسم العربي، `commune_ar_source: "derived"`). أما السجلات الـ45 الباقية فموضوعة في مركز ولايتها، فقيمة `commune_code` و`commune` فيها `null` ولا يوجد `commune_ar`.

**تصحيح مُراجَع.** سجل واحد هو `16-pp-36` (Linde Gas Algerie Reghaia) يحمل أربعة حقول اختيارية لا توجد في غيره: `review_status` (`"corrected"`) و`reviewed_at` و`reviewed_by` و`review_evidence` (قائمة روابط OpenStreetMap). ولملف CSV الأعمدة الأربعة نفسها، فارغة في بقية السجلات.

## الصيغ

- `data/industrie-pharmaceutique.json`: المصفوفة الكاملة (مُنمّطة عبر `types/index.d.ts`)
- `data/csv/industrie-pharmaceutique.csv`: CSV مسطّح
- `data/geojson/industrie-pharmaceutique.geojson`: `FeatureCollection` (كل السجلات)
- `data/metadata.json`: الأعداد والمصادر وتاريخ التوليد

## حول الدقة

> أسماء المتعاملين وطبيعة PP/DM **رسمية** (سجل الوزارة). لا يتضمّن السجل أي إحداثيات: يوضَع كل سجلّ عند مركز بلديته المُحدَّدة، أو، عند معرفة الولاية فقط، عند مركز الولاية (انظر `geo_method`؛ قيمة `geo_precision` هي `"approximate"`)، باستثناء مصنّع واحد وضعه تصحيح مُراجَع على موقعه نفسه في OpenStreetMap (`osm_point`، `"exact"`).
هذه مواقع تقريبية للولاية/البلدية، وليست نقاطًا مساحية للمصنع.
>
> **التغطية:** 171 من ~186 مؤسسة تصنيع معتمدة مُموقَعة هنا. الباقون إمّا مناولون من الباطن (بلا موقع خاص) أو مصنّعو أجهزة صغار جدًا بلا عنوان قابل للتحديد، حُذفوا بدل تحديدهم تخمينًا. المستوردون وتجار الجملة ومؤسسات الاستغلال والترويج سجلات منفصلة لدى الوزارة، غير مُدرَجة هنا.

## المصدر والترخيص

بيانات من سجل التصنيع لدى **وزارة الصناعة الصيدلانية (MIP)**: سجل عمومي واقعي كما تنشره الوزارة. لا تدّعي GeoAlgeria أي حقوق على هذه الوقائع. أعد استعمالها مع ذكر MIP كمصدر وذكر [GeoAlgeria](https://geoalgeria.com) للتجميع. لا تذكر MIP أي رخصة مفتوحة، ولذلك لا تُمنح أي رخصة هنا. الربط بالولاية/البلدية عبر مجموعة بيانات geoalgeria الأساسية. شيفرة الحزمة تحت رخصة MIT (انظر [LICENSE](LICENSE)).

## أسئلة؟

افتح مسألة: https://github.com/yasserstudio/geoalgeria/issues

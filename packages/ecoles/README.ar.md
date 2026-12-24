[English](README.md) | [Français](README.fr.md) | **العربية**

<div align="center">

# @geoalgeria/ecoles

**مدارس الجزائر، كبيانات قابلة للتثبيت.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/ecoles)](https://www.npmjs.com/package/@geoalgeria/ecoles)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/ecoles)](https://www.npmjs.com/package/@geoalgeria/ecoles)
[![License: MIT AND ODbL-1.0](https://img.shields.io/badge/License-MIT%20AND%20ODbL--1.0-green.svg)](LICENSE)

</div>

**11,844 مدرسة بإحداثيات جغرافية** عبر **69 ولاية** في الجزائر، كلٌّ بإحداثياته،
مُصنَّفة حسب **الطور** (ابتدائي · متوسط/CEM · ثانوي/lycée · تحضيري)، ومعظمها باسمٍ
عربي و/أو فرنسي، مع ربطٍ بالبلدية والولاية. مُستخرَجة من **OpenStreetMap**
ومُقدَّمة بصدقٍ مقابل 29,702 مؤسسة تعليمية تنشرها وزارة التربية الوطنية نفسها للسنة
الدراسية 2024-2025. متوفرة بصيغ JSON وCSV وGeoJSON وTypeScript. جزء من
[GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/ecoles
```

```js
import ecoles from "@geoalgeria/ecoles";

const all = ecoles.ecoles();   // 11,844 مدرسة بإحداثيات

// ثانويات ولاية معيّنة (ربطٌ على wilaya_code من GeoAlgeria)
const lyceesSetif = all.filter((e) => e.wilaya_code === "19" && e.cycle === "secondaire");

// المدارس المُسمّاة فقط، باسمٍ فرنسي
const named = all.filter((e) => e.name_fr);
```

## ماذا يمكنك أن تبني

- **خرائط وأدلّة المدارس**، إحداثيات على كامل السجلّات الـ11,844، جاهزة لخريطة أو
  لترتيبٍ حسب أقرب مدرسة.
- **تفصيلٌ حسب الطور**: رشِّح الابتدائي / المتوسط / الثانوي / التحضيري، أو رتِّب
  كثافة المدارس حسب البلدية/الولاية.
- **أدلّة بثلاث لغات**: آلاف الأسماء بالعربية والفرنسية جنبًا إلى جنب، و561 منها باسم إنجليزي، مع تسميات الطور والنوع بالفرنسية والعربية والإنجليزية.

## المحتوى

| مجموعة البيانات | العدد | الإحداثيات | ملاحظات |
| --- | --- | --- | --- |
| المدارس | **11,844** | ✅ الكل | 8,256 مُسمّاة، 69 ولاية |

**حسب الطور**

| الطور | العدد | المعنى |
| --- | --- | --- |
| `primaire` | 3,782 | مدرسة ابتدائية (ISCED 1) |
| `moyen` | 2,370 | متوسطة / CEM (ISCED 2) |
| `secondaire` | 1,502 | ثانوية / lycée (ISCED 3) |
| `prescolaire` | 266 | تحضيري / روضة (ISCED 0) |
| `autre` | 3,924 | مدرسة غير محدّدة الطور (بلا اسم، أو اسمٌ بلا كلمة طور) |

> **هذا استخراجٌ من OpenStreetMap، وليس سجلًّا رسميًّا.** التغطية جزئية ومتفاوتة
> بين الولايات، 11,844 مدرسة مُخرَّطة مقابل 29,702 مؤسسة تعليمية تنشرها وزارة
> التربية الوطنية على [education.gov.dz](https://www.education.gov.dz) للسنة
> الدراسية 2024-2025، أي نحو 40٪. وهذا المقام رقمٌ إجماليٌّ صادرٌ عن الوزارة
> نفسها، لا تقديرًا منّا. تتغيّر الأعداد مع تعديل OpenStreetMap.

**الطور مُستنتَج.** يأتي من `isced:level` ومن الاسم الفرنسي/العربي: فالمتوسطة
تحمل دائمًا متوسطة/collège، والثانوية ثانوية/lycée، والروضة روضة/préscolaire. أمّا
«مدرسة»/«école» المجرّدة بلا كلمة طور فتُصنَّف `primaire` بحكم العُرف الجزائري؛ وما
تبقّى دون حسمٍ فهو `autre`. تحصل 93٪ من المدارس *المُسمّاة* على طورٍ محدّد.

**حسب النوع (`kind`)**: الـ`kind` هو نوع المؤسسة، *مستقلٌّ* عن الطور، ليتيح ترشيح
(أو عزل) الأماكن الخاصة التي يصنّفها OpenStreetMap تحت `amenity=school`:

| النوع | العدد | المعنى | الطور |
| --- | --- | --- | --- |
| `regular` | 11,666 | مدرسة/متوسطة/ثانوية/روضة عادية | طورها الحقيقي |
| `formation` | 88 | مركز تكوين مهني | `autre` |
| `coranique` | 36 | مدرسة قرآنية | `autre` |
| `langues` | 20 | مدرسة/معهد لغات | `autre` |
| `special` | 30 | مدرسة للتربية الخاصة (الصم، المكفوفين…) | يحتفظ بطوره |
| `conduite` | 4 | مدرسة تعليم السياقة | `autre` |

الأنواع الأربعة خارج التعليم الأساسي (`formation`/`coranique`/`langues`/`conduite`)
تحمل الطور `autre`، فهي ليست مدارس ابتدائية رغم احتواء اسمها على «école»؛ الـ`kind`
يجعلها قابلة للعثور بدل ضياعها في `autre`.

**كذلك في كل سجلّ:** `isced_levels` (مستويات `isced:level` من OSM، مُطبَّعة كقائمة
مرتّبة مثل `"1;2"`، في 2,048 سجلًّا)، و`address` (من وسوم `addr:*`، في 1,629، وعنوان شارع في 555 أخرى)،
و`sector` (`public`/`private` حيث تشير الخريطة).

## الصيغ

يوفّر حزمة npm صيغة **JSON** (قابلة للاستيراد مباشرة):

```js
import ecoles from "@geoalgeria/ecoles/data/ecoles.json" with { type: "json" };
// أو عبر CDN، دون تثبيت:
// https://cdn.jsdelivr.net/npm/@geoalgeria/ecoles/data/ecoles.json
```

المُحمِّلات وأشكال السجلّات مُنمّطة بالكامل، تعريفات TypeScript مُضمَّنة في الحزمة:

```ts
import ecoles, { type Ecole } from "@geoalgeria/ecoles";
const all: Ecole[] = ecoles.ecoles();
```

تتضمن حزمة npm ملفات **CSV وGeoJSON** ضمن [`data/`](data). لتنزيلها دون npm، خذ ملف zip من آخر
[إصدار على GitHub](https://github.com/yasserstudio/geoalgeria/releases) غيّر هذه الحزمة:

```
data/
  ecoles.json              # 11,844 مدرسة (مصفوفة)
  metadata.json            # المصادر، الأعداد، التغطية، updated
  csv/ecoles.csv           # المستودع + حزمة الإصدار (ليست في حزمة npm)
  geojson/ecoles.geojson   # معالم نقطية
```

## شكل السجلّ

```json
{
  "id": "16-00275",
  "name": "Lycée Semrouni 1",
  "name_fr": "Lycée Semrouni 1",
  "name_ar": null,
  "wilaya_code": "16",
  "commune_code": "1651",
  "commune": "Ouled Fayet",
  "commune_ar": "اولاد فايت",
  "commune_ar_source": "derived",
  "lat": 36.729359,
  "lng": 2.939451,
  "geo_precision": "exact",
  "geo_method": "osm_centroid",
  "source": "osm",
  "refs": {
    "osm": "way/1041517830"
  },
  "cycle": "secondaire",
  "cycle_label_fr": "Lycée",
  "cycle_label_ar": "ثانوية",
  "cycle_label_ar_source": "translation",
  "cycle_label_en": "Secondary school",
  "cycle_label_en_source": "translation",
  "kind": "regular",
  "kind_label_fr": "École ordinaire",
  "kind_label_ar": "مدرسة عادية",
  "kind_label_ar_source": "translation",
  "kind_label_en": "Regular school",
  "kind_label_en_source": "translation",
  "isced_levels": null,
  "sector": null,
  "address": null
}
```

`id` مفتاحٌ ثابت `{wilaya_code}-{seq}` يُوَلِّده GeoAlgeria، وهو فريد ضمن هذه
المجموعة؛ ويُحفَظ عنصر OSM المطابق في `refs.osm`. `name` يكون `null` للنقاط غير
المُسمّاة. `cycle` هو الطور و`kind` نوع المؤسسة (انظر أعلاه)، ولكلٍّ منهما
تسميات بالفرنسية والعربية والإنجليزية. `isced_levels` و`address` يأتيان مباشرةً من OSM (`null`
عند غياب الوسوم، ما لم يملأه عنوان شارع). وكذلك يكون `address` هو `null` إذا لم يذكر إلا بلدية المدرسة نفسها (991 سجلًّا)، لأن البلدية وحدها لا تحدّد موقع مدرسة. `sector` يكون `"public"`/`"private"` فقط عند وجود إشارةٍ
صريحة، وإلّا `null`. `geo_precision` يكون `"exact"` لنقطة مسحية أو لمركز مُخطَّط المدرسة نفسها (ADR 0008)،
و`"approximate"` للمراكز القليلة الواقعة خارج مُخطَّطها أو المُقرَّبة، ويُحدِّد `geo_method` أيّهما (`osm_node`/`osm_centroid`).
ويُربَط `wilaya_code` بِـ`wilaya_code` من GeoAlgeria.

> **ربط البلدية/الولاية مُستنتَج، لا يأتي من المصدر.** لا يحمل OpenStreetMap الرموز
> الإدارية الجزائرية. يُحدِّد GeoAlgeria أولًا مضلّع الولاية الذي يحتوي النقطة،
> ثم يُلحِق `wilaya_code` و`commune_code` و`commune` وفق أقرب مركز ثقل بلدية
> **داخل تلك الولاية** من مجموعة بلديات
> [`geoalgeria`](https://www.npmjs.com/package/geoalgeria). إسناد الولاية قائمٌ
> على الاحتواء المضلّعي؛ أمّا البلدية فأفضل تقدير بالقرب من المركز داخل الحد نفسه.

**حالة الأحرف.** تُكتب أسماء المدارس وعناوينها بالحروف اللاتينية بحالة أحرف
عادية ("CEM Hakkoumi Kaddour")، وتبقى المختصرات مثل CEM أو CFPA أو INSFP بأحرف
كبيرة. ويُكتب الترتيبي الفرنسي ملتصقًا برقمه («1er» و«1re» و«4e»).

**عناوين الشوارع.** السجل الذي لا يحمل عنوانًا ويقع موقعه الدقيق على بعد 25 م أو أقل من شارع مسمّى في OpenStreetMap (من الأزقّة السكنية إلى الطرق الرئيسية، دون الطرق السريعة) يحمل اسم ذلك الشارع وبلديته في `address`، مثل «Rue Didouche Mourad, Alger Centre»، مع `address_source: "derived_osm_road"`. هذا استنتاجنا من الخريطة، لا عنوانٌ قدّمه المشغّل أو أحد مساهمي الخريطة، ويحمله 555 سجلًّا. أما أي `address` آخر فلا يحمل `address_source`. والجدول الذي يستند إليه هو `quality/road-addresses/` في المستودع.

**تصحيحات مُراجَعة.** يمكن أن يتلقّى السجل تصحيحًا مُراجَعًا من سجل تصحيحات المشروع (`quality/overrides/ecoles.json` في المستودع)، مثل اسم أضافه مساهمو OpenStreetMap بعد سحبنا للبيانات، أو اسم المكان المطابق في Overture Maps (الإصدار 2026-11-18.0، رخصة CDLA-Permissive-2.0) حين لا يوجد اسم في OpenStreetMap (28 سجلًا في ديسمبر 2026). ويحمل السجل المصحَّح أيضًا `review_status` و`reviewed_at` و`reviewed_by` و`review_evidence` (الروابط العامة التي يستند إليها التصحيح)، وفي ملف CSV هذه الأعمدة الأربعة.

## أتحتاج إلى التقسيمات الإدارية أيضًا؟

للولايات والدوائر والبلديات، استخدم الحزمة الرئيسية
**[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)**: بها تُحوِّل
`commune_code` لمدرسةٍ إلى مُضلَّعٍ أو مركز ثقل. استخدم `@geoalgeria/ecoles` حين
تحتاج إلى المدارس *فقط*.

**الأسماء بالفرنسية والإنجليزية.** 561 سجلًّا اسمه بالعربية فقط يحمل ترجمتنا المراجعة في `name_fr` و`name_en`، موسومة `"translation"` في `name_fr_source` و`name_en_source` (ADR 0007). والاسم غير الموسوم هو اسم المصدر نفسه.

**تسميات بثلاث لغات.** يحمل كل سجل `cycle_label_fr/ar/en` و`kind_label_fr/ar/en`. والتسميات العربية والإنجليزية من ترجمتنا، موسومة `"translation"` في `cycle_label_ar_source` و`cycle_label_en_source` و`kind_label_ar_source` و`kind_label_en_source`. ويحمل كل سجل أيضًا `commune_ar`، أي اسم البلدية بالعربية، مع `commune_ar_source: "derived"`. في ملف CSV، اقرأ الأعمدة بأسمائها لا بترتيبها.

**المعرّفات المسحوبة.** يحجز الملف `data/retired-ids.json` 18 معرّفًا لا يمكن لأي سجل أن يأخذها من جديد. منها `16-00206` و`30-00088`، وهما موقعان للشرطة أُزيلا من الحزمة (لا ينشر المشروع أي موقع عسكري أو شرطي).

## المصدر والمنهجية

شغّل `npm run fetch` لإعادة توليد كل المخرجات. يقوم السكربت بِـ:

1. الاستعلام من **OpenStreetMap** (Overpass) عن `amenity=school` و
   `amenity=kindergarten` داخل الجزائر؛
2. **تصنيف الطور** من `isced:level` والاسم الفرنسي/العربي؛
3. إزالة تكرار المدرسة نفسها المُخرَّطة كنقطةٍ ومبنى معًا؛
4. تحديد مضلّع الولاية الذي يحتوي النقطة، ثم إلحاق أقرب مركز ثقل بلدية داخلها.

يُحفَظ الاستخراج الخام ضمن
[`sources/ecoles/`](https://github.com/yasserstudio/geoalgeria/tree/main/sources/ecoles).

## الرخصة والإسناد

**كود** الحزمة تحت رخصة [MIT](LICENSE). أمّا **البيانات** فمن **OpenStreetMap**،
**© مساهمو OpenStreetMap**، تحت رخصة
**[ODbL 1.0](https://www.openstreetmap.org/copyright)**. إذا استخدمت هذه البيانات
أو أعدت توزيعها، فعليك **إسناد الفضل لمساهمي OpenStreetMap** وإبقاء قواعد البيانات
المُشتقّة تحت رخصةٍ متوافقة.

تحقّق من المصادر الرسمية للحصول على معلوماتٍ موثوقة. تُقدَّم هذه البيانات للاستئناس
ولتشغيل [GeoAlgeria](https://geoalgeria.com).

[توثيق الـAPI والحقول →](https://geoalgeria.com/data/docs/ecoles) · [تصفّح كل الحزم →](https://geoalgeria.com/data)

---

من إنجاز [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

المشروع مجاني ويبقى كذلك، والاستوديو نفسه ينجز لعملائه خرائط ومواقع ويب وتطبيقات هاتف وبيانات مفتوحة.

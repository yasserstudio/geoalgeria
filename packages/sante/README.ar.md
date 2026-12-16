[English](README.md) | [Français](README.fr.md) | **العربية**

<div align="center">

# @geoalgeria/sante

**المؤسسات الصحية العمومية في الجزائر، كبيانات قابلة للتثبيت.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/sante)](https://www.npmjs.com/package/@geoalgeria/sante)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/sante)](https://www.npmjs.com/package/@geoalgeria/sante)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

**657 مؤسسة صحية عمومية** عبر **58 ولاية** لها مديرية للصحة: المؤسسات العمومية
الاستشفائية (EPH)، ومؤسسات الصحة الجوارية (EPSP)، والمؤسسات الاستشفائية المتخصصة
(EHS)، والمراكز الاستشفائية الجامعية (CHU) من **وزارة الصحة (MSP)**، ثنائية اللغة
عربي/فرنسي، **587 منها بإحداثيات** (189 بنقطة دقيقة من OpenStreetMap/Wikidata،
و11 مُتحقَّق منها يدويًا، و387 بمركز ثقل البلدية) مع ربطٍ بالبلدية والولاية. تعمل مؤسسة
واحدة، المركز الاستشفائي الجامعي لبجاية، على ثلاثة مواقع، لذا يأتي معها **سجلّان لموقعيها الآخرين**
(`site_of`) إلى جانب سجلّها: 659 سجلًّا في المجموع. متوفر بصيغ JSON وCSV
وGeoJSON وTypeScript. جزء من
[GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

> **الطبقة المجتمعية موجودة في [`@geoalgeria/cliniques`](https://www.npmjs.com/package/@geoalgeria/cliniques)، ولا يجوز جمع الاثنين أبدًا.**
> هذه الحزمة هي طبقة *السجل*: المؤسسات العمومية التي تسيّرها وزارة الصحة، سجل
> رسمي ومغلق. أما `cliniques` فهي الطبقة *المجتمعية*: 1,902 عيادة متعددة
> الخدمات وقاعة علاج ومركز صحي ومصحة توليد وعيادة، رسمها متطوعو OpenStreetMap،
> وهي جزئية بطبيعتها. كل عنصر OSM يشير إليه سجل من هنا مستبعَد هناك بحكم
> البناء، فلا يُنشر أي مكان مرتين تحت العنصر نفسه، لكن الاثنتين تصفان طبقتين
> مختلفتين من منظومة الصحة، وجمع 657 مع 1,902 لا يعدّ شيئًا حقيقيًا.

```bash
npm install @geoalgeria/sante
```

```js
import sante from "@geoalgeria/sante";

const all = sante.sante();              // 659 سجلًّا: 657 مؤسسة + موقعان

// سجل واحد لكل مؤسسة (من دون سجلات المواقع الإضافية)
const establishments = all.filter((e) => !e.site_of);

// المستشفيات العمومية في ولاية (ربط بـ wilaya_code في GeoAlgeria)
const ephAlger = all.filter((e) => e.wilaya_code === "16" && e.type === "eph");

// فقط ما له إحداثيات، جاهز للخريطة
const mappable = all.filter((e) => e.lat != null);
```

## ما يمكنك بناؤه

- **أدلّة ومحدّدات مواقع المستشفيات والعيادات**: إحداثيات على 589 من أصل 659
  سجلًّا، جاهزة للخريطة أو للبحث عن الأقرب.
- **أدلّة صحية ثنائية اللغة**: أسماء عربية وفرنسية، والنوع الرسمي (بتسمية فرنسية
  وعربية وإنجليزية) والولاية لكل مؤسسة.
- **تحليل التغطية والتخطيط**: حساب المؤسسات حسب النوع لكل بلدية/ولاية عبر البلاد.

## المحتوى

| مجموعة البيانات | العدد | الإحداثيات | ملاحظات |
| --- | --- | --- | --- |
| المؤسسات الصحية | **657** | 587 بإحداثيات | 58 ولاية، 594 ثنائية اللغة |
| سجلات المواقع (`site_of`) | **2** | 2 بإحداثيات | مواقع أخرى للمركز الاستشفائي الجامعي لبجاية، ثنائية اللغة |

**حسب النوع**

| النوع | العدد | المعنى |
| --- | --- | --- |
| `eph` | 252 | المؤسسة العمومية الاستشفائية |
| `epsp` | 280 | المؤسسة العمومية للصحة الجوارية |
| `ehs` | 103 | المؤسسة الاستشفائية المتخصصة |
| `chu` | 19 | المركز الاستشفائي الجامعي (17 مؤسسة + سجلّا موقعين) |
| `hopital` | 5 | مستشفى عمومي آخر |

**حسب دقّة الإحداثيات** (`geo_precision`)

| القيمة | العدد | المعنى |
| --- | --- | --- |
| `exact` | 202 | نقطة دقيقة: مرفق في OSM أو Wikidata ضمن البلدية، أو موقع مُتحقَّق منه يدويًا |
| `approximate` | 387 | مركز ثقل بلدية المؤسسة |
| `null` | 70 | لم تُربط البلدية، فلا إحداثيات (`lat`/`lng` أيضًا `null`) |

**حسب طريقة الحصول على الإحداثية** (`geo_method`)

| القيمة | العدد | المعنى |
| --- | --- | --- |
| `osm_point` | 188 | نقطة دقيقة من مرفق في OpenStreetMap ضمن البلدية (نُقل إليها 66 مستشفى بتصحيح مراجَع) |
| `wikidata_point` | 3 | نقطة دقيقة من مرفق في Wikidata ضمن البلدية |
| `commune_centroid` | 387 | مركز ثقل بلدية المؤسسة (تقريبي) |
| `owner_verified` | 11 | موقع قرأه مالك المشروع على الخريطة، عبر سجل التصحيحات المراجَعة |
| `null` | 70 | لا توجد طريقة، والسجل بلا إحداثيات |

> **السجل رسمي؛ أما الإحداثيات فأفضل ما أمكن.** الأسماء والنوع والولاية من وزارة
> الصحة. لا تنشر الوزارة إحداثيات، فيستنتجها GeoAlgeria (انظر *المصدر والمنهجية*).
> تتغيّر الأعداد مع تحديثات الوزارة وOpenStreetMap وWikidata.

## الصيغ

تتضمّن حزمة npm ملف **JSON** (قابل للاستيراد مباشرة):

```js
import sante from "@geoalgeria/sante/data/sante.json" with { type: "json" };
// أو عبر CDN، دون تثبيت:
// https://cdn.jsdelivr.net/npm/@geoalgeria/sante/data/sante.json
```

المُحمِّلات وبنية السجلات **مُوثَّقة الأنواع** بالكامل: تعريفات TypeScript مرفقة في الحزمة:

```ts
import sante, { type HealthEstablishment } from "@geoalgeria/sante";
const all: HealthEstablishment[] = sante.sante();
```

ملفّا **CSV وGeoJSON** موجودان في المستودع ضمن [`data/`](data) ومُرفقان في كل
[إصدار على GitHub](https://github.com/yasserstudio/geoalgeria/releases):

```
data/
  sante.json              # 659 سجلًّا: 657 مؤسسة + موقعان (مصفوفة)
  metadata.json           # المصادر، الأعداد، التغطية، updated
  retired-ids.json        # معرّفات محجوزة إلى الأبد، وإلى أين انتقلت بياناتها
  csv/sante.csv           # المستودع + الإصدار (ليس في حزمة npm)
  geojson/sante.geojson   # معالم نقطية (السجلات ذات الإحداثيات)
```

## بنية السجل

```json
{
  "id": "01-ehs-02",
  "name": "Etablissement Hospitalier Spécialisé Psychiatrie Adrar",
  "name_fr": "Etablissement Hospitalier Spécialisé Psychiatrie Adrar",
  "name_ar": "المؤسسة الاستشفائية المتخصصة في الأمراض العقلية أدرار",
  "wilaya_code": "01",
  "commune_code": "0101",
  "commune": "Adrar",
  "commune_ar": "أدرار",
  "commune_ar_source": "derived",
  "lat": 27.875834,
  "lng": -0.307533,
  "geo_precision": "exact",
  "geo_method": "osm_point",
  "source": "msp",
  "refs": {
    "osm": "way/432370657",
    "msp": "3588"
  },
  "type": "ehs",
  "type_label_fr": "Établissement Hospitalier Spécialisé",
  "type_label_ar": "المؤسسة الاستشفائية المتخصصة",
  "type_label_ar_source": "translation",
  "type_label_en": "Specialised Hospital Establishment",
  "type_label_en_source": "translation",
  "sector": "public",
  "slug": "etablissement-hospitalier-specialise-psychiatrie-adrar"
}
```

`id` مفتاح ثابت `{wilaya_code}-{type}-{seq}` يولّده GeoAlgeria (لا تنشر الوزارة
رمزًا)، قيمة مبهمة، فريدة ضمن `sante.json`. `name` هو الاسم الفرنسي إن وُجد،
وإلا العربي. يُشتقّ `type` من العنوان، و`wilaya_code` من وسم الوزارة. `sector`
يساوي `"public"` لكامل سجل الوزارة، وهو لا يضم أي مؤسسة خاصة؛ أما المرافق
الخاصة التي يرسمها OpenStreetMap فتوجد في
[`@geoalgeria/cliniques`](https://www.npmjs.com/package/@geoalgeria/cliniques).
يساوي `source` القيمة `"msp"` (سجل وزارة الصحة) في كل مؤسسة؛ يحمل `refs`
معرّفات المصادر المساهِمة: `msp` في كل مؤسسة، إضافة إلى `msp_twin` عندما ينشر السجل
المؤسسة نفسها مرة ثانية باللغة الأخرى، و`msp_repeat` عندما يُدخلها مرة ثانية
باللغة نفسها، وإضافة إلى `osm` أو `wikidata` عند
رفع الإحداثية إلى نقطة دقيقة. تكون `geo_precision` إما `"exact"` أو
`"approximate"` أو `null`؛ ويبيّن `geo_method` كيفية الحصول على الإحداثية
(`osm_point`، أو `wikidata_point`، أو `commune_centroid`، أو `owner_verified`،
أو `null`). تكون
`lat`/`lng`/`geo_precision`/`geo_method` كلّها `null` معًا للسجلات الـ70 التي
تعذّر ربط بلديتها. `commune_ar` هو الاسم العربي للبلدية المربوطة، وهو موجود في السجلات الـ589 التي لها `commune_code`، وقيمة `commune_ar_source` فيها كلها `"derived"`. يحمل كل سجل تسمية نوعه بالفرنسية (`type_label_fr`) والعربية (`type_label_ar`) والإنجليزية (`type_label_en`). التسميتان العربية والإنجليزية ترجمتان مراجَعتان منّا، موسومتان `"translation"` في `type_label_ar_source` و`type_label_en_source` في السجلات الـ659 كلها.

**التصحيحات المراجَعة.** يحمل 77 سجلًّا `review_status: "corrected"`، مع `reviewed_at` و`reviewed_by` و`review_evidence` (رابط الدليل العمومي). منها 66 مستشفى عموميًا ومؤسسة صحية (EPH وCHU وEPSP) انتقلت من مركز ثقل بلدية إلى عنصرها الخاص في OpenStreetMap (`geo_precision` بقيمة `"exact"` و`geo_method` بقيمة `"osm_point"`)؛ و11 وُضعت يدويًا (`geo_method` بقيمة `"owner_verified"`). يستند كل منها إلى عنصر مفتوح واحد واضح الهوية ويُحتسب مصدرًا واحدًا لا اثنين (ADR 0001). لا تنتقل EPSP إلا إذا كان عنصر OpenStreetMap مسمّى بوصفه تلك المؤسسة، ولا تنتقل أبدًا إلى إحدى عياداتها المتعددة الخدمات. السجل هو [`quality/overrides/sante.json`](https://github.com/yasserstudio/geoalgeria/blob/main/quality/overrides/sante.json).

**المواقع.** يَسرد السجل المؤسسة مرة واحدة، لكن بعضها يعمل في عدة مبانٍ. حيث
تسمّيها قائمة مراجَعة (بذرة المواقع)، يقع سجل المؤسسة على أحد مواقعها، ويصبح كل
موقع آخر سجلًّا مستقلًّا يحمل `site_of` فيه `id` المؤسسة. لسجل الموقع
`source: "osm"` و`refs.osm`، ولا يحمل `refs.msp` ولا `slug`؛ ينسخ ولاية المؤسسة
وبلديتها ونوعها وقطاعها، ويأخذ اسمه من OpenStreetMap. نقطة كل موقع عنصر من
OpenStreetMap أكّده مالك المشروع على الخريطة ضمن 500 م. اليوم مؤسسة واحدة لها
مواقع: المركز الاستشفائي الجامعي لبجاية (`06-chu-01`، خليل عمران) مع
`06-chu-01-s2` (فرانز فانون) و`06-chu-01-s3` (مصلحة الولادة في تارقة أوزمور).
لعدّ المؤسسات، تجاوز السجلات التي تحمل `site_of`؛ ويعطي `metadata.sites` عددها.

```json
{
  "id": "06-chu-01-s2",
  "name": "Hôpital Frantz Fanon",
  "name_fr": "Hôpital Frantz Fanon",
  "name_ar": "مستشفى فرانز فانون",
  "wilaya_code": "06",
  "commune_code": "0601",
  "commune": "Bejaia",
  "commune_ar": "بجاية",
  "commune_ar_source": "derived",
  "lat": 36.756421,
  "lng": 5.083552,
  "geo_precision": "exact",
  "geo_method": "osm_point",
  "source": "osm",
  "refs": { "osm": "way/156238581" },
  "type": "chu",
  "type_label_fr": "Centre Hospitalo-Universitaire",
  "type_label_ar": "المركز الاستشفائي الجامعي",
  "type_label_ar_source": "translation",
  "type_label_en": "University Hospital Centre",
  "type_label_en_source": "translation",
  "sector": "public",
  "site_of": "06-chu-01"
}
```

> **الإحداثيات والبلدية مُستنتَجة وليست من الوزارة.** تَسرد وزارة الصحة الأسماء
> والنوع والولاية فقط. يربط GeoAlgeria موقع كل مؤسسة ببلدية من مجموعة
> [`geoalgeria`](https://www.npmjs.com/package/geoalgeria) ضمن ولايتها
> (`commune` و`commune_code` ومركز ثقل)، ثم يرفع الإحداثية إلى نقطة دقيقة عندما
> يوجد مستشفى أو عيادة في OpenStreetMap أو Wikidata ضمن البلدية نفسها. الولاية
> دقيقة؛ أما البلدية والإحداثيات فتقريبية.

## تحتاج التقسيمات الإدارية أيضًا؟

للولايات والدوائر والبلديات، استخدم الحزمة الرئيسية
**[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)**: بها تحوّل
`commune_code` لمؤسسةٍ ما إلى مضلّع أو مركز ثقل. استخدم `@geoalgeria/sante` عندما
تحتاج المؤسسات الصحية *فقط*.

**الأسماء بالفرنسية والإنجليزية.** 30 مؤسسة يسمّيها السجل بالعربية فقط تحمل ترجمتنا المراجعة في `name_fr` و`name_en`، موسومة `"translation"` في `name_fr_source` و`name_en_source` (ADR 0007). الاسم بلا وسم هو اسم السجل نفسه. يحتوي CSV على الأعمدة `name_fr_source` و`name_en` و`name_en_source`، فاقرأ أعمدة CSV بأسمائها لا بمواضعها.

## المصدر والمنهجية

شغّل `npm run fetch` لإعادة توليد المخرجات. يقوم السكربت بـ:

1. سحب سجل مؤسسات **وزارة الصحة** من واجهة WordPress REST في `sante.gov.dz`
   (`healthinstitution`)، بالفرنسية والعربية، كلٌّ موسوم بولايته؛
2. اشتقاق **النوع** من كل عنوان و**مزاوجة** البطاقتين الفرنسية والعربية في سجلٍ
   ثنائي اللغة. تمرّ المزاوجة بالموقع، ثم ببلدية مشتركة بلا التباس، ثم بعادة
   السجل في نشر البطاقتين تحت معرّفَين متتاليَين. وهذه الخطوة الأخيرة تحتاج أكثر
   من التجاور، إذ إنّ 42.9% فقط من البطاقات الفرنسية لها بطاقة عربية عند id+1:
   يجب أن يتوافق الاسمان كذلك على هيكل صامت، وهو ما تشترك فيه فعلًا الكتابتان
   الفرنسية والعربية لاسم واحد، ويبقى المرشَّح الملتبس سجلَّين بدل التخمين.
   ولا يبلغ التجاور أكثر من معرّفَين، فأربعة أزواج في ثلاث مدن، أدخل السجل
   نصفيها بفارق 4 و10 و14 و1284 معرّفًا، تُزاوج يدويًا في جدول صريح. وتسجّل كل
   سطر ما تغطّيه أدلّته، والمستويان ليسا الدعوى نفسها: في زوجين منها يسمّي مصدرٌ
   **ليس** هو السجل (عنصر OpenStreetMap أو عنصر Wikidata) المؤسسة
   **بالكتابتين**، فيقرّر الزوج بنفسه؛ وفي الزوجين الآخرين لا يؤكّد ذلك المصدر
   إلا **النصف الفرنسي**، ويستند النصف العربي إلى أنّ العنوانين ترجمتان دقيقتان
   لبعضهما وأنّ الزوج هو المرشَّح الوحيد الباقي في مجموعة ولايته ونوعه. وأربع
   حالات أخرى عُرضت على الجدول تبقى سجلَّين لغياب أي مصدر، وهي مدرجة إلى جانب
   الأزواج مع بيان ما ينقصها. وتُكتب كل قرار، بما في ذلك كل رفض وسببه، في
   [`quality/sante-twin-recovery.json`](https://github.com/yasserstudio/geoalgeria/blob/main/quality/sante-twin-recovery.json).
   ويذكر السجل البطاقتين: `refs.msp` بطاقته الأساسية (الفرنسية) و`refs.msp_twin`
   البطاقة العربية، فيؤدي المعرّفان كلاهما إليه؛
3. دمج **البطاقات المكرّرة** في السجل: 7 مؤسسات أُدخلت مرة ثانية باللغة التي
   كانت تحملها أصلًا، وهو ما لا تراه الخطوة 2 أبدًا لأنها تزاوج بطاقة فرنسية
   ببطاقة عربية فقط. يجب أن يصل العنوان كاملًا إلى مفتاح
   [`@geoalgeria/normalize`](https://www.npmjs.com/package/@geoalgeria/normalize)
   نفسه، فالاسم الذي كتبه السجل بصيغة أخرى يبقى سجلَّين: مستشفيا سكيكدة
   ومستشفيا ورقلة مؤسستان لا مؤسسة واحدة أُدخلت مرتين. يُكتب كل قرار وكل زوج
   بقي منفصلًا في
   [`quality/sante-repeat-posts.json`](https://github.com/yasserstudio/geoalgeria/blob/main/quality/sante-repeat-posts.json)،
   ويذكر السجل الناتج في `refs.msp_repeat` البطاقة التي دُمجت فيه؛
4. ربط **الموقع ببلدية** من مجموعة `geoalgeria` ضمن ولايته (`commune` و
   `commune_code` ومركز ثقل)؛
5. استعلام **Wikidata** (SPARQL، المستشفيات) و**OpenStreetMap** (Overpass،
   `amenity=hospital`/`clinic`، `healthcare=*`) و**رفع** الإحداثية إلى نقطة دقيقة
   عند وجود واحدة ضمن البلدية؛
6. تطبيق **بذرة المواقع** المراجَعة
   ([`scripts/seeds/sites.json`](scripts/seeds/sites.json)): المؤسسة التي تعمل في
   عدة مبانٍ توضع على أحد مواقعها، ويصبح كل موقع آخر سجلًّا يحمل `site_of`. يعيد
   البناء قياس كل تأكيد من المالك ويرفض ما يتجاوز 500 م. يعيد
   `npm run fetch -- --committed` تطبيق البذرة على السجلات المحفوظة دون اتصال.

تُحفظ عمليات السحب الخام ضمن
[`research/sante/`](https://github.com/yasserstudio/geoalgeria/tree/main/research/sante).

## الترخيص والإسناد

**شيفرة** الحزمة بترخيص [MIT](LICENSE). أما **البيانات** فمرخّصة بموجب
**[ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)** في مجملها، لأن قاعدة البيانات
مشتقّة من OpenStreetMap. أجزاؤها:

- سجل **وزارة الصحة** (الأسماء والنوع والولاية) قائمة عمومية واقعية كما تنشرها الوزارة. لا تذكر
  الوزارة أي رخصة مفتوحة، ولذلك تشمل ODbL هذا التجميع لا سجلات الوزارة نفسها. اذكر وزارة الصحة
  كمصدر.
- **الإحداثيات** مُستنتَجة من **OpenStreetMap** (**© مساهمو OpenStreetMap**، بترخيص
  **[ODbL 1.0](https://www.openstreetmap.org/copyright)**) ومن **Wikidata** (**CC0**، ملك
  عام). عند استخدامك أو إعادة نشرك لهذه البيانات يجب **إسناد الفضل لمساهمي OpenStreetMap**
  وإبقاء القواعد المُشتقّة تحت ترخيصٍ متوافق.

تحقّق من المصادر الرسمية للمعلومات الموثوقة.

[توثيق API والحقول →](https://geoalgeria.com/data/docs/sante) · [تصفّح كل الحزم →](https://geoalgeria.com/data)

---

من إنجاز [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

المشروع مجاني ويبقى كذلك، والاستوديو نفسه ينجز لعملائه خرائط ومواقع ويب وتطبيقات هاتف وبيانات مفتوحة.

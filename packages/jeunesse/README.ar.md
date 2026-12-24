[English](README.md) | [Français](README.fr.md) | **العربية**

<div align="center">

# @geoalgeria/jeunesse

**جميع مؤسسات الشباب في الجزائر، كبيانات قابلة للتثبيت.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/jeunesse)](https://www.npmjs.com/package/@geoalgeria/jeunesse)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/jeunesse)](https://www.npmjs.com/package/@geoalgeria/jeunesse)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

2,334 مؤسسة شباب عبر الجزائر، **دور الشباب**، المركبات الرياضية الجوارية،
القاعات متعددة الاستعمالات، نزل الشباب، مراكز العلوم والمراكز الثقافية، مخيمات الشباب والمزيد، لكل
مؤسسة اسمها، **نوعها**، عنوانها، قدرتها الاستيعابية، حالتها التشغيلية، إمكانية الوصول للأشخاص ذوي الإعاقة (PMR)،
المساحات المبنية والأرضية، البلدية / الدائرة / الولاية، والإحداثيات الجغرافية. المصدر: **نظام المعلومات الجغرافية لوزارة الشباب والرياضة (sig.mjs.gov.dz)**، نفس
النظام الرسمي خلف الحزمة الشقيقة [`@geoalgeria/sports`](https://www.npmjs.com/package/@geoalgeria/sports).
متوفر بصيغ JSON وCSV وGeoJSON. جزء من
[GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/jeunesse
```

```js
import jeunesse from "@geoalgeria/jeunesse";

const all = jeunesse.institutions();                 // 2,334
const inAlgiers = jeunesse.institutionsByWilaya(16);  // مؤسسات الولاية 16
const houses = jeunesse.institutionsByType("MJ");     // جميع دور الشباب

// كل سجل يحتوي على lat/lng: ترتيب حسب المسافة، عرض على خريطة، أو إيجاد أقرب مؤسسة بأسطر قليلة.
```

## ما يمكنك بناؤه

- **البحث عن أقرب مركز شباب**: إحداثيات على كل سجل، جاهزة للترتيب حسب المسافة.
- **تطبيقات مدنية وشبابية**: عرض دور الشباب والمركبات الرياضية والمراكز الثقافية حسب الولاية على الخريطة، مرشحة حسب الطاقة الاستيعابية أو حالة التشغيل.
- **خرائط**: طبقة نقاط GeoJSON جاهزة للاستخدام لكامل شبكة مؤسسات الشباب.
- **البحث والتخطيط**: كثافة المؤسسات حسب النوع والولاية، تحليل الطاقة الاستيعابية، عمليات تدقيق إمكانية الوصول (PMR) وحالة التشغيل.

## المحتوى

| النوع | الرمز | العدد |
| --- | --- | --- |
| دار الشباب | `MJ` | 960 |
| مركب رياضي جواري | `CSP` | 694 |
| قاعة متعددة الاستعمالات | `SPA` | 295 |
| نزل الشباب | `AJ` | 241 |
| مخيم الشباب | `CJ` | 54 |
| مركز الترفيه العلمي | `CLS` | 46 |
| بيت الشباب | `FJ` | 22 |
| مركز ثقافي | `CC` | 19 |
| وحدة استقبال | `BA` | 3 |
| **المجموع** | | **2,334** |

تغطي **69 ولاية**، وكل مؤسسة مُحددة جغرافيًا. `wilaya_code` مرتبط بنموذج الولايات في
[`geoalgeria`](https://www.npmjs.com/package/geoalgeria).

**حالة الأحرف.** تُكتب أسماء المؤسسات وعناوينها بالحروف اللاتينية بحالة أحرف
عادية ("Auberge de Jeunes 19 Mars")، وتبقى المختصرات مثل AJ أو ODEJ بأحرف كبيرة،
وتبقى الأسماء العربية كما هي.

## الصيغ

حزمة npm توفر ملف **JSON** (قابل للاستيراد مباشرة):

```js
import institutions from "@geoalgeria/jeunesse/data/institutions.json" with { type: "json" };
// أو عبر CDN، بدون تثبيت:
// https://cdn.jsdelivr.net/npm/@geoalgeria/jeunesse/data/institutions.json
```

أدوات التحميل وأشكال السجلات **مُعرَّفة الأنواع** بالكامل، وتعريفات TypeScript مضمّنة في الحزمة:

```ts
import jeunesse, { type Institution } from "@geoalgeria/jeunesse";
const all: Institution[] = jeunesse.institutions();
```

تتضمن حزمة npm ملفات **CSV وGeoJSON** ضمن [`data/`](data). لتنزيلها دون npm، خذ ملف zip من آخر
[إصدار على GitHub](https://github.com/yasserstudio/geoalgeria/releases) غيّر هذه الحزمة:

```
data/
  institutions.json            # 2,334 مؤسسة (مصفوفة)
  metadata.json                # المصادر، الأعداد، by_type، license، updated
  csv/institutions.csv         # المستودع + حزمة الإصدار (غير مضمّن في tarball npm)
  geojson/institutions.geojson # معالم نقطية (جميعها مُحددة جغرافيًا)
```

## شكل السجل

```json
{
  "id": "00001",
  "name": "Auberge de jeunes El amir Abdelkader, Sbaa",
  "name_ar": null,
  "wilaya_code": "01",
  "commune_code": "0126",
  "commune": "SEBAA",
  "commune_ar": "السبع",
  "commune_ar_source": "derived",
  "lat": 28.2186,
  "lng": -0.173,
  "geo_precision": "exact",
  "geo_method": "sig_mjs",
  "source": "mjs",
  "type": "AJ",
  "type_label_fr": "Auberge de jeunes",
  "type_label_ar": "نزل الشباب",
  "type_label_ar_source": "translation",
  "type_label_en": "Youth hostel",
  "type_label_en_source": "translation",
  "daira": "TSABIT",
  "address": "sabaa, tsabit, adrar",
  "capacity": 50,
  "year": 2012,
  "operational": true,
  "pmr": true,
  "surface_built_m2": 3600,
  "surface_land_m2": 3600
}
```

`id` سلسلة نصية غير قابلة للتفسير مكونة من تسلسل مكمّل بأصفار، فريدة داخل
`institutions.json`، فلا تحلّلها. يُنشر النظام الأسماء **بالفرنسية** ؛ `name_ar` هو الاسم
العربي **المُتمّم** من خريطة الوزارة العمومية التاريخية من خلال المطابقة الجغرافية الأقرب
(≤ 200 م، مع التحقّق من النوع حتى لا يُنسب اسم مبنى مجاور)، وهو موجود على ~59% من السجلات،
`null` حيث لا توجد مطابقة موثوقة (كما في المثال أعلاه). `name` هو `null` في 124 سجلًا
(نحو 5%): يترك المصدر معظمها فارغًا، ويُستبدل اسم زائف مثل "/" بـ `null`؛ `commune` و`daira` بالفرنسية (أحرف كبيرة، كما مُنشرة)، أو `null` في 21 و3 سجلات يكون مرجعها في نظام المعلومات الجغرافية فارغًا؛ يحمل
`commune_code` رمز البلدية في 2,235 سجلاً: 129 تتطابق فيها التسمية الحالية أو السابقة (الجريدة الرسمية)
أو الرسمية للديوان الوطني للإحصائيات لسنة 2021 مع النقطة، و14 تصحيحًا مُراجَعًا، و2,092 سجلاً آخر يدلّ فيها
اسم البلدية على بلدية واحدة فقط في الولاية (مع قبول فرق إملائي صغير) وتقع النقطة داخل حدود تلك البلدية.
ويبقى `null` في الـ 99 الباقية: 18 بلا اسم بلدية، والبقية لا يطابق اسمها أي بلدية أو تقع نقطتها خارج
البلدية التي تسمّيها (مُدرجة مع السبب في `quality/commune-by-name-review.json` في المستودع). `commune_ar`
هو الاسم العربي لتلك البلدية في بلدياتنا (`commune_ar_source: "derived"`).
يحمل الحقل `refs.mjs` المعرّف الفريد (UUID) الخاص بكل سجل في نظام المعلومات الجغرافية للوزارة
(`properties.id` في طبقة `etablissements_de_jeunes`) على كل مؤسسة منذ تحديث 2026-10-27، ويُنقل
`id` عليه، فتحتفظ المؤسسة بمعرّفها إذا غيّرت الوزارة اسمها أو عنوانها أو موقعها. يحمل ملف CSV
الحقل `refs` كعمود JSON بعد `source`. للحصول على قائمة كاملة بتقسيمات الولايات والبلديات، اربط `wilaya_code`
بمجموعة بيانات [`geoalgeria`](https://www.npmjs.com/package/geoalgeria). `wilaya_code` مُكمَّل
بصفر على خانتين ويتبع نموذج الولايات الـ69 الحالي. وعندما يختلف عن قيمة الوزارة السابقة
للإصلاح، يحتفظ `source_wilaya_code` بقيمة المصدر. قيمة `geo_precision` هي `"exact"` لـ 2,244 سجلا و`"approximate"` لـ 90 سجلا
(نقطة نظام المعلومات الجغرافية إما خشنة جدا أو مشتركة مع مؤسسة أخرى لتُعتبر نقطة خاصة
بالمنشأة)؛ جميع السجلات مُحددة جغرافيًا، لذا لا تظهر `null` هنا.

`address` هو `null` في 641 سجلًا. 596 منها لم يذكر سوى بلدية المؤسسة نفسها، وهذا ما يقوله `commune` أصلًا، فحُذف العنوان.
تسمّي `type_label_fr` و`type_label_ar` و`type_label_en` النوع بثلاث لغات؛ والتسميتان العربية والإنجليزية ترجمتنا المراجَعة، موسومتان `"translation"` في `type_label_ar_source` و`type_label_en_source` (ADR 0007). ويحمل 18 سجلًا حقول المراجعة الاختيارية `review_status` (`"corrected"`) و`reviewed_at` و`reviewed_by` و`review_evidence` (قائمة روابط): 14 تصحيحًا لبلدية أو ولاية، و4 أسماء زائفة استُبدلت بـ `null`. ولملف CSV الأعمدة الأربعة نفسها، فارغة في بقية السجلات.

## البنية التحتية الرياضية أيضًا؟

للملاعب والحمامات الشباب والمسارات والملاعب والمزيد من مؤسسات الرياضة **الرياضية** في الجزائر (من نفس نظام المعلومات الجغرافية لوزارة الشباب والرياضة)،
راجع الحزمة الشقيقة
**[`@geoalgeria/sports`](https://www.npmjs.com/package/@geoalgeria/sports)**. استخدم
`@geoalgeria/jeunesse` لمؤسسات الشباب؛ استخدم `@geoalgeria/sports` لالبنية التحتية الرياضية.

## هل تحتاج التقسيم الإداري أيضًا؟

إذا كنت بحاجة أيضًا إلى الولايات والدوائر والبلديات للربط، استخدم الحزمة الرئيسية
**[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)**: فهي توفر مجموعة بيانات
التقسيم الإداري الكاملة التي يرتبط بها `wilaya_code` هنا.

الأسماء بالفرنسية والإنجليزية. يحمل 64 سجلًا اسمه بالعربية فقط ترجمتنا المراجعة في `name_fr` و`name_en`، موسومة `"translation"` في `name_fr_source` و`name_en_source` (ADR 0007). و`name` غير الموسوم هو اسم المصدر نفسه. يضيف ملف CSV الأعمدة `name_fr` و`name_fr_source` و`name_en` و`name_en_source`، فاقرأ أعمدته بالاسم لا بالموضع.

## المصدر

البيانات مصدرها **وزارة الشباب والرياضة**، عبر نظام المعلومات الجغرافية العمومي
(<https://sig.mjs.gov.dz/dashboard/viewer>). نفّذ `npm run fetch` لإعادة توليد
جميع المخرجات من النظام الحي؛ عملية البناء تحل كل اسم ولاية بالفرنسية إلى رمز الولاية الرسمي،
وتُصلح السجلات ذات الإحداثيات المعكوسة، وتتمّم الأسماء العربية من الخريطة التاريخية، وتحذف السجلات القليلة
ذات الإحداثيات الوهمية/خارج الحدود. تفشل العملية بوضوح إذا انهار عدد المؤسسات أو ظهر نوع معروف.

## الترخيص والإسناد

الكود مرخّص بموجب [MIT](LICENSE). البيانات الأساسية قائمة عمومية واقعية كما تنشرها **وزارة
الشباب والرياضة**. لا تدّعي GeoAlgeria أي حقوق على هذه الوقائع. أعد استعمالها مع ذكر وزارة
الشباب والرياضة كمصدر وذكر [GeoAlgeria](https://geoalgeria.com) للتجميع. لا تذكر الوزارة أي
رخصة مفتوحة، ولذلك لا تُمنح أي رخصة هنا. تحقق من الوزارة للحصول على معلومات رسمية ومحدّثة.

[توثيق API ومرجع الحقول →](https://geoalgeria.com/data/docs/jeunesse) · [تصفح جميع الحزم →](https://geoalgeria.com/data)

---

من إنجاز [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

المشروع مجاني ويبقى كذلك، والاستوديو نفسه ينجز لعملائه خرائط ومواقع ويب وتطبيقات هاتف وبيانات مفتوحة.

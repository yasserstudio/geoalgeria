[English](README.md) | [Français](README.fr.md) | **العربية**

<div align="center">

# @geoalgeria/sports

**كل المنشآت الرياضية في الجزائر، كبيانات قابلة للتثبيت.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/sports)](https://www.npmjs.com/package/@geoalgeria/sports)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/sports)](https://www.npmjs.com/package/@geoalgeria/sports)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

5,229 منشأة رياضية عبر الجزائر: **ملاعب جوارية**، ملاعب كرة قدم، مسابح، قاعات
متخصصة، مضامير ألعاب القوى، ملاعب تنس، مراكز فروسية، قواعد بحرية وغيرها، كل منشأة
تتضمن الاسم، **نوع** المنشأة، العنوان، البلدية / الدائرة / الولاية، السعة، حالة
التشغيل، إمكانية الوصول لذوي الاحتياجات الخاصة، المساحة المبنية والأرضية، سنة
الاستلام والإحداثيات الجغرافية. المصدر: **نظام المعلومات الجغرافية لوزارة الشباب
والرياضة (sig.mjs.gov.dz)**. متوفر بصيغ JSON وCSV وGeoJSON. جزء من
[GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/sports
```

```js
import sports from "@geoalgeria/sports";

const الكل = sports.facilities();                    // 5,229
const فيوهران = sports.facilitiesByWilaya(31);       // منشآت ولاية 31
const المسابح = sports.facilitiesByType("P25");      // كل مسابح 25 م
```

## ماذا يمكنك بناؤه

- **البحث عن أقرب مسبح / ملعب**: إحداثيات على كل سجل، جاهزة للترتيب حسب المسافة.
- **تطبيقات رياضية ومدنية**: خرائط الملاعب والمسابح والقاعات حسب الولاية والنوع والحالة.
- **خرائط**: طبقة GeoJSON نقطية جاهزة لشبكة المنشآت الرياضية بأكملها.
- **البحث والتخطيط**: كثافة المنشآت حسب النوع، تحليل السعة، تدقيق حالة التشغيل.

## المحتوى

| النوع | الرمز | العدد |
| --- | --- | --- |
| ملعب رياضي جواري | `TSP` | 3,291 |
| ساحة لعب كرة قدم | `AJF` | 436 |
| قاعة OMS | `SOMS` | 340 |
| قاعة متخصصة | `SS` | 203 |
| مسبح 25 م | `P25` | 159 |
| حوض سباحة | `BN` | 157 |
| مسبح جواري | `PP` | 117 |
| ملعب كرة قدم | `TF` | 87 |
| ملعب كرة قدم (ستاد) | `SF` | 81 |
| ملعب OMS | `STOMS` | 77 |
| مضمار ألعاب القوى | `PA` | 56 |
| ملعب بيتانك | `BL` | 42 |
| ساحة ألعاب ترفيهية | `AJL` | 34 |
| ملعب تنس | `CT` | 33 |
| وحدة إيواء وعلاج واسترجاع | `UHR` | 27 |
| مسبح 50 م | `P50` | 23 |
| ملعب ألعاب القوى (ستاد) | `SA` | 15 |
| مركز فروسية | `CE` | 12 |
| قاعدة بحرية | `BNA` | 8 |
| مركب رياضي | `CXS` | 8 |
| ملعب ريبليك | `TR` | 7 |
| ميدان رماية | `CDT` | 5 |
| مركز تجمع وتحضير | `CRP` | 4 |
| مدرسة المواهب الشابة | `EJT` | 2 |
| ملعب كبير | `GS` | 2 |
| مركز تكوين جهوي | `CFR` | 1 |
| مؤسسة للتربية البدنية والرياضية | `EPS` | 1 |
| مسار ألعاب القوى | `PCA` | 1 |
| **المجموع** | | **5,229** |

تغطية **69 ولاية**، كل منشأة بإحداثيات جغرافية: 5,101 منها بنقطة `exact`، و128
المتبقية `approximate`. `wilaya_code` مرتبط بنموذج الولايات في
[`geoalgeria`](https://www.npmjs.com/package/geoalgeria).

**حالة الأحرف.** تُكتب أسماء المنشآت وعناوينها بالحروف اللاتينية بحالة أحرف
عادية ("Ain Sidi Ali")، وتبقى المختصرات مثل APC أو OPOW بأحرف كبيرة، ويبقى
النص العربي كما تكتبه الوزارة.

## الصيغ

تضم حزمة npm ملفات **JSON** (قابلة للاستيراد مباشرة):

```js
import facilities from "@geoalgeria/sports/data/facilities.json" with { type: "json" };
// أو عبر CDN دون تثبيت
// https://cdn.jsdelivr.net/npm/@geoalgeria/sports/data/facilities.json
```

المحمِّلات وأشكال السجلات **مكتوبة الأنواع** بالكامل، وتعريفات TypeScript تأتي مع الحزمة:

```ts
import sports, { type Facility } from "@geoalgeria/sports";
const الكل: Facility[] = sports.facilities();
```

تتضمن حزمة npm ملفات **CSV وGeoJSON** ضمن [`data/`](data). لتنزيلها دون npm، خذ ملف zip من آخر
[إصدار على GitHub](https://github.com/yasserstudio/geoalgeria/releases) غيّر هذه الحزمة:

```
data/
  facilities.json            # 5,229 منشأة (مصفوفة)
  metadata.json              # المصادر، الأعداد، by_type، updated
  csv/facilities.csv         # المستودع وإصدار GitHub (ليس في أرشيف npm)
  geojson/facilities.geojson # عناصر Point (كل 5,229 منشأة محددة المواقع)
```

## شكل السجل

```json
{
  "id": "00006",
  "name": "Bassin de natation T'sabit",
  "wilaya_code": "01",
  "commune_code": "0108",
  "commune": "TSABIT",
  "commune_ar": "تسابيت",
  "commune_ar_source": "derived",
  "lat": 28.3057,
  "lng": -0.2446,
  "geo_precision": "exact",
  "geo_method": "sig_mjs",
  "source": "mjs",
  "refs": { "mjs": "379177ee-6904-423b-95c8-6e8e388adbce" },
  "type": "BN",
  "type_label_fr": "Bassin de natation",
  "type_label_ar": "حوض سباحة",
  "type_label_ar_source": "translation",
  "type_label_en": "Swimming pool",
  "type_label_en_source": "translation",
  "daira": "TSABIT",
  "address": "Tsabit. Adrar",
  "capacity": 80,
  "year": 2005,
  "operational": false,
  "pmr": false,
  "surface_built_m2": 504,
  "surface_land_m2": 504
}
```

الأسماء والبلديات والدوائر بالفرنسية (كما ينشرها نظام المعلومات الجغرافية للوزارة).
قيمة `name` هي `null` في 1,649 منشأة تُدرجها الوزارة بلا اسم (ويبقى `type_label_fr` يحدد نوعها).
ست منشآت تحمل في `name` اسمًا عربيًا من الوزارة؛ وفي هذه الست يحمل `name_fr` و`name_en`
ترجمتنا المراجعة بالفرنسية والإنجليزية، موسومة `"translation"` في `name_fr_source` و`name_en_source`
(ADR 0007). الاسم بلا وسم هو اسم الوزارة نفسها. قيمة `address` هي `null` في 1,662 منشأة، منها كل منشأة
لم يذكر عنوانها في الوزارة سوى بلديتها هي. يُكتب `wilaya_code` من رقمين؛ ويُملأ `commune_code`
في 5,049 منشأة: 270 يتفق فيها اسم البلدية الدقيق (الحالي أو القديم في الجريدة الرسمية أو الرسمي في ONS 2021)
مع النقطة، و14 تصحيحًا مراجَعًا، و4,765 يدل فيها الاسم على بلدية واحدة في الولاية (مع فرق إملائي بسيط)
وتقع النقطة داخل حدود تلك البلدية. تبقى 180 منشأة بقيمة `null`: لا يطابق اسمها أي بلدية،
أو تقع نقطتها خارج البلدية المذكورة (القائمة مع السبب في `quality/commune-by-name-review.json` في المستودع).
`commune_ar` هو الاسم العربي للبلدية حسب الرمز، في كل السجلات الـ 5,049 التي لها `commune_code` (`commune_ar_source: "derived"`).
`type_label_ar` و`type_label_en` ترجمتنا لنوع المنشأة (`_source: "translation"`)، من `translations/sports.json` في المستودع. تأخذ السجلات المسوَّاة الولاية الحالية وتحتفظ بقيمة الوزارة المختلفة في `source_wilaya_code` (271 سجلًا؛ مثلًا المنشأة `02802` في العوينات تنتقل من الولاية 26 إلى 67).
`geo_precision` هو `"exact"` أو `"approximate"` (كل منشأة محددة الموقع، فلا يكون `null` هنا أبدًا)؛ و`geo_method` هو دائمًا `"sig_mjs"`. `source` هو `"mjs"`، مفتاح في `metadata.sources[]` (انظر *المصدر* أدناه لعنوان نظام المعلومات الجغرافية المباشر). للحصول على أسماء الولايات والبلديات بالعربية، اربط `wilaya_code` بمجموعة بيانات [`geoalgeria`](https://www.npmjs.com/package/geoalgeria).

## المعرّفات ومعرّف SIG

يحمل الحقل `refs.mjs` المعرّف الفريد (UUID) الخاص بكل سجل في نظام المعلومات الجغرافية للوزارة
(`properties.id` في طبقة `infrastructures_sportives`)، وهو موجود في كل منشأة منذ تحديث 27 أكتوبر 2026.
يُنقل `id` من إصدار إلى آخر بواسطته، فتحتفظ المنشأة بمعرّفها إذا غيّرت الوزارة اسمها أو عنوانها أو موقعها.
لا يُعاد استخدام أي معرّف: المعرّفات التي خرجت من الحزمة مدرجة في
[`data/retired-ids.json`](data/retired-ids.json)، مع المعرّف الذي يحمل بيانات السجل حين كان إدخالًا ثانيًا لمنشأة واحدة.
يحجز الملف 192 معرّفًا. خمسة منها لمنشآت تقع داخل موقع للشرطة أو الدرك (`01531` و`01976` و`02154` و`02666` و`03776`):
لا ينشر المشروع أي موقع عسكري أو شرطي، فخرجت من الحزمة دون معرّف بديل.
يتضمن ملف CSV العمود `refs` بصيغة JSON بعد `source`.

## هل تحتاج التقسيمات الإدارية أيضًا؟

إذا كنت تحتاج الولايات والدوائر والبلديات للربط معها، فاستخدم الحزمة الرئيسية
**[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)**: فهي تضم المجموعة الكاملة للولايات التي يشير إليها
`wilaya_code` هنا. استخدم `@geoalgeria/sports` عندما تحتاج بيانات المنشآت الرياضية *فقط*.

## المصدر

البيانات من **وزارة الشباب والرياضة**، عبر نظام المعلومات الجغرافية العمومي
(<https://sig.mjs.gov.dz/dashboard/viewer>). تدير الوزارة خادم GeoServer تتاح طبقة
`infrastructures_sportives` فيه للاستعلام العلني عبر WMS. نفّذ `npm run fetch` لإعادة توليد كل المخرجات
من النظام المباشر. يحوّل البناء أسماء الولايات إلى رموز اعتمادًا على المجموعة الرئيسية،
ويحوّل أنواع المنشآت إلى رموز قصيرة ثابتة، ويتوقف بخطأ إذا انهار عدد المنشآت أو ظهر نوع غير معروف.

تترك طبقة الوزارة كثيرًا من المنشآت بلا اسم. ثلاث منها تحمل اسمًا مُراجَعًا هو اسم المكان المطابق في Overture Maps (الإصدار 2026-11-18.0، رخصة CDLA-Permissive-2.0)، وسبع أخرى تحمل اسم المنشأة الوارد في مطلع عنوانها في طبقة الوزارة، عبر سجل التصحيحات `quality/overrides/sports.json` في المستودع، وتحمل هذه السجلات `review_status` و`reviewed_at` و`reviewed_by` و`review_evidence`. وكان لسجلين آخرين اسم مؤقت ليس اسمًا، وقد أُفرغ. في المجموع يحمل 26 سجلًا `review_status: "corrected"`: هذه القرارات الـ 12 بشأن الأسماء و14 تصحيحًا لموضع البلدية. يضم ملف CSV الأعمدة `name_fr` و`name_fr_source` و`name_en` و`name_en_source`، فاقرأ أعمدة CSV بأسمائها لا بمواضعها.

## الترخيص والإسناد

الكود مرخص [MIT](LICENSE). البيانات الأساسية قائمة عمومية واقعية كما تنشرها **وزارة الشباب
والرياضة**. لا تدّعي GeoAlgeria أي حقوق على هذه الوقائع. أعد استعمالها مع ذكر وزارة الشباب
والرياضة كمصدر وذكر [GeoAlgeria](https://geoalgeria.com) للتجميع. لا تذكر الوزارة أي رخصة
مفتوحة، ولذلك لا تُمنح أي رخصة هنا. بعض أسماء المنشآت من Overture Maps (الإصدار 2026-11-18.0)
برخصة CDLA-Permissive-2.0 (الإسناد: Overture Maps Foundation). تحقق من الوزارة للمعلومات
الرسمية المحدثة.

[توثيق API →](https://geoalgeria.com/data/docs/sports) · [كل الحزم →](https://geoalgeria.com/data)

---

من إنجاز [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

المشروع مجاني ويبقى كذلك، والاستوديو نفسه ينجز لعملائه خرائط ومواقع ويب وتطبيقات هاتف وبيانات مفتوحة.

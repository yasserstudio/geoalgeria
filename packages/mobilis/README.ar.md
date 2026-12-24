[English](README.md) | [Français](README.fr.md) | **العربية**

<div align="center">

# @geoalgeria/mobilis

**شبكة مبيعات موبيليس في الجزائر، كبيانات قابلة للتثبيت.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/mobilis)](https://www.npmjs.com/package/@geoalgeria/mobilis)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/mobilis)](https://www.npmjs.com/package/@geoalgeria/mobilis)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

**164 وكالة تجارية** (*Agence Mobilis*) و**12 180 نقطة بيع معتمدة**
(*points de vente agréés*) لـ**موبيليس** (ATM Mobilis)، المتعامل العمومي
للهاتف النقال في الجزائر. تتضمن الوكالات الاسم والعنوان بالفرنسية والعربية مع
إحداثيات GPS؛ أما نقاط البيع فتتضمن الاسم والعنوان والبلدية. متوفر بصيغ
JSON وCSV وGeoJSON. جزء من
[GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/mobilis
```

```js
import mobilis from "@geoalgeria/mobilis";

const agences = mobilis.agences();   // 164 وكالة موبيليس بإحداثيات جغرافية
const pdv = mobilis.pdv();           // 12 180 نقطة بيع معتمدة
const all = mobilis.all();           // الكل (الوكالات أولاً)

// الوكالات في ولاية (ربط بـ wilaya_code في GeoAlgeria)
const inOran = agences.filter((a) => a.wilaya_code === "31");

// نقاط البيع في بلدية
const inBabEzzouar = pdv.filter((p) => p.commune === "BAB EZZOUAR");
```

## ما يمكنك بناؤه

- **محدد مواقع الوكالات**: إحداثيات لكل وكالة من الـ164، جاهزة للترتيب حسب
  المسافة أو العرض على الخريطة.
- **التغطية حسب البلدية**: نقاط البيع مرتبطة ببلديتها، مما يتيح إحصاء أو
  ترتيب تواجد موبيليس حسب البلدية/الولاية.
- **أدلة ثنائية اللغة**: اسم وعنوان الوكالة بالفرنسية والعربية.

## المحتوى

| مجموعة البيانات | العدد | الإحداثيات | ملاحظات |
| --- | --- | --- | --- |
| الوكالات (*Agence Mobilis*) | **164** | ✅ جميعها 164 | ثنائية اللغة FR/AR، 65/69 ولاية |
| نقاط البيع المعتمدة | **12 180** | ❌ لا توجد | اسم FR + عنوان + بلدية |

> نقاط البيع هي **دليل على مستوى البلدية**: موبيليس لا تنشر أي إحداثيات لها، لا
> في محدد مواقع متاجرها ولا في البيانات التي يعتمد عليها. لرسمها على الخريطة،
> جمّعها حسب مراكز البلديات (ربط `commune_code` مع بلديات
> [`geoalgeria`](https://www.npmjs.com/package/geoalgeria)). ترميز العناوين
> جغرافيًا لا يحدد مواقعها: الخرائط المفتوحة لا تحتوي تقريبًا على أي من عناوين
> هذه الشوارع، والبحث عن أسماء المحلات لا يعثر إلا على عدد قليل من أصل 12 180
> (تم اختبار الأمرين في 2026).

## الصيغ

حزمة npm توفر **JSON** (قابل للاستيراد مباشرة):

```js
import agences from "@geoalgeria/mobilis/data/agences.json" with { type: "json" };
// أو عبر CDN، بدون تثبيت:
// https://cdn.jsdelivr.net/npm/@geoalgeria/mobilis/data/agences.json
```

المحمّلات وهياكل السجلات **مُنمَّطة** بالكامل، وتعريفات TypeScript مضمّنة في الحزمة:

```ts
import mobilis, { type Agence, type Pdv } from "@geoalgeria/mobilis";
const agences: Agence[] = mobilis.agences();
```

تتضمن حزمة npm ملفات **CSV وGeoJSON** ضمن [`data/`](data). لتنزيلها دون npm، خذ ملف zip من آخر
[إصدار على GitHub](https://github.com/yasserstudio/geoalgeria/releases) غيّر هذه الحزمة:

```
data/
  agences.json              # 164 وكالة (مصفوفة)
  pdv.json                  # 12 180 نقطة بيع (مصفوفة)
  metadata.json             # المصدر، العدادات، generated_at
  csv/agences.csv           # المستودع + حزمة الإصدار (ليست في tarball npm)
  csv/pdv.csv
  geojson/agences.geojson   # معالم نقطية (الوكالات فقط)
```

> الوكالات فقط هي المرمّزة جغرافيًا، لذا يوجد `agences.geojson` فقط. نقاط
> البيع لا تحتوي على `lat`/`lng` ولا يتم تصديرها كـ GeoJSON.

## هياكل السجلات

**وكالة (*Agence Mobilis*)**

```json
{
  "id": "ag-01-001",
  "code": "12237",
  "type": "agence",
  "name": "Agence Commerciale Adrar",
  "name_ar": "الوكالة التجارية أدرار",
  "address": "Rue de l'indépendance, Adrar",
  "address_ar": "شارع الإستقلال، أدرار.",
  "wilaya_code": "01",
  "commune_code": null,
  "commune": null,
  "lat": 27.877829,
  "lng": -0.274316,
  "geo_precision": "exact",
  "geo_method": "mobilis",
  "source": "mobilis"
}
```

**نقطة بيع معتمدة**

```json
{
  "id": "pdv-01-001",
  "code": "2955",
  "type": "pdv",
  "name": "PDV  Librairie Gafa Abderrahmane",
  "address": "Rue 17 Octobre Cite 20 Aout N 03",
  "commune": "ADRAR",
  "commune_code": "0101",
  "commune_ar": "أدرار",
  "commune_ar_source": "derived",
  "wilaya_code": "01",
  "lat": null,
  "lng": null,
  "geo_precision": null,
  "geo_method": null,
  "source": "mobilis"
}
```

`id` هو مفتاح مستقر بصيغة `{prefix}-{wilaya_code}-{seq}` يولّده GeoAlgeria
(`ag-` للوكالات و`pdv-` لنقاط البيع؛ seq مرتب حسب معرّف المصدر)، ليبقى فريدا
داخل المجموعة المدمجة `all()`. معرّف موبيليس الخاص محفوظ في `code`. يرتبط
`wilaya_code` بـ`wilaya_code` في GeoAlgeria.

`commune_code` لنقطة البيع هو رمز البلدية الوحيدة التي يدلّ عليها اسم البلدية عند موبيليس
داخل ولايتها، بالاسم الحالي أو السابق (الجريدة الرسمية) أو الرسمي للديوان الوطني للإحصائيات
لسنة 2021، مع قبول فرق إملائي صغير فقط حين لا تقترب منه إلا بلدية واحدة. لـ 12 144 من
أصل 12 180 نقطة بيع رمز بلدية؛ أما الـ 36 الباقية فتحمل اسمًا لا يطابق أي بلدية، ويبقى
`commune_code: null` فيها إلى حين المراجعة (`quality/commune-by-name-review.json` في
المستودع). `commune_ar` هو الاسم العربي لتلك البلدية في بلدياتنا
(`commune_ar_source: "derived"`). لا تزال موبيليس تُدرج بعض البلديات تحت ولايتها قبل 2026:
503 نقاط بيع صارت بلديتها في إحدى الولايات من 59 إلى 69 تحمل تلك الولاية في `wilaya_code`
وقيمة موبيليس في `source_wilaya_code`.
ويضيف `pdv.csv` الأعمدة `source_wilaya_code` و`commune_ar` و`commune_ar_source`.

`address` هو `null` في 580 سجلًا (579 نقطة بيع ووكالة واحدة): العنوان الذي لم يذكر سوى بلدية السجل نفسها لا يقول شيئًا لا يقوله `commune`، فحُذف (#605). الوكالات `"exact"` في 163 و`"approximate"` في واحدة: `ag-25-009` (Proxishop Constantine) التي وقع دبوس موبيليس الخاص بها في ولاية أخرى، وهي الآن على مركز بلدية الخروب (`geo_method: "commune_centroid"`) بعد تصحيح مراجَع. وتحمل حقول المراجعة الاختيارية `review_status` (`"corrected"`) و`reviewed_at` و`reviewed_by` و`review_evidence` (قائمة روابط)، ولها `commune_code` و`commune` و`commune_ar` مثل نقطة البيع. وتتضمن أعمدة `agences.csv` حقول المراجعة الأربعة، فارغة في بقية السجلات.

## هل تحتاج التقسيمات الإدارية أيضًا؟

للولايات والدوائر والبلديات، استخدم الحزمة الرئيسية
**[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)**: بها تحوّل
`commune` نقطة البيع إلى مضلع أو مركز. استخدم `@geoalgeria/mobilis` إذا كنت
تحتاج *فقط* شبكة موبيليس.

## المصدر

البيانات مصدرها محدد مواقع المتاجر لـ**موبيليس**
(<https://mobilis.dz/mapagence>). لا توجد واجهة برمجة موثقة: يستدعي المحدد
بضع نقاط نهاية JSON خلف ترويسة `X-Requested-With`، والموقع محمي بجدار حماية
WAF. شغّل `npm run fetch` لإعادة توليد جميع المخرجات: يهيئ جلسة، يمر على
الولايات الـ69 في المصدر لكلتا الفئتين، يحلل سلاسل الإحداثيات `"lat, lng"` (مع
معالجة الصفوف ذات الفاصلة العشرية)، ويربط أسماء الولايات العربية عند موبيليس
برموز GeoAlgeria الرسمية. هذا الربط بالاسم ضروري لأن أرقام موبيليس من 59 إلى 69
لا تتبع ترتيب الرموز الرسمية.
يعيد `npm run fetch -- --cache` توليد المخرجات نفسها دون اتصال من اللقطات
المحفوظة في `sources/mobilis/`. تُكتب الأسماء والعناوين بالحروف اللاتينية بحالة
أحرف عادية عند التوليد ("Cite 200 Logts")، وتبقى المختصرات مثل APC أو LPA
بأحرف كبيرة، ويبقى النص العربي كما تكتبه موبيليس.

## الترخيص والإسناد

الكود مرخص بـ[MIT](LICENSE). البيانات الأساسية محفوظة الحقوق © **ATM Mobilis**،
مُعاد توزيعها كمرجع ولتغذية [GeoAlgeria](https://geoalgeria.com). تحقق من
موبيليس للحصول على معلومات رسمية ومحدّثة. قائمة نقاط البيع تتغير مع دخول
وخروج الموزعين: كل إعادة بناء تعكس ما يعرضه المحدد في تلك اللحظة.

[توثيق API ومرجع الحقول →](https://geoalgeria.com/data/docs/mobilis) · [تصفح جميع الحزم →](https://geoalgeria.com/data)

---

من إنجاز [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

المشروع مجاني ويبقى كذلك، والاستوديو نفسه ينجز لعملائه خرائط ومواقع ويب وتطبيقات هاتف وبيانات مفتوحة.

[English](README.md) | [Français](README.fr.md) | **العربية**

<div align="center">

# @geoalgeria/telecom

**تغطية شبكات الهاتف المحمول في الجزائر، كبيانات قابلة للتثبيت.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/telecom)](https://www.npmjs.com/package/@geoalgeria/telecom)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/telecom)](https://www.npmjs.com/package/@geoalgeria/telecom)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

**4,093 سجل تغطية 5G** عبر الجزائر، منشورة من خرائط التغطية الخاصة
بالمشغلين، **جيزي (1,000)** و**موبيليس (2,917)** و**أوريدو (176)**، كل
سجل مرتبط بالولاية/البلدية، منها 4,069 بإحداثيات قابلة للنشر. متوفرة بصيغ JSON وCSV وGeoJSON
وTypeScript. جزء من [GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/telecom
```

```js
import telecom from "@geoalgeria/telecom";

const sites = telecom.coverage();                       // جميع النقاط (4,093)
const djezzy = telecom.coverageByOperator("djezzy");    // 1,000
const mobilis = telecom.coverageByOperator("mobilis");  // 2,917
const ooredoo = telecom.coverageByOperator("ooredoo");  // 176

// تغطية 5G في ولاية (ربط عبر wilaya_code الخاص بـ GeoAlgeria)
const inAlger = sites.filter((s) => s.wilaya_code === "16");
```

المحملات وأشكال السجلات **مُنمّطة** بالكامل:

```ts
import telecom, { type CoverageSite } from "@geoalgeria/telecom";
const sites: CoverageSite[] = telecom.coverage("5G");
```

## ما يمكنك بناؤه

- **أدوات فحص تغطية 5G** – "هل توجد تغطية 5G بالقرب مني / في ولايتي؟"
- **مقارنة بين المشغلين** – بصمة جيزي / موبيليس / أوريدو لكل ولاية/بلدية.
- **خرائط** – طبقات نقاط GeoJSON جاهزة للاستخدام لنشر شبكة 5G.

## المحتوى

| المشغل | النقاط | الدقة | خريطة المصدر |
| --- | --- | --- | --- |
| جيزي | **1,000** | موقع خلية | djezzy5g.dz |
| موبيليس | **2,917** | موقع خلية | mobilis.dz/map/5g |
| أوريدو | **176** | بلدية مغطاة | ooredoo.dz |

تغطي **67 ولاية حالية**. لا تزال خرائط المشغلين تستخدم تقسيم 58 ولاية؛ وقد
أعيد ربط 40 نقطة لموبيليس بتسع ولايات جديدة بعد تحقق صارم، وتحمل ثماني نقاط
تصحيح ولاية بعد مراجعة، مع الدليل الذي حسمه.

> **ما هي النقطة:** كل سجل هو نقطة منشورة على خريطة تغطية 5G الخاصة
> بالمشغل. جيزي وموبيليس ينشران مواقع **الخلايا**؛ أوريدو ينشر نقاطًا على
> **مستوى البلدية** داخل البلديات المغطاة (بعض البلديات تحتوي على عدة نقاط).
> الدوائر المعروضة على تلك الخرائط ذات نصف قطر ثابت للعرض، **وليست قياسًا
> فعليًا لتغطية الترددات الراديوية** – اعتبرها نقاط *تواجد* 5G وليس مضلعات
> تغطية.

تبقى ثمانية عشر سجلًا لجيزي وستة سجلات لموبيليس دون إحداثيات لأن الولاية
والبلدية المنشورتين من المشغل تتعارضان مع النقطة المعروضة. حُفظت إيصالات المراجعة، وحُجبت النقاط
الخاطئة من حقول الخرائط وGeoJSON إلى أن تتوفر إحداثيات بديلة موثقة.

## التنظيم (قابل للتوسع)

الملفات مُسماة حسب **التقنية والمشغل**، بحيث تكون إضافة جيل جديد عملية
إضافية بحتة – لا إعادة تسمية:

```
data/
  5g-djezzy.json  5g-mobilis.json  5g-ooredoo.json
  csv/5g-djezzy.csv  ...             # مرآة CSV لكل ملف
  geojson/5g-djezzy.geojson  ...     # كيانات نقطية لكل ملف
  metadata.json                      # البيانات الوصفية القياسية v2 (schema_version، sources[]، entities[]، by_operator)
```

حزمة npm تحتوي على **JSON وCSV وGeoJSON**؛ الملفات نفسها مضمنة في كل
[إصدار على GitHub](https://github.com/yasserstudio/geoalgeria/releases).
الدالة `coverage()` تدمج ملفات المشغلين (المعرفات مسبوقة باسم المشغل، لذا
الدمج خالٍ من التصادمات).

## شكل السجل

تتبع السجلات عقد GeoAlgeria القياسي v2 (`geo_precision` و`geo_method`
و`source` كمفتاح إلى `metadata.sources[]`)، إضافة إلى حقول التغطية:

```json
{
  "id": "djezzy-ba5a8250cb",
  "name": "Ain benian ville",
  "wilaya_code": "16",
  "commune_code": null,
  "commune": null,
  "commune_ar": null,
  "lat": 36.7898,
  "lng": 2.91341,
  "geo_precision": "exact",
  "geo_method": "operator_map",
  "source": "djezzy",
  "operator": "djezzy",
  "technology": "5G",
  "address": "Ain Benian"
}
```

`id` هو مفتاح حتمي بصيغة `{operator}-{coordinate-hash}`، ثابت عبر عمليات
إعادة الجلب. `wilaya_code` يرتبط برمز الولاية الحالي في GeoAlgeria. في 40
سجلًا لموبيليس، يحفظ `source_wilaya_code` الولاية الأم التي نشرها المشغل،
ويحدد `commune_code` البلدية المرجعية التي تؤكد التصحيح. أما `commune_ar` فهو
**الاسم العربي الرسمي من السجل الوطني للبلديات** في كل سجل يتطابق مع بلدية
مرجعية، أي 3,013 من 4,093؛ وحيث لا يتحقق أي تطابق، تُنشر تسمية المشغل العربية
كما هي. المشغلون يتعاملون مع هذا العمود كنص حر ويعيدون كتابته بين عملية جلب
وأخرى، لذلك ليست تسمياتهم هي ما يُنشر.
ويحمل `commune_ar_source` القيمة `"derived"` حين يكون الاسم من السجل، ولا يظهر حين
لا يتطابق السجل مع بلدية مرجعية.
الحقول التي لا يوفرها مشغل معين تكون `null` (جيزي لا ينشر أي بلدية؛ موبيليس
وأوريدو ينشران اسم البلدية لكن بدون عنوان). بالنسبة لأوريدو، `name` هو اسم البلدية المغطاة والنقاط `approximate`
(`operator_commune_point`): نقطة واحدة لكل بلدية مغطاة، وليست موقع خلية.

**حالة الأحرف.** تُكتب أسماء المواقع وعناوينها بالحروف اللاتينية بحالة أحرف
عادية ("Ain Benian")، وتبقى المختصرات مثل AADL أو ZI بأحرف كبيرة، وتبقى أسماء
البلديات كما يكتبها كل متعامل.

## هل تحتاج التقسيمات الإدارية أيضًا؟

للولايات والدوائر والبلديات، استخدم الحزمة الرئيسية
**[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)** – فهي التي تتيح
لك تحويل `wilaya_code` إلى مضلع أو اسم.

## المصدر وإعادة التوليد

البيانات مأخوذة من خريطة تغطية 5G العامة لكل مشغل. نفّذ `npm run fetch`
لإعادة توليد جميع المخرجات: يفك تشفير كتلة العلامات المشفرة لجيزي، ويقرأ
نقطة الوصول JSON لموبيليس، ويقرأ نقطة وصول البلديات المغطاة لأوريدو عبر
جلسة متصفح حقيقية (موقع أوريدو يُصادق نفسه؛ هذه الخطوة تتطلب أداة
[`agent-browser`](https://www.npmjs.com/package/agent-browser) في `PATH`).
يتم تطبيع كل شيء في مخطط واحد مع حل `wilaya_code` إلى رموز GeoAlgeria.
المشغلون يستخدمون نظام 58 ولاية؛ ولا تُنقل نقطة لموبيليس إلى ولاية جديدة إلا
عند تطابق فرنسي أو عربي دقيق مع الاسم الحالي أو سجل الديوان الوطني للإحصائيات لسنة 2021 مع احتواء المضلع. الكتابة تتم بالكامل أو لا تتم على
الإطلاق، فلا يقوم مشغل فاشل أبدًا بالكتابة فوق بيانات صالحة ومؤكدة
بمجموعة جزئية.

## الترخيص والإسناد

الشفرة البرمجية مرخصة بموجب [MIT](LICENSE). البيانات الأساسية ملك المشغلين
المعنيين (**جيزي**، **موبيليس**، **أوريدو**)، أُعيد توزيعها كمرجع ولتشغيل
[GeoAlgeria](https://geoalgeria.com). نشر شبكة 5G مستمر – كل عملية إعادة
بناء تعكس ما تظهره خرائط المشغلين حاليًا؛ تحقق من المشغلين للحصول على
معلومات رسمية ومحدّثة.

[توثيق API ومرجع الحقول →](https://geoalgeria.com/data/docs/telecom) · [تصفح جميع الحزم →](https://geoalgeria.com/data)

---

من إنجاز [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

المشروع مجاني ويبقى كذلك، والاستوديو نفسه ينجز لعملائه خرائط ومواقع ويب وتطبيقات هاتف وبيانات مفتوحة.

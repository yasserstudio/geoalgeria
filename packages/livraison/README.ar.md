[English](README.md) | [Français](README.fr.md) | **العربية**

<div align="center">

# @geoalgeria/livraison

**ناقلو التوصيل في الجزائر ومكاتب التوقف الخاصة بهم، كبيانات قابلة للتثبيت.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/livraison)](https://www.npmjs.com/package/@geoalgeria/livraison)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/livraison)](https://www.npmjs.com/package/@geoalgeria/livraison)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

طبقة التوصيل والدفع عند الاستلام / التجارة الإلكترونية للجزائر، في ثلاثة أجزاء: **سجل**
ناقلي التوصيل، **650 مكتب توقف مُحدد الإحداثيات** عبر 64 ولاية، و**تغطية كل ناقل**.
يُوزَّع بصيغ JSON وCSV وGeoJSON. جزء من
[GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/livraison
```

```js
import livraison from "@geoalgeria/livraison";

const all = livraison.carriers();                    // 18 ناقلًا
const yalidine = livraison.carrierById("yalidine");  // ناقل واحد
const inAlgiers = livraison.stopdesksByWilaya(16);    // مكاتب التوقف في الولاية 16
const guepexDesks = livraison.stopdesksByCarrier("guepex");
const reach = livraison.coverageByCarrier("yalidine"); // الولايات المخدومة

// كل مكتب توقف يحتوي على إحداثيات lat/lng: أقرب مكتب أو خريطة أو ترتيب بالمسافة في بضعة أسطر.
```

## ما يمكنك بناؤه

- **أقرب مكتب توقف**: إحداثيات على كل مكتب توقف، جاهزة للترتيب حسب المسافة.
- **منتقي نقاط الاستلام عند الدفع**: عرض مكاتب ناقل معين في ولاية المشتري.
- **مقارنة الناقلين**: سجل يوضح من يعمل، ونموذج عمله (مكتب توقف مقابل توصيل للمنزل)، ودعم الدفع عند الاستلام.
- **خرائط**: طبقة نقاط GeoJSON جاهزة للاستخدام لشبكة مكاتب التوقف المفتوحة بالكامل.

## المحتوى

| مجموعة البيانات | العدد | مُحدد الإحداثيات | ملاحظات |
| --- | --- | --- | --- |
| الناقلون (`carriers.json`) | **18** | لا | سجل: الاسم، الموقع، النموذج، الدفع عند الاستلام، النطاق، انفتاح البيانات، API |
| مكاتب التوقف (`stopdesks.json`) | **650** | ✅ الكل | id، المشغّل، الاسم، `name_ar`، العنوان، البلدية، `wilaya_code`، lat/lng |
| التغطية (`coverage.json`) | **12** | لا | حضور مكاتب التوقف لكل ناقل (ولاية/بلدية) |

تمتد مكاتب التوقف عبر **64 ولاية**، جميعها محددة الإحداثيات. `wilaya_code` يرتبط بنموذج
الـ 69 ولاية في [`geoalgeria`](https://www.npmjs.com/package/geoalgeria).

### ملاحظة حول التغطية والشفافية

يوجد في الجزائر أكثر من 90 شركة توصيل، لكن القليل منها فقط ينشر مواقع وكالاته
بشكل مفتوح. **السجل** يغطي المشهد (الناقلون الرئيسيون وما يقدمه كل منهم)؛ أما
**الطبقة المحددة الإحداثيات** فتغطي الناقلين الذين ينشرون مواقعهم بشكل مفتوح:

- **منظومة Yalidine + Guepex**: Yalidine وGuepex والمشغّلون الذين يستخدمون
  شبكتهم المشتركة (EasyAndSpeed، WeCanServices، SpeedMail، Zimou Express)؛
- **Anderson** و**Noest** و**Maystro** و**ZR Express** و**Swift Express**
  و**HHD Express**، ست شبكات مستقلة، كل منها محدد الإحداثيات من رابط Google Maps الموجود
  على بطاقات وكالاتها أو صفوف مكاتبها أو قائمة وكالاتها المنشورة (الوكالات التي تكون
  روابطها مفقودة أو غير قابلة للحل أو تشير إلى ولاية مختلفة عن المُعلنة على البطاقة يتم
  استبعادها؛ ولا يُحدَّد أي موقع انطلاقًا من عنوان).

ناقلون مثل DHD وDHL وAramex يحتفظون بقوائم وكالاتهم خلف تطبيقات أو
تسجيلات دخول أو واجهات برمجة مرخصة، لذا يظهرون في السجل بـ `open_agency_data: "none"`
بدون مكاتب توقف هنا. التغطية تمثل *حضور مكاتب التوقف* للناقلين ذوي البيانات المفتوحة،
وليست ادعاءً بشأن نطاق التوصيل للمنزل.

## الصيغ

حزمة npm توزع **JSON** (قابل للاستيراد مباشرة):

```js
import carriers from "@geoalgeria/livraison/data/carriers.json" with { type: "json" };
// أو عبر CDN، بدون تثبيت:
// https://cdn.jsdelivr.net/npm/@geoalgeria/livraison/data/stopdesks.json
```

المُحمّلات وأشكال السجلات **مُنمَّطة** بالكامل، وتعريفات TypeScript مضمّنة في الحزمة:

```ts
import livraison, { type StopDesk } from "@geoalgeria/livraison";
const desks: StopDesk[] = livraison.stopdesks();
```

تتضمن حزمة npm ملفات **CSV وGeoJSON** ضمن [`data/`](data). لتنزيلها دون npm، خذ ملف zip من آخر
[إصدار على GitHub](https://github.com/yasserstudio/geoalgeria/releases) غيّر هذه الحزمة:

```
data/
  carriers.json             # 18 ناقل (سجل)
  stopdesks.json            # 650 مكتب توقف محدد الإحداثيات (مصفوفة)
  coverage.json             # 12 صف تغطية لكل ناقل
  metadata.json             # المصادر، الأعداد، updated
  csv/                      # المستودع + حزمة الإصدار (ليست في tarball npm)
    carriers.csv
    stopdesks.csv
    coverage.csv
  geojson/stopdesks.geojson # معالم نقطية (كل الـ 650 محددة الإحداثيات)
```

## أشكال السجلات

```json
// stopdesks.json
{
  "id": "160101",
  "name": "Agence Sacré-Cœur",
  "name_ar": null,
  "wilaya_code": "16",
  "commune_code": null,
  "commune": "Alger Centre",
  "lat": 36.7635831801555,
  "lng": 3.0471151913967005,
  "geo_precision": "exact",
  "geo_method": "carrier_relay",
  "source": "guepex",
  "operator": "guepex",
  "address": "116 Didouche Mourad, Sacré Cœur, Alger",
  "sources": ["guepex", "yalidine"]
}
```

قيمة `geo_precision` هي `"exact"` في 648 من أصل 650 مكتب توقف و`"approximate"` في مكتبين: تنشر ZR Express مركز الفرز في قسنطينة ومكتب زواغي على دبوس واحد، والإحداثية التي يتقاسمها مكتبان ليست نقطة خاصة بكل منهما، لذلك يُنشر المكتبان على أنهما تقريبيان.

حقل `name_ar` مملوء في 77 مكتب توقف لـ ZR Express التي تنشر اسمًا عربيًا، وقيمته `null` في المكاتب الـ 573 الأخرى. و`address` هو `null` في 120 مكتب توقف: لا تنشر Maystro وZR Express (115 مكتبًا) أي عنوان، و3 مكاتب أخرى بلا عنوان في المصدر، ومكتبان لم يذكرا سوى بلديتهما، وهذا ما يقوله `commune` أصلًا (#605).

يحمل `metadata.json` أيضًا `carried_pins`: المكاتب التي تنشر إحداثية لم يقرأها التحديث الأخير، مع معرّف كل مكتب واسمه وتاريخ التشغيل الذي قرأ الإحداثية فعلًا. حقل `metadata.sources[].retrieved` يؤرخ قائمة الناقل، وهذا يؤرخ الدبوس نفسه. القائمة فارغة عندما تُحَل كل روابط الناقلين، وترتبط بملف `stopdesks.json` عبر المعرّف.

```json
// carriers.json
{
  "id": "yalidine",
  "name": "Yalidine Express",
  "website": "https://yalidine-express.com.dz",
  "type": "both",
  "cod": true,
  "scope": "domestic",
  "open_agency_data": "geocoded",
  "api": "documented",
  "notes": "Largest COD network; publishes an open geocoded stop-desk table that also lists partner operators (federated relay). Documented developer API (centers/communes/wilayas) is merchant-key gated.",
  "in_stopdesks": true,
  "stopdesk_count": 105,
  "stopdesk_wilaya_count": 55
}
```

`operator` في مكتب التوقف يرتبط بـ `carriers[].id`. `commune_code` دائمًا `null`:
تغذيات ترحيل الناقلين تنشر اسم البلدية فقط، لا رمز ONS أبدًا. `wilaya_code` يرتبط
بولايات GeoAlgeria. `sources` يسرد التغذيات المفتوحة التي تتضمن المكتب:
`["yalidine","guepex"]` عندما تتطابق خرائط الشبكة، أو `["anderson"]` لوكالة Anderson.

## هل تحتاج أيضًا إلى التقسيمات الإدارية؟

إذا كنت تحتاج أيضًا إلى الولايات والدوائر والبلديات لإجراء عمليات الربط، استخدم
الحزمة الرئيسية
**[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)**: فهي توفر مجموعة بيانات
الـ 69 ولاية الكاملة التي يرتبط بها `wilaya_code` هنا. استخدم `@geoalgeria/livraison`
عندما تحتاج *فقط* إلى بيانات التوصيل.

**حالة الأحرف.** تُكتب أسماء مكاتب التوقف وعناوينها بالحروف اللاتينية بحالة أحرف
عادية: "RUE BAHLOUL BRAHIM" يصبح "Rue Bahloul Brahim". وتبقى المختصرات مثل APC
أو CNAS أو ONA بأحرف كبيرة. ويُكتب الترتيبي الفرنسي ملتصقًا برقمه ("1er" و"1re" و"4e").

## المصادر

مكاتب التوقف مصدرها الناقلون الذين ينشرون بيانات وكالاتهم بشكل مفتوح:

- **Yalidine** (<https://yalidine-express.com.dz/nos-agences/>) و**Guepex**
  (<https://www.guepex.dz/public/data/agences.json>) يتشاركان شبكة ترحيل فدرالية
  ومعرّفات مكاتب توقف مشتركة، لذا يتم دمج سجلاتهم وإزالة التكرار حسب المعرّف.
- **Anderson** (<https://anderson-ecommerce.com>) و**Noest** (<https://noest-dz.com>)
  و**Maystro** (<https://maystro-delivery.com/Coverage.html>) يسرد كل منهم وكالاته
  مع رابط Google Maps لكل بطاقة؛ يقوم البناء بحل كل رابط إلى موقع الوكالة (الوكالات
  التي تكون روابطها مفقودة أو غير قابلة للحل أو تشير إلى ولاية مختلفة عن المُعلنة
  على البطاقة يتم استبعادها).
- **ZR Express** (<https://www.zrexpress.net/en/offices>) يسرد مكاتبه مع الإحداثيات
  مضمَّنة في رابط Maps نفسه (`?api=1&query=<lat>,<lng>`)، فلا حاجة لحل أي رابط. أرقام
  صفوفه هي ترتيب عرض لا أكواد وكالات، لذا تُشتق المعرّفات من الولاية والبلدية. ثلاثة
  صفوف ترتبط ببحث باسم مكان بدل إحداثية، وتُستبعد بدل تحديد موقعها.
- **Swift Express** (<https://www.swiftexpress.org/fr/offices>) يعرض قائمة وكالاته من
  الخادم، فطلب عادي واحد يعيد الشبكة كاملة بصيغة JSON داخل الصفحة. كل وكالة تحمل مفتاح
  سجلها الخاص الذي يُشتق منه معرّفها، مع عنوانها وولايتها ورابط Google Maps مختصر
  يُحَل كروابط Anderson وNoest.
- **HHD Express** (<https://hhd.dz/>) يعرض ست وكالات فقط على الصفحة ويضع الـ 80 كلها في
  ملف العميل الذي يرسم القسم، فيُقرأ الملف الذي تسمّيه الصفحة لا المعاينة. الوكالة لا
  تحمل أي مفتاح سجل، لذا تُشتق المعرّفات من الولاية والبلدية. إحدى عشرة وكالة ترتبط
  بمكان في Maps لا ينشر أي إحداثية، أو لا رابط لها أصلًا، فتُستبعد بدل تحديد موقعها.
  يصنّف HHD المنيعة تحت غرداية، الولاية التي اقتُطعت منها سنة 2021، فيقع مؤشرها
  خارج الولاية المُعلنة، لكن الفحص الذي يمر به كل ناقل ذي بطاقات يقرأ هذه الصلة من سجل
  الولايات فيتعرّف عليها ويُبقي الوكالة.

سجل الناقلين مُجمَّع من [CourierDZ](https://github.com/PiteurStudio/CourierDZ) ومواقع
الناقلين وأبحاث GeoAlgeria. شغّل `npm run fetch` لإعادة توليد جميع المخرجات من
المصادر الحية؛ يفشل البناء بوضوح إذا انهار عدد أي مصدر أو ظهر ناقل غير معروف.
كل عملية جلب تُحفظ في المستودع ضمن `sources/livraison/`، لذا يعيد `node scripts/fetch.mjs --cache` بناء الحزمة كاملة من هذا المحفوظ دون أي اتصال بالشبكة.
`wilaya_code` يُحدَّد بأقرب مركز ثقل بلدية من مجموعة بيانات `geoalgeria`.

## الترخيص والإسناد

الشيفرة مرخصة بموجب [MIT](LICENSE). بيانات مكاتب التوقف © الناقلون المعنيون؛
سجل الناقلين مُجمَّع من طرف GeoAlgeria. يُعاد توزيعها كمرجع ولتشغيل
[GeoAlgeria](https://geoalgeria.com). تحقق من كل ناقل للحصول على معلومات رسمية
ومحدّثة.

[توثيق API ومرجع الحقول →](https://geoalgeria.com/data/docs/livraison) · [تصفح جميع الحزم →](https://geoalgeria.com/data)

---

من إنجاز [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

المشروع مجاني ويبقى كذلك، والاستوديو نفسه ينجز لعملائه خرائط ومواقع ويب وتطبيقات هاتف وبيانات مفتوحة.

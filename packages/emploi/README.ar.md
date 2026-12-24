[English](README.md) | [Français](README.fr.md) | **العربية**

<div align="center">

# @geoalgeria/emploi

**كل وكالات التشغيل العمومية في الجزائر، كبيانات قابلة للتثبيت.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/emploi)](https://www.npmjs.com/package/@geoalgeria/emploi)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/emploi)](https://www.npmjs.com/package/@geoalgeria/emploi)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

**58 AWEM** (وكالات التشغيل الولائية) و**273 ALEM** (وكالات التشغيل المحلية)
التابعة للوكالة الوطنية للتشغيل **ANEM**، كل واحدة بعنوانها، هاتفها، فاكسها،
بريدها الإلكتروني، مسؤولها، والإحداثيات الجغرافية.
متوفرة بصيغ JSON وCSV وGeoJSON. جزء من [GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/emploi
```

```js
import emploi from "@geoalgeria/emploi";

const awem = emploi.awem();         // 58 وكالة ولائية
const alem = emploi.alem();         // 273 وكالة محلية
const all = emploi.agencies();      // جميع الـ 331 (AWEM أولاً)

// الوكالات في ولاية (ربط عبر wilaya_code الخاص بـ GeoAlgeria)
const inAlger = all.filter((a) => a.wilaya_code === "16");

// البحث عن وكالة محلية بالاسم
const reggane = alem.filter((a) => a.name.includes("Reggane"));
```

## ما يمكنك بناؤه

- **محددات مواقع الوكالات**: إحداثيات على (تقريباً) كل سجل، جاهزة للترتيب حسب المسافة أو العرض على خريطة.
- **أدلة الاتصال**: هاتف، فاكس، بريد إلكتروني ومسؤول لكل وكالة.
- **خرائط**: طبقات نقاط GeoJSON جاهزة للاستخدام لشبكة التشغيل بأكملها.

## المحتوى

| مجموعة البيانات | العدد | ملاحظات |
| --- | --- | --- |
| AWEM (وكالات التشغيل الولائية) | **58** | واحدة لكل ولاية |
| ALEM (وكالات التشغيل المحلية) | **273** | مكاتب دون مستوى الولاية، مسمّاة حسب المحلّة |

**حالة الأحرف.** تُكتب أسماء الوكالات وعناوينها بالحروف اللاتينية بحالة أحرف
عادية ("ALEM Reggane")، وتبقى المختصرات مثل ALEM أو AWEM بأحرف كبيرة، وتبقى
أسماء المسؤولين والبلديات المخدومة كما تكتبها الوكالة الوطنية للتشغيل. ويُكتب الترتيبي الفرنسي ملتصقًا برقمه («1er»).

## الصيغ

حزمة npm تحتوي على **JSON** (قابل للاستيراد مباشرة):

```js
import alem from "@geoalgeria/emploi/data/alem.json" with { type: "json" };
// أو عبر CDN، بدون تثبيت:
// https://cdn.jsdelivr.net/npm/@geoalgeria/emploi/data/alem.json
```

أدوات التحميل وأشكال السجلات **مُنمّطة** بالكامل، تعريفات TypeScript مضمّنة في الحزمة:

```ts
import emploi, { type Awem, type Alem } from "@geoalgeria/emploi";
const local: Alem[] = emploi.alem();
```

تتضمن حزمة npm ملفات **CSV وGeoJSON** ضمن [`data/`](data). لتنزيلها دون npm، خذ ملف zip من آخر
[إصدار على GitHub](https://github.com/yasserstudio/geoalgeria/releases) غيّر هذه الحزمة:

```
data/
  awem.json               # 58 وكالة ولائية (مصفوفة)
  alem.json               # 273 وكالة محلية (مصفوفة)
  metadata.json           # المصادر، الأعداد، updated
  csv/awem.csv            # المستودع + حزمة الإصدار (غير مضمّن في tarball npm)
  csv/alem.csv
  geojson/awem.geojson    # معالم نقطية (سجلات بإحداثيات)
  geojson/alem.geojson
```

> GeoJSON يتضمّن فقط السجلات التي تحتوي على إحداثيات: وكالتان ALEM لا تملكان
> `lat`/`lng` وتم حذفهما هناك (لكنهما موجودتان في JSON/CSV).

## هيكل السجلات

**ALEM (وكالة محلية)**

```json
{
  "id": "01-02",
  "name": "ALEM Reggane",
  "wilaya_code": "01",
  "commune_code": null,
  "commune": null,
  "lat": 26.71627,
  "lng": 0.17441,
  "geo_precision": "exact",
  "geo_method": "anem",
  "source": "anem",
  "type": "ALEM",
  "code": "0102",
  "address": "Hai Saada - Reggane",
  "phone": "(049) 320 - 373",
  "fax": "(049) 320 - 372",
  "email": "alem.reggane@anem.dz",
  "manager": "BELHADJ ABBELKADER",
  "communes": "REGGANE,SALI"
}
```

`id` هو مفتاح ثابت بصيغة `{wilaya_code}-{seq}` مُولّد بواسطة GeoAlgeria، وهو
فريد ضمن مجموعة `agencies()` المدمجة (معرّفات AWEM لا تحتوي أبداً على شرطة،
بينما معرّفات ALEM تحتوي عليها دائماً)، `code` الخاص بـ ANEM محفوظ أيضاً لكنه
مفقود في بعض السجلات وغير فريد، لذا يُفضّل استخدام `id`. حقل `commune`
يساوي `null` في كل السجلات لأن مصدر ANEM لا يحدّد إلا الولاية، وليس البلدية. وكذلك `commune_code` يساوي `null`، عدا 17 وكالة ALEM نقلها تصحيح مُراجَع إلى ولاية جديدة (انظر المصدر). `wilaya_code` يربط مع `wilaya_code` الخاص بـ GeoAlgeria.

**AWEM (وكالة ولائية)**: نفس الهيكل، `id` = `wilaya_code` المكوّن من رقمين،
مع `name` / `address` / `phone` / `manager` و`lat`/`lng`.

**العنوان والبلدية بالعربية وحقول المراجعة.** يكون `address` هو `null` في 5 سجلات (2 AWEM و3 ALEM): إما لأنه مفقود لدى ANEM أو لأنه لا يذكر إلا بلدية الوكالة نفسها. وتحمل وكالات ALEM السبع عشرة التي لها `commune_code` أيضًا `commune_ar`، أي اسم البلدية بالعربية، مع `commune_ar_source: "derived"`. أما وكالات ALEM التسع عشرة التي نالت تصحيحًا مُراجَعًا (17 نُقلت إلى ولاية جديدة و2 بنقطة مصحَّحة) فتحمل `review_status` و`reviewed_at` و`reviewed_by` و`review_evidence`. وقيمة `geo_method` هي `"anem"` للوكالات الـ327 التي حدّدت ANEM إحداثيتها، و`"osm_node"` أو `"osm_way"` للنقطتين المصحَّحتين، و`null` لوكالتي ALEM بلا إحداثية. وقيمة `geo_precision` هي `"exact"` لـ312 وكالة و`"approximate"` لـ17. في ملف CSV، اقرأ الأعمدة بأسمائها لا بترتيبها.

## تحتاج التقسيمات الإدارية أيضاً؟

للولايات والدوائر والبلديات (والبيانات البريدية)، استخدم الحزمة الرئيسية
**[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)**. استخدم
`@geoalgeria/emploi` عندما تحتاج *فقط* شبكة وكالات التشغيل.

## المصدر

البيانات مصدرها **ANEM** (الوكالة الوطنية للتشغيل) عبر بوابتها الخرائطية
(<https://www.anem.dz/#/portail-carto>). لا توجد واجهة برمجية عامة، الوكالات
مدمجة في حزمة JavaScript الخاصة بالبوابة. شغّل `npm run fetch` لإعادة توليد جميع
المخرجات: يعيد اكتشاف الحزمة الحالية، يستخرج مجموعتي البيانات، يصحح انعكاس
`X`=lat / `Y`=lng في المصدر، ويُوحّد أكواد الولايات. تصنّف ANEM الوكالات وفق
**نظام 58 ولاية**. وعندما يضع عنوان الوكالة وإحداثيتها كلاهما في بلدية نقلها إصلاح 2026،
ينشر تصحيح مُراجَع في `quality/overrides/emploi.json` الولاية الحالية (59-69) والبلدية
المُستمد منها؛ وتعيد إعادة التوليد تطبيقه وتتوقف إذا تغيّرت قيمة ANEM نفسها. صُحّحت 17
وكالة ALEM بهذه الطريقة، أما الباقي فلا يزال يظهر تحت ولايته الأم.

## الترخيص والإسناد

الكود مرخّص بموجب [MIT](LICENSE). البيانات الأساسية قائمة عمومية واقعية كما تنشرها **ANEM**.
لا تدّعي GeoAlgeria أي حقوق على هذه الوقائع. أعد استعمالها مع ذكر ANEM كمصدر وذكر
[GeoAlgeria](https://geoalgeria.com) للتجميع. لا تذكر ANEM أي رخصة مفتوحة، ولذلك لا تُمنح
أي رخصة هنا. تحقّق من ANEM للحصول على معلومات رسمية ومحدّثة.

حقل `manager` يحتوي على اسم مسؤول الوكالة كما هو منشور، حرفياً، على البوابة
العامة لـ ANEM، وهو ليس بيانات خاصة. كل إعادة بناء تعكس ما تعرضه ANEM
حالياً؛ إذا أزالوه، يُحذف هنا أيضاً.

[توثيق API ومرجع الحقول →](https://geoalgeria.com/data/docs/emploi) · [تصفح جميع الحزم →](https://geoalgeria.com/data)

---

من إنجاز [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

المشروع مجاني ويبقى كذلك، والاستوديو نفسه ينجز لعملائه خرائط ومواقع ويب وتطبيقات هاتف وبيانات مفتوحة.

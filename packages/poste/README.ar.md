[English](README.md) | [Français](README.fr.md) | **العربية**

<div align="center">

# @geoalgeria/poste

**كل مكاتب بريد وأجهزة الصراف الآلي لبريد الجزائر، كبيانات قابلة للتثبيت.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/poste)](https://www.npmjs.com/package/@geoalgeria/poste)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/poste)](https://www.npmjs.com/package/@geoalgeria/poste)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

3,907 مكتب بريد و2,022 جهاز صراف آلي عبر الجزائر، مع **أكواد بريدية حقيقية**، وأسماء ثنائية اللغة (فرنسية / عربية)، وإحداثيات GPS، وربط بالبلدية/الولاية. مصدرها بريد الجزائر، متوفرة بصيغ JSON وCSV وGeoJSON. جزء من [GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/poste
```

```js
import poste from "@geoalgeria/poste";

const offices = poste.postOffices();   // 3,907
const atms = poste.atms();             // 2,022

// مكاتب البريد في بلدية (ربط عبر code_commune الخاص بـ GeoAlgeria)
const inAdrar = offices.filter((o) => o.commune_code === "0101");

// أقرب صراف آلي؟ كل سجل يحتوي على lat/lng للحسابات.
```

## ما يمكنك بناؤه

- **التحقق من الأكواد البريدية والبحث عنها**: كل مكتب يحمل `postal_code` الحقيقي الخاص به.
- **محددات مواقع المكاتب / أجهزة الصراف الآلي**: إحداثيات على (تقريبًا) كل سجل، جاهزة للترتيب حسب المسافة أو العرض على الخريطة.
- **التكنولوجيا المالية والخدمات اللوجستية**: مطابقة العناوين مع أقرب مكتب بريد أو صراف آلي.
- **خرائط**: طبقات نقاط GeoJSON جاهزة للاستخدام لشبكة البريد بالكامل.

## المحتوى

| مجموعة البيانات | العدد | ملاحظات |
| --- | --- | --- |
| مكاتب البريد | **3,907** | كل مكتب بكوده البريدي الخاص (`postal_code`) |
| أجهزة الصراف الآلي | **2,022** | شبكة GAB لبريد الجزائر |

## الصيغ

حزمة npm تحتوي على **JSON** (قابلة للاستيراد مباشرة):

```js
import offices from "@geoalgeria/poste/data/postoffices.json" with { type: "json" };
// أو عبر CDN، بدون تثبيت:
// https://cdn.jsdelivr.net/npm/@geoalgeria/poste/data/postoffices.json
```

المحمّلات وأشكال السجلات **مُنمّطة** بالكامل، وتعريفات TypeScript مضمنة في الحزمة:

```ts
import poste, { type PostOffice, type Atm } from "@geoalgeria/poste";
const offices: PostOffice[] = poste.postOffices();
```

تتضمن حزمة npm ملفات **CSV وGeoJSON** ضمن [`data/`](data). لتنزيلها دون npm، خذ ملف zip من آخر
[إصدار على GitHub](https://github.com/yasserstudio/geoalgeria/releases) غيّر هذه الحزمة:

```
data/
  postoffices.json            # 3,907 مكتب (مصفوفة)
  atms.json                   # 2,022 صراف آلي (مصفوفة)
  metadata.json               # الأعداد، المصادر، الترخيص، updated
  csv/postoffices.csv         # المستودع + حزمة الإصدار (غير مضمن في حزمة npm)
  csv/atms.csv
  geojson/postoffices.geojson # كيانات نقطية (سجلات ذات إحداثيات)
  geojson/atms.geojson
```

> GeoJSON يتضمن فقط السجلات التي تحتوي على إحداثيات: 13 مكتبًا وجهاز صراف
> آلي واحد لا تُبلّغ عن `lat`/`lng` وتُحذف منه (لكنها تبقى في JSON/CSV، مع
> `geo_precision`/`geo_method` بقيمة `null`). يملأ GeoAlgeria حقل
> `commune_code` لـ92 جهازًا فقط عند تطابق اسم البلدية والولاية الأم وموقع النقطة.
> ثلاثة أجهزة صراف آلي ينشرها بريدي ماب دون نقطة تحمل نقطة مكتب البريد الذي
> يحتضنها، مع `geo_method: "baridimap_host_office"`، وثلاثة مكاتب دون نقطة
> موضوعة على عقدتها في OpenStreetMap (`geo_method: "osm_node"`).

## أشكال السجلات

**مكتب بريد**

```json
{
  "id": "1",
  "name": "Adrar RP",
  "name_ar": "أدرار م ر",
  "name_ar_source": "publisher",
  "wilaya_code": "01",
  "commune_code": "0101",
  "commune": "ADRAR",
  "commune_ar": "أدرار",
  "commune_ar_source": "publisher",
  "lat": 27.8708439,
  "lng": -0.2871417,
  "geo_precision": "exact",
  "geo_method": "baridimap",
  "source": "baridimap",
  "class": "CE",
  "postal_code": "01000",
  "postal_code_old": null,
  "address": "Adrar Centre Rue des Marytim",
  "address_ar": "مركز أدرار شارع الشهداء",
  "address_ar_source": "translation"
}
```

`class` هو تصنيف المكتب (`CE`، `R1`–`R4`، `HC`، `GA`). `commune_code` هو
كود ONS الموحّد المكوّن من 4 أرقام، والذي يرتبط بـ `code_commune` الخاص بـ
GeoAlgeria. عندما ينشر بريد الجزائر قيمة أصلية مختلفة، يحتفظ بها الحقل الاختياري
`source_commune_code` دون تغيير. ويبيّن `commune_ar_source` مصدر `commune_ar`:
القيمة `"publisher"` تعني الاسم العربي كما كتبه بريد الجزائر دون تغيير، والقيمة
`"derived"` تعني اسم البلدية في السجل الوطني للبلديات حسب `commune_code`، ويُستعمل
حين لا يذكر بريد الجزائر اسما. `geo_precision` تكون `"exact"` (أو `null` إلى جانب
`lat`/`lng` عندما لا يكون المكتب مُرمّزًا جغرافيًا)؛ `geo_method` يحدد كيفية
الحصول على الإحداثية.
يبيّن `name_ar_source` و`address_ar_source` مصدر كل قيمة عربية (ADR 0007). الاسم `name_ar` هو اسم بريد الجزائر نفسه
(`"publisher"`، 3890 مكتبًا)، أو اسم البلدية بالعربية حين يكرر اسم المكتب اسم
بلديته فقط (`"derived"`، 4 مكاتب). ويكون `address_ar` هو `name_ar` أو `commune_ar`
حين يكرر `address` اسم المكتب أو اسم بلديته فقط (`"derived"`، 458 مكتبًا).
وتملأ ترجمتنا المراجَعة (`"translation"`) كل المكاتب الأخرى (13 اسما و2896
عنوانا)، فلا يبقى مكتب بقيمة `null` في `name_ar`. والعنوان الذي لا يذكر إلا
بلدية المكتب قيمته `null` (`address` و`address_ar`، 553 مكتبًا). والشوارع
التي تحمل اسم شخص تكتب بالصيغة العربية المنشورة للشخصيات الوطنية، وبكتابتنا
في غير ذلك. ويُصحَّح النص المشوَّه في عناوين BaridiMap («CitÃ©») إلى
ما قُصد به («Cité»).
ويحمل السجل الذي صُحّح بمراجعة (8 مكاتب و3 أجهزة) أيضًا `review_status` و`reviewed_at` و`reviewed_by` و`review_evidence`؛ ومكتبان في البليدة، `1768` و`2386`، كان اسما بلديتيهما بالعربية مبدّلين، وهما يحملان الآن اسم السجل لبلدية كل منهما (`"derived"`).

**جهاز صراف آلي**: نفس الشكل، مُعرّف بـ `id`/`name`/`wilaya_code`/`postal_code`
مع `lat`/`lng`، بالإضافة إلى حقل `status`: رمز حالة الجهاز كما نشره بريد الجزائر وقت الجمع
(‏`"OPEN"` لـ1,672 من أصل 2,022 جهازًا، ثم ‏`"CLOSED (COMMS PROBLEM)"`، ‏`"CLOSED (IN SUPERVISOR MODE)"`، ‏`"CLOSED (BY ATNDNT)"`،
‏`"CLOSED (FATAL HARDWARE ERROR)"`، ‏`"CLOSED (OFFLINE)"`، ‏`"CLOSED (IN SOFTWARE DISTRIBUTION)"` و‏`"UNKNOWN"`؛ وقد يظهر رمز جديد مع كل تحديث)؛ يُملأ `commune_code` في 92 سجلًا مؤكّدًا، وهي الأجهزة الوحيدة التي تحمل `commune_ar_source`، ويبقى
`null` في غيرها، بينما يبقى `address` دائمًا `null`.
إذا كان اسم الجهاز اسم بلدية من ولايته فقط، مع رقم على الأكثر ("Kouba 2")،
يحمل `name_ar` الاسم العربي لتلك البلدية (‏`name_ar_source` ‏`"derived"`، 678 جهازا)؛
ولا تحمل الأجهزة الأخرى `name_ar`، ولا يحمل أي جهاز `address_ar`.

## هل تحتاج التقسيمات الإدارية أيضًا؟

إذا كنت تحتاج أيضًا الولايات والدوائر والبلديات، استخدم الحزمة الرئيسية
**[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)**، فهي تدمج
بيانات البريد هذه وتوفر `postOffices` / `atms` إلى جانب مجموعة بيانات
التقسيمات الكاملة. استخدم `@geoalgeria/poste` عندما تحتاج *فقط* البيانات
البريدية/المصرفية.

## المصدر

البيانات مصدرها **بريد الجزائر** عبر واجهة API العامة لـ BaridiMap
(<https://baridimap.poste.dz>). نفّذ `npm run fetch` لإعادة توليد جميع
المخرجات من واجهة API المباشرة؛ نفس العملية تعكس البيانات في حزمة `geoalgeria`
حتى لا يحدث اختلاف بينهما أبدًا (هذه الحزمة هي المصدر المرجعي). أعد التشغيل
دوريًا. لا يزال BaridiMap يصنف بعض السجلات وفق نظام 58 ولاية. يربط GeoAlgeria
المكاتب عبر `commune_code` المرجعي، ويربط 92 جهاز صراف عندما يتطابق اسم البلدية
الفرنسي أو العربي الدقيق وعلاقة الولاية الأم والمضلع الوحيد الذي يحتوي النقطة. يحتفظ
`source_wilaya_code` بقيمة المصدر عند اختلافها.
يعيد `npm run fetch -- --cache` إصدار السجلات المحفوظة دون اتصال. تُكتب الأسماء
والعناوين بالحروف اللاتينية بحالة أحرف عادية عند قراءتها ("Cite 20 Aout")،
وتبقى المختصرات مثل APC أو UPW بأحرف كبيرة، ويبقى النص العربي كما يكتبه بريد
الجزائر.

## الترخيص والإسناد

الشفرة البرمجية مرخصة بموجب [MIT](LICENSE). البيانات الأساسية © **بريد الجزائر**،
أُعيد توزيعها كمرجع ولتشغيل [GeoAlgeria](https://geoalgeria.com). تحقق من
بريد الجزائر للحصول على معلومات رسمية ومحدّثة.

[توثيق API ومرجع الحقول →](https://geoalgeria.com/data/docs/poste) · [تصفح جميع الحزم →](https://geoalgeria.com/data)

---

من إنجاز [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

المشروع مجاني ويبقى كذلك، والاستوديو نفسه ينجز لعملائه خرائط ومواقع ويب وتطبيقات هاتف وبيانات مفتوحة.

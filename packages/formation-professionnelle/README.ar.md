[English](README.md) | [Français](README.fr.md) | **العربية**

<div align="center">

# @geoalgeria/formation-professionnelle

**كل مؤسسة تكوين مهني في الجزائر، كبيانات يمكنك تثبيتها.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/formation-professionnelle)](https://www.npmjs.com/package/@geoalgeria/formation-professionnelle)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/formation-professionnelle)](https://www.npmjs.com/package/@geoalgeria/formation-professionnelle)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

1,963 مؤسسة تكوين مهني عبر الجزائر: **مراكز التكوين المهني والتمهين (CFPA)**، **المعاهد
الوطنية المتخصصة في التكوين المهني (INSFP)**، **معاهد التكوين والتعليم المهنيين (IFEP)**،
**معاهد التعليم المهني (IEP)**، **مديريات التكوين والتعليم المهنيين (DFEP)** والمراكز الخاصة
المعتمدة، كل منها بالاسم الرسمي (بالعربية، مع الفرنسية عند توفرها)، **نوع** المؤسسة،
**الطاقة الاستيعابية**، معلومات **الإقامة الداخلية**، **بيانات الاتصال** المفصلة (هاتف، فاكس،
بريد إلكتروني، موقع إلكتروني، فيسبوك) والإحداثيات الجغرافية. المصدر: **وزارة التكوين
والتعليم المهنيين (MFEP)** عبر [takwin.dz](https://takwin.dz)، متوفر بصيغ JSON وCSV
وGeoJSON. جزء من [GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/formation-professionnelle
```

```js
import fp from "@geoalgeria/formation-professionnelle";

const all = fp.establishments();                    // 1,963
const byWilaya = fp.establishmentsByWilaya(16);     // مؤسسات الولاية 16
const cfpas = fp.establishmentsByType("cfpa");      // جميع مراكز CFPA
const one = fp.establishmentById("00001");          // سجل واحد حسب المعرف

// 1,961 سجلا تحتوي على إحداثيات: الترتيب حسب المسافة، الخرائط، أو أقرب مركز في بضعة أسطر.
```

## ما يمكنك بناؤه

- **البحث عن أقرب مركز تكوين**: 1,961 سجلا محدد الإحداثيات، جاهزة للترتيب حسب المسافة.
- **أدلة التكوين المهني**: أسماء ثنائية اللغة، النوع، الطاقة الاستيعابية وبيانات الاتصال الكاملة.
- **الخرائط**: طبقة نقاط GeoJSON جاهزة للاستخدام لشبكة التكوين المهني (99.9% محدد الإحداثيات).
- **تخطيط الطاقة الاستيعابية**: الطاقة النظرية والفعلية، توفر الإقامة الداخلية والمساحة.
- **التحليل القطاعي**: 1,209 مؤسسة عمومية مقابل 754 خاصة عبر الولايات الحالية الـ69.

## المحتوى

| النوع | الرمز | العدد |
| --- | --- | --- |
| مركز التكوين المهني والتمهين | `cfpa` | 857 |
| مركز خاص معتمد | `prive` | 754 |
| المعهد الوطني المتخصص في التكوين المهني | `insfp` | 182 |
| ملحقة CFPA | `annexe_cfpa` | 69 |
| مديرية التكوين والتعليم المهنيين | `dfep` | 58 |
| معهد التعليم المهني | `iep` | 18 |
| ملحقة CNFEPD | `annexe_cnfepd` | 9 |
| ملحقة INSFP | `annexe_insfp` | 9 |
| معهد التكوين والتعليم المهنيين | `ifep` | 6 |
| المعهد الوطني للتكوين والتعليم المهنيين | `infep` | 1 |
| **المجموع** | | **1,963** |

تغطي **الولايات الحالية الـ69**. يعتمد المصدر مخطط 58 ولاية السابق للإصلاح، لذلك يطابق
المولّد الإحداثيات والبلديات مع التقسيم الحالي. ويعيد ذلك ترميز 67 مؤسسة إلى ولاية
منبثقة عن إصلاح 2026 من الولاية التي أعلنتها، أي الإقليم نفسه في التقسيم الحالي؛ وتقع
37 مؤسسة أخرى في ولاية لا تغطيها مديرية التكوين التابعة لها، وهو تعارض بين الإحداثية
والتبعية المعلنة لا نتيجة للإصلاح، والإحداثية هي التي تحسم موضع نشر هذه السجلات. ومن أصل 1,963 مؤسسة، هناك 1,961 مؤسسة محددة الإحداثيات
(99.9%)؛ `lat`/`lng` قيمتهما `null` للـ 2 المتبقيتين. من بين السجلات المحددة الإحداثيات،
1,666 تحمل النقطة المنشورة من takwin.dz بدقّة `geo_precision` `"exact"`، و14 تحمل نقطة منشورة
يناقضها الرقم نفسه، إمّا أقل من ثلاث خانات عشرية وإمّا درجات ودقائق كاملة دون ثوانٍ، فتبقى على
`geo_method` `"takwin"` لكن بدقّة `"approximate"`؛ أما البقية فالبوابة
تترك إحداثياتها فارغة، لذلك وُضع 250 منها على مركز بلديتها و31 على مركز ولايتها، وكلاهما
`"approximate"` ومُوضّح في `geo_method`.

**حالة الأحرف.** تُكتب أسماء المؤسسات وعناوينها بالحروف اللاتينية بحالة أحرف
عادية ("DFEP Adrar")، وتبقى المختصرات مثل DFEP أو INSFP بأحرف كبيرة، ويبقى
النص العربي كما تكتبه الوزارة. ويُكتب الرقم الترتيبي الفرنسي بالأحرف الكبيرة بصيغته المختصرة الفرنسية ("1er" و"1re" و"4e").

## الصيغ

حزمة npm توفر صيغة **JSON** (قابلة للاستيراد مباشرة):

```js
import establishments from "@geoalgeria/formation-professionnelle/data/establishments.json" with { type: "json" };
// أو عبر CDN، بدون تثبيت:
// https://cdn.jsdelivr.net/npm/@geoalgeria/formation-professionnelle/data/establishments.json
```

أدوات التحميل وأشكال السجلات **مصنفة بالكامل**: تعريفات TypeScript مضمنة في الحزمة:

```ts
import fp, { type Establishment } from "@geoalgeria/formation-professionnelle";
const all: Establishment[] = fp.establishments();
```

تتضمن حزمة npm ملفات **CSV وGeoJSON** ضمن [`data/`](data). لتنزيلها دون npm، خذ ملف zip من آخر
[إصدار على GitHub](https://github.com/yasserstudio/geoalgeria/releases) غيّر هذه الحزمة:

```
data/
  establishments.json      # 1,963 مؤسسة (مصفوفة)
  metadata.json            # المصادر، الأعداد، by_type، by_secteur، geocoded، license، updated
  csv/                     # تصدير CSV (المستودع + حزمة الإصدار، غير مضمن في tarball npm)
  geojson/                 # معالم GeoJSON (1,961 نقطة محددة الإحداثيات)
```

## شكل السجل

```json
{
  "id": "00001",
  "name": "مديرية التكوين و التعليم المهنيين  أدرار",
  "name_fr": "DFEP Adrar",
  "wilaya_code": "01",
  "commune_code": null,
  "commune": "أدرار",
  "lat": 27.871612,
  "lng": -0.276403,
  "geo_precision": "exact",
  "geo_method": "takwin",
  "source": "mfep",
  "type": "dfep",
  "type_label": "مديرية التكوين والتعليم المهنيين",
  "type_label_fr": "Direction de la formation et de l'enseignement professionnels",
  "type_label_fr_source": "translation",
  "type_label_en": "Directorate of Vocational Training and Education",
  "type_label_en_source": "translation",
  "abreviation": "DFEP ADRAR",
  "code": "0100",
  "secteur": "public",
  "adresse": "حي 103 مسكن أدرار",
  "adresse_fr": "Cité 103 logt Adrar",
  "telephone": "049364333",
  "fax": "049364332",
  "email": "dfpadrar@gmail.com",
  "site_web": null,
  "facebook": "www.facebook.com/profile.php?id=100057469388259",
  "capacite": null,
  "capacite_reelle": null,
  "surface_m2": 2443.42,
  "internat": false,
  "capacite_internat": null,
  "vocations": null
}
```

`id` سلسلة نصية غير قابلة للتفسير مكونة من تسلسل مكمل بأصفار (مثل `"00001"`)، فريدة داخل
`establishments.json`، لا تحلّلها. الأسماء ثنائية اللغة: `name` بالعربية (موجود دائما)،
`name_fr` بالفرنسية (`null` في سجلين). `type` هو رمز يطابق أحد أنواع المؤسسات العشرة
المذكورة أعلاه. `secteur` إما `"public"` أو `"prive"`. `wilaya_code` مكمل بصفر إلى رقمين
وفق مخطط الولايات الحالي الـ69، ويُشتق بمطابقة بلدية المصدر؛ `commune_code` حاليا دائما `null` في هذا المصدر (لا يوجد رمز ONS منشور
من طرف takwin.dz). `lat`/`lng`، وكذلك `geo_precision`/`geo_method` معهما، قيمتها `null`
لسجلين غير محددي الإحداثيات؛ عند وجودها، `geo_precision` تكون
`"exact"` أو `"approximate"` و`geo_method` تسجل مصدر الإحداثية: `takwin` لنقطة منشورة،
و`commune` أو `wilaya` لمركز يحل محل إحداثية لم تملأها البوابة قط. `capacite`
(النظرية) و`capacite_reelle` (الفعلية) هما عدد المقاعد؛ `internat` يشير إلى توفر الإقامة
الداخلية مع `capacite_internat` اختياري. `vocations` مصفوفة تخصصات عند توفرها.

## هل تحتاج التقسيمات الإدارية أيضا؟

إذا كنت تحتاج أيضا الولايات والدوائر والبلديات للربط، استخدم الحزمة الرئيسية
**[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)**: توفر مجموعة بيانات التقسيم
الكاملة للـ 69 ولاية. استخدم `@geoalgeria/formation-professionnelle` عندما تحتاج *فقط*
بيانات التكوين المهني.

**الأسماء بالفرنسية والإنجليزية.** السجلات الثمانية التي اسمها بالعربية فقط تحمل ترجمتنا المراجعة في `name_fr` و`name_en`، موسومة `"translation"` في `name_fr_source` و`name_en_source` (ADR 0007). الاسم بلا وسم هو اسم المصدر نفسه.

**تسميات النوع.** `type_label` هي التسمية العربية كما تنشرها الوزارة. نضيف `type_label_fr` و`type_label_en`، موسومتين `"translation"` في `type_label_fr_source` و`type_label_en_source`؛ ولكل نوع صياغة واحدة في كل السجلات. يضم ملف CSV الأعمدة الجديدة، فاقرأ الأعمدة بأسمائها لا بمواضعها.

## المصدر

البيانات من **وزارة التكوين والتعليم المهنيين (MFEP)**، عبر [takwin.dz](https://takwin.dz).
المصدر يستخدم **مخطط 58 ولاية** (قبل الإصلاح)، ويطابق المولّد بلدياته مع التقسيم الحالي
ذي 69 ولاية. شغل `npm run fetch` لإعادة تشغيل الالتقاط المحفوظ للمصدر. الأسماء والأنواع
وبيانات الاتصال والطاقات الاستيعابية والإحداثيات كما نشرتها الوزارة.

## الترخيص والإسناد

الكود مرخص بموجب [MIT](LICENSE). البيانات الأساسية قائمة عمومية واقعية كما تنشرها **وزارة
التكوين والتعليم المهنيين (MFEP)**. لا تدّعي GeoAlgeria أي حقوق على هذه الوقائع. أعد استعمالها
مع ذكر MFEP كمصدر وذكر [GeoAlgeria](https://geoalgeria.com) للتجميع. لا تذكر MFEP أي رخصة
مفتوحة، ولذلك لا تُمنح أي رخصة هنا. تحقق من الوزارة للحصول على معلومات رسمية ومحدثة.

[توثيق API ومرجع الحقول →](https://geoalgeria.com/data/docs/formation-professionnelle) · [تصفح جميع الحزم →](https://geoalgeria.com/data)

---

من إنجاز [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

المشروع مجاني ويبقى كذلك، والاستوديو نفسه ينجز لعملائه خرائط ومواقع ويب وتطبيقات هاتف وبيانات مفتوحة.

[English](README.md) | [Français](README.fr.md) | **العربية**

<div align="center">

# @geoalgeria/aviation

**كل مطار مدني في الجزائر، كبيانات يمكنك تثبيتها.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/aviation)](https://www.npmjs.com/package/@geoalgeria/aviation)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/aviation)](https://www.npmjs.com/package/@geoalgeria/aviation)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

36 مطارا مدنيا عبر الجزائر، بالأسماء الرسمية، **رموز OACI (ICAO) وIATA**، العناوين البريدية،
أرقام الهاتف، المواقع الإلكترونية، الإحداثيات الجغرافية (GPS)، والربط بالولاية. المصدر:
ANAC (السلطة الوطنية للطيران المدني)، مع رموز IATA وثلاثة مطارات غائبة عن خريطة ANAC مأخوذة
من OurAirports. متوفر بصيغ JSON وCSV وGeoJSON.
جزء من [GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/aviation
```

```js
import aviation from "@geoalgeria/aviation";

const all = aviation.airports();                 // 36
const algiers = aviation.airportByIcao("DAAG");  // هواري بومدين، iata "ALG"
const byIata = aviation.airportByIata("TLM");     // تلمسان، من تدفق رحلات
const inOran = aviation.airportsByWilaya(31);     // مطارات الولاية 31

// كل سجل يحتوي على إحداثيات: الترتيب حسب المسافة، الخرائط، أو أقرب مطار في بضعة أسطر.
```

## ما يمكنك بناؤه

- **البحث عن أقرب مطار**: إحداثيات في كل سجل، جاهزة للترتيب حسب المسافة.
- **تحويل OACI/IATA ↔ مطار**: ربط أي من الرمزين، من تدفق رحلات أو نظام حجز أو جدول مواعيد، بالأسماء وجهات الاتصال والمواقع.
- **السفر والنقل**: ربط ولاية أو نقطة بالمطار الذي يخدمها.
- **الخرائط**: طبقة نقاط GeoJSON جاهزة للاستخدام لشبكة المطارات المدنية بالكامل.

## المحتوى

| مجموعة البيانات | العدد | ملاحظات |
| --- | --- | --- |
| المطارات المدنية | **36** | الاسم الرسمي، رمزا OACI وIATA، العنوان، الهاتف، الموقع الإلكتروني، الإحداثيات |
| الخطوط الجوية المباشرة | **284** | خطوط اتجاهية مع المشغّل والحالة ومستوى الإثبات وقائمة المراجع |
| الخطوط الجوية المخطّطة | **21** | معلن عنها ولم تبدأ بعد؛ مجموعة منفصلة، وليست حالة |
| شركات الطيران | **2** | شركات الطيران التي تشغّل الخطوط، مع رمزي OACI وIATA، بأسماء بثلاث لغات |
| أطراف الخطوط | **94** | طرفا كل خط (28 مطارا جزائريا و66 مطارا أجنبيا)، بأسماء بثلاث لغات |

تغطي **33 ولاية**، كل مطار محدد الإحداثيات ويحمل رمز IATA. `wilaya_code` مرتبط بنموذج الـ 69
ولاية في [`geoalgeria`](https://www.npmjs.com/package/geoalgeria).

الخطوط المخطّطة مأخوذة من جداول رحلات أودعتها الخطوط الجوية الجزائرية. خط الجزائر-باماكو، في الاتجاهين، حالته `verified`: أعلنت الشركة استئنافه في 8 ديسمبر 2026 بخمس رحلات أسبوعيا ابتداء من 28 مارس 2027. أما أثينا ومسقط (عبر الدوحة) ووارسو (عبر بودابست) فحالتها `listed`. وخطوط الدوحة وبودابست التي تمس الجزائر تعمل أصلا، لذا ليس لها سطر مخطّط.

كل طرف من أطراف الخطوط (طرفا كل قوس، بما في ذلك المطارات الأجنبية) يحمل اسما بثلاث لغات:
`name` (بالفرنسية؛ تسمية Wikidata الفرنسية للمطارات الأجنبية، وأسلوب ANAC للمطارات
الجزائرية) و`name_en` و`name_ar`، مطابقة عبر Wikidata برمز IATA ومدققة مقابل
الإحداثيات المرفقة. الخطوط تتغير موسميا، لذا يسجل `metadata.routes_as_of` تاريخ آخر تدقيق
للشبكة مقابل جداول الرحلات: لقطة مؤرخة، لا حقيقة دائمة.

حقل `carrier` في كل خط هو رمز IATA لشركة طيران في `airlines()`. لكل شركة طيران رمز OACI،
واسمها بالإنجليزية والفرنسية والعربية، ومصدر كل اسم؛ و`airlineByIata("AH")` تعيد واحدة منها. الخطوط مفتوحة لكل شركات الطيران التي تخدم الجزائر،
بما فيها الخطوط الداخلية. تضم هذه النسخة الخطوط الدولية والداخلية للخطوط الجوية الجزائرية، وخطوط شركة الخطوط الجوية الداخلية داخل الجزائر، وتُضاف شركات
الطيران الأخرى كلما تم التحقق من خطوطها.

مراجع كل خط روابط بسيطة. `source` هو المرجع الأساسي، و`sources` هي كل الروابط التي
يستند إليها السطر، لأن السطر الواحد قد يستند إلى أكثر من وثيقة: بيان إطلاق للخط وتواريخه،
وتقرير أقدم لفتح البيع لرقم الرحلة، وتقرير برنامج للأيام.

| الحقل | النوع | ملاحظات |
| --- | --- | --- |
| `source` | `string` | المرجع الأساسي، ويساوي دائما `sources[0]` |
| `sources` | `string[]` | كل الروابط التي يستند إليها السطر، مرتبة، وغير فارغة أبدا، وبلا تكرار، و`sources[0]` هو `source` نفسه |

في CSV تُكتب `sources` في عمود واحد بجانب `source`، والروابط مفصولة بمسافة كما في عمود
`days`: فالرابط لا يحتمل مسافة، لذا يُقسم الحقل بسهولة. وفي GeoJSON تبقى مصفوفة حقيقية
داخل `properties`. أُضيفت في 2.9.0، و`source` يحتفظ بمعناه وقيمته.

33 من أصل 36 مأخوذة من خريطة ANAC نفسها. أما الثلاثة الأخرى، حاسي الرمل (`HRM`) والمشرية
(`MZW`) والأغواط (`LOO`)، فهي غائبة عنها ومأخوذة من OurAirports، لذا تحمل
`source: "ourairports"` وبدون حقول اتصال.

## الصيغ

حزمة npm توفر صيغة **JSON** (قابلة للاستيراد مباشرة):

```js
import airports from "@geoalgeria/aviation/data/airports.json" with { type: "json" };
// أو عبر CDN، بدون تثبيت:
// https://cdn.jsdelivr.net/npm/@geoalgeria/aviation/data/airports.json
```

أدوات التحميل وأشكال السجلات **مصنّفة بالكامل**: تعريفات TypeScript مضمّنة في الحزمة:

```ts
import aviation, { type Airport } from "@geoalgeria/aviation";
const airports: Airport[] = aviation.airports();
```

تتضمن حزمة npm ملفات **CSV وGeoJSON** ضمن [`data/`](data). لتنزيلها دون npm، خذ ملف zip من آخر
[إصدار على GitHub](https://github.com/yasserstudio/geoalgeria/releases) غيّر هذه الحزمة:

```
data/
  airports.json            # 36 مطارا (مصفوفة)
  airlines.json            # شركتا طيران (مصفوفة)
  metadata.json            # المصادر، الأعداد، الترخيص، updated
  csv/airports.csv         # المستودع + حزمة الإصدار (غير مضمّن في tarball npm)
  geojson/airports.geojson # معالم نقطية (جميع الـ 36 محددة الإحداثيات)
```

## شكل السجل

```json
{
  "id": "daag",
  "name": "Aéroport d’Alger - Houari Boumediene",
  "name_ar": "مطار الجزائر - هواري بومدين",
  "name_ar_source": "translation",
  "name_en": "Algiers - Houari Boumediene Airport",
  "name_en_source": "translation",
  "wilaya_code": "16",
  "commune_code": null,
  "commune": null,
  "lat": 36.69951171485545,
  "lng": 3.210846808533331,
  "geo_precision": "exact",
  "geo_method": "source_point",
  "source": "anac",
  "refs": { "icao": "DAAG", "iata": "ALG" },
  "icao": "DAAG",
  "iata": "ALG",
  "address": "Alger BP 164 Dar El Beida",
  "address_ar": "الجزائر صندوق بريد 164 الدار البيضاء",
  "address_ar_source": "translation",
  "phone": "+21323199230",
  "website": "https://www.aeroportalger.dz/"
}
```

`id` هو رمز OACI بأحرف صغيرة. `icao` يطابق دائما النمط `DA[A-Z]{2}`. `iata` يحمل رمز IATA،
مملوءا في السجلات الـ 36 كلها لكنه يبقى من نوع nullable حتى لا يكون مطار بلا رمز مخصص كسرا
للعقد. `wilaya_code` مكمّل بصفر إلى رقمين ويرتبط بولايات GeoAlgeria؛ هذه المجموعة تغطي مستوى
الولاية فقط، لذا `commune_code` و`commune` قيمتهما دائما `null`. كل نقطة تأتي مباشرة من
الإحداثية التي ينشرها مصدرها، لذا `geo_precision` قيمتها دائما `"exact"` و`geo_method` قيمتها
دائما `"source_point"`: لا شيء هنا قيمة احتياطية أو تخفيض دقة. `source` هو مفتاح قصير يُحلّ في
`metadata.sources[]`، إما `"anac"` أو `"ourairports"`، و`refs` يكرر `icao` و`iata` في المستوى
الأعلى. سجل ANAC واحد (`dabs`، تبسة) لديه `phone` بقيمة `null` حيث لا تذكر ANAC رقما؛ وسجلات
OurAirports الثلاثة لديها `address` و`phone` و`website` بقيمة `null`، وهي حقول لا ينشرها
OurAirports.

## هل تحتاج التقسيمات الإدارية أيضا؟

إذا كنت تحتاج أيضا الولايات والدوائر والبلديات للربط، استخدم الحزمة الرئيسية
**[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)**، توفر مجموعة بيانات التقسيم
الكاملة للـ 69 ولاية التي يشير إليها `wilaya_code` هنا. استخدم `@geoalgeria/aviation`
عندما تحتاج *فقط* بيانات المطارات.

**حالة الأحرف.** تُكتب أسماء المطارات وعناوينها بالحروف اللاتينية بحالة أحرف
عادية: "Aéroport de JIJEL/FERHAT ABBAS" يصبح "Aéroport de Jijel/Ferhat Abbas"،
وتتبعها أسماء طرفي كل خط. وتبقى المختصرات مثل ENNA أو AVA بأحرف كبيرة.

**أسماء المطارات بالعربية والإنجليزية.** تنشر ANAC مطاراتها الـ33 بالفرنسية فقط، وتحمل السجلات الثلاثة من OurAirports هنا اسما فرنسيا أيضا، لذا فإن `name_ar` و`name_en`، و`address_ar` للمطارات الـ33 التي لها عنوان، هي ترجمتنا المراجَعة (`"translation"` في `name_ar_source` و`name_en_source` و`address_ar_source`، ADR 0007). في ملف CSV، اقرأ الأعمدة بأسمائها لا بترتيبها.

## المصدر

البيانات من **ANAC (السلطة الوطنية للطيران المدني)**، عبر خريطة المطارات العامة
(<https://www.anac.dz/en/carte-des-aeroports-3/>). شغّل `npm run fetch` لإعادة توليد جميع
المخرجات من الخريطة الحية؛ عملية البناء تتبع iframe الخريطة لذا لن تتعطل عند تحديث إصدار
ANAC، وتفشل بوضوح إذا تغيّر عدد المطارات أو تنسيق OACI. يتم تحديد `wilaya_code` عبر أقرب
مركز بلدية من مجموعة بيانات `geoalgeria` (الحزمة الرئيسية توفر مراكز البلديات وليس مضلعات
الحدود).

لا تنشر ANAC سوى رموز OACI وتغفل ثلاثة مطارات، لذا تقرأ عملية البناء نفسها أيضا ملف
`airports.csv` الخاص بـ**[OurAirports](https://ourairports.com/data/)** والموضوع في الملك
العام. تُربط رموز IATA عبر رمز OACI، ولأن تطابق الرمز وحده ليس دليلا على أن السطرين يصفان
المكان نفسه، تُؤكَّد كل عملية ربط مقابل إحداثية ANAC نفسها وتفشل عملية البناء عند تجاوز 5 كم.
الفارق المرصود يتراوح بين 0.31 و2.15 كم، وأقصاه ورقلة (`DAUU`/`OGX`)، التي يحمل مدخلها في
OurAirports اسم مطار عين البيضاء بدل اسم المدينة.

المصدران كلاهما وثيقتان حيّتان، لذا يحمل كل مدخل في `metadata.sources[]` حقل `snapshot`:
الرابط الذي جرى تحميله فعليا، وبصمة SHA-256 لبايتاته، وحجمه، و`Last-Modified` حين ينشره
المصدر. `retrieved` يسجّل متى طلبنا؛ و`snapshot` يسجّل ما حصلنا عليه. يمكنك التحقق بنفسك عبر
`curl -sL <snapshot.url> | shasum -a 256`. هو إثبات وليس تثبيتا: تغيّر المصدر لا يُفشل
عملية البناء أبدا.

## الترخيص والإسناد

الكود مرخّص بموجب [MIT](LICENSE). سجلات ANAC قائمة عمومية واقعية كما تنشرها **ANAC**.
لا تدّعي GeoAlgeria أي حقوق على هذه الوقائع. أعد استعمالها مع ذكر ANAC كمصدر وذكر
[GeoAlgeria](https://geoalgeria.com) للتجميع. لا تذكر ANAC أي رخصة مفتوحة، ولذلك لا تُمنح
أي رخصة هنا. أما رموز IATA والمطارات الثلاثة الإضافية فمن OurAirports، التي تضع بياناتها
في الملك العام. تحقق من ANAC للحصول على معلومات رسمية ومحدّثة.

[توثيق API ومرجع الحقول →](https://geoalgeria.com/data/docs/aviation) · [تصفح جميع الحزم →](https://geoalgeria.com/data)

---

من إنجاز [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

المشروع مجاني ويبقى كذلك، والاستوديو نفسه ينجز لعملائه خرائط ومواقع ويب وتطبيقات هاتف وبيانات مفتوحة.

[English](README.md) | [Français](README.fr.md) | **العربية**

<div align="center">

# @geoalgeria/tourisme

**البنية التحتية السياحية في الجزائر، كبيانات يمكنك تثبيتها.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/tourisme)](https://www.npmjs.com/package/@geoalgeria/tourisme)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/tourisme)](https://www.npmjs.com/package/@geoalgeria/tourisme)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

4,258 موقعا سياحيا محدد الإحداثيات عبر 69 ولاية في الجزائر، **فنادق**، معالم سياحية،
مواقع تاريخية، ينابيع حرارية ومساحات محمية، كل منها بإحداثياته، وربطه بالولاية،
وإسناد المصدر. المصادر: **ASAL Geoportail** (الينابيع الحرارية)، **OpenStreetMap** (الفنادق،
المعالم السياحية، المواقع التاريخية، الحدائق) و**Wikidata** (المواقع التراثية، المتاحف،
الحدائق). متوفر بصيغ JSON وCSV وGeoJSON.
جزء من [GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/tourisme
```

```js
import tourisme from "@geoalgeria/tourisme";

const everything = tourisme.all();               // 4,258
const hotels = tourisme.lodging();               // 1,571
const springs = tourisme.thermalSprings();        // 282
const inTipaza = tourisme.byWilaya(42);           // كل المواقع السياحية في الولاية 42
const ruins = tourisme.byLayer("historic");       // 1,178 موقع تاريخي

// كل سجل يحتوي على إحداثيات، الترتيب حسب المسافة، الخرائط، أو أقرب موقع في بضعة أسطر.
```

## ما يمكنك بناؤه

- **تطبيقات سياحية**: دليل قابل للبحث للفنادق والمعالم السياحية والمواقع التاريخية حسب الولاية.
- **البحث عن أقرب موقع**: إحداثيات في كل سجل، جاهزة للترتيب حسب المسافة.
- **الخرائط**: طبقات نقاط GeoJSON جاهزة للاستخدام لشبكة السياحة بالكامل.
- **أدلة الينابيع الحرارية**: درجة الحرارة، التدفق، الارتفاع والتركيبة المعدنية لـ 282 ينبوعا.
- **التراث والثقافة**: مواقع تاريخية ومعالم أثرية ومواقع أثرية مرتبطة بـ Wikipedia/Wikidata.

## المحتوى

| الطبقة | الدالة | العدد | ملاحظات |
| --- | --- | --- | --- |
| الإقامة | `lodging()` | **1,571** | فنادق، نزل، بيوت ضيافة، شاليهات، ملاجئ جبلية |
| المعالم السياحية | `attractions()` | **1,200** | متاحف، مطلات، كهوف، شلالات، حدائق حيوان |
| التاريخي | `historic()` | **1,178** | مواقع أثرية، أطلال، نصب تذكارية، حصون، قلاع |
| الينابيع الحرارية | `thermalSprings()` | **282** | درجة الحرارة، التدفق، الارتفاع، المعدنية |
| الحدائق | `parks()` | **27** | حدائق وطنية، محميات طبيعية، مساحات محمية |
| **المجموع** | `all()` | **4,258** | |

تغطي **69 ولاية**. `wilaya_code` مرتبط بنموذج الـ 69 ولاية في
[`geoalgeria`](https://www.npmjs.com/package/geoalgeria).

**المواقع العسكرية خارج نطاق هذه الحزمة.** حُذف 22 مرفقا عسكريا ومرفقا للدرك ما زال في
الخدمة بتاريخ 2026-10-29: 15 في طبقة الإقامة (فنادق عسكرية، ومركز راحة للجيش، والدائرة
الوطنية للجيش، وسكنات عسكرية)، وأربعة في الطبقة التاريخية (حي عسكري، وقيادة بحرية، وفرقة
درك، وقاعدة عسكرية باسم)، وثلاث وحدات درك كانت طبقة المعالم السياحية قد أخذتها. وتبعتها أماكن الشرطة
بتاريخ 2026-12-12: سبعة فنادق ونُزل ومراكز راحة للشرطة وحي سكني للشرطة في طبقة الإقامة،
وفرقة للشرطة القضائية كانت طبقة المعالم السياحية قد أخذتها. وتبعها في اليوم نفسه مرفق للناحية العسكرية الثالثة
ما زال في الخدمة كان موسوما على أنه مدينة ألعاب في طبقة المعالم السياحية، ومعه قلعة المرسى الكبير
الواقعة داخل القاعدة البحرية العاملة. ومعرفاتها
محفوظة نهائيا في [`data/retired-ids.json`](data/retired-ids.json)، الذي يضم 90 معرّفا محفوظا في المجموع. أما التراث العسكري من
الفترة الاستعمارية فيبقى منشورا: الحصون القديمة والأسوار والثكنات ومخيمات الجيش الفرنسي
السابقة ومنصات إطلاق CIEES (من 1952 إلى 1967) تظهر كتراث.

**النقاط التي لا تحمل اسما حقيقيا حُذفت أيضا.** حُذفت 22 نقطة من OpenStreetMap، 20 في الجزائر
العاصمة و2 في بومرداس، 21 عملا فنيا وشقة واحدة، بتاريخ 2026-12-10: كان اسمها الوحيد رمز جرد
("112PA123456,87,IN,INV") أو رقما فقط ("213406")، ولا يوجد وسم آخر يسمي المكان. ومعرفاتها
محفوظة في الملف نفسه. وتبعتها ثماني نقاط أخرى بتاريخ 2026-12-12: ثلاث قطع نخيل في ورقلة مرقمة
من "2-10" إلى "2-12"، وفندق اسمه "2015"، وأربعة أحياء سكنية موسومة كأعمال فنية أو معالم
("435 logts" و"Cité 96 logts" و"Cite 800 log chahmi" و"logement lpp -chantier-").
وحُذفت اثنتان وعشرون نقطة أخرى في اليوم نفسه، اسمها مجرد رمز عمارة أو قطعة أو مسح
مثل "A1" أو "CS2" أو "D1" أو "HR001" أو "Îlot 616".

ومعرّف عنصر Wikidata ليس اسما كذلك. كانت مغارة داهرج في قالمة (`attraction-847`) تحمل معرّف
عنصرها الخام "Q138820394" اسما لها؛ وهي الآن "Dahredj"، من التسمية الوحيدة للعنصر. أما النصب
"1954-1962" (`historic-667`) فيحتفظ باسمه، لأن سنوات حرب الاستقلال هي اسمه.

## الصيغ

حزمة npm توفر صيغة **JSON** (قابلة للاستيراد مباشرة):

```js
import lodging from "@geoalgeria/tourisme/data/lodging.json" with { type: "json" };
// أو عبر CDN، بدون تثبيت:
// https://cdn.jsdelivr.net/npm/@geoalgeria/tourisme/data/lodging.json
```

أدوات التحميل وأشكال السجلات **مصنّفة بالكامل**، تعريفات TypeScript مضمّنة في الحزمة:

```ts
import tourisme, { type Lodging, type ThermalSpring } from "@geoalgeria/tourisme";
const hotels: Lodging[] = tourisme.lodging();
const springs: ThermalSpring[] = tourisme.thermalSprings();
```

تتضمن حزمة npm ملفات **CSV وGeoJSON** ضمن [`data/`](data). لتنزيلها دون npm، خذ ملف zip من آخر
[إصدار على GitHub](https://github.com/yasserstudio/geoalgeria/releases) غيّر هذه الحزمة:

```
data/
  lodging.json            # 1,571 إقامة
  attractions.json        # 1,200 معلم سياحي
  historic.json           # 1,178 موقع تاريخي
  thermal-springs.json    # 282 ينبوع حراري
  parks.json              # 27 حديقة
  metadata.json           # المصادر، الأعداد، التغطية
  retired-ids.json        # معرفات لن يحملها أي سجل مرة أخرى
  csv/                    # ملفات CSV (المستودع + حزمة الإصدار، غير مضمّنة في tarball npm)
  geojson/                # معالم GeoJSON
```

## شكل السجل

**الإقامة** (فنادق، نزل، بيوت ضيافة):

```json
{
  "id": "lodging-1",
  "name": "عريان الراس",
  "name_ar": "عريان الراس تسابيت",
  "wilaya_code": "01",
  "commune_code": null,
  "commune": null,
  "lat": 28.4162728,
  "lng": -0.2620846,
  "geo_precision": "exact",
  "geo_method": "osm",
  "source": "osm",
  "refs": { "osm": "8107956617" },
  "type": "alpine_hut"
}
```

`type` يأخذ إحدى القيم: `hotel`، `hostel`، `guest_house`، `apartment`، `chalet`، `motel`،
`alpine_hut`. الحقلان `name_fr` و`name_ar` موجودان فقط حيث يحمل OpenStreetMap تلك اللغة.
و`source` مفتاح قصير يُحلّ في `metadata.sources[]`، بينما تعيش المعرّفات الخارجية في `refs`
(`refs.osm` هو معرّف OSM كسلسلة نصية، و`refs.wikidata` معرّف QID، و`refs.wikipedia` رابط
لغوي بالشكل `"<اللغة>:<العنوان>"`). طبقات OSM الأربع لا تحمل أي ربط بالبلدية، لذا يبقى
`commune_code` و`commune` فارغين فيها، إلا في المواقع الأربعة التي أعاد تصحيح مُراجَع
ربطها بالولاية التي منحها إصلاح لبلديتها (quality/overrides/tourisme.json)، والتي تحمل
`commune_code` المُستمد من التصحيح.

تحمل خمسة سجلات اسما عربيا للبلدية، `commune_ar`، مع `commune_ar_source: "derived"` (مأخوذ من بلدياتنا،
انظر ADR 0007): إقامتان ومعلمان سياحيان وينبوع حراري واحد. وقد يحمل سجل إقامة أو معلم سياحي
قيمة `commune_ar` بينما `commune` فيه فارغ. وتخلو بقية السجلات من هذين الحقلين.

حقول الاتصال والتصنيف الاختيارية موجودة حيث ينشرها المصدر، وغائبة فيما عدا ذلك، وليست
فارغة أبدًا. في الإقامة: `address` (206 سجلات)، و`phone` (203، وقد تحوي عدّة أرقام مفصولة
بـ `;` كما يبوّبها OSM)، و`website` (84)، و`stars` (60)، و`rooms` (24). في المعالم السياحية:
`description` (23). في المواقع التاريخية: `heritage_status` (17، مثل
`"part of UNESCO World Heritage Site"`) و`heritage` (12، مستوى الحماية في OSM). ويُحذف `address` حين لا يسمّي سوى مكانٍ بعينه
(إقامة واحدة، "Centre ville").

معظم سجلات هذه الطبقات الأربع مصدرها OpenStreetMap، لكن 110 سجلات مصدرها Wikidata
(32 معلمًا سياحيًا، و75 موقعًا تاريخيًا، و3 حدائق). هذه السجلات تحمل `source` بقيمة `"wikidata"`
ومعرّف QID في `refs.wikidata` دون `refs.osm`. وقيمة `geo_method` فيها هي `"wikidata"` أيضًا،
إلا في `attraction-842` الذي نقلت مراجعة نقطته إلى عقدة OpenStreetMap. وهي مرخّصة بـ CC0 لا بـ ODbL،
لذا رشّح حسب `source` إن كان التمييز مهمًّا لإسنادك. إجمالًا، 236 سجلًا تحمل معرّف QID من
Wikidata و100 سجلّ تحمل رابط Wikipedia.

**التصحيحات المراجَعة.** تسعة سجلات تحمل `review_status: "corrected"` مع `reviewed_at`
و`reviewed_by` و`review_evidence` (قائمة روابط). خمسة منها نُقلت إلى الولاية التي منحها إصلاح
لبلديتها: إقامتان ومعلمان سياحيان وينبوع حراري. وثلاثة استُبدلت نقطتها بعقدة OpenStreetMap وصارت
قيمة `geo_method` فيها `"osm"`: `attraction-842` (كهف يبقى `source: "wikidata"`) وينبوعان حراريان،
`thermal-spring-61` و`thermal-spring-64`، يبقيان `source: "asal"`. وواحد، `attraction-847`، سُمّي
من عنصره في Wikidata. القرارات مدرجة في `quality/overrides/tourisme.json` في المستودع، الذي
يسجل أيضًا مرشحَين للمراجعة أُغلقا دون تغيير. وتتضمن ملفات CSV الأعمدة `commune_ar`
و`commune_ar_source` وأعمدة المراجعة، فاقرأ أعمدة CSV بأسمائها لا بمواضعها.

**ينبوع حراري** (مصدره ASAL Geoportail، مع الخصائص الفيزيائية):

```json
{
  "id": "thermal-spring-1",
  "name": "Forage Dar Ouad",
  "wilaya_code": "43",
  "commune_code": null,
  "commune": "BENI H'MIDENE",
  "lat": 36.4625,
  "lng": 6.4827778,
  "geo_precision": "exact",
  "geo_method": "asal",
  "source": "asal",
  "type": "forage",
  "temperature_c": 32,
  "debit_l_s": 15,
  "altitude_m": 423,
  "minerality": "BICARBONATEE CALCIQUE"
}
```

`type` يأخذ إحدى القيم: `hammam`، `ain`، `source`، `forage`. الخصائص الفيزيائية
(`temperature_c`، `debit_l_s`، `altitude_m`، `minerality`) مأخوذة مباشرة من مجموعة
بيانات ASAL، و`minerality` هي الوحيدة الاختيارية منها. هذه هي الطبقة الوحيدة التي تسمّي
بلدية، عبر `commune`، أي اسم لا رمز `commune_code` من الديوان الوطني للإحصائيات، الذي يبقى
فارغًا إلا في المَنبع الذي أعاد تصحيح مُراجَع ربطه بولايته الحالية.

`wilaya_code` مكمّل بصفر إلى رقمين في جميع الطبقات ويرتبط بولايات GeoAlgeria.

**حالة الأحرف.** تُكتب أسماء الأماكن وعناوينها بالحروف اللاتينية بحالة أحرف
عادية ("Hôtel Nakhil")، وتبقى المختصرات مثل APC أو CPIE أو SNVI بأحرف كبيرة.

## هل تحتاج التقسيمات الإدارية أيضا؟

إذا كنت تحتاج أيضا الولايات والدوائر والبلديات للربط، استخدم الحزمة الرئيسية
**[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)**: توفر مجموعة بيانات التقسيم
الكاملة للـ 69 ولاية التي يشير إليها `wilaya_code` هنا. استخدم `@geoalgeria/tourisme`
عندما تحتاج *فقط* البيانات السياحية.

## الحد الأدنى للجودة

تحمي اختبارات المستودع هذه اللقطة من التراجع الصامت: يجب ألا تنخفض تغطية
الأسماء بالفرنسية والعربية عن 28.76٪، ويجب أن يحتفظ كل سجل محدد جغرافيًا
بالحقلين `geo_precision` و`geo_method`، وألا تتراجع حقول الاتصال والتفاصيل
المتاحة حاليًا للإقامة، وأن تبقى مراجع OpenStreetMap المشتركة بين الفئات ضمن
حدود صريحة. هذه حدود لمنع التراجع وليست ادعاءً بالشمول؛ ويمكن لتحديث موثّق
أكبر أن يرفعها.

## المصدر

البيانات من ثلاثة مصادر:

- **ASAL Geoportail**: الينابيع الحرارية (درجة الحرارة، التدفق، الارتفاع، التركيبة المعدنية).
  بيانات حكومية عامة.
- **OpenStreetMap**: الفنادق، المعالم السياحية، المواقع التاريخية والحدائق. مرخّصة بموجب
  [ODbL](https://opendatacommons.org/licenses/odbl/).
- **Wikidata**: المواقع التراثية، المتاحف وبيانات الحدائق الوصفية. مرخّصة بموجب
  [CC0](https://creativecommons.org/publicdomain/zero/1.0/).

## الترخيص والإسناد

الكود مرخّص بموجب [MIT](LICENSE). البيانات مرخّصة بموجب
[ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) في مجملها، لأن قاعدة البيانات
مشتقّة من OpenStreetMap. أجزاؤها:

- الطبقات من OSM (المعالم والمواقع التاريخية والإقامة والمتنزهات): © مساهمو OpenStreetMap، [ODbL](https://opendatacommons.org/licenses/odbl/).
- السجلات من Wikidata: [CC0](https://creativecommons.org/publicdomain/zero/1.0/).
- الينابيع الحرارية: قائمة عمومية واقعية كما تنشرها ASAL. لا تذكر ASAL أي رخصة مفتوحة،
  ولذلك تشمل ODbL هذا التجميع لا سجلات ASAL نفسها. اذكر ASAL كمصدر.

تحقق من المصادر الأصلية للحصول على معلومات رسمية ومحدّثة.

[توثيق API ومرجع الحقول →](https://geoalgeria.com/data/docs/tourisme) · [تصفح جميع الحزم →](https://geoalgeria.com/data)

---

من إنجاز [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

المشروع مجاني ويبقى كذلك، والاستوديو نفسه ينجز لعملائه خرائط ومواقع ويب وتطبيقات هاتف وبيانات مفتوحة.

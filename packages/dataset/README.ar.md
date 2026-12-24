[English](README.md) | [Français](README.fr.md) | **العربية**

# GeoAlgeria

> حزمة البيانات الجغرافية الجزائرية: 69 ولاية، 551 دائرة، 1,541 بلدية. بأمر `npm install` واحد.

هل لا زلت تنسخ قوائم الولايات من ملفات PDF؟ هل لا زلت تستخدم بيانات عالقة عند 48 ولاية؟ GeoAlgeria هي أول بيانات جغرافية جزائرية قابلة للتثبيت عبر npm ومُتحقق منها بالتكامل المستمر، محدّثة وفق إصلاح 2026. JSON، CSV، GeoJSON، SQL، TypeScript.

[![CI](https://github.com/yasserstudio/geoalgeria/actions/workflows/ci.yml/badge.svg)](https://github.com/yasserstudio/geoalgeria/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/geoalgeria)](https://www.npmjs.com/package/geoalgeria)
[![npm downloads](https://img.shields.io/npm/dm/geoalgeria)](https://www.npmjs.com/package/geoalgeria)
[![License: see LICENSE](https://img.shields.io/badge/License-MIT%20code%2C%20mixed%20data-green.svg)](LICENSE)

---

## حقائق سريعة

تضم الجزائر **69 ولاية** و**1,541 بلدية**، رسمياً منذ **أفريل 2026**، وتنقسم كل ولاية إلى دوائر. يعكس ذلك إصلاحين إقليميين: القانون 19-12 (2019، أضاف الولايات 49 إلى 58) والقانون رقم 26-06 المؤرخ في 4 أفريل 2026 (أضاف الولايات 59 إلى 69)، المنشور في [*الجريدة الرسمية* رقم 25 بتاريخ 5 أفريل 2026](https://www.joradp.dz/FTP/jo-arabe/2026/A2026025.pdf). يُنمذج GeoAlgeria جميع الولايات الـ 69 بعد الإصلاح مع الرموز البريدية والإحداثيات الجغرافية والأسماء ثنائية اللغة. تحتوي هذه النسخة على كامل **1,541 سجل بلدية** و**551 دائرة في مجموعة البيانات**. هذا هو العدد الخاص بهذه المجموعة وليس عدداً رسمياً: لم يُنشر أي عدد وطني رسمي للدوائر بعد إصلاح 2026 (المرسوم 26-206 المؤرخ في 25 مايو 2026 يحدد مقار الدوائر فقط)، والعدد 564 الذي كان هذا الملف يصفه بالرسمي كان يشمل 9 دوائر وهمية ناتجة عن 13 سجل بلدية مكرراً، كما يسجل [سجل التغييرات](CHANGELOG.md) في الإصدار 1.1.2. آخر تحقق: سبتمبر 2026.

**142 من الـ 551 محددة بمرسوم.** المرسوم التنفيذي رقم 26-253 المؤرخ في 15 يوليو 2026، المنشور في *الجريدة الرسمية* رقم 52 بتاريخ 21 يوليو 2026، يحدد البلديات التي ينشطها كل رئيس دائرة في الولايات 3 و 5 و 7 و 12 و 13 و 14 و 17 و 26 و 28 و 32 ومن 59 إلى 69، ويسمي فيها 142 دائرة. ويترك الولايات الـ 48 الأخرى تحت المرسوم رقم 91-306 المؤرخ في 24 أوت 1991، وقوائمها التي تحملها هذه المجموعة تبلغ 409. قراءة الملحق في [`research/_dairas/`](../../research/_dairas/).

**كل دائرة تبين إلى أي حد قورنت قائمة بلدياتها بالجريدة الرسمية** (`audit.status` في `dairas.json`). 210 مقروءة من جدول ولاية كامل في مرسوم (الـ 142 من 26-253 و 68 من المرسوم 21-198 لسنة 2021)، ولكل منها المرسوم والمادة والصفحة وملف PDF *للجريدة الرسمية*. 275 تتوافق مع جدول 1991 في المرسوم 91-306، المعدل بالمرسوم 92-66 حيث ينطبق؛ ولم يتم البحث في التعديلات اللاحقة بشكل شامل. 66 لا تحمل أي درجة بعد: المقاطعات الإدارية الـ 13 للجزائر العاصمة (`kind` `circonscription`)، التي أعادت تنظيمها نصوص من 1997 إلى 2000 لم تقرأها هذه المراجعة؛ و 43 أخرى تختلف عن جدول 1991 دون العثور على نص معدل؛ و 10 لا تتوافق معه إلا بمطابقة ضعيفة. ولكل دائرة أيضا `name_ar` مع مصدره، باستثناء ثلاث (91 و 274 و 279) لا يسميها أي مرسوم مقروء كما هي اليوم. لم تغير المراجعة أي دائرة أو بلدية؛ وهو في [`research/_daira-audit/`](../../research/_daira-audit/).

---

## لماذا GeoAlgeria؟

سئمت من مجموعات البيانات التي لا تزال تعتقد أن الجزائر تضم 48 ولاية؟ نحن أيضاً.

| الميزة | geoalgeria | leblad | algeria-cities |
|--------|:-:|:-:|:-:|
| جميع الولايات الـ 69 (إصلاح 2026) | ✅ | ❌ (58) | ✅ |
| الدوائر ككيانات مستقلة | ✅ | ❌ | ❌ |
| رموز بريدية لكل بلدية | ✅ | ✅ | ❌ |
| إحداثيات لكل بلدية | ✅ | ❌ | ✅ |
| جاهز للتجارة الإلكترونية (مسطّح، غير مُطبّع) | ✅ | ❌ | ❌ |
| قوالب مناطق التوصيل | ✅ | ❌ | ❌ |
| حزمة npm + TypeScript | ✅ | ✅ | ❌ |
| تصدير SQL (MySQL/PG/SQLite) | ✅ | ❌ | ✅ |
| تحقق CI عند كل commit | ✅ | ❌ | ❌ |
| تصدير GeoJSON | ✅ | ❌ | ✅ |
| ثنائي اللغة عربي + فرنسي | ✅ | ✅ | ✅ |
| آخر تحديث | 2026 | 2021 | 2023 |

مستعد للتجربة؟ انتقل إلى [التثبيت](#التثبيت) أو احصل على [ملف JSON الخام](data/ecommerce/communes.json) مباشرة.

يُشار إليه أيضاً بـ: المقاطعات الجزائرية (ولايات)، الدوائر، البلديات، مدن الجزائر، الرمز البريدي الجزائري، قائمة بلديات الجزائر JSON، Algeria GeoJSON، ولايات 2026، قاعدة بيانات ولايات الجزائر، التقسيم الإداري للجزائر.

---

## لمن هذه الحزمة؟

- **مطورو التجارة الإلكترونية**: نماذج العناوين، تكوين مناطق الشحن، التحقق من الرموز البريدية
- **مهندسو الواجهة الخلفية**: أنشئ قاعدة بياناتك بملف SQL واحد
- **مطورو الواجهة الأمامية**: قوائم منسدلة متتالية (ولاية ← دائرة ← بلدية)
- **محللو نظم المعلومات الجغرافية / البيانات**: GeoJSON مع 1,541 معلماً نقطياً
- **مطورو التكنولوجيا المدنية**: تطبيقات حكومية، بوابات المواطنين
- **الطلبة والباحثون**: بيانات نظيفة، منظمة وموثّقة جيداً

---

## التثبيت

```bash
npm install geoalgeria
```

```javascript
const dz = require('geoalgeria');
// أو في تطبيق ESM أو مع bundler: import dz from 'geoalgeria';

dz.wilayas;                    // جميع الولايات الـ 69
dz.communes;                   // جميع البلديات الـ 1,541
dz.dairas;                     // جميع الدوائر الـ 551
dz.ecommerce;                  // مجموعة بيانات مسطّحة لنماذج العناوين
dz.postOffices;                // 3,907 مكاتب بريد الجزائر
dz.atms;                       // 2,022 صراف آلي
dz.wilayaLineage;              // رمز كل ولاية في خريطتي 58 و48 ولاية
dz.burnedArea;                 // الهكتارات المحروقة حسب الولاية والشهر منذ 2001

dz.getWilaya(16);              // { name_fr: "Alger", name_ar: "الجزائر", ... }
dz.getCommunesByWilaya(16);    // 57 بلدية في الجزائر العاصمة
dz.getDairasByWilaya(16);      // دوائر الجزائر العاصمة
dz.findCommune('Oran');        // البحث بالاسم (فرنسي أو عربي، والأسماء السابقة أيضًا)
dz.search('ورقلة');            // ولايات ودوائر وبلديات مرتّبة (Node 20.19+ أو bundler)
dz.dairas.find(d => d.id === 515).audit.status; // "decree_table": بلديات تقرت مقروءة من مرسوم
dz.findByPostalCode('16000');  // البحث بالرمز البريدي
dz.getPostOfficesByCommune(1731); // مكاتب البريد في بلدية (حسب code_commune)
```

أنواع TypeScript مضمّنة مباشرة. الاستيراد الافتراضي يحتاج إلى `esModuleInterop` لأن الحزمة بصيغة CommonJS، أما `import dz = require('geoalgeria')` فلا يحتاجه.

مع أي bundler (Next.js أو Vite أو webpack) تُضمّ ملفات JSON الاثني عشر كلها، بما فيها مرايا مكاتب البريد والصرافات الآلية. إذا كنت تحتاج جزءًا واحدًا، استورد ملفه وحده: `import communes from 'geoalgeria/data/ecommerce/communes.json'` مع bundler، أو مع `with { type: 'json' }` في Node وحده.

**تستخدم هذه البيانات في الإنتاج؟** [أخبرنا](https://github.com/yasserstudio/geoalgeria/discussions): نعرض مشاريع المجتمع في الـ README.

---

## الاستخدام بدون npm

### CDN (بدون تثبيت)

```html
<script>
  fetch('https://cdn.jsdelivr.net/npm/geoalgeria/data/ecommerce/communes.json')
    .then(r => r.json())
    .then(communes => { /* ابنِ قائمتك المنسدلة */ });
</script>
```

### التجارة الإلكترونية / نماذج العناوين

احصل على `data/ecommerce/communes.json`، مسطّح، غير مُطبّع، بدون عمليات ربط:

```json
{
  "id": 541,
  "commune_name_fr": "Aïn El Ibel",
  "commune_name_ar": "عين الإبل",
  "daira_name_fr": "Aïn El Ibel",
  "wilaya_code": 17,
  "wilaya_name_fr": "Djelfa",
  "wilaya_name_ar": "الجلفة",
  "postal_code": "17011"
}
```

الرمز البريدي هو رمز مكتب بريد البلدية الرئيسي، ويدلّ أول رقمين منه على ولاية هذا المكتب يوم مُنح الرمز. مثل `code_commune`، لا يلزم أن تساوي البادئة `wilaya_code`: أبقى بريد الجزائر الترقيم القديم بعد إصلاح 2026، لذلك رمز آفلو هو `03001` وهي في الولاية 59. يشمل هذا 108 من أصل 1,540 بلدية مرمّزة، كلها في الولايات 59 إلى 69.

### تغذية قاعدة البيانات

حمّل `data/sql/full.sql` من هذا المستودع، ثم:

```bash
# PostgreSQL
psql -d mydb -f full.sql

# MySQL
mysql mydb < full.sql

# SQLite
sqlite3 mydb.sqlite < full.sql
```

### نظم المعلومات الجغرافية / الخرائط

حمّل `data/geojson/communes.geojson` من هذا المستودع، GeoJSON قياسي، يعمل مع Leaflet، Mapbox، QGIS، إلخ.

> **ملاحظة:** منذ مراجعة الصحة في الإصدار v2، تحتوي حزمة npm على **JSON وCSV وGeoJSON وSQL**، فملف `data/geojson/communes.geojson` موجود في الحزمة أيضًا. وملف zip في آخر [إصدار على GitHub](https://github.com/yasserstudio/geoalgeria/releases) غيّر هذه الحزمة يحمل شجرة `data/` نفسها لمن لا يستخدم npm.

---

## جميع الملفات

| الملف | الصيغة | السجلات | الأنسب لـ |
|-------|--------|---------|-----------|
| `data/algeria.json` | JSON | 69 ولاية + بلديات | الاستخدام بملف واحد |
| `data/wilayas.json` | JSON | 69 | قائمة الولايات فقط |
| `data/dairas.json` | JSON | 551 | قائمة الدوائر مع البلديات التابعة وبلدية المقر والنوع والأسماء العربية ومستوى المراجعة |
| `data/name-history.json` | JSON | 182 | الكتابات السابقة لأسماء الولايات والبلديات (212 كتابة لـ3 ولايات و179 بلدية)، مع النص الذي عوّض كل واحدة منها |
| `data/phone-code-provenance.json` | JSON | 11 | سبب حمل الولايات 59–69 لقيمة `phone_code` الحالية: النصوص الرسمية التي بُحث فيها وسبب كل `null` |
| `data/wilaya-lineage.json` | JSON | 69 | رمز كل ولاية في خريطتي 58 و48 ولاية، مع مادة القانون التي تحدّده؛ وتحمله البلديات في `wilaya_code_58` و`wilaya_code_48` |
| `data/fires/burned-area.json` | JSON | 69 | المساحة المحروقة: الهكتارات حسب الولاية والشهر منذ 2001، من NASA MODIS MCD64A1 (ODbL) |
| `data/wilaya-capitals.metadata.json` | JSON | 69 | مقر كل ولاية، مع المرسوم والمادة والبند والصفحة التي تحدّده |
| `data/osm-links.metadata.json` | JSON | 1 | التغطية والمستويان وقاعدة الربط ولقطتا Overpass وراء `osm_relation_id` / `wikidata` |
| `data/communes_w*.json` | JSON | 1,541 | بيانات البلديات المفصّلة |
| `data/csv/wilayas.csv` | CSV | 69 | جداول البيانات، الاستيراد |
| `data/csv/communes.csv` | CSV | 1,541 | جداول البيانات، الاستيراد |
| `data/geojson/wilayas.geojson` | GeoJSON | 69 | الخرائط، نظم المعلومات الجغرافية |
| `data/geojson/communes.geojson` | GeoJSON | 1,541 | الخرائط، نظم المعلومات الجغرافية |
| `data/geojson/commune-boundaries.geojson` | GeoJSON | 1,541 | حدود البلديات، الربط عبر `code_commune` (ODbL) |
| `data/geojson/wilaya-boundaries-detailed.geojson` | GeoJSON | 69 | حدود الولايات بدقة البلديات، ناتجة عن دمج حدود البلديات (ODbL) |
| `data/geojson/commune-boundaries/<code>.geojson` | GeoJSON | 69 ملفا | حدود بلديات ولاية واحدة، حسب رمز الولاية من 1 إلى 69 (ODbL) |
| `data/sql/full.sql` | SQL | 69 + 1,541 | قاعدة بيانات مُطبّعة |
| `data/ecommerce/communes.json` | JSON | 1,541 | نماذج العناوين، القوائم المنسدلة |
| `data/ecommerce/communes.csv` | CSV | 1,541 | استيراد مسطّح |
| `data/ecommerce/communes.sql` | SQL | 1,541 | قاعدة بيانات بجدول واحد |
| `data/delivery/*.json` | JSON | 69 لكل ناقل | حساب مناطق التوصيل |
| `data/poste/postoffices.json` | JSON | 3,907 | مكاتب البريد (رموز حقيقية، إحداثيات) |
| `data/poste/atms.json` | JSON | 2,022 | مواقع الصرافات الآلية |
| `data/poste/csv/*`، `data/poste/geojson/*` | CSV/GeoJSON | 4 ملفات | بيانات بريدية لجداول البيانات / الخرائط |

> لرسم خريطة ولاية واحدة، حمّل ملفها فقط، مثلا الجزائر العاصمة: `https://cdn.jsdelivr.net/npm/geoalgeria/data/geojson/commune-boundaries/16.geojson`. يحتوي كل ملف على عناصر الملف الوطني الخاصة بتلك الولاية دون أي تغيير.

> `data/poste/` مصدره [بريد الجزائر](https://baridimap.poste.dz). يُوحَّد `commune_code` ليرتبط بـ `code_commune` لكل بلدية، ويحتفظ `source_commune_code` بقيمة المزوّد الأصلية عندما تختلف.

**حقول النسخة البريدية.** `data/poste/` يتبع [`@geoalgeria/poste`](https://www.npmjs.com/package/@geoalgeria/poste). تُكتب الأسماء والعناوين بحالة الأحرف العادية ("Cite 20 Aout")، ويُلصق الترتيبي الفرنسي برقمه ("1er" و"4e")، وتبقى "EP" بأحرف كبيرة. قيمة `address` من النوع `string | null`: العنوان الذي لا يذكر سوى بلدية المكتب نفسها يكون `null`، وذلك في 553 من 3,907 مكاتب بريد، ويكون `address_ar` و`address_ar_source` `null` أيضًا هناك (من النوع `string | null`). لكل مكتب بريد `name_ar`، ويبيّن `name_ar_source` مصدره: `"publisher"` (3,890) أو `"derived"` (4) أو `"translation"` (13). أما `address_ar_source` فهو `"derived"` (458) أو `"translation"` (2,896). يحمل مكتبان في البليدة، `1768` و`2386`، اسم بلديتيهما بالعربية (`commune_ar_source` `"derived"` و`review_status` `"corrected"`). حقل `address` في كل صراف آلي `null`. وقيمة `status` للصراف الآلي هي رمز حالته المباشر لدى بريد الجزائر ("OPEN" لـ1,672 من 2,022 صرافًا آليًا، وغير ذلك رمز "CLOSED (...)" أو "UNKNOWN"). ويحمل 678 صرافًا آليًا لا يتكوّن اسمه إلا من بلدية اسمَ تلك البلدية بالعربية في `name_ar`، مع `name_ar_source` `"derived"`. في ملف CSV يأتي `name_ar_source` بعد `name_ar`، ويأتي `address_ar_source` بعد `address_ar`، فاقرأ الأعمدة بأسمائها. ويحجز `data/poste/retired-ids.json` أربعة معرّفات، منها الصراف الآلي 13502 الذي كان داخل مديرية للشرطة القضائية: لا ينشر المشروع أي موقع للشرطة أو للجيش.

الحقل `code_commune` هو المعرّف الفريد `WWCC` الوارد في [الرمز الجغرافي الوطني لسنة 2021 الصادر عن الديوان الوطني للإحصائيات](https://www.ons.dz/IMG/pdf/code_geo_2021.pdf). وتحتفظ البلديات التي رُقّيت إلى الولايات 59–69 ببادئة ولايتها الأم وفق تقسيم 2021.

تحمل كل بلدية أيضا الحقلين `wilaya_code_58` و`wilaya_code_48`: الولاية التي كانت تتبعها في خريطة 58 ولاية (من القانون 19-12 إلى القانون 26-06) وفي خريطة 48 ولاية (القانون 84-09 كما كان قبل القانون 19-12 مباشرة، مع إلحاقات سنة 1997 بالجزائر العاصمة)، فتُربط الإحصاءات المنشورة على خريطة قديمة بالسجلات الحالية. وتحتفظ بلدية من الولايات 1–48 لم ينقلها أي إصلاح برمزها في الخرائط الثلاث. يعطي الملف `data/wilaya-lineage.json` رمزي كل ولاية مع المواد التي تحدّدهما، ويسجّل الاستثناء الوحيد، بلدية البرمة (3021). ولا يحمل `data/ecommerce/` هذين الحقلين.

تحمل كل ولاية الحقل `capital_commune_code`، وهو `code_commune` لبلدية مقرها (chef-lieu)، فتُقرأ أسماء المقر من سجل البلدية نفسها، أما رمزه البريدي وإحداثياته فتحملهما الولاية كذلك: فالرمز البريدي للولاية هو رمز مقرها، ولهذا تحمل الولاية 59 الرمز `03001` لا رمزاً خاصاً بها. ومصدره المراسيم التي تحدّد مقرات الولايات (84-79 لسنة 1984، و21-117 لسنة 2021، و26-206 لسنة 2026)، لا اسم الولاية الذي يخطئ في 4 من 69. المصادر لكل ولاية: [`data/wilaya-capitals.metadata.json`](data/wilaya-capitals.metadata.json).
تحمل كل بلدية وكل ولاية أيضا الحقلين `osm_relation_id` و`wikidata`: علاقة OpenStreetMap الإدارية المرتبط بها السجل (`admin_level=8` للبلدية و`admin_level=4` للولاية) وعنصر Wikidata الذي تحمله تلك العلاقة، فيربط المستهلك سجله بـ OpenStreetMap أو Wikidata دون المطابقة بالأسماء. تحمل 1,540 بلدية من 1,541 والولايات الـ 69 كلها علاقة، وتحمل 1,538 بلدية والولايات الـ 69 كلها عنصر Wikidata. لا شيء هنا تخمين: الربط هو ما قرره تدقيق مقرات البلديات على وسم `ref:ONS` / `ref` للعلاقة، و`timestamp_osm_base` من Overpass هو 2026-09-29T12:54:47Z، ويضاف إليه مستوى ثان من ثلاث بلديات تحمل علاقاتها رمز `ref:ONS` الصحيح لكن بوسوم غير قياسية فلم تظهر في استعلام ذلك التدقيق؛ والعلاقة التي لا تحمل وسم `wikidata` يبقى حقلها فارغا (null)، والبلدية الوحيدة التي لا توجد لها علاقة بلدية إطلاقا (4703) يبقى حقلاها فارغين. والعنصر هو وسم العلاقة نفسها في كل الحالات إلا واحدة: علاقة البلدية 3424 موسومة بقرية داخل البلدية، فيبقى ذلك الحقل فارغا ويسجل الاستثناء في ملف البيانات الوصفية بدلا من نشر العنصر الخطأ. المعرفان موجودان في سجلات JSON (`data/algeria.json` و`data/communes_w*.json` و`data/wilayas.json`)، ولا تحملهما مرايا CSV وGeoJSON وSQL. التغطية وقاعدة الربط والسجلات بلا ارتباط: [`data/osm-links.metadata.json`](data/osm-links.metadata.json). القيمتان مستخرجتان من OpenStreetMap، إذن **ODbL 1.0، © مساهمو OpenStreetMap** (انظر `NOTICE`).

## المخطط

انظر [`data/README.md`](data/README.md) للتوثيق الكامل للحقول.

---

## المساهمة

انظر [CONTRIBUTING.md](https://github.com/yasserstudio/geoalgeria/blob/main/CONTRIBUTING.md). نرحّب بـ:

- تصحيحات البيانات (مع مصادر رسمية)
- تصحيحات رموز البلديات المدعومة بمصدر رسمي
- بيانات مناطق التوصيل من حسابات ناقلين حقيقية (Yalidine، ZR Express، Maystro)
- صيغ تصدير جديدة (XML، YAML، مصفوفات PHP، إلخ.)
- تصحيحات الترجمة والكتابة بالحروف اللاتينية

**أول مساهمة لك؟** ابحث عن المشاكل المُعلّمة بـ `good first issue`: كثير منها يتطلب فقط إضافة إحداثيات بلدية واحدة.

---

## الإصدارات

تستخدم هذه البيانات [الإصدارات الدلالية](https://semver.org/). انظر [CHANGELOG.md](CHANGELOG.md).

---

## منظومة GeoAlgeria

`geoalgeria` هي الطبقة الإدارية الأساسية. مجموعات البيانات المتخصصة تُثبّت بجانبها وترتبط عبر `wilaya_code`:

| الحزمة | المحتوى |
| --- | --- |
| [`@geoalgeria/poste`](https://www.npmjs.com/package/@geoalgeria/poste) | مكاتب البريد والصرافات الآلية (بريد الجزائر) |
| [`@geoalgeria/emploi`](https://www.npmjs.com/package/@geoalgeria/emploi) | وكالات التشغيل (الوكالة الوطنية للتشغيل: AWEM + ALEM) |
| [`@geoalgeria/mobilis`](https://www.npmjs.com/package/@geoalgeria/mobilis) | وكالات ونقاط بيع معتمدة لموبيليس |
| [`@geoalgeria/telecom`](https://www.npmjs.com/package/@geoalgeria/telecom) | تغطية 5G متعددة المشغلين (جيزي، موبيليس، أوريدو) |
| [`@geoalgeria/aviation`](https://www.npmjs.com/package/@geoalgeria/aviation) | المطارات المدنية مع رموز ICAO (الديوان الوطني للطيران المدني) |
| [`@geoalgeria/banques`](https://www.npmjs.com/package/@geoalgeria/banques) | البنوك المرخّصة والمؤسسات والفروع (RIB/SWIFT) |
| [`@geoalgeria/livraison`](https://www.npmjs.com/package/@geoalgeria/livraison) | شركات التوصيل ونقاط الاستلام المُرمّزة جغرافياً |
| [`@geoalgeria/jeunesse`](https://www.npmjs.com/package/@geoalgeria/jeunesse) | مؤسسات الشباب والرياضة (وزارة الشباب) |
| [`@geoalgeria/enseignement-superieur`](https://www.npmjs.com/package/@geoalgeria/enseignement-superieur) | شبكة التعليم العالي: جامعات، مدارس عليا، مدارس عليا للأساتذة، مراكز (وزارة التعليم العالي) |
| [`@geoalgeria/tourisme`](https://www.npmjs.com/package/@geoalgeria/tourisme) | البنية التحتية السياحية: فنادق، معالم سياحية، مواقع تاريخية، منابع حرارية، حدائق وطنية (ASAL، OSM، Wikidata) |
| [`@geoalgeria/formation-professionnelle`](https://www.npmjs.com/package/@geoalgeria/formation-professionnelle) | التكوين المهني: CFPA، INSFP، IFEP، مراكز خاصة (وزارة التكوين المهني / takwin.dz) |
| [`@geoalgeria/sports`](https://www.npmjs.com/package/@geoalgeria/sports) | منشآت رياضية: ملاعب، مسابح، ميادين، مضامير (وزارة الشباب والرياضة) |
| [`@geoalgeria/djezzy`](https://www.npmjs.com/package/@geoalgeria/djezzy) | محلات جيزي: نقاط بيع مُرمّزة جغرافياً مع الفئة وأوقات العمل (djezzy.dz) |
| [`@geoalgeria/mosquees`](https://www.npmjs.com/package/@geoalgeria/mosquees) | مساجد: تجميع Wikidata + OpenStreetMap، ثنائي اللغة، كل الـ69 ولاية |
| [`@geoalgeria/sante`](https://www.npmjs.com/package/@geoalgeria/sante) | المؤسسات الصحية العمومية: EPH، EPSP، EHS، CHU (وزارة الصحة)، ثنائية اللغة، بإحداثيات عبر OSM + Wikidata |
| [`@geoalgeria/cliniques`](https://www.npmjs.com/package/@geoalgeria/cliniques) | العيادات ومرافق الرعاية الجوارية، 1,902 عيادة متعددة الخدمات وقاعة علاج ومركز صحي ومصحة توليد وعيادة خاصة من OpenStreetMap، مُصنَّفة حسب النوع، ثنائية اللغة، 66 ولاية |
| [`@geoalgeria/culture`](https://www.npmjs.com/package/@geoalgeria/culture) | الأطلس الثقافي: مواقع محمية، متاحف، مسارح، مكتبات + مؤسسات ثقافية (وزارة الثقافة)، ثنائي اللغة، كامل الإحداثيات |
| [`@geoalgeria/agriculture`](https://www.npmjs.com/package/@geoalgeria/agriculture) | المؤسسات الفلاحية: مديريات المصالح الفلاحية، محافظات الغابات، معاهد البحث/التكوين، الغرف الفلاحية، الدواوين والمجمعات العمومية (وزارة الفلاحة)، ثنائي اللغة، بإحداثيات |
| [`@geoalgeria/ecoles`](https://www.npmjs.com/package/@geoalgeria/ecoles) | المدارس: 11,844 مدرسة ابتدائية ومتوسطة وثانوية وتحضيرية مُصنَّفة حسب الطور، ثنائية اللغة، كل الـ69 ولاية (OpenStreetMap) |
| [`@geoalgeria/gares-routieres`](https://www.npmjs.com/package/@geoalgeria/gares-routieres) | المحطات البرية: 74 محطة SOGRAL عبر 52 ولاية، بإحداثيات مع المساحات وربط بالبلدية/الولاية |
| [`@geoalgeria/ferroviaire`](https://www.npmjs.com/package/@geoalgeria/ferroviaire) | السكك والنقل الحضري: 691 عقدة قطار/ترام/مترو/تلفريك/قمرة (SNTF/SETRAM/SEMA)، تجميع Wikidata + OpenStreetMap، ثنائي اللغة |
| [`@geoalgeria/buses`](https://www.npmjs.com/package/@geoalgeria/buses) | شبكات الحافلات الحضرية: 184 خطًا و1,599 محطة من 16 مشغّلًا، مع المسارات والمحطات الطرفية والبلديات المخدومة، بأسماء بالفرنسية والإنجليزية والعربية |
| [`@geoalgeria/roads`](https://www.npmjs.com/package/@geoalgeria/roads) | الطرق السيارة: الطرق السيارة الثمانية المرقمة (من A1 إلى A102) وفق قرار 29 مارس 2022، خطوطًا من OpenStreetMap، بطول 1,421 كم عبر 23 ولاية، بأسماء بالفرنسية والإنجليزية والعربية |
| [`@geoalgeria/industrie-pharmaceutique`](https://www.npmjs.com/package/@geoalgeria/industrie-pharmaceutique) | مصنّعو الأدوية: 171 مصنّعًا معتمدًا للأدوية والأجهزة الطبية من وزارة الصناعة الصيدلانية، ثنائيو اللغة، مُحدَّدون جغرافيًا |
| [`@geoalgeria/pharmacies`](https://www.npmjs.com/package/@geoalgeria/pharmacies) | الصيدليات (officines)، 3,807 مُحدَّدة جغرافيًا عبر 67 ولاية من OpenStreetMap، ثنائية اللغة عند التسمية |
| [`@geoalgeria/ooredoo`](https://www.npmjs.com/package/@geoalgeria/ooredoo) | نقاط بيع أوريدو: 572 فضاء أوريدو / متجر مدينة / فضاء خدمات بإحداثيات حقيقية؛ يُكمل ثلاثي الاتصالات |
| [`@geoalgeria/transport`](https://www.npmjs.com/package/@geoalgeria/transport) | مظلة النقل: تثبّت aviation + ferroviaire + gares-routieres + buses + roads في خطوة واحدة |
| [`@geoalgeria/pharma`](https://www.npmjs.com/package/@geoalgeria/pharma) | مظلة الصيدلة: تثبّت industrie-pharmaceutique + pharmacies دفعة واحدة |
| [`@geoalgeria/protection-civile`](https://www.npmjs.com/package/@geoalgeria/protection-civile) | وحدات الحماية المدنية: 880 وحدة من المديرية العامة عبر كل الولايات بأسماء عربية وعنوان/هاتف/فاكس ومستوى صفة، مُحدَّدة جغرافيًا، ربط الولاية وفق إصلاح 2026 |

القائمة الكاملة والمستودع الأحادي: [github.com/yasserstudio/geoalgeria](https://github.com/yasserstudio/geoalgeria).

---

## مشاريع مبنية بهذه البيانات

تستخدم geoalgeria في مشروعك؟ [افتح نقاشاً](https://github.com/yasserstudio/geoalgeria/discussions) وسنعرضه هنا.

---

## الدعم

كل نجمة تساعد المطور الجزائري التالي في إيجاد بيانات نظيفة بدلاً من ملفات PDF معطّلة. **[ضع نجمة لهذا المستودع](https://github.com/yasserstudio/geoalgeria)** إذا وفّر لك الوقت.

وجدت بيانات خاطئة؟ [افتح مشكلة](https://github.com/yasserstudio/geoalgeria/issues/new/choose)، نصلحها خلال 48 ساعة، مضمون.

---

## الرعاية

GeoAlgeria مجاني، شيفرته وتجميعه بترخيص MIT مع ستة أجزاء بترخيص ODbL وبيانات بريد الجزائر المنسوخة، جميعها مذكورة أدناه. إذا وفّر لك الوقت، [**ادعم صيانته**](https://github.com/sponsors/yasserstudio)، الرعاية تموّل تحديث البيانات مع كل إصلاح وتوسيع GeoAlgeria نحو *جميع* أنواع البيانات المفتوحة عن الجزائر.

---

## معاينة

شاهد جميع الولايات الـ 69 على خريطة: [`algeria.geojson`](algeria.geojson) (GitHub يعرض هذا تلقائياً)

---

## الأسئلة الشائعة

**كم عدد ولايات الجزائر في 2026؟**
69. الولايات الـ 48 الأصلية، بالإضافة إلى 10 أُضيفت في 2019 (القانون 19-12)، و11 أصبحت رسمية في أفريل 2026 ([القانون رقم 26-06، *الجريدة الرسمية* رقم 25 بتاريخ 5 أفريل 2026](https://www.joradp.dz/FTP/jo-arabe/2026/A2026025.pdf)). تنتهي الفترة الانتقالية في 31 ديسمبر 2026؛ الاستقلالية الكاملة اعتباراً من 1 يناير 2027.

**أين أجد قائمة بجميع بلديات الجزائر بصيغة JSON؟**
هنا، `data/ecommerce/communes.json` يحتوي على جميع البلديات الـ 1,541 بصيغة مسطّحة جاهزة للاستخدام.

**ما هي الولايات الجديدة المضافة في 2026؟**
الولايات 59 إلى 69 (مرقّمة حسب ترتيب رمز الولاية الأم): 59 أفلو (من الأغواط)، 60 بريكة (من باتنة)، 61 القنطرة (من بسكرة)، 62 بئر العاتر (من تبسة)، 63 العريشة (من تلمسان)، 64 قصر الشلالة (من تيارت)، 65 عين وسارة (من الجلفة)، 66 مسعد (من الجلفة)، 67 قصر البخاري (من المدية)، 68 بوسعادة (من المسيلة)، 69 الأبيض سيدي الشيخ (من البيض).

**كيف أحصل على الرموز البريدية الجزائرية بصيغة JSON؟**
ثبّت `geoalgeria` عبر npm أو حمّل `data/ecommerce/communes.json` مباشرة، يربط أسماء البلديات بالفرنسية والعربية برموزها البريدية عبر البلديات الـ 1,541 (واحدة منها بلا رمز موثّق حتى الآن).

**ما هي أفضل حزمة بيانات جغرافية جزائرية للمطورين؟**
GeoAlgeria هي الخيار الأكثر اكتمالاً في 2026، هي حزمة npm الوحيدة التي تضم جميع الولايات الـ 69، والرموز البريدية، والإحداثيات، والدوائر، وقوالب مناطق التوصيل في تثبيت واحد. مُتحقق منها بالتكامل المستمر عند كل commit.

**قائمة ولايات الجزائر 2026، أين أجدها؟**
يحتوي GeoAlgeria على 69 ولاية بالأسماء الفرنسية والعربية، والرموز البريدية، والإحداثيات الجغرافية. متوفر بصيغ JSON، CSV، GeoJSON، وSQL. `npm install geoalgeria`

---

## الرخصة والإسناد

**شيفرة** الحزمة بترخيص [MIT](LICENSE)، وكذلك **التجميع**: الولايات والدوائر والبلديات
وأسماؤها ثنائية اللغة والرموز البريدية والرموز الإدارية. مجاني للاستخدام الشخصي والتجاري.

ستة أجزاء من البيانات مصدرها **OpenStreetMap**، وهي **© مساهمو OpenStreetMap** وبترخيص
**[ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)** بدلًا من ذلك:

- الـ69 مضلّع حدود ولاية في `data/geojson/wilaya-boundaries.geojson`
  و`data/geojson/wilaya-boundaries-detailed.geojson`، الناتجة عن دمج حدود البلديات أدناه؛
- حدود البلديات الـ1,541 في `data/geojson/commune-boundaries.geojson`، والحدود نفسها مقسّمة حسب
  الولاية في `data/geojson/commune-boundaries/`؛
- 323 من أصل 1,541 إحداثية مركز بلدية، كل واحدة مأخوذة من علاقة `admin_level=8` الخاصة بالبلدية
  نفسها (318 من عقدة `admin_centre`: 56 بتاريخ 2026-09-27 و189 بتاريخ 2026-09-29 و5 بتاريخ
  2026-10-01 و68 بتاريخ 2026-10-01 عبر مراجعة الإحداثيات، التي لا تكتب قيمة إلا حين تصوّت لها
  مصادر مستقلة، و5 من مركز العلاقة في الإصدار 2.1.0)، في كل مكان تظهر فيه هذه القيم؛
- 6 من أصل 69 نقطة مقر ولاية، وهي نفس القيم: إحداثيات الولاية هي مركز بلدية مقرها، لذلك
  تحمل الولايات 7 و 16 و 25 و 32 و 52 و 61 إحدى الإحداثيات أعلاه، أما نقاط مقرات
  الولايات الـ 63 الأخرى فليس مصدرها OpenStreetMap.
- قيم `osm_relation_id` و`wikidata` في سجلات البلديات والولايات ضمن
  `data/algeria.json` و`data/communes_w*.json` و`data/wilayas.json`؛
- المساحة المحروقة في `data/fires/burned-area.json`: بيانات NASA MODIS MCD64A1 v061،
  DOI 10.5067/MODIS/MCD64A1.061، محسوبة داخل حدود الولايات هذه، وتقارَن كل سنة ببيانات
  EU JRC GWIS، CC BY 4.0، المستعملة للتحقق فقط.

عند استخدامك أو إعادة نشرك لأيٍّ من هذه الأجزاء يجب **إسناد الفضل لمساهمي OpenStreetMap**
وإبقاء القواعد المُشتقّة تحت ترخيصٍ متوافق.

البيانات البريدية المنسوخة في `data/poste/` تخضع لشروط **بريد الجزائر** نفسها، لا لترخيص MIT:
**Data © Algérie Poste; redistributed for reference**، وهي الشروط ذاتها التي تعلنها حزمة
[`@geoalgeria/poste`](https://www.npmjs.com/package/@geoalgeria/poste). تحقّق من بريد الجزائر
للحصول على معلومات رسمية وآنية.

لأن البيانات تخضع لثلاث مجموعات من الشروط، يعلن الـmanifest القيمة
`SEE LICENSE IN LICENSE` بدلًا من تعبير SPDX. الإسناد لكل جزء والصفوف المعنية في [NOTICE](NOTICE).

صُنع بعناية من طرف [Yasser's studio](https://yasser.studio) | [geoalgeria.com](https://geoalgeria.com)

[توثيق API ومرجع الحقول →](https://geoalgeria.com/data/docs/geoalgeria) · [تصفح جميع الحزم →](https://geoalgeria.com/data)

---

من إنجاز [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

المشروع مجاني ويبقى كذلك، والاستوديو نفسه ينجز لعملائه خرائط ومواقع ويب وتطبيقات هاتف وبيانات مفتوحة.

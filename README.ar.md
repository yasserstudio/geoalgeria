<div align="center">

[English](README.md) | [Français](README.fr.md) | **العربية**

<a href="https://geoalgeria.com"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/brand/logo/geoalgeria-logo-horizontal-white.png"><img src="./assets/brand/logo/geoalgeria-logo-horizontal.png" alt="جيو الجزائر – GeoAlgeria" width="280"></picture></a>

<sub>من</sub><br>
<a href="https://yasser.studio"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/yasser-studio-logo-white.svg"><img src="./assets/yasser-studio-logo.svg" alt="Yasser's studio" height="28"></picture></a>

**قاعدة البيانات المفتوحة للجزائر، ثبّتها بدلًا من جمعها يدويًا.**

[![CI](https://github.com/yasserstudio/geoalgeria/actions/workflows/ci.yml/badge.svg)](https://github.com/yasserstudio/geoalgeria/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/geoalgeria)](https://www.npmjs.com/package/geoalgeria)
[![npm downloads](https://img.shields.io/npm/dm/geoalgeria)](https://www.npmjs.com/package/geoalgeria)
[![jsDelivr hits](https://img.shields.io/jsdelivr/npm/hm/geoalgeria)](https://www.jsdelivr.com/package/npm/geoalgeria)
[![GitHub stars](https://img.shields.io/github/stars/yasserstudio/geoalgeria?style=flat)](https://github.com/yasserstudio/geoalgeria)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

جيو الجزائر قاعدة بيانات مفتوحة وخريطة تفاعلية للجزائر. تغطي الولايات الـ69 والبلديات الـ1,541 وأكثر من 80,000 سجل، منها مكاتب البريد والمدارس والمساجد والمستشفيات. يمكنك استكشاف البيانات على خريطة [geoalgeria.com](https://geoalgeria.com)، أو تثبيتها من npm في 27 حزمة بيانات، لكل منها مصادرها وشروطها. يطوّر المشروع ويشرف عليه [Yasser's studio](https://yasser.studio).

## الأطلس

<a href="https://geoalgeria.com"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/screenshots/atlas-home-dark.jpg">
  <img src="assets/screenshots/atlas-home-light.jpg" alt="أطلس جيو الجزائر على geoalgeria.com">
</picture></a>

**[geoalgeria.com](https://geoalgeria.com)** يضع أكثر من 70,000 مكان على خريطة تفاعلية واحدة، أُعيد رسمها لتشمل الولايات الـ69.

- **[أطلس متعدّد القطاعات](https://geoalgeria.com):** كل القطاعات على خريطة واحدة، من مكاتب البريد إلى المساجد والمستشفيات، مع عرض للكثافة حسب الولاية.
- **[خريطة الحرائق المباشرة](https://geoalgeria.com/fires):** نقاط الحرارة من أقمار NASA FIRMS إلى جانب النشرات الرسمية للحماية المدنية، محدّثة طوال موسم الحرائق (أُطلقت في 23 جويلية 2026).
- **[خريطة الرحلات الجوية](https://geoalgeria.com/flights):** كل الخطوط المباشرة للجوية الجزائرية وشركة الخطوط الجوية الداخلية على كرة أرضية، مع تمييز المؤكّدة والمدرجة والمعلنة.
- **[خريطة الطرق](https://geoalgeria.com/roads):** الطرق السيارة الثمانية المرقمة، و198 طريقًا وطنيًا، و10 طرق قيد الإنجاز. ابحث بالرقم أو بالاسم لترى الولايات التي يعبرها كل طريق.
- **[صفحات حسب الولاية والبلدية](https://geoalgeria.com/wilaya):** صفحة لكل ولاية من الولايات الـ69 ولكل بلدية من البلديات الـ1,541، وأكثر من 1,400 صفحة تعرض قطاعًا واحدًا في ولاية واحدة.
- **[تركيب الطبقات](https://geoalgeria.com/explore):** فعّل القطاعات وأوقفها واقرأها معًا على الخريطة نفسها.
- **بحث Command-K:** انتقل إلى أي ولاية أو بلدية مباشرة من لوحة المفاتيح.
- **العربية والفرنسية والإنجليزية:** الواجهة بالكامل، بدعم كامل للكتابة من اليمين إلى اليسار في العربية.
- **[مصدر لكل سجل](https://geoalgeria.com/sources):** كل نقطة تُظهر مصدرها وتاريخ آخر تغيير فيها. اطّلع على [المصادر](https://geoalgeria.com/sources) و[سجل التغييرات](https://geoalgeria.com/changelog).

<p align="center">
  <a href="https://geoalgeria.com/flights"><img src="assets/screenshots/phone-flights-light.jpg" alt="خريطة الرحلات الجوية على الهاتف" width="32%"></a>
  <a href="https://geoalgeria.com/pharmacies"><picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/screenshots/phone-pharmacies-dark.jpg">
    <img src="assets/screenshots/phone-pharmacies-light.jpg" alt="خريطة الصيدليات على الهاتف" width="32%">
  </picture></a>
  <a href="https://geoalgeria.com/ar/commune/16-casbah"><img src="assets/screenshots/phone-commune-casbah.jpg" alt="صفحة بلدية القصبة بالعربية على الهاتف" width="32%"></a>
</p>

## البيانات

تضم الجزائر **69 ولاية منذ أفريل 2026**، حين أضاف القانون رقم 26-06 إحدى عشرة ولاية إلى الولايات الـ58 السابقة. القوائم التي أُعدّت قبل ذلك تتوقف عند 58 ولاية، أو عند 48 إذا سبقت إصلاح 2019.

تغطي حزمة `geoalgeria` الولايات الـ69 كلها، مع الرموز البريدية لبريد الجزائر والإحداثيات والأسماء بالعربية والفرنسية ومكاتب البريد والصرّافات الآلية. وهي متوفرة بصيغ JSON وCSV وGeoJSON وSQL مع أنواع TypeScript. الكود برخصة MIT، ولكل حزمة شروط بيانات خاصة بها، ويتحقق CI من كل commit.

```bash
npm install geoalgeria
```

```js
const dz = require("geoalgeria");
// أو في تطبيق ESM أو مع bundler: import dz from "geoalgeria";

dz.wilayas;                       // جميع الولايات الـ69
dz.getCommunesByWilaya(16);       // 57 بلدية في الجزائر العاصمة
dz.findByPostalCode("16000");     // → بلدية، دائرة، ولاية
dz.getPostOfficesByCommune(1731); // مكاتب بريد الجزائر الحقيقية
```

مع أي bundler (Next.js أو Vite أو webpack) تُضمّ ملفات JSON الاثنا عشر كلها، بما فيها مرايا مكاتب البريد والصرافات الآلية. إذا كنت تحتاج جزءًا واحدًا، استورد ملفه وحده: `import communes from "geoalgeria/data/ecommerce/communes.json"` مع bundler، أو مع `with { type: "json" }` في Node وحده. في TypeScript يحتاج الاستيراد الافتراضي إلى `esModuleInterop`، بخلاف `import dz = require("geoalgeria")`.

### البحث، أصل الولايات، والدوائر

```js
// البحث: الولايات ثم الدوائر ثم البلديات، بالفرنسية أو بالعربية (Node 20.19+ أو bundler)
dz.search("ورقلة");
// [{ type: "wilaya", code: 30, name_fr: "Ouargla", name_ar: "ورقلة", wilaya_code: 30, match: "exact" },
//  { type: "daira", code: 335, ... }, { type: "commune", code: 3001, ... }]
dz.search("bejaia", { types: ["commune"], limit: 5 });
// [{ type: "commune", code: 601, name_fr: "Bejaia", name_ar: "بجاية", wilaya_code: 6, match: "exact" }]

// أصل الولايات: ولاية كل بلدية على خريطة 58 ولاية وخريطة 48 ولاية
const touggourt = dz.communes.find((c) => c.code_commune === 5501);
touggourt.wilaya_code;     // 55
touggourt.wilaya_code_58;  // 55
touggourt.wilaya_code_48;  // 30، ورقلة قبل 2019
dz.wilayaLineage.wilayas;  // الرمزان القديمان لكل ولاية، مع مادة القانون التي تحددهما
dz.burnedArea.wilayas;     // الهكتارات المحروقة حسب الولاية والشهر منذ 2001

// الدوائر: الاسم العربي، مدى التحقق من قائمة بلدياتها، وبلدياتها
const daira = dz.dairas.find((d) => d.id === 515);
daira.name_ar;         // "تقرت"
daira.audit.status;    // "decree_table" أو "agrees_1991"، أو null إن لم تُصنّف بعد
daira.audit.citation;  // المرسوم 21-198 لسنة 2021: المادة والصفحة وملف PDF من الجريدة الرسمية
daira.communes;        // [5501, 5503, 5504, 5505]: Touggourt, Nezla, Tebesbest, Zaouia El Abidia
daira.seat_commune_code; // 5501، بلدية تقرت
daira.kind;            // "daira" ("circonscription" في الجزائر العاصمة)
```

الحركات وحالة الأحرف وصور الهمزة لا تمنع التطابق أبدًا. قيمة `match` في كل نتيجة هي `exact` أو `prefix` (بداية الاسم) أو `loose` (ى تُقرأ ي، وة تُقرأ ه)، والاسم السابق يجد السجل أيضًا مع `matched: "former"`. قوائم الدوائر مأخوذة من مراسيم *الجريدة الرسمية* ([ADR 0006](docs/adr/0006-dairas-from-the-decrees.md)).

في Python، نفس الولايات والدوائر والبلديات، بدون أي تبعية:

```bash
pip install geoalgeria
```

```python
import geoalgeria

geoalgeria.search("ورقلة")[0]["name_fr"]   # 'Ouargla', harakat optional
geoalgeria.communes(16)                   # communes of Algiers
geoalgeria.commune(101)["postal_code"]    # '01000'
```

## المحتوى

| | العدد | |
|---|---|---|
| **الولايات** | 69 | (إصلاحات 2019 + 2026)، ولكل ولاية بلدية مقرها (chef-lieu) |
| **الدوائر** | 551 | لكل دائرة اسمها العربي وبلدياتها وبلدية المقر؛ والـ13 في الجزائر العاصمة مقاطعات إدارية |
| **البلديات** | 1,541 | ثنائية اللغة فر/عر، رموز بريدية، إحداثيات، روابط OpenStreetMap وWikidata |
| **حدود البلديات** | 1,541 | مضلّع لكل بلدية، ونسخة في ملف لكل ولاية (OpenStreetMap، ODbL) |
| **مكاتب البريد** | 3,907 | رموز بريد الجزائر الحقيقية، إحداثيات |
| **الصرّافات الآلية** | 2,022 | شبكة GAB لبريد الجزائر |
| **وكالات التشغيل** | 331 | الوكالة الوطنية للتشغيل: 58 AWEM + 273 ALEM. [`@geoalgeria/emploi`](packages/emploi) |
| **شبكة موبيليس** | 12,344 | 164 وكالة + 12,180 نقطة بيع. [`@geoalgeria/mobilis`](packages/mobilis) |
| **تغطية 5G** | 4,092 | مواقع 5G لجيزي + موبيليس + أوريدو. [`@geoalgeria/telecom`](packages/telecom) |
| **المطارات المدنية** | 36 | ANAC + OurAirports: أسماء، رموز ICAO + IATA، معلومات اتصال، إحداثيات. [`@geoalgeria/aviation`](packages/aviation) |
| **الخطوط الجوية المباشرة** | 284 | شبكة الجوية الجزائرية الدولية والداخلية وخطوط شركة الخطوط الجوية الداخلية داخل الجزائر، كخطوط اتجاهية، لكل منها مشغّل ودرجة إثبات وقائمة مراجع. [`@geoalgeria/aviation`](packages/aviation) |
| **البنوك والفروع** | 1,704 | كل البنوك الـ 21 المعتمدة + 8 مؤسسات مالية؛ فروع مع أكواد RIB/SWIFT، الملكية، الإحداثيات. [`@geoalgeria/banques`](packages/banques) |
| **شركات التوصيل** | 650 | 18 ناقلًا + 650 نقطة استلام في 64 ولاية (Yalidine، Guepex، Anderson، Noest، Maystro، ZR Express، Swift Express، HHD Express و4 شركات أخرى). [`@geoalgeria/livraison`](packages/livraison) |
| **مؤسسات الشباب** | 2,334 | دور الشباب، مركّبات رياضية من الدرجة الأولى، قاعات متعددة الاستخدامات، دور إيواء، مراكز ثقافية وعلمية وأكثر في 69 ولاية (وزارة الشباب والرياضة). [`@geoalgeria/jeunesse`](packages/jeunesse) |
| **منشآت رياضية** | 5,229 | ملاعب، حمامات سباحة، مجالات من الدرجة الأولى، مضمارات العاب القوى، ملاعب وأكثر (28 نوع) في 69 ولاية (وزارة الشباب والرياضة). [`@geoalgeria/sports`](packages/sports) |
| **التعليم العالي** | 171 | جامعات، مدارس عليا، مدارس عليا للأساتذة، مراكز + 19 مؤسسة خاصة و34 تابعة لوزارات أخرى في 51 ولاية، مع المواقع الرسمية (وزارة التعليم العالي). [`@geoalgeria/enseignement-superieur`](packages/enseignement-superieur) |
| **السياحة** | 4,241 | 1,564 فندق، 1,192 معلم سياحي، 1,176 موقع تاريخي، 282 منبع حراري (ASAL)، 27 حديقة وطنية. [`@geoalgeria/tourisme`](packages/tourisme) |
| **التكوين المهني** | 1,963 | 857 CFPA + 182 INSFP + 754 مؤسسة خاصة معتمدة + 58 DFEP + أكثر في الولايات الحالية الـ69 (وزارة التكوين المهني / takwin.dz). [`@geoalgeria/formation-professionnelle`](packages/formation-professionnelle) |
| **المساجد** | 20,759 | تجميع Wikidata + OpenStreetMap، أسماء عربية وفرنسية، المذهب، كل الـ69 ولاية. [`@geoalgeria/mosquees`](packages/mosquees) |
| **محلات جيزي** | 128 | محلات بيع مُحدّدة جغرافيًا مع الفئة وأوقات العمل والربط بالبلدية/الولاية (djezzy.dz). [`@geoalgeria/djezzy`](packages/djezzy) |
| **المؤسسات الصحية** | 657 | EPH · EPSP · EHS · CHU من وزارة الصحة، ثنائية اللغة، 587 بإحداثيات عبر OSM + Wikidata، إضافة إلى سجلَّي موقع للمبنيين الآخرين للمركز الاستشفائي الجامعي لبجاية. [`@geoalgeria/sante`](packages/sante) |
| **العيادات ومرافق الرعاية** | 1,902 | عيادات متعددة الخدمات وقاعات علاج ومراكز صحية ومصحات توليد وعيادات خاصة من OpenStreetMap، مُصنَّفة حسب النوع، ثنائية اللغة، 66 ولاية. الطبقة المجتمعية إلى جانب سجلّ `sante`، ولا تُجمع معه أبدًا. [`@geoalgeria/cliniques`](packages/cliniques) |
| **وحدات الحماية المدنية** | 880 | وحدات الإطفاء والإنقاذ التابعة للمديرية العامة للحماية المدنية على كامل التراب، مُسمّاة بالعربية، بعنوان/هاتف/فاكس، وبمستوى الصفة، كلها بإحداثيات، مصدر رسمي أوّلي (dgpc.dz)، مع ربط الولاية وفق إصلاح 2026. [`@geoalgeria/protection-civile`](packages/protection-civile) |
| **المواقع الثقافية** | 1,081 | مواقع محمية، متاحف، مسارح، مكتبات + مؤسسات ثقافية من وزارة الثقافة، ثنائية اللغة، كلها بإحداثيات، 66 ولاية. [`@geoalgeria/culture`](packages/culture) |
| **المؤسسات الفلاحية** | 196 | مديريات المصالح الفلاحية، محافظات الغابات، معاهد البحث/التكوين، الغرف الفلاحية، الدواوين والمجمعات العمومية من وزارة الفلاحة، ثنائية اللغة، بإحداثيات، 58 ولاية. [`@geoalgeria/agriculture`](packages/agriculture) |
| **المدارس** | 11,844 | مدارس ابتدائية ومتوسطات وثانويات ورياض أطفال مُصنَّفة حسب الطور من OpenStreetMap، ثنائية اللغة، كل الـ69 ولاية. [`@geoalgeria/ecoles`](packages/ecoles) |
| **المحطات البرية** | 74 | محطات سوقرال البرية عبر 52 ولاية، الأسماء، العناوين، المساحات، الإحداثيات. [`@geoalgeria/gares-routieres`](packages/gares-routieres) |
| **السكك والنقل الحضري** | 691 | عُقَد القطار والترامواي والمترو والتلفريك (SNTF / SETRAM / SEMA)، تجميعة Wikidata + OSM، ثنائية اللغة، 52 ولاية. [`@geoalgeria/ferroviaire`](packages/ferroviaire) |
| **خطوط الحافلات الحضرية وشبه الحضرية** | 184 | 16 مشغلًا، 76 مسارًا، 128 اتجاهًا، و1,599 محطة. [`@geoalgeria/buses`](packages/buses) |
| **الطرق السيارة** | 8 | الطرق السيارة المرقمة من A1 إلى A102 وفق قرار 29 مارس 2022، مرسومة خطوطًا من OpenStreetMap، بطول 1,421 كم عبر 23 ولاية، بأسماء بالعربية والفرنسية والإنجليزية. [`@geoalgeria/roads`](packages/roads) |
| **الطرق الوطنية** | 198 | من RN 1 إلى RN 127، مرسومة خطوطًا من OpenStreetMap، بطول 32,067 كم عبر الولايات الـ69، منها 21 طريقًا مع المرسوم الذي صنّفها، بأسماء بالعربية والفرنسية والإنجليزية. [`@geoalgeria/roads`](packages/roads) |
| **طرق قيد الإنجاز** | 10 | طرق من صنف الطرق السيارة قيد الإنجاز، بطولها الرسمي ومقاطعها المنجزة وحالة الأشغال، ولكل معلومة تاريخها ومصدرها. [`@geoalgeria/roads`](packages/roads) |
| **الصيدليات** | 3,807 | صيدليات (officines) مُحدَّدة جغرافيًا من OpenStreetMap، ثنائية اللغة عند التسمية، مربوطة بالبلدية/الولاية. [`@geoalgeria/pharmacies`](packages/pharmacies) |
| **مصنّعو الأدوية** | 171 | مصنّعون معتمدون للأدوية والأجهزة الطبية من سجل وزارة الصناعة الصيدلانية، مُحدَّدون جغرافيًا. [`@geoalgeria/industrie-pharmaceutique`](packages/industrie-pharmaceutique) |
| **نقاط بيع أوريدو** | 572 | فضاءات أوريدو ومتاجر المدينة وفضاءات الخدمات بإحداثيات حقيقية، مربوطة بالبلدية/الولاية (ooredoo.dz). [`@geoalgeria/ooredoo`](packages/ooredoo) |

الصيغ: **JSON · CSV · GeoJSON · SQL · TypeScript**. حزمة npm تتضمن كل الصيغ (JSON وCSV وGeoJSON وSQL)، وكل [إصدار GitHub](https://github.com/yasserstudio/geoalgeria/releases) يتضمن ملف zip لكل حزمة تغيّرت فيه.

> محدّثة وفق **القانون رقم 26-06** (التنظيم الإقليمي الجديد)، [*الجريدة الرسمية* رقم 25 بتاريخ 5 أفريل 2026](https://www.joradp.dz/FTP/jo-arabe/2026/A2026025.pdf)، بالإضافة إلى إصلاح 2019 (القانون 19-12).

## مقارنة جيو الجزائر مع leblad وalgeria-cities

leblad وalgeria-cities قاعدتا بيانات مفتوحتان أخريان لولايات الجزائر وبلدياتها. راجعنا المستودعين في 24 ديسمبر 2026.

| | geoalgeria | [leblad](https://github.com/dzcode-io/leblad) | [algeria-cities](https://github.com/othmanus/algeria-cities) |
|---|:---:|:---:|:---:|
| الولايات المشمولة | **69** (إصلاح 2026) | 48 | 58 |
| سجل خاص بكل دائرة | ✅ | ✅ | ❌ (الاسم فقط) |
| الرموز البريدية | ✅ | ✅ | ✅ |
| إحداثيات لكل بلدية | ✅ | ❌ | ❌ |
| مكاتب البريد والصرّافات الآلية | ✅ | ❌ | ❌ |
| حزمة npm | ✅ | ✅ | ❌ |
| أنواع TypeScript | ✅ | ❌ | ❌ |
| الصيغ | JSON, CSV, GeoJSON, SQL | JSON | JSON, CSV, SQL, PHP, XLSX, Dart |
| فحوص آلية في CI | ✅ | ✅ | ❌ |
| آخر commit | ديسمبر 2026 | مارس 2022 | أفريل 2021 |

[شاهد المقارنة الكاملة ←](https://geoalgeria.com/compare)

## لمن هذا المشروع

- **التجارة الإلكترونية / الدفع عند الاستلام**: تسلسل عناوين ولاية ← دائرة ← بلدية، التحقق من الرموز البريدية، وتهيئة مناطق الشحن المطابقة لما يستخدمه الناقلون فعليًا.
- **الخرائط ونظم المعلومات الجغرافية**: GeoJSON جاهز بنقطة وحدود لكل بلدية من البلديات الـ1,541، مصمم بشكل صحيح عبر الإصلاحين.
- **المجتمع المدني، البحث العلمي، ومشاريع البيانات**: بيانات مرجعية نظيفة، منظمة، موثقة المصدر ومُصدَّرة بدلًا من ملفات PDF.
- **أي شيء يتعلق بالجزائر**: تثبيت واحد، الأنواع مضمّنة.

## الحزم

| الحزمة | npm | الوصف |
| --- | --- | --- |
| [`packages/dataset`](packages/dataset) | [`geoalgeria`](https://www.npmjs.com/package/geoalgeria) | الولايات، الدوائر، البلديات + بيانات بريدية موحّدة |
| [`packages/poste`](packages/poste) | [`@geoalgeria/poste`](https://www.npmjs.com/package/@geoalgeria/poste) | مكاتب البريد والصرّافات الآلية لبريد الجزائر |
| [`packages/emploi`](packages/emploi) | [`@geoalgeria/emploi`](https://www.npmjs.com/package/@geoalgeria/emploi) | وكالات التشغيل (AWEM + ALEM) للوكالة الوطنية للتشغيل |
| [`packages/mobilis`](packages/mobilis) | [`@geoalgeria/mobilis`](https://www.npmjs.com/package/@geoalgeria/mobilis) | وكالات موبيليس ونقاط البيع المعتمدة |
| [`packages/telecom`](packages/telecom) | [`@geoalgeria/telecom`](https://www.npmjs.com/package/@geoalgeria/telecom) | تغطية 5G متعددة المشغلين (جيزي، موبيليس، أوريدو) |
| [`packages/aviation`](packages/aviation) | [`@geoalgeria/aviation`](https://www.npmjs.com/package/@geoalgeria/aviation) | المطارات المدنية من ANAC + OurAirports، أسماء، رموز ICAO + IATA، إحداثيات، إضافة إلى شبكة الخطوط المباشرة الدولية والداخلية |
| [`packages/banques`](packages/banques) | [`@geoalgeria/banques`](https://www.npmjs.com/package/@geoalgeria/banques) | كل البنوك الـ 21 المعتمدة + المؤسسات المالية و1,704 فروع (RIB، SWIFT، الملكية، الإحداثيات) |
| [`packages/livraison`](packages/livraison) | [`@geoalgeria/livraison`](https://www.npmjs.com/package/@geoalgeria/livraison) | سجل شركات التوصيل + 650 نقطة استلام وتغطية لكل ناقل (Yalidine، Guepex، Anderson، Noest، Maystro، ZR Express، Swift Express، HHD Express و4 شركات أخرى) |
| [`packages/jeunesse`](packages/jeunesse) | [`@geoalgeria/jeunesse`](https://www.npmjs.com/package/@geoalgeria/jeunesse) | مؤسسات الشباب لوزارة الشباب والرياضة (2,334 في 69 ولاية) |
| [`packages/sports`](packages/sports) | [`@geoalgeria/sports`](https://www.npmjs.com/package/@geoalgeria/sports) | منشآت رياضية لوزارة الشباب والرياضة، 5,229 في 69 ولاية، 28 نوع، مع السعة والوصول بسهولة والإحداثيات |
| [`packages/enseignement-superieur`](packages/enseignement-superieur) | [`@geoalgeria/enseignement-superieur`](https://www.npmjs.com/package/@geoalgeria/enseignement-superieur) | شبكة التعليم العالي لوزارة التعليم العالي، جامعات، مدارس عليا، مدارس عليا للأساتذة ومراكز + 19 مؤسسة خاصة و34 تابعة لوزارات أخرى (171)، مع المواقع الرسمية والإحداثيات |
| [`packages/tourisme`](packages/tourisme) | [`@geoalgeria/tourisme`](https://www.npmjs.com/package/@geoalgeria/tourisme) | البنية التحتية السياحية، 4,241 فندق ومعلم سياحي وموقع تاريخي ومنبع حراري وحديقة وطنية (ASAL، OSM، Wikidata) |
| [`packages/formation-professionnelle`](packages/formation-professionnelle) | [`@geoalgeria/formation-professionnelle`](https://www.npmjs.com/package/@geoalgeria/formation-professionnelle) | التكوين المهني، 1,963 CFPA، INSFP، IFEP، IEP، DFEP ومراكز خاصة من وزارة التكوين المهني (takwin.dz)، مع السعة والإقامة والإحداثيات |
| [`packages/djezzy`](packages/djezzy) | [`@geoalgeria/djezzy`](https://www.npmjs.com/package/@geoalgeria/djezzy) | محلات جيزي، 128 محل بيع مُحدّد جغرافيًا من djezzy.dz، مع الفئة وأوقات العمل والربط بالبلدية/الولاية |
| [`packages/mosquees`](packages/mosquees) | [`@geoalgeria/mosquees`](https://www.npmjs.com/package/@geoalgeria/mosquees) | مساجد الجزائر، 20,759 مُحدّدة جغرافيًا، تجميع Wikidata + OpenStreetMap بأسماء عربية وفرنسية ومذهب وربط بالبلدية/الولاية |
| [`packages/sante`](packages/sante) | [`@geoalgeria/sante`](https://www.npmjs.com/package/@geoalgeria/sante) | المؤسسات الصحية العمومية، 657 من وزارة الصحة (EPH، EPSP، EHS، CHU)، ثنائية اللغة، بإحداثيات عبر OSM + Wikidata مع ربط بالبلدية/الولاية |
| [`packages/cliniques`](packages/cliniques) | [`@geoalgeria/cliniques`](https://www.npmjs.com/package/@geoalgeria/cliniques) | العيادات ومرافق الرعاية الجوارية، 1,902 مرفقًا بإحداثيات من OpenStreetMap عبر 66 ولاية، مُصنَّفة حسب النوع (عيادة متعددة الخدمات/قاعة علاج/مركز صحي/مصحة توليد/عيادة)، ثنائية اللغة، مع القطاع والتخصّص والهاتف والأوقات عند توفّرها؛ الطبقة المجتمعية لقطاع الصحة، ويُستبعَد منها كل عنصر OSM يُشير إليه `sante` |
| [`packages/culture`](packages/culture) | [`@geoalgeria/culture`](https://www.npmjs.com/package/@geoalgeria/culture) | الأطلس الثقافي، 1081 موقعًا من وزارة الثقافة (مواقع محمية، متاحف، مسارح، مكتبات، مؤسسات ثقافية)، ثنائية اللغة، كاملة الإحداثيات مع ربط بالبلدية/الولاية |
| [`packages/agriculture`](packages/agriculture) | [`@geoalgeria/agriculture`](https://www.npmjs.com/package/@geoalgeria/agriculture) | المؤسسات الفلاحية، 196 من وزارة الفلاحة موزعة على 7 شبكات (مديريات المصالح الفلاحية، محافظات الغابات، معاهد البحث/التكوين، الغرف الفلاحية، الدواوين والمجمعات العمومية)، ثنائية اللغة، بإحداثيات مع ربط بالبلدية/الولاية |
| [`packages/ecoles`](packages/ecoles) | [`@geoalgeria/ecoles`](https://www.npmjs.com/package/@geoalgeria/ecoles) | المدارس، 11,844 مدرسة وروضة من OpenStreetMap، مُصنَّفة حسب الطور (ابتدائي/متوسط/ثانوي/تحضيري)، ثنائية اللغة، كل الـ69 ولاية، مع ربط بالبلدية/الولاية |
| [`packages/gares-routieres`](packages/gares-routieres) | [`@geoalgeria/gares-routieres`](https://www.npmjs.com/package/@geoalgeria/gares-routieres) | المحطات البرية، 74 محطة سوقرال عبر 52 ولاية، بإحداثيات ومساحات وربط بالبلدية/الولاية |
| [`packages/ferroviaire`](packages/ferroviaire) | [`@geoalgeria/ferroviaire`](https://www.npmjs.com/package/@geoalgeria/ferroviaire) | السكك والنقل الحضري، 691 عقدة قطار/ترامواي/مترو/تلفريك (SNTF/SETRAM/SEMA)، تجميعة Wikidata + OSM، ثنائية اللغة |
| [`packages/buses`](packages/buses) | [`@geoalgeria/buses`](https://www.npmjs.com/package/@geoalgeria/buses) | 184 خطًا حضريًا وشبه حضري، و76 مسارًا و1,599 محطة لدى 16 مشغلًا |
| [`packages/roads`](packages/roads) | [`@geoalgeria/roads`](https://www.npmjs.com/package/@geoalgeria/roads) | الطرق خطوطًا: الطرق السيارة الثمانية المرقمة (1,421 كم)، و198 طريقًا وطنيًا (32,067 كم)، و10 طرق قيد الإنجاز |
| [`packages/industrie-pharmaceutique`](packages/industrie-pharmaceutique) | [`@geoalgeria/industrie-pharmaceutique`](https://www.npmjs.com/package/@geoalgeria/industrie-pharmaceutique) | مصنّعو الأدوية، 171 مصنّعًا معتمدًا للأدوية (PP) والأجهزة الطبية (DM) من سجل وزارة الصناعة الصيدلانية، ثنائيو اللغة، مُحدَّدون إلى مركز البلدية/الولاية |
| [`packages/pharmacies`](packages/pharmacies) | [`@geoalgeria/pharmacies`](https://www.npmjs.com/package/@geoalgeria/pharmacies) | الصيدليات (officines)، 3,807 مُحدَّدة جغرافيًا عبر 67 ولاية من OpenStreetMap، ثنائية اللغة عند التسمية، مع الهاتف/الساعات/dispensing عند توفّرها والربط بالبلدية/الولاية |
| [`packages/protection-civile`](packages/protection-civile) | [`@geoalgeria/protection-civile`](https://www.npmjs.com/package/@geoalgeria/protection-civile) | وحدات الحماية المدنية (الإطفاء والإنقاذ)، 880 وحدة تابعة للمديرية العامة للحماية المدنية على كامل التراب، مُسمّاة بالعربية، بعنوان/هاتف/فاكس ومستوى صفة، كلها بإحداثيات، مصدر رسمي أوّلي (dgpc.dz)؛ الولاية مُعاد اشتقاقها على حدود ما بعد إصلاح 2026 الـ69 |
| [`packages/ooredoo`](packages/ooredoo) | [`@geoalgeria/ooredoo`](https://www.npmjs.com/package/@geoalgeria/ooredoo) | نقاط بيع أوريدو، 572 فضاء أوريدو / متجر مدينة / فضاء خدمات بإحداثيات حقيقية والربط بالبلدية/الولاية (ooredoo.dz)؛ يُكمل ثلاثي الاتصالات |
| [`packages/transport`](packages/transport) | [`@geoalgeria/transport`](https://www.npmjs.com/package/@geoalgeria/transport) | مظلة، تثبّت aviation + ferroviaire + gares-routieres + buses + roads دفعة واحدة |
| [`packages/pharma`](packages/pharma) | [`@geoalgeria/pharma`](https://www.npmjs.com/package/@geoalgeria/pharma) | مظلة، تثبّت industrie-pharmaceutique + pharmacies دفعة واحدة |
| [`packages/normalize`](packages/normalize) | [`@geoalgeria/normalize`](https://www.npmjs.com/package/@geoalgeria/normalize) | مفاتيح البحث لأسماء الأماكن الجزائرية، المفتاح المحافظ والمفتاح الأوسع والتقطيع إلى كلمات ومدوّنتها المرجعية؛ شيفرة فقط، بلا اعتماديات، حتى تطوي كل الفهارس الاسم بالطريقة نفسها |

[تصفح جميع الحزم →](https://geoalgeria.com/data) · [توثيق API ومرجع الحقول →](https://geoalgeria.com/data/docs)

## عقد البيانات

منذ الإصدار **v2.0.0**، تتشارك جميع الحزم القطاعية عقد تسجيل مرجعيًا واحدًا، مُعرّفًا في الحزمة الداخلية [`@geoalgeria/schema`](packages/schema)، وهي تبعية تطوير (dev dependency) يستخدمها مولّد كل حزمة، وغير منشورة على npm إطلاقًا.

كل سجل يتبع الشكل نفسه:

- `wilaya_code` عبارة عن **سلسلة نصية** مُصفَّرة البادئة (`"16"`)؛ والربط بالبلدية يتم عبر `commune_code` + `commune`؛ والإحداثيات هي `lat` / `lng` (رقمان معًا، أو `null` معًا).
- المعرّفات الخارجية مجمّعة تحت `refs` (`osm`، `wikidata`، …).
- `geo_precision` يأخذ حصرًا القيم `exact | approximate | null`، و`null` فقط عند غياب الإحداثيات، مع طريقة الترميز الجغرافي في `geo_method`.

تُرافقها أدوات قابلة للقراءة آليًا: فهرس جذري [`index.json`](index.json)، وواصف `schema.org/Dataset` (`dataset-metadata.json`) في كل حزمة تحمل بيانات (الحزمة `@geoalgeria/normalize`، شيفرة فقط، لا تحمل واصفًا من هذا النوع)، و69 مضلّع حدود للولايات في الحزمة الأساسية ضمن [`data/geojson/wilaya-boundaries.geojson`](packages/dataset/data/geojson/wilaya-boundaries.geojson) (بجودة العرض)، والولايات الـ69 نفسها مركّبة من حدود البلديات ضمن [`wilaya-boundaries-detailed.geojson`](packages/dataset/data/geojson/wilaya-boundaries-detailed.geojson)، وحدود البلديات الـ1,541 ضمن [`data/geojson/commune-boundaries.geojson`](packages/dataset/data/geojson/commune-boundaries.geojson)، مع ملف لكل ولاية في `commune-boundaries/<wilaya_code>.geojson` (OpenStreetMap، ODbL).

المعرّف المنشور مفتاح ربط، فلا يُعاد استخدامه أبدًا. والسجل الذي يخرج من حزمة يترك
معرّفه في `data/retired-ids.json` الخاص بها، محجوزًا إلى الأبد؛ وحين يُدمج سجلّان في
واحد تذكر خريطة `migrations` في هذا الدفتر أيضًا إلى أين انتقلت بيانات المعرّف
المُستوعَب: يسمّي `merged_into` السجل الذي يحملها الآن، مع ملاحظة، ومع معرّفات
المصدر التي كان الزوج يمثّلها حين يوفّرها المصدر. وبهذا يستطيع مستهلك يحمل معرّفًا
قديمًا أن يتبعه بدل أن يجده مفقودًا فحسب.

حزمة واحدة تسبق العقد، مجموعة البيانات الأساسية `geoalgeria` (تقسيمات إدارية وليست GeoRecords؛ مميَّزة بـ `schema_version: null` في الفهرس).

هل تنقل حزمة؟ انظر [`packages/schema/MIGRATING.md`](packages/schema/MIGRATING.md).

## الاستخدام بدون npm

```html
<!-- عبر CDN jsDelivr، بدون تثبيت -->
<script>
  fetch("https://cdn.jsdelivr.net/npm/geoalgeria/data/ecommerce/communes.json")
    .then((r) => r.json())
    .then((communes) => { /* ابنِ قائمتك المنسدلة */ });
</script>
```

تفضّل الملفات؟ حمّل **CSV / GeoJSON / SQL** من ملف zip الخاص بالحزمة في آخر [إصدار GitHub](https://github.com/yasserstudio/geoalgeria/releases) تغيّرت فيه، أو تصفح [`packages/dataset/data/`](packages/dataset/data).

## ما القادم

الهدف أن يصبح المشروع المرجع المفتوح الأكمل لبيانات الجزائر، وأن يبقى محدّثًا مع كل إصلاح إداري. كانت البداية بالتقسيمات الإدارية وبيانات البريد، وتُضاف أنواع أخرى من البيانات كلما توفرت مصادرها.

تابع أو ضع ⭐ للمشروع، و[افتح نقاشًا](https://github.com/yasserstudio/geoalgeria/discussions) لطلب مجموعة بيانات.

## المساهمة

التصحيحات والإضافات مرحب بها، انظر [CONTRIBUTING.md](CONTRIBUTING.md) و[مدونة السلوك](CODE_OF_CONDUCT.md). المساهمات الأولى الجيدة تحتاج عادة فقط رابط مصدر أو إحداثية بلدية مفقودة. وجدت بيانات خاطئة؟ [افتح issue](https://github.com/yasserstudio/geoalgeria/issues/new/choose).

## الإصدارات

يصدر GeoAlgeria على دفعات تشمل الموقع والبيانات معًا. يدل الرقم على السنة ورقم الدفعة: `2026.21`. يوضح كل [إصدار](https://github.com/yasserstudio/geoalgeria/releases) ما تغيّر وما إذا كان عليك فعل شيء.

تحتفظ كل حزمة npm برقم إصدارها الدلالي الخاص، ويُدار آليًا عبر [Changesets](https://github.com/changesets/changesets). انظر [`RELEASING.md`](RELEASING.md) و `CHANGELOG.md` لكل حزمة.

## الرعاية

GeoAlgeria مجانية. الكود برخصة MIT وكل حزمة تذكر شروط بياناتها الخاصة. إذا وفّرت لك الوقت، [**ادعم صيانتها**](https://github.com/sponsors/yasserstudio)، ذلك يموّل تحديث البيانات وتوسيع التغطية.

## الترخيص والإخلاء

**الكود:** [MIT](LICENSE). **البيانات:** ثلاث فئات. بيانات مفتوحة بترخيص ODbL، للحزم المبنية على OpenStreetMap. قوائم عمومية واقعية من الوزارات والهيئات، تعيد استخدامها مع ذكر المصدر (لا يُمنح ترخيص مفتوح). سجلات يملكها المشغّلون (بريد الجزائر، SOGRAL، مشغّلو الاتصالات، البنوك، شركات التوصيل، DGPC)، يُعاد توزيعها للمرجع وفق شروط المشغّل.

يعلن ملف `package.json` لكل حزمة شروطها الدقيقة (تعبير SPDX، أو `SEE LICENSE IN LICENSE`) ويحمل ملف `LICENSE` الخاص بها شروط البيانات كاملة.

GeoAlgeria هو **مشروع مستقل، غير تابع لأي جهة حكومية أو هيئة تنظيمية أو مشغّل أو مؤسسة يشير إليها ولا معتمد منها**؛ أسماؤها وعلاماتها ملك لأصحابها. البيانات مقدمة **«كما هي»، بدون ضمان، تحقق من المصدر الرسمي** قبل الاعتماد عليها، خاصة للاستخدامات المالية والمصرفية وKYC والامتثال. الشروط الكاملة: **[DISCLAIMER](DISCLAIMER.md)**.

---

<div align="center">

إذا وفّرت عليك جيو الجزائر ساعات من البحث وتجميع البيانات، **[ضع لها ⭐](https://github.com/yasserstudio/geoalgeria)**: هذا يساعد المطور الجزائري التالي في إيجاد بيانات نظيفة.

<a href="https://yasser.studio"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/yasser-studio-logo-white.svg"><img src="./assets/yasser-studio-logo.svg" alt="Yasser's studio" height="44"></picture></a>

من إنجاز [Yasser's studio](https://yasser.studio) · [geoalgeria.com](https://geoalgeria.com) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

المشروع مجاني ويبقى كذلك، والاستوديو نفسه ينجز لعملائه خرائط ومواقع ويب وتطبيقات هاتف وبيانات مفتوحة.

</div>

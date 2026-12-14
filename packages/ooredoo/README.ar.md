[English](README.md) | [Français](README.fr.md) | **العربية**

<div align="center">

# @geoalgeria/ooredoo

**شبكة نقاط بيع أوريدو الجزائر، كبيانات قابلة للتثبيت.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/ooredoo)](https://www.npmjs.com/package/@geoalgeria/ooredoo)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

# نظرة عامة

572 نقطة بيع لأوريدو موزّعة على **63 ولاية**: فضاءات أوريدو (EO)، ومتاجر المدينة (CSO)، وفضاءات الخدمات (ESO)، من واجهة تحديد المواقع الخاصة بالمتعامل، لكلٍّ منها **إحداثيات حقيقية** وربط بالولاية/البلدية. يكمل ثلاثي الاتصالات مع [`@geoalgeria/mobilis`](https://www.npmjs.com/package/@geoalgeria/mobilis) و[`@geoalgeria/djezzy`](https://www.npmjs.com/package/@geoalgeria/djezzy).

## التثبيت

```bash
npm install @geoalgeria/ooredoo
```

## بداية سريعة

```js
import {
  stores,
  storeById,
  storesByWilaya,
  storesByType,
  metadata,
} from "@geoalgeria/ooredoo";

stores().length; // 572

// فضاءات الخدمات فقط
storesByType("ESO").length; // 436

// كل ما في الجزائر العاصمة (الرمز 16)
storesByWilaya(16).map((r) => r.name);

// سجل واحد، وبيانات وصفية للمجموعة
storeById("16-001")?.type;
metadata().wilayas_covered; // 63
```

## ماذا يمكنك أن تبني

- محدّد مواقع لنقاط بيع أوريدو أو طبقة خريطة
- خريطة موحّدة لتوزيع الاتصالات (أوريدو + موبيليس + جازي)
- تحليل للتغطية والانتشار حسب الولاية ونوع نقطة البيع

## المحتوى

| المجموعة | العدد | الإحداثيات | ملاحظات |
| --- | --- | --- | --- |
| `stores` | 572 | كلها 572 (547 بدقّة `exact`، و25 بدقّة `approximate`) | واجهة تحديد المواقع لأوريدو، مربوطة بالولاية والبلدية |

**حسب النوع (`type`)**

| النوع | العدد | المعنى |
| --- | --- | --- |
| `EO` | 100 | فضاء أوريدو |
| `ESO` | 436 | فضاء خدمات أوريدو |
| `CSO` | 36 | متجر أوريدو |

**حالة الأحرف.** تُكتب أسماء نقاط البيع وعناوينها بالحروف اللاتينية بحالة أحرف
عادية ("EO Tizi Ouzou 1")، وتبقى رموز المتاجر (ESO001016) والمختصرات مثل EO أو
ESO أو CSO بأحرف كبيرة.

**ثلاث لغات.** تصدر تسمية النوع بالفرنسية والعربية والإنجليزية
(`type_label_fr` و`type_label_ar` و`type_label_en`). التسميتان العربية والإنجليزية
من عندنا، من جدول مُراجَع، وتقولان ذلك في `type_label_ar_source` و
`type_label_en_source` (`"translation"`). أما `commune_ar` فهو اسم البلدية بالعربية
من السجل الوطني للبلديات، ويُوسَم بـ`"derived"` في `commune_ar_source`.

**العناوين.** `address` هو نص المتعامل، أو `null` حين لا يذكر سوى بلدية نقطة البيع
نفسها ("Oran" أو "Centre Ville")، لأن حقل `commune` يقول ذلك أصلًا. لدى 40 من
نقاط البيع الـ572 `address: null`. أمّا الشارع أو الحي أو اسم بلدية أخرى فيبقى.

## الصيغ

- `data/stores.json`: المصفوفة الكاملة (مُنمّطة عبر `types/index.d.ts`)
- `data/csv/stores.csv`: CSV مسطّح
- `data/geojson/stores.geojson`: `FeatureCollection` (كل السجلات)
- `data/metadata.json`: الأعداد والمصادر وتاريخ التوليد

```js
import data from "@geoalgeria/ooredoo/data/stores.json" with { type: "json" };
```

```ts
import type { OoredooStore } from "@geoalgeria/ooredoo";
```

## كيف تُبنى البيانات

تُجلب من واجهة تحديد المواقع العامة *Trouvez-nous* لأوريدو الجزائر (نقطة وصول Liferay Headless "Objects" خلف `ooredoo.dz`)، وهي تُرجع `latitude`/`longitude` حقيقيَّين لكل نقطة بيع. وبما أنّ الواجهة تصنّف النقاط وفق تقسيم 48 ولاية القديم، يُعاد اشتقاق الولاية والبلدية من الإحداثيات بأقرب مركز ضمن مجموعة بلديات geoalgeria (تقسيم 69 ولاية الحالي)، وتُحفظ ولاية المتعامل المُعلنة في `operator_wilaya`. تُعاد البناء بـ`npm run fetch` (أو `--cache`). انظر `research/ooredoo/` في المستودع الأحادي.

## الدقة

> الأسماء والأنواع والإحداثيات من **المتعامل** (`geo_method: "operator_api"`). الإحداثيات بدقّة `geo_precision: "exact"` لـ547 نقطة بيع، وبدقّة `"approximate"` لـ25 نقطة: 18 إحداثيّتها المصدرية أقل من 3 خانات عشرية، ونقطتان (`16-059` و`44-003`) إحداثيّتهما المصدرية بالدرجات والدقائق الكاملة دون ثوانٍ، أي خليّة نحو 1.5 كم لا نقطة المحل نفسه، و5 نقاط (`16-001` و`16-052` و`31-001` و`48-001` و`67-002`) يناقض إحداثيّها في الواجهة كلًّا من الولاية التي يعلنها أوريدو للنقطة واسم النقطة وعنوانها، فأُسنِدت إلى نقطة بلديتها (`geo_method: "commune_centroid"`). وتحتفظ هذه النقاط الخمس بمعرّفها الأول، فبادئة `id` فيها هي الولاية التي وقع فيها الإحداثي الخاطئ لا `wilaya_code`؛ ويُتعامل مع `id` بوصفه معرّفًا مبهمًا. ونقطة بيع واحدة أخرى (`46-006`) نُقلت إلى نقطتها في OpenStreetMap بتصحيح مُراجَع (`geo_method: "osm_node"`، ويحمل `review_evidence` الرابط). الولاية دقيقة فعليًا (من النقطة المُعايَنة)؛ والبلدية أقرب مركز (بأفضل جهد). وبعض نقاط المتعامل إحداثيّاتها غير دقيقة في المصدر، فقد تكون ولايتها أو بلديتها المشتقّة خاطئة، وتحفظ `operator_wilaya` حينئذٍ الولاية التي أعلنها أوريدو. هذا دليل نقاط بيع أوريدو كما تعرضه واجهة تحديد المواقع: وقد تكون النقطة أحيانًا شريكًا لا فضاءً تملكه الشركة.

## المصدر والترخيص

البيانات © **أوريدو الجزائر**، يُعاد نشرها كمرجع (بنفس وضع `@geoalgeria/mobilis` / `@geoalgeria/djezzy`). الربط بالولاية/البلدية يستخدم مجموعة بيانات geoalgeria الأساسية. شيفرة الحزمة تحت رخصة MIT (انظر [LICENSE](LICENSE)).

## أسئلة؟

افتح مسألة: https://github.com/yasserstudio/geoalgeria/issues

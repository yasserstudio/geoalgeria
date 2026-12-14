[English](README.md) | **Français** | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/sante

**Les établissements de santé publics d'Algérie, sous forme de données prêtes à installer.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/sante)](https://www.npmjs.com/package/@geoalgeria/sante)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/sante)](https://www.npmjs.com/package/@geoalgeria/sante)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

**657 établissements de santé publics** dans les **58 wilayas** dotées d'une
direction de la santé : établissements publics hospitaliers (EPH), de santé de
proximité (EPSP), hospitaliers spécialisés (EHS) et centres hospitalo-universitaires
(CHU) du **Ministère de la Santé (MSP)**, bilingues français/arabe, **587
géolocalisés** (189 sur un point précis OpenStreetMap/Wikidata, 11 vérifiés à la
main, 387 sur un centroïde de commune) avec rattachement commune/wilaya. Un
établissement, le CHU de Béjaïa, fonctionne sur trois sites : il livre donc **2
enregistrements de site** (`site_of`) en plus du sien, soit 659 enregistrements.
Livré en JSON, CSV, GeoJSON et TypeScript. Fait partie de
[GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

> **Le volet communautaire vit dans [`@geoalgeria/cliniques`](https://www.npmjs.com/package/@geoalgeria/cliniques), et les deux ne doivent jamais être additionnés.**
> Ce paquet est le volet *registre* : les établissements publics que gère le
> ministère de la Santé, officiel et clos. `cliniques` est le volet
> *communautaire* : 1 902 polycliniques, salles de soins, centres de santé,
> maternités et cliniques cartographiés par les contributeurs OpenStreetMap,
> partiel par nature. Tout élément OSM référencé par un enregistrement d'ici en
> est exclu par construction, donc aucun lieu n'est publié deux fois sous le
> même élément, mais les deux décrivent des volets différents d'un système de
> santé : additionner 657 et 1 902 ne compte rien de réel.

```bash
npm install @geoalgeria/sante
```

```js
import sante from "@geoalgeria/sante";

const all = sante.sante();              // 659 enregistrements : 657 établissements + 2 sites

// Un enregistrement par établissement (sans les enregistrements de site)
const etablissements = all.filter((e) => !e.site_of);

// Hôpitaux publics d'une wilaya (jointure sur le wilaya_code de GeoAlgeria)
const ephAlger = all.filter((e) => e.wilaya_code === "16" && e.type === "eph");

// Uniquement les géolocalisés, prêts pour une carte
const mappable = all.filter((e) => e.lat != null);
```

## Ce que vous pouvez construire

- **Localisateurs d'hôpitaux et de cliniques** : des coordonnées sur 589 des 659
  enregistrements, prêtes pour une carte ou une recherche de proximité.
- **Annuaires de santé bilingues** : noms français et arabe, type officiel
  (libellé en français, arabe et anglais) et wilaya pour chaque établissement.
- **Analyse de couverture & planification** : compter les établissements par type
  par commune/wilaya sur tout le pays.

## Contenu

| Jeu de données | Nombre | Coordonnées | Notes |
| --- | --- | --- | --- |
| Établissements de santé | **657** | 587 géolocalisés | 58 wilayas, 594 bilingues |
| Enregistrements de site (`site_of`) | **2** | 2 géolocalisés | autres sites du CHU de Béjaïa, bilingues |

**Par type**

| Type | Nombre | Signification |
| --- | --- | --- |
| `eph` | 252 | Établissement Public Hospitalier |
| `epsp` | 280 | Établissement Public de Santé de Proximité |
| `ehs` | 103 | Établissement Hospitalier Spécialisé |
| `chu` | 19 | Centre Hospitalo-Universitaire (17 établissements + 2 enregistrements de site) |
| `hopital` | 5 | autre hôpital public |

**Par précision des coordonnées** (`geo_precision`)

| Valeur | Nombre | Signification |
| --- | --- | --- |
| `exact` | 202 | point précis : un établissement OSM ou Wikidata dans la commune, ou une position vérifiée à la main |
| `approximate` | 387 | centroïde de la commune de l'établissement |
| `null` | 70 | localité non rattachée à une commune, donc pas de coordonnées (`lat`/`lng` aussi `null`) |

**Par méthode d'obtention** (`geo_method`)

| Valeur | Nombre | Signification |
| --- | --- | --- |
| `osm_point` | 188 | point précis d'un établissement OpenStreetMap dans la commune (66 hôpitaux y ont été déplacés par une correction révisée) |
| `wikidata_point` | 3 | point précis d'un établissement Wikidata dans la commune |
| `commune_centroid` | 387 | centroïde de la commune de l'établissement (approximatif) |
| `owner_verified` | 11 | position relevée sur la carte par le propriétaire du projet, via le registre de corrections révisées |
| `null` | 70 | aucune méthode, l'enregistrement n'a pas de coordonnées |

> **Le registre est officiel ; les coordonnées sont au mieux.** Les noms, le type
> et la wilaya proviennent du Ministère de la Santé. Le MSP ne publie pas de
> coordonnées : GeoAlgeria les dérive (voir *Source & méthode*). Les totaux
> évoluent au gré des mises à jour du MSP, d'OpenStreetMap et de Wikidata.

## Formats

Le paquet npm fournit le **JSON** (importable directement) :

```js
import sante from "@geoalgeria/sante/data/sante.json" with { type: "json" };
// ou via CDN, sans installation :
// https://cdn.jsdelivr.net/npm/@geoalgeria/sante/data/sante.json
```

Les chargeurs et les enregistrements sont entièrement **typés** : les définitions TypeScript sont incluses :

```ts
import sante, { type HealthEstablishment } from "@geoalgeria/sante";
const all: HealthEstablishment[] = sante.sante();
```

Les **CSV et GeoJSON** sont dans le dépôt sous [`data/`](data) et inclus dans
chaque [GitHub Release](https://github.com/yasserstudio/geoalgeria/releases) :

```
data/
  sante.json              # 659 enregistrements : 657 établissements + 2 sites (tableau)
  metadata.json           # sources, totaux, couverture, updated
  retired-ids.json        # identifiants à jamais réservés, et où sont passées leurs données
  csv/sante.csv           # dépôt + Release (pas dans le tarball npm)
  geojson/sante.geojson   # entités Point (enregistrements géolocalisés)
```

## Structure d'un enregistrement

```json
{
  "id": "01-ehs-02",
  "name": "Etablissement Hospitalier Spécialisé Psychiatrie Adrar",
  "name_fr": "Etablissement Hospitalier Spécialisé Psychiatrie Adrar",
  "name_ar": "المؤسسة الاستشفائية المتخصصة في الأمراض العقلية أدرار",
  "wilaya_code": "01",
  "commune_code": "0101",
  "commune": "Adrar",
  "commune_ar": "أدرار",
  "commune_ar_source": "derived",
  "lat": 27.875834,
  "lng": -0.307533,
  "geo_precision": "exact",
  "geo_method": "osm_point",
  "source": "msp",
  "refs": {
    "osm": "way/432370657",
    "msp": "3588"
  },
  "type": "ehs",
  "type_label_fr": "Établissement Hospitalier Spécialisé",
  "type_label_ar": "المؤسسة الاستشفائية المتخصصة",
  "type_label_ar_source": "translation",
  "type_label_en": "Specialised Hospital Establishment",
  "type_label_en_source": "translation",
  "sector": "public",
  "slug": "etablissement-hospitalier-specialise-psychiatrie-adrar"
}
```

`id` est une clé stable `{wilaya_code}-{type}-{seq}` synthétisée par GeoAlgeria
(le MSP ne publie pas de code), opaque, unique au sein de `sante.json`.
`name` est le nom français s'il existe, sinon l'arabe. `type` est déduit du
titre ; `wilaya_code` de l'étiquette du MSP. `sector` vaut `"public"` pour tout
le registre MSP, qui ne liste aucun établissement privé ; les structures privées
que cartographie OpenStreetMap vivent dans
[`@geoalgeria/cliniques`](https://www.npmjs.com/package/@geoalgeria/cliniques).
`source` vaut `"msp"` (le registre du Ministère de la
Santé) sur chaque établissement ; `refs` porte les identifiants de provenance ayant contribué :
`msp` sur chaque établissement, plus `msp_twin` quand le registre a publié le même
établissement une seconde fois dans l'autre langue et `msp_repeat` quand le
registre l'a saisi une seconde fois dans la même langue, plus `osm` ou `wikidata`
quand la coordonnée a été remplacée par un point précis. `geo_precision` vaut `"exact"`, `"approximate"` ou
`null` ; `geo_method` indique comment la coordonnée a été obtenue (`osm_point`,
`wikidata_point`, `commune_centroid`, `owner_verified`, ou `null`).
`lat`/`lng`/`geo_precision`/
`geo_method` valent tous `null` ensemble pour les 70 enregistrements dont la
localité n'a pu être rattachée à une commune. `commune_ar` est le nom arabe de la commune rattachée, présent sur les 589 enregistrements qui ont un `commune_code`, et `commune_ar_source` vaut `"derived"` sur chacun d'eux. Chaque enregistrement porte son libellé de type en français (`type_label_fr`), en arabe (`type_label_ar`) et en anglais (`type_label_en`). Les libellés arabe et anglais sont nos traductions relues, marquées `"translation"` dans `type_label_ar_source` et `type_label_en_source` sur les 659 enregistrements.

**Corrections révisées.** 77 enregistrements portent `review_status: "corrected"`, avec `reviewed_at`, `reviewed_by` et `review_evidence` (l'URL de preuve publique). 66 sont des hôpitaux publics et établissements de santé (EPH, CHU, EPSP) passés d'un centroïde de commune à leur propre objet OpenStreetMap (`geo_precision` `"exact"`, `geo_method` `"osm_point"`) ; 11 sont placés à la main (`geo_method` `"owner_verified"`). Chacun repose sur un seul objet ouvert à l'identité claire et compte comme une source, pas deux (ADR 0001). Un EPSP ne bouge que si l'objet OpenStreetMap est nommé comme cet EPSP, jamais sur l'une de ses polycliniques. Le registre est [`quality/overrides/sante.json`](https://github.com/yasserstudio/geoalgeria/blob/main/quality/overrides/sante.json).

**Sites.** Le registre liste un établissement une seule fois, mais certains
fonctionnent sur plusieurs emplacements. Quand une liste révisée (le seed des
sites) les nomme, l'enregistrement de l'établissement se place sur l'un de ses
sites, et chaque autre site devient un enregistrement à part dont `site_of`
porte l'`id` de l'établissement. Un enregistrement de site a `source: "osm"`,
`refs.osm` et ni `refs.msp` ni `slug` ; il reprend la wilaya, la commune, le
type et le secteur de l'établissement, et prend son nom d'OpenStreetMap. Le
point de chaque site est un objet OpenStreetMap que le propriétaire du projet a
confirmé sur la carte à moins de 500 m. Aujourd'hui un seul établissement a des
sites : le CHU de Béjaïa (`06-chu-01`, Khelil Amrane), avec `06-chu-01-s2`
(Frantz Fanon) et `06-chu-01-s3` (la maternité de Targa Ouzemmour). Pour compter
les établissements, ignorez les enregistrements qui ont `site_of` ;
`metadata.sites` en donne le nombre.

```json
{
  "id": "06-chu-01-s2",
  "name": "Hôpital Frantz Fanon",
  "name_fr": "Hôpital Frantz Fanon",
  "name_ar": "مستشفى فرانز فانون",
  "wilaya_code": "06",
  "commune_code": "0601",
  "commune": "Bejaia",
  "commune_ar": "بجاية",
  "commune_ar_source": "derived",
  "lat": 36.756421,
  "lng": 5.083552,
  "geo_precision": "exact",
  "geo_method": "osm_point",
  "source": "osm",
  "refs": { "osm": "way/156238581" },
  "type": "chu",
  "type_label_fr": "Centre Hospitalo-Universitaire",
  "type_label_ar": "المركز الاستشفائي الجامعي",
  "type_label_ar_source": "translation",
  "type_label_en": "University Hospital Centre",
  "type_label_en_source": "translation",
  "sector": "public",
  "site_of": "06-chu-01"
}
```

> **Les coordonnées et la commune sont dérivées, pas issues du MSP.** Le
> Ministère de la Santé ne liste que noms, type et wilaya. GeoAlgeria rattache la
> localité de chaque établissement à une commune du jeu
> [`geoalgeria`](https://www.npmjs.com/package/geoalgeria) dans sa wilaya
> (`commune`, `commune_code` et un centroïde), puis remplace la coordonnée par un
> point précis lorsqu'un hôpital ou une clinique d'OpenStreetMap ou de Wikidata
> se trouve dans la même commune. La wilaya est exacte ; la commune et les
> coordonnées sont approximatives.

## Besoin des divisions administratives ?

Pour les wilayas, dairas et communes, utilisez le paquet principal
**[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)** : c'est ce qui
transforme le `commune_code` d'un établissement en polygone ou centroïde.
Utilisez `@geoalgeria/sante` quand vous n'avez besoin *que* des établissements de
santé.

**Noms en français et en anglais.** 30 établissements que le registre nomme en arabe seulement portent notre traduction relue dans `name_fr` et `name_en`, marquée `"translation"` dans `name_fr_source` et `name_en_source` (ADR 0007). Un nom sans marqueur est celui du registre. Le CSV a les colonnes `name_fr_source`, `name_en` et `name_en_source` : lisez les colonnes du CSV par leur nom, pas par leur position.

## Source & méthode

Lancez `npm run fetch` pour régénérer les sorties. Le script :

1. récupère le registre des établissements du **Ministère de la Santé** depuis
   l'API REST WordPress de `sante.gov.dz` (`healthinstitution`), en français et
   en arabe, chacun étiqueté par sa wilaya ;
2. déduit le **type** de chaque titre et **apparie** les fiches française et
   arabe en un enregistrement bilingue. L'appariement passe par la localité, puis
   par une commune partagée sans ambiguïté, puis par l'habitude du registre de
   publier les deux fiches sous des identifiants consécutifs. Cette dernière
   étape exige plus que l'adjacence, puisque seules 42,9 % des fiches françaises
   ont une fiche arabe à id+1 : les deux noms doivent aussi s'accorder sur un
   squelette consonantique, ce que les orthographes française et arabe d'un même
   nom partagent réellement, et un candidat ambigu reste deux enregistrements
   plutôt qu'une supposition. L'adjacence ne porte qu'à deux identifiants :
   quatre paires réparties sur trois villes, dont le registre a saisi les moitiés
   à 4, 10, 14 et 1284 identifiants d'écart, sont donc appariées à la main, dans
   une table explicite. Chaque ligne consigne ce que couvre sa preuve, et les
   deux niveaux ne sont pas la même affirmation : pour deux d'entre elles, une
   source qui n'est **pas** le registre (un élément OpenStreetMap, une fiche
   Wikidata) nomme l'établissement dans les **deux** écritures, donc elle énonce
   la paire elle-même ; pour les deux autres, cette source ne confirme que la
   **moitié française**, et la moitié arabe repose sur le fait que les deux
   titres sont des traductions exactes l'un de l'autre et que la paire est le seul
   candidat restant dans son groupe wilaya et type. Quatre autres cas soumis à la
   table restent deux enregistrements, faute de toute source, et sont listés à
   côté des paires avec ce qui manque. Chaque décision, y compris
   chaque refus et son motif, est écrite dans
   [`quality/sante-twin-recovery.json`](https://github.com/yasserstudio/geoalgeria/blob/main/quality/sante-twin-recovery.json).
   Un enregistrement cite les deux fiches : `refs.msp` est sa fiche principale
   (française) et `refs.msp_twin` la fiche arabe, de sorte que les deux
   identifiants résolvent vers lui ;
3. intègre les **fiches répétées** du registre : 7 établissements ont été
   saisis une seconde fois dans la langue qu'ils avaient déjà, ce que l'étape 2
   ne voit jamais, puisqu'elle n'apparie qu'une fiche française à une fiche
   arabe. Le titre entier doit se replier sur la même clé
   [`@geoalgeria/normalize`](https://www.npmjs.com/package/@geoalgeria/normalize) :
   un nom que le registre a écrit autrement reste deux enregistrements : les
   deux hôpitaux de Skikda et les deux d'Ouargla sont deux établissements et
   non un seul saisi deux fois. Chaque décision et chaque paire laissée séparée
   est écrite dans
   [`quality/sante-repeat-posts.json`](https://github.com/yasserstudio/geoalgeria/blob/main/quality/sante-repeat-posts.json),
   et l'enregistrement fusionné cite la fiche absorbée dans `refs.msp_repeat` ;
4. rattache la **localité à une commune** du jeu `geoalgeria` dans sa wilaya
   (`commune`, `commune_code` et un centroïde) ;
5. interroge **Wikidata** (SPARQL, hôpitaux) et **OpenStreetMap** (Overpass,
   `amenity=hospital`/`clinic`, `healthcare=*`) et **remplace** la coordonnée par
   un point précis lorsqu'il s'en trouve un dans la commune ;
6. applique le **seed des sites** révisé
   ([`scripts/seeds/sites.json`](scripts/seeds/sites.json)) : un établissement
   qui fonctionne sur plusieurs emplacements se place sur l'un de ses sites, et
   chaque autre site devient un enregistrement `site_of`. Le build re-mesure
   chaque confirmation du propriétaire et refuse celle qui dépasse 500 m.
   `npm run fetch -- --committed` ré-applique le seed aux enregistrements
   commités, hors ligne.

Les extractions brutes sont mises en cache sous
[`research/sante/`](https://github.com/yasserstudio/geoalgeria/tree/main/research/sante).

## Licence & attribution

Le **code** du paquet est sous [MIT](LICENSE). Les **données** sont sous licence
**[ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)** dans leur ensemble, car la base
est dérivée d'OpenStreetMap. Ses parties :

- Le registre du **Ministère de la Santé** (noms, type, wilaya) est un listing public factuel,
  tel que le ministère le publie. Le ministère n'indique aucune licence ouverte : l'ODbL couvre
  donc cette compilation, pas les enregistrements du ministère. Citez le Ministère de la Santé
  comme source.
- Les **coordonnées** sont dérivées d'**OpenStreetMap** (**© les contributeurs
  d'OpenStreetMap**, **[ODbL 1.0](https://www.openstreetmap.org/copyright)**) et de
  **Wikidata** (**CC0**, domaine public). Si vous utilisez ou redistribuez ce jeu de données,
  vous devez **attribuer aux contributeurs d'OpenStreetMap** et conserver les bases dérivées
  sous une licence compatible.

Vérifiez auprès des sources officielles pour toute information faisant foi.

[Docs API & champs →](https://geoalgeria.com/data/docs/sante) · [Tous les paquets →](https://geoalgeria.com/data)

---

Réalisé par [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria est gratuit, et il le reste. Le même studio réalise aussi des cartes, des sites web, des applications mobiles et des données ouvertes pour ses clients.

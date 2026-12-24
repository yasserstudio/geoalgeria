[English](README.md) | **Français** | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/poste

**Chaque bureau et distributeur d'Algérie Poste, sous forme de données installables.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/poste)](https://www.npmjs.com/package/@geoalgeria/poste)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/poste)](https://www.npmjs.com/package/@geoalgeria/poste)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

3 907 bureaux de poste et 2 022 distributeurs automatiques (DAB) à travers l'Algérie, avec de **vrais codes postaux**, des noms bilingues (français / arabe), des coordonnées GPS et un rattachement commune/wilaya. Données issues d'Algérie Poste, distribuées en JSON, CSV et GeoJSON. Fait partie de [GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/poste
```

```js
import poste from "@geoalgeria/poste";

const offices = poste.postOffices();   // 3 907
const atms = poste.atms();             // 2 022

// Bureaux de poste dans une commune (jointure sur code_commune de GeoAlgeria)
const inAdrar = offices.filter((o) => o.commune_code === "0101");

// Le DAB le plus proche ? Chaque enregistrement a lat/lng pour vos calculs.
```

## Ce que vous pouvez construire

- **Validation et recherche de codes postaux** : chaque bureau porte son vrai `postal_code`.
- **Localisateurs de bureaux / DAB** : coordonnées sur (presque) chaque enregistrement, prêtes pour le tri par distance ou l'affichage sur carte.
- **Fintech et logistique** : faites correspondre les adresses au bureau de poste ou au GAB le plus proche.
- **Cartes** : couches de points GeoJSON prêtes à l'emploi pour l'ensemble du réseau postal.

## Contenu

| Jeu de données | Nombre | Notes |
| --- | --- | --- |
| Bureaux de poste | **3 907** | chacun avec son propre code postal (`postal_code`) |
| DAB | **2 022** | Réseau GAB d'Algérie Poste |

## Formats

Le paquet npm contient le **JSON** (importable directement) :

```js
import offices from "@geoalgeria/poste/data/postoffices.json" with { type: "json" };
// ou via CDN, sans installation :
// https://cdn.jsdelivr.net/npm/@geoalgeria/poste/data/postoffices.json
```

Les chargeurs et les structures d'enregistrements sont entièrement **typés** : les définitions TypeScript sont incluses dans le paquet :

```ts
import poste, { type PostOffice, type Atm } from "@geoalgeria/poste";
const offices: PostOffice[] = poste.postOffices();
```

Le paquet npm contient les fichiers **CSV et GeoJSON** sous [`data/`](data). Pour les
télécharger sans npm, prenez l'archive zip de la dernière
[release GitHub](https://github.com/yasserstudio/geoalgeria/releases) qui a modifié ce paquet :

```
data/
  postoffices.json            # 3 907 bureaux (tableau)
  atms.json                   # 2 022 DAB (tableau)
  metadata.json               # comptages, sources, licence, updated
  csv/postoffices.csv         # dépôt + bundle Release (pas dans le tarball npm)
  csv/atms.csv
  geojson/postoffices.geojson # Entités Point (enregistrements avec coordonnées)
  geojson/atms.geojson
```

> Le GeoJSON n'inclut que les enregistrements ayant des coordonnées : 13
> bureaux et 1 DAB ne rapportent pas de `lat`/`lng` et en sont absents (mais
> restent dans JSON/CSV, avec `geo_precision`/`geo_method` à `null`). Pour 92
> DAB, GeoAlgeria renseigne `commune_code` uniquement lorsque le nom de commune,
> la wilaya mère et le point concordent. Trois DAB que BaridiMap publie sans
> point portent celui de leur bureau de poste, avec
> `geo_method: "baridimap_host_office"`, et trois bureaux sans point sont placés
> sur leur propre nœud OpenStreetMap (`geo_method: "osm_node"`).

## Structure des enregistrements

**Bureau de poste**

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

`class` est la catégorie du bureau (`CE`, `R1`–`R4`, `HC`, `GA`). `commune_code`
est le code ONS normalisé à 4 chiffres qui se joint au `code_commune` de
GeoAlgeria. Quand Algérie Poste publie une valeur native différente, le champ
facultatif `source_commune_code` la conserve sans modification.
`commune_ar_source` indique l'origine de `commune_ar` : `"publisher"` est l'arabe
d'Algérie Poste, conservé tel quel ; `"derived"` est le nom du registre national
des communes pour `commune_code`, utilisé quand Algérie Poste n'en donne pas. `geo_precision` vaut `"exact"` (ou `null` avec `lat`/`lng` quand
le bureau n'est pas géocodé) ; `geo_method` indique comment le point a été obtenu.
`name_ar_source` et `address_ar_source` indiquent l'origine de chaque valeur
arabe (ADR 0007). `name_ar` est
celui d'Algérie Poste (`"publisher"`, 3 890 bureaux), ou le nom arabe de la
commune quand le nom du bureau répète seulement celui de la commune (`"derived"`,
4). `address_ar` vaut `name_ar` ou `commune_ar` quand `address` répète seulement
le nom du bureau ou celui de sa commune (`"derived"`, 458 bureaux). Notre
traduction relue (`"translation"`) complète tous les autres bureaux (13 noms,
2 896 adresses) : aucun bureau n'a de `name_ar` à `null`. Une adresse qui donne
seulement la commune du bureau vaut `null` (`address` et `address_ar`,
553 bureaux). Les
rues qui portent le nom d'une personne suivent la graphie arabe publiée pour les
figures nationales, et notre propre graphie sinon. Le texte mal encodé des adresses
BaridiMap (« CitÃ© ») est rétabli (« Cité »).
Un enregistrement corrigé par une révision (8 bureaux et 3 DAB) porte aussi `review_status`, `reviewed_at`, `reviewed_by` et `review_evidence` ; deux bureaux de Blida, `1768` et `2386`, avaient échangé leurs noms arabes de commune et portent maintenant le nom du registre pour leur propre commune (`"derived"`).

**DAB** : même structure, identifié par `id`/`name`/`wilaya_code`/`postal_code`
avec `lat`/`lng`, plus un champ `status` : le code d'état d'Algérie Poste au moment de la
collecte, tel que publié (`"OPEN"` pour 1 672 des 2 022 DAB, puis `"CLOSED (COMMS PROBLEM)"`, `"CLOSED (IN SUPERVISOR MODE)"`, `"CLOSED (BY ATNDNT)"`,
`"CLOSED (FATAL HARDWARE ERROR)"`, `"CLOSED (OFFLINE)"`, `"CLOSED (IN SOFTWARE DISTRIBUTION)"` et `"UNKNOWN"` ; un nouveau code peut apparaître à chaque collecte) ; `commune_code` est renseigné pour 92
enregistrements corroborés, qui sont aussi les seuls DAB avec `commune_ar_source`, et vaut sinon `null` ; `address` vaut toujours `null`.
Un DAB dont le nom est seulement une commune de sa wilaya, avec au plus un
numéro (« Kouba 2 »), porte le nom arabe de cette commune dans `name_ar`
(`name_ar_source` `"derived"`, 678 DAB) ; les autres DAB n'ont pas de `name_ar`,
et aucun n'a d'`address_ar`.

## Besoin des divisions administratives ?

Si vous avez aussi besoin des wilayas, dairas et communes, utilisez le paquet
principal **[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)**, il
intègre ces données postales et expose `postOffices` / `atms` aux côtés du jeu
de données complet des divisions. Utilisez `@geoalgeria/poste` quand vous
n'avez besoin *que* des données postales/bancaires.

## Source

Les données proviennent d'**Algérie Poste** via l'API publique BaridiMap
(<https://baridimap.poste.dz>). Exécutez `npm run fetch` pour régénérer toutes
les sorties à partir de l'API en direct ; la même exécution reflète les données
dans le paquet `geoalgeria` pour que les deux ne divergent jamais (ce paquet est
la source canonique). Relancez périodiquement. BaridiMap classe encore certains
enregistrements selon le schéma à 58 wilayas. GeoAlgeria rattache les bureaux via
leur `commune_code` canonique et 92 DAB lorsque le nom français ou arabe exact de la
commune, la relation avec la wilaya mère et l'unique polygone contenant le point
concordent. `source_wilaya_code` conserve la valeur fournisseur différente.
`npm run fetch -- --cache` réémet hors ligne les enregistrements versionnés. Les
noms et adresses en caractères latins sont écrits en casse normale à la lecture
(« Cite 20 Aout ») ; les sigles comme APC ou UPW restent en majuscules, et l'arabe
reste tel qu'Algérie Poste l'écrit.

## Licence et attribution

Le code est sous [MIT](LICENSE). Les données sous-jacentes sont © **Algérie Poste**,
redistribuées à titre de référence et pour alimenter
[GeoAlgeria](https://geoalgeria.com). Vérifiez auprès d'Algérie Poste pour des
informations officielles et en temps réel.

[Documentation API et référence des champs →](https://geoalgeria.com/data/docs/poste) · [Parcourir tous les paquets →](https://geoalgeria.com/data)

---

Réalisé par [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria est gratuit, et il le reste. Le même studio réalise aussi des cartes, des sites web, des applications mobiles et des données ouvertes pour ses clients.

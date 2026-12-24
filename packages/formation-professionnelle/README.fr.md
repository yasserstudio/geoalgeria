[English](README.md) | **Français** | [العربية](README.ar.md)

<div align="center">

# @geoalgeria/formation-professionnelle

**Tous les établissements de formation professionnelle d'Algérie, sous forme de données installables.**

[![npm](https://img.shields.io/npm/v/@geoalgeria/formation-professionnelle)](https://www.npmjs.com/package/@geoalgeria/formation-professionnelle)
[![npm downloads](https://img.shields.io/npm/dm/@geoalgeria/formation-professionnelle)](https://www.npmjs.com/package/@geoalgeria/formation-professionnelle)
[![Code: MIT](https://img.shields.io/badge/Code-MIT-green.svg)](LICENSE)

</div>

1 963 établissements de formation professionnelle à travers l'Algérie : **CFPA**, **INSFP**,
**IFEP**, **IEP**, **DFEP** et centres privés agréés, chacun avec son nom officiel (arabe,
avec le français quand disponible), **type** d'établissement, **capacité**, informations
d'**internat**, **coordonnées de contact** détaillées (téléphone, fax, email, site web,
Facebook) et coordonnées GPS. Source : **Ministère de la Formation et de l'Enseignement
Professionnels (MFEP)** via [takwin.dz](https://takwin.dz), distribué en JSON, CSV et GeoJSON.
Fait partie de [GeoAlgeria](https://github.com/yasserstudio/geoalgeria).

```bash
npm install @geoalgeria/formation-professionnelle
```

```js
import fp from "@geoalgeria/formation-professionnelle";

const all = fp.establishments();                    // 1 963
const byWilaya = fp.establishmentsByWilaya(16);     // établissements de la wilaya 16
const cfpas = fp.establishmentsByType("cfpa");      // tous les CFPA
const one = fp.establishmentById("00001");          // un seul enregistrement par id

// 1 961 enregistrements ont lat/lng : tri par distance, carte ou centre le plus proche en quelques lignes.
```

## Ce que vous pouvez construire

- **Recherche du centre de formation le plus proche** : 1 961 enregistrements géocodés, prêts pour le tri par distance.
- **Annuaires de formation professionnelle** : noms bilingues, type, capacité et coordonnées de contact complètes.
- **Cartes** : couche de points GeoJSON prête à l'emploi pour le réseau de formation professionnelle (99,9 % géocodés).
- **Planification des capacités** : capacités théoriques et réelles, disponibilité d'internat et superficie.
- **Analyse sectorielle** : 1 209 établissements publics contre 754 privés dans les 69 wilayas actuelles.

## Contenu

| Type | Code | Nombre |
| --- | --- | --- |
| Centre de Formation Professionnelle et de l'Apprentissage | `cfpa` | 857 |
| Centre privé accrédité | `prive` | 754 |
| Institut National Spécialisé de Formation Professionnelle | `insfp` | 182 |
| Annexe CFPA | `annexe_cfpa` | 69 |
| Direction de la Formation et de l'Enseignement Professionnels | `dfep` | 58 |
| Institut d'Enseignement Professionnel | `iep` | 18 |
| Annexe CNFEPD | `annexe_cnfepd` | 9 |
| Annexe INSFP | `annexe_insfp` | 9 |
| Institut de Formation et d'Enseignement Professionnel | `ifep` | 6 |
| Institut National de la Formation et de l'Enseignement Professionnels | `infep` | 1 |
| **Total** | | **1 963** |

Couvrant **les 69 wilayas actuelles**. La source est indexée selon l'ancien schéma à 58
wilayas ; le générateur rattache donc les coordonnées et communes au découpage actuel. Cela
recode 67 établissements dans une wilaya issue de la réforme de 2026 détachée de celle qui les a
déclarés, soit le même territoire sous le découpage actuel ; 37 autres se trouvent dans une wilaya
que leur propre direction de la formation ne couvre pas, ce qui traduit un désaccord entre la
coordonnée et la déclaration plutôt que la réforme, et c'est la coordonnée qui tranche pour
ceux-là. 1 961 des 1 963 établissements sont géocodés
(99,9 %) ; `lat`/`lng` est `null` pour les 2 restants. Parmi les enregistrements géocodés,
1 666 portent le point publié par takwin.dz en `geo_precision` `"exact"`, et 14 portent un
point publié que le nombre lui-même dément, moins de trois décimales ou des degrés et des
minutes entières sans les secondes ; ceux-là gardent `geo_method` `"takwin"` mais passent en
`"approximate"`. Le portail laisse la coordonnée vide pour les autres, donc 250 sont placés
sur le centroïde de leur commune et 31 sur celui de leur wilaya, tous deux `"approximate"` et
signalés dans `geo_method`.

**Casse.** Les noms et adresses d'établissements en caractères latins sont
écrits en casse normale (« DFEP Adrar ») ; les sigles comme DFEP ou INSFP restent
en majuscules, et l'arabe reste tel que le ministère l'écrit. Un ordinal français en capitales prend son abréviation française (« 1er », « 1re », « 4e »).

## Formats

Le package npm fournit le **JSON** (importable directement) :

```js
import establishments from "@geoalgeria/formation-professionnelle/data/establishments.json" with { type: "json" };
// ou via CDN, sans installation :
// https://cdn.jsdelivr.net/npm/@geoalgeria/formation-professionnelle/data/establishments.json
```

Les chargeurs et les formes d'enregistrement sont entièrement **typés** : les définitions TypeScript sont incluses dans le package :

```ts
import fp, { type Establishment } from "@geoalgeria/formation-professionnelle";
const all: Establishment[] = fp.establishments();
```

Le paquet npm contient les fichiers **CSV et GeoJSON** sous [`data/`](data). Pour les
télécharger sans npm, prenez l'archive zip de la dernière
[release GitHub](https://github.com/yasserstudio/geoalgeria/releases) qui a modifié ce paquet :

```
data/
  establishments.json      # 1 963 établissements (tableau)
  metadata.json            # sources, comptages, by_type, by_secteur, geocoded, license, updated
  csv/                     # Export CSV (dépôt + bundle Release, pas dans le tarball npm)
  geojson/                 # Entités GeoJSON (1 961 points géocodés)
```

## Structure d'un enregistrement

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

`id` est une chaîne opaque à séquence complétée par des zéros (ex. `"00001"`), unique dans
`establishments.json`, ne pas la parser. Les noms sont bilingues : `name` est en arabe
(toujours présent), `name_fr` est en français (`null` sur 2 enregistrements). `type` est un slug
correspondant à l'un des dix types d'établissements listés ci-dessus. `secteur` est
`"public"` ou `"prive"`. `wilaya_code` est complété à deux chiffres avec un zéro dans le
schéma actuel à 69 wilayas, dérivé par rapprochement avec la commune source ; `commune_code` est actuellement toujours `null` pour cette source
(aucun code ONS publié par takwin.dz). `lat`/`lng`, ainsi que `geo_precision`/`geo_method`,
sont `null` pour les 2 enregistrements non géocodés ; quand ils sont présents,
`geo_precision` vaut `"exact"` ou `"approximate"` et `geo_method` indique l'origine de la
coordonnée : `takwin` pour un point publié, `commune` ou `wilaya` pour un centroïde
remplaçant une coordonnée que le portail n'a jamais renseignée. `capacite` (théorique) et `capacite_reelle` (réalisée) sont des
nombres de places ; `internat` indique la disponibilité d'un internat avec un
`capacite_internat` optionnel. `vocations` est un tableau de spécialisations quand disponible.

## Besoin aussi des divisions administratives ?

Si vous avez également besoin des wilayas, daïras et communes pour des jointures, utilisez
le package principal **[`geoalgeria`](https://www.npmjs.com/package/geoalgeria)** : il fournit
le jeu de données complet des 69 wilayas. Utilisez `@geoalgeria/formation-professionnelle`
quand vous avez *uniquement* besoin des données de formation professionnelle.

**Noms en français et en anglais.** Les 8 enregistrements nommés en arabe seulement portent notre traduction relue dans `name_fr` et `name_en`, marquée `"translation"` dans `name_fr_source` et `name_en_source` (ADR 0007). Un nom sans marqueur est celui de la source.

**Libellés de type.** `type_label` est le libellé arabe tel que le MFEP le publie. Nous ajoutons `type_label_fr` et `type_label_en`, marqués `"translation"` dans `type_label_fr_source` et `type_label_en_source` ; chaque type a une seule formulation pour tous les enregistrements. Le CSV a les nouvelles colonnes : lisez les colonnes par nom, pas par position.

## Source

Les données proviennent du **MFEP (Ministère de la Formation et de l'Enseignement
Professionnels)**, via [takwin.dz](https://takwin.dz). La source utilise le **schéma
pré-réforme à 58 wilayas**. Le générateur associe les communes au découpage actuel à 69
wilayas. Exécutez `npm run fetch` pour rejouer la capture source enregistrée. Les noms,
types, contacts, capacités et coordonnées sont tels que publiés par le ministère.

## Licence et attribution

Le code est sous licence [MIT](LICENSE). Les données sous-jacentes sont un listing public
factuel, tel que le **MFEP** le publie. GeoAlgeria ne revendique aucun droit sur ces faits.
Réutilisez-les en citant le MFEP comme source et [GeoAlgeria](https://geoalgeria.com) pour la
compilation. Le MFEP n'indique aucune licence ouverte, donc aucune n'est accordée ici.
Vérifiez auprès du ministère pour des informations officielles et en temps réel.

[Documentation API et référence des champs →](https://geoalgeria.com/data/docs/formation-professionnelle) · [Parcourir tous les paquets →](https://geoalgeria.com/data)

---

Réalisé par [Yasser's studio](https://yasser.studio) · [LinkedIn](https://www.linkedin.com/in/yasserberrehail/) · [X](https://x.com/yassersstudio) · [support@yasser.studio](mailto:support@yasser.studio)

GeoAlgeria est gratuit, et il le reste. Le même studio réalise aussi des cartes, des sites web, des applications mobiles et des données ouvertes pour ses clients.

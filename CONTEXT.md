# GeoAlgeria Data

The shared glossary for the GeoAlgeria data monorepo, the open, install-don't-scrape dataset for Algeria. This file pins the project's canonical vocabulary; it is a glossary only, not a spec. Use these terms (and avoid the listed alternatives) in issue titles, ADRs, package descriptions, and code.

## Language

### Administrative divisions

**Wilaya**:
A first-level administrative division of Algeria (province). There are 69 as of April 2026 (up from 48), each identified by a number.
_Avoid_: province, governorate, state

**Daira**:
A second-level division that groups communes within a wilaya (district). Named
after its seat commune, and identified by a stable id that is never reused: a
daira that stops existing leaves its id in `packages/dataset/data/retired-ids.json`,
while one that is renamed or reseated on another of its communes keeps its id,
because the id belongs to the body of communes and not to the seat.
Membership for wilayas 3, 5, 7, 12, 13, 14, 17, 26, 28, 32 and 59 to 69 comes
from executive decree 26-253 (JORA n 52, 21 July 2026); the other 48 wilayas
keep their decree 91-306 lists, so the national total is the dataset's count,
never stated as official. Lists come from the decrees and a secondary dataset
only confirms them (ADR 0006). The member list is the Commune
records' `daira` and `wilaya_code`, repeated on the Daira as `communes`. The
seat is the member Commune the Daira is named after, `seat_commune_code`, and
`kind` is `daira` or `circonscription`.
_Avoid_: district, sub-prefecture, arrondissement

**Daira audit**:
How far a Daira's commune list has been checked against the Journal officiel,
stored as `audit.status` in `dairas.json`: `decree_table` (read from a
whole-wilaya table of decree 26-253 or 21-198), `agrees_1991` (agrees with
decree 91-306 as amended by 92-66; later amendments not exhaustively searched),
or null, not graded. A graded Daira's citation names one Journal officiel text
with its article, page and joradp.dz PDF (a different shape from a Route's
**Citation**, which is a url only). The audit grades a list and never changes it: a disagreement is
left open, not fixed.
_Avoid_: verified (for `agrees_1991`), confidence, quality score

**Circonscription administrative**:
An administrative district of Algiers (Wilaya 16), from the texts of 1997
to 2000 that reorganized the capital, grouping Communes the way a Daira does
elsewhere. Wilaya 16's 13 rows in `dairas.json` are these districts; they stay
there, ungraded, so every Commune keeps one parent, with `kind`
`circonscription`. Not the circonscriptions administratives
of the walis délégués (décret présidentiel 15-140), which group Dairas.
_Avoid_: Daira (for the districts of Algiers), district, arrondissement

**Commune**:
The smallest administrative unit (municipality); the level a postal code resolves to.
_Avoid_: municipality, baladiya, town

**Commune outline**:
The area of a Commune's territory, published in `commune-boundaries.geojson` as one Polygon or MultiPolygon per Commune and joined to its record by `code_commune`, never by name. The Commune record is the authority for identity and location: a boundary is attached to a record, never the other way round, and a Commune point is never moved to fit it. A Commune with no safe outline is listed as missing, not drawn. The same outlines are also published cut by Wilaya, one file per Wilaya code, generated from the national file and never edited on their own.
_Avoid_: commune boundary (for the area), commune polygon, commune shape, commune limits

**Wilaya outline**:
The area of a Wilaya's territory. The detailed one (`wilaya-boundaries-detailed.geojson`) is the union of its Commune outlines, so the two never disagree; the simplified one (`wilaya-boundaries.geojson`) is lighter for national maps.
_Avoid_: wilaya boundary (for the area), wilaya polygon, wilaya shape

**Boundary**:
The line a map draws where two outlines meet. An outline is the area; a boundary is what is drawn along its edge.
_Avoid_: border (inside Algeria), limit

**Capital**:
The Commune that is a Wilaya's seat, published as `capital_commune_code`, the `code_commune` of that Commune, so it joins the Commune record instead of duplicating its names. Fixed by the decrees that name the chefs-lieux of the wilayas (décret n° 84-79 of 3 April 1984 for 1-48, décret présidentiel n° 21-117 of 22 March 2021 for 49-58, décret présidentiel n° 26-206 of 25 May 2026 for 59-69), never read off the Wilaya's own name: wilaya 16's Capital is Alger Centre, and wilayas 53, 54 and 57 spell theirs differently from the Wilaya. A Wilaya's own `latitude`/`longitude` **is** its Capital's centre, the same value and not a second reading of it, so there is one point per Capital (rule 9 of `docs/adr/0001-coordinate-review-by-independent-votes.md`). Renders FR **chef-lieu**, AR **مقر الولاية**.
_Avoid_: seat, capital city, main city, principal town, admin centre

**Creation year**:
The year a Wilaya became official, that is the year the law creating it took effect, published as `created`. The 48 founded by Law 84-09 (1984) read `original`, or `1984` where the field is a number; wilayas 49-58 read `2019` (Law 19-12); wilayas 59-69 read `2026` (Law n° 26-06, *JO* n° 25 of 5 April 2026). Never the year a reform was announced: the 59-69 reform was announced on 2025-11-16 and its Creation year is still 2026.
_Avoid_: founded, established, announced year, reform year

**Former name**:
A spelling a Wilaya or Commune carried before a sourced correction; it still resolves to that record but is never shown as its current name.
_Avoid_: alias, old name, legacy name

**Burned area**:
The hectares NASA's MODIS grids map as burned in a month, per Wilaya, published in `fires/burned-area.json` as `burnedArea`. It covers forest, scrub and farmland alike, without the cells NASA land cover calls snow, barren or water, and it is never added to a count of fires. Renders FR **superficie brûlée**, AR **المساحة المحروقة**.
_Avoid_: fire history, burnt area, area burned

**Wilaya lineage**:
The code a current Wilaya had on each earlier map, published in `wilaya-lineage.json` with the article of each text that sets it, and repeated on every Commune as `wilaya_code_58` and `wilaya_code_48`. A Wilaya keeps its own code on a map where it already existed, and takes the code its mother wilaya (`mother_wilaya_code`) had there where it did not. The **58-wilaya map** runs from Law 19-12 to Law 26-06; the **48-wilaya map** is Law 84-09 as it stood just before Law 19-12, so the 24 communes Ordonnance 97-14 moved into Algiers in 1997 read 16 on it. Read from the commune lists of the texts, never from a secondary dataset. The one recorded exception is El Borma (3021): Law 19-12 lists it under Touggourt (55), and it stays in Ouargla (30) on every map. Renders FR **filiation des wilayas**, AR **أصل الولايات**.
_Avoid_: old wilaya codes, legacy codes, ancestry

**Postal code**:
The Algérie Poste code identifying a commune; resolves upward to its daira and wilaya.
_Avoid_: ZIP, zipcode, code postal

**Area code**:
The fixed-line telephone prefix a Wilaya's territory falls under, published as `phone_code`. ARPCE allocates it as part of a numbering zone, not as an attribute of the wilaya, so a Wilaya can exist with no Area code of record and the field is `string | null`. Taken from an official text or left null, never derived from the wilaya it was split from (`mother_wilaya_code`); the evidence for wilayas 59-69 is `phone-code-provenance.json`.
_Avoid_: dialling code, indicatif, prefix, STD code

### Data organization

**Sector**:
A top-level subject area of Algeria data, one per `@geoalgeria/*` package (health, transport, telecom, culture, agriculture…). Umbrella packages (transport, pharma) group several related sectors.
_Avoid_: domain, category, vertical

### Entities

**Establishment**:
A single physical premises operated by an institution or ministry, a hospital, youth center, university campus, post office, training center. Maps to établissement / مؤسسة.
_Avoid_: facility, center, site

**Campus**:
A further location of a higher-education establishment, beyond the main point its record carries, listed in that record's `campuses` array on its own OpenStreetMap object. Not a record: it has no id of its own. Maps to campus / قطب جامعي.
_Avoid_: site, annex, branch

### Sector operators

No single umbrella term, the operator of a sector is named per its nature:

**Operator**:
The organization running a telecom or transport network (Djezzy, Mobilis, Ooredoo; SNTF, ETUSA, SETRAM).
_Avoid_: provider, carrier, company

**Carrier**:
A delivery company in the livraison sector; operates stop-desks.
_Avoid_: operator, courier, shipper

**Institution**:
A licensed bank or financial body in the banques sector.
_Avoid_: operator, provider

**Ministry**:
The government department that operates a public sector's establishments (Health; Youth & Sports; Culture; Agriculture; Higher Education; Vocational Training; Pharmaceutical Industry).
_Avoid_: department, government body

### Service points

No single umbrella term, the customer-facing point is named per its sector:

**Office**:
A post office in the poste sector (Algérie Poste).
_Avoid_: bureau, branch, agency

**ATM**:
An Algérie Poste self-service cash machine in the poste sector. Displayed in French as “GAB”.
_Avoid_: cash machine, distributor, cashpoint

**Agency**:
A customer-facing branch of ANEM (emploi, AWEM at wilaya level, ALEM at local level) or of Mobilis.
_Avoid_: office, branch

**Branch**:
A retail branch of a licensed bank in the banques sector.
_Avoid_: agency, office, subsidiary

**Store**:
A telecom operator's own retail shop (Djezzy, Ooredoo). Canonical over "boutique".
_Avoid_: boutique, shop, outlet

**Stop-desk**:
A carrier's pickup/drop-off point in the livraison sector.
_Avoid_: relay point, pickup point, locker

**Point of sale**:
A third-party resale partner approved by an operator (e.g. Mobilis approved points of sale), distinct from the operator's own agencies or stores.
_Avoid_: reseller, POS, retailer

**Unit**:
A Protection Civile (civil protection / fire & rescue) facility in the protection-civile sector, an operational site of the DGPC, of some `statut` tier (unité principale/secondaire, poste avancé, unité marine, …). Renders "unité de la protection civile".
_Avoid_: station, fire station, barracks, caserne

**Care facility**:
A clinic or proximity-care place in the cliniques sector (polyclinique, salle de soins, centre de santé, maternité, clinique), the OSM community tier of health. Distinct from the registry-tier **Health establishment** of the sante sector (CHU/EPH/EHS/EPSP), which this sector excludes, along with every OSM element a sante hospital-tier record (CHU/EPH/EHS, or the registry's plain `hopital` type) references; elements a sante EPSP record references stay, because there the reference is a geocoding anchor on the entity's seat and the element is one of the facilities it runs. The two tiers are never summed.
_Avoid_: health centre (ambiguous with the `centre_sante` type), infirmary, medical office

### Transport

**Station**:
A single point on a transport network, a train station, tram/metro stop, aerial-tramway/gondola station, or intercity bus station (gare routière). Mode-neutral.
_Avoid_: node, stop, halt
_Note_: the ferroviaire dataset currently ships these as `node`; that is a known divergence to reconcile toward this term.

**Line**:
A named service on a **ground** transport network (bus, rail, tram), running over many Stations.
_Avoid_: route, service
_Note_: "route" is reserved for aviation, below. A Line is a service with many stops; a Route is one nonstop leg between two airports. The `_Avoid_` above is scoped to ground transport and does not apply to `@geoalgeria/aviation`.

**Shape**:
The drawn path of one bus Line, one MultiLineString from OSM, carrying a copy of its Line's name and termini so a map feature can label itself (`shapes.json`). A Line has at most one Shape; a Line without one stays in the directory.
_Avoid_: route, geometry, trace

**Line identity**:
What makes two sources describe the same Line: its Operator plus its line number, compared without leading zeros ("02" is "2"). A lettered variant ("106B") is a different Line from its bare number.
_Avoid_: ref match

**Direction**:
One directional realization of a ground-transport Line. In `@geoalgeria/buses`, each Direction preserves one source: either an OSM relation with its `from`/`to`/`via` labels (which do not by themselves establish passenger termini), or an Operator's ordered list of Listed stops, whose first and last names are its `from`/`to`. A Line never has two Directions for the same direction of travel; when both sources exist, the OSM Direction is kept and the Operator list is checked against it.
_Avoid_: route, trip, branch

**Membership**:
The link placing one Station member in one Direction at its raw source relation-member index. A Membership may repeat the same Station and preserves the source role. How far its order can be trusted is the Direction's **Sequence status**.
_Avoid_: stop sequence, call, terminus

**Sequence status**:
How strongly a Direction's Membership order is established, carried by the Direction and inherited by its Memberships: `osm_member_order_unvalidated` (OSM order kept, not checked), `osm_member_order_consistent` (OSM order agrees with the Direction's drawn path), `osm_member_order_inconsistent` (it does not; still published, flagged), or `operator_sequence` (order taken from the Operator's own published list; reserved, no Direction carries it yet). Consistent is not validated: only `operator_sequence` claims passenger stop order. A Line has no stored status of its own; it is read from its Directions.
_Avoid_: order status, validated, QA status

**Motorway**:
One of the 8 autoroutes the Arrêté of 29 March 2022 (JORADP n° 36) numbers, A1 to A102, drawn as one MultiLineString from OSM (`@geoalgeria/roads`). Its `ref` is the official number. The drawn path is the OSM ways tagged with that ref, cut at the end of the section the Arrêté classifies: OSM ways past that end (A20, A60) and any stretch OSM does not yet tag are absent.
_Translations_: FR **autoroute**; AR **الطريق السيار**.
_Avoid_: highway, road, route, line
_Note_: "Line" and "Route" are services; a Motorway is infrastructure and carries no service.

**National road**:
One route nationale, RN 1 to RN 129, drawn as one MultiLineString from OSM and simplified to 50 m (`@geoalgeria/roads`, `nationalRoads()`). Its `number` ("5A") is the official number without "RN" or leading zeros. It ships only when a décret creates the number or our checked number list confirms it; OSM numbers nothing confirms are reported, never shipped. The drawn path is every OSM way whose `ref` carries the number, so it runs past any stretch a décret has declassified by kilometre point. Only a stray piece is left out: ways under 2 km in all, more than 50 km from the rest of the road, a wrong `ref` in OSM or a road across the border. `OSM-REPORT-NATIONAL.md` lists each one.
_Translations_: FR **route nationale**; AR **الطريق الوطني**.
_Avoid_: highway, road, route, RN (alone, in prose)
_Note_: A Motorway is never also a National road here, even where OSM tags a way with both numbers.

**Road under construction**:
A motorway-class road being built, drawn as one MultiLineString (`@geoalgeria/roads`, `roadWorks()`). It ships only with two proofs: OSM ways tagged `highway=construction` and an official source, ADA or the Ministry of Public Works as the press reported it. It carries dated facts only: the whole road's official length, its finished sections, a progress figure when one is published, and whether the works are in progress or stopped. It never counts in the Motorway or National road totals, and leaves the list once it has opened in full.
_Translations_: FR **route en travaux**; AR **طريق قيد الإنجاز**.
_Avoid_: project, planned road (a road only planned never ships), future motorway, road work (in prose)

**Listed stop**:
One name in an Operator's published ordered list of stops for a Line, kept in the Operator's order. It may be resolved to a Station, or remain a name only; it is never placed by guess.
_Avoid_: stop, station (until resolved), halt

**Last confirmed**:
The date of the newest official Operator source (site, official post, published timetable, Owner-supplied material) that states a Line is in service: the document's own full date when it carries one, otherwise the day it was read or supplied (a month or season alone, like "Eid 2026", counts as undated). OpenStreetMap edits never move it. A Line with no official source (Wikipedia or OSM only) has none, which says nothing about whether it still runs. Distinct from **Retrieved**, which says when we last pulled a source, not when the Operator last stated the Line.
_Avoid_: last verified, updated, freshness

**Route**:
One **directional** nonstop leg between two airports, as shipped by `@geoalgeria/aviation`'s `routes()`. Direction is data, not presentation: `ALG->BUD` flies nonstop on Saturdays and `BUD->ALG` on Wednesdays, and there is never a same-day nonstop round trip, so they are two records and neither implies the other. A Route that is announced but not yet operating is a **Planned route**, in a separate collection reached by `plannedRoutes()`, never a `status` value.
_Avoid_: flight, line, connection, city pair
_Translations_: FR **liaison** (not "ligne", which is the ground-transport term above); AR **خط جوي** (qualified with جوي, so it cannot be read as a ground خط).

**Airline**:
The company that operates a Route: its crew and aircraft fly the leg. Recorded by IATA code in the Route's `carrier` field. A codeshare partner that only sells seats is not the Airline of that Route and gets no record of its own.
_Avoid_: carrier (the livraison term), operator (the ground-transport term), company
_Translations_: FR **compagnie aérienne**; AR **شركة طيران**.

**Evidence tier**:
How strongly one Route is established: `verified` (the operator was confirmed as *operating* the leg, with direction and a great-circle duration check) or `listed` (a published source lists the Airline serving the pair, which claims *service* rather than operation). A per-record field, distinct from **Evidence type**, which describes the authority of a Source.
_Avoid_: confidence, quality, certainty, evidence level

**Citation**:
One published document a Route's claims rest on, as a url a reader can open. A Citation names a document; a **Source** names an upstream GeoAlgeria takes records from and keys into the rights registry. Every Route ships `sources`, an ordered, non-empty, duplicate-free list of Citations whose first entry is that Route's own `source` (ADR 0002).
_Avoid_: reference, provenance entry, source (unqualified, for one document)

### Telecom

**Coverage point**:
A single geocoded location where an operator provides mobile coverage of a given technology (e.g. 5G), taken from that operator's own coverage map.
_Avoid_: cell, site, tower, antenna

**Technology**:
The mobile-network generation of a coverage point (2G/3G/4G/5G).
_Avoid_: generation, network type, standard

### Pharmaceutical

**Manufacturer**:
An approved maker of medicines (PP) or medical devices (DM) in the industrie-pharmaceutique sector.
_Avoid_: producer, factory, plant

**Pharmacy**:
A retail pharmacy dispensing to the public in the pharmacies sector. Maps to officine.
_Avoid_: officine, drugstore, chemist

### Record attributes

**Bilingual**:
Carrying both a French (`Fr`) and an Arabic (`Ar`) name for a record. ADR 0007 extends every reader-facing field to French, Arabic and English; a value we filled carries its **Language source**.
_Avoid_: multilingual, translated, i18n

**Language source**:
Where one language of a field comes from, published as `<field>_source` right after the field (`commune_ar_source`). The **language pass** fills a missing language from the first rung that has it: `publisher` (the record's own source wrote it, kept as written), a key of `metadata.sources` (a named source with a compatible licence), `derived` (our own data, such as the Commune's Arabic name looked up by `commune_code`), then `translation` (written by us, from a **Translation table**). A higher rung replaces a lower one on the next emit (ADR 0007). An unmarked value is the publisher's, except in a language a Translation table declares `ours` (our own fetch script wrote it, and the table replaces it) or `ours_if_entry` (the same, but only on a record the table has a checked entry for, as for the Wikidata English label our fetch misfiled in a mosque's `name_fr`). A table field declared `script: "latin"` covers only Latin source text, so an Arabic name in the same field is left to its publisher; `script: "arabic"` is the mirror, filling French and English for a name published in Arabic only. Not **Evidence type**, whose `derived` describes a whole Source.
_Avoid_: provenance (for a language), origin, translated flag

**Translation table**:
One package's reviewed translations, `translations/<package>.json`: for each translated field, its source field and language, the fields each other language fills, and one **entry** per distinct source text (or per record id). Only an entry marked `review: "checked"` is published; a `pending` one waits for a reviewer, and a translation whose entry is withdrawn is removed on the next emit. Its words follow the **Term list**. Format: `translations/README.md`.
_Avoid_: dictionary, i18n file, locale file

**Term list**:
`translations/glossary.json`: how a French term is written in Arabic and English in Algerian usage (أوت, GAB, حي), with the renderings it forbids. An `approved` term binds every Translation table entry and `test/glossary.test.mjs` enforces it; a `proposed` one is advisory. Not this file, which is the project's vocabulary for people and code.
_Avoid_: glossary (for the term list), lexicon

**Geocoded**:
Carrying real `lat`/`lng` coordinates for a record (as opposed to density-only or wilaya-linked-only).
_Avoid_: located, mapped, positioned

**Twin post**:
A second upstream entry for the same place, published by the source in the other
language. The Ministry of Health registry lists every health establishment twice,
once in French and once in Arabic under two post ids, so one establishment is two
twin posts; the generator pairs them into one Bilingual record that cites both
(`refs.msp` and `refs.msp_twin`). Both halves of a pair were first published in
the same release, so neither id is older: the merged record keeps the
**lower-sequence** id, which is always the French post's, because ids are
sequenced by name and a Latin name sorts before an Arabic one.
_Avoid_: duplicate, double, clone, Arabic record

**Repeat post**:
A second upstream entry for the same place in the SAME language: the Ministry of
Health registry entered a handful of establishments twice under the one name, so
one establishment is one post and one repeat post. A Twin post adds a language, a
repeat post adds nothing, and the two are reached by different rules: the twin
rule pairs one language with the other and can never see a repeat post. The
generator folds the repeat post into the same record, which cites it as
`refs.msp_repeat`, and the record stays on the entry the registry describes most
fully, so the kept id is not always the lower-sequence one.
_Avoid_: twin post, same-language twin, re-entry, clone

**Half-record**:
A record standing for one Twin post while the other is published separately: half
an Establishment's names, and its own coordinate. Merging the two retires the
half-record's id, which `retired-ids.json` then reserves for good and forwards to
the record that carries the data now.
_Avoid_: partial record, orphan, fragment, monolingual record, leftover

**Pair table**:
The committed table that pairs two Twin posts by hand, for the Establishments the
twin rule cannot reach because their two posts sit further apart than its post-id
window. A row names the two posts, the registry titles it was written about
(so a renamed post fails the build rather than merging the wrong pair), and its
**Evidence level**. It is the exception to the rule, never a replacement for it:
a pair the rule can reach never appears here.
_Avoid_: override, manual mapping, allowlist, exceptions file

**Evidence level**:
What a Pair table row's evidence actually covers, in its `second_source` field,
because the two levels are different claims and are never written as if they were
the same one. `both`: a source that is not the registry names the Establishment
in both scripts, so it states the pair itself. `fr_only`: that source confirms
the French half, and the Arabic half rests on two further readings recorded on
the row, the two titles being exact translations of each other and the pair being
the one candidate left in its wilaya and type group. The registry itself is never
the evidence, and neither is Google (ADR 0001 rule 6).
_Avoid_: confidence, score, strength, verified

**Decided by**:
Which kind of decision merged a pair, in a report's `decided_by` field: `rule`
for the automatic adjacency-plus-name recovery, `pair_table` for a pair asserted
by hand. A reader can tell the two apart without reading the code, and a standing
test holds each to the invariants of its own kind.
_Avoid_: method, origin, automatic/manual flag

**Unpaired candidate**:
A pairing the Pair table was asked about and deliberately did not make, recorded
with what is missing, so a silence is a decision a reader can check rather than
an omission. Published as `unpaired_candidates`. Distinct from the measurement
beside it, `half_record_candidates`, which is every Half-record crossed with
every Half-record of the other language in its own group and is derived from the
shipped data on every build.
_Avoid_: rejected, skipped, blocked, known issue

**Double mapping**:
One real place a crowdsourced source holds as more than one element, because two
contributors added it, or one mapped the node and another the building outline. Not
a Twin post, which is a registry publishing one place twice on purpose and in two
languages: a double mapping is one source contradicting itself by accident, so its
elements disagree on spelling and on which fields they carry at all. The elements
are **merged** into one record, which keeps every field any of them stated and
whose own value stands wherever two of them disagree; the merged-away element's id
is retired and forwarded in `retired-ids.json`, which cites every upstream element
the merge stood for. Two elements are one double mapping when they stand within 40 m
and their names share a **Loose name key**, or when a person checked the map and
found a nameless element metres from a named one of the same kind with nothing the
named one lacks (`scripts/lib/known-double-mappings.mjs`).
_Avoid_: duplicate, de-duplication, dupe, clone, collision, twin (that is a Twin post)

**Loose name key**:
A name folded to a Loose key per script, so a mixed-script name yields one key per
language, with the words that say only what every record in the set is ("pharmacy")
dropped. It is what a merge compares instead of the display text, which is why one
spelling of a place can meet another. Always named in full: an unqualified "name
key" says neither which fold nor which tier.
_Avoid_: name key, dedup key, match key, normalized name

**Upstream link**:
An identifier a record carries so a consumer can join it to an outside database without matching on a name. The administrative records carry two: an **OSM relation id** (`osm_relation_id`) and a **Wikidata item** (`wikidata`). A sector record carries its source's own record id under `refs` (`refs.mjs` is the Ministry of Youth and Sports SIG's per-record UUID), and where a package carries its ids on one, a source edit to the record's name, address or point no longer retires its id. A link is harvested from a reviewed linkage, in two documented tiers, and is null where no tier has one or where a second source proved the upstream value names a different place; it is never resolved from a name, and no id is carried by two records, because one upstream relation is one place.
_Avoid_: external id, cross-reference, mapping, concordance

**OSM relation id**:
The id of the OpenStreetMap administrative relation that is this record upstream: `admin_level=8` for a Commune, `admin_level=4` for a Wilaya. A Wilaya's relation is its own, never its capital Commune's, even where the two share a point. Three Commune relations are mis-tagged upstream and reached the records as the **second tier**, linked on their `ref:ONS` code from a capture fetched by id.
_Avoid_: osm id, relation, boundary id

**Wikidata item**:
The Q item (`Q` then digits) an upstream OpenStreetMap relation is tagged with, carried as published. A relation with no `wikidata` tag leaves the field null rather than having an item looked up for it, so the value is always a tag this repository read, not a claim it made.
_Avoid_: QID, wikidata id, concept id

**Casing rule**:
The one rule (`caseLatin` in `@geoalgeria/schema`) the shared writer (`writePackageV2`) applies to a record's Latin `name`, `name_fr`, `address` and `adresse_fr` as it emits data, and the few builders that emit outside it apply themselves: words written entirely in capitals get a leading capital and the rest in lower case, the keep-list acronyms (plus a package's own, for a word that is an acronym in one package and a word in another, such as EP), roman numerals, dotted initials, vowel-less tokens and tokens with a digit stay as written, and non-Latin script is never touched. The casing guard fails the build when a word the rule would still change reaches a shipped name or address. Commune and daira labels, people's names, codes and Arabic fields are outside it.
_Avoid_: title case, display case, normalization (that is the Search key fold)

**Locality-only address**:
An `address` or `address_ar` that, once filler such as "Centre ville", "Chef lieu", "Commune de" or "مركز" is folded away, names only the record's own Commune, in any of its three languages (its Daira or Wilaya only when the record has no commune). It says nothing the record's `commune` field does not, so the shared writer (`dropLocalityAddress` in `scripts/lib/locality-address.mjs`) publishes it as null, before the review ledger and again after the language pass (#605). An Arabic address the language pass translated from the Latin one takes the Latin value with it; a `"derived"` Arabic stand-in beside a Latin address that stays is kept. A street, a quarter, a building or another commune's name is kept, the Daira or Wilaya seat included. Tourisme omits the field instead of publishing null.
_Avoid_: town-only address, empty address

**Road address**:
The nearest named OpenStreetMap street to a record with no `address`, with its Commune ("Rue Didouche Mourad, Alger Centre"; Arabic street names take the Arabic commune), published as `address` with `address_source: "derived_osm_road"` (#606). Only `exact` points within 25 m of a residential-to-primary street qualify, never a trunk road, motorway or pedestrian way, and a placeholder name ("Rue H") is refused. It is our inference, never presented as the operator's or a mapper's address. `scripts/derive-road-addresses.mjs` builds the committed table `quality/road-addresses/<pkg>.json` from a road extract; both writers apply it last, after the shared-point demotions (`withRoadAddresses` in `scripts/lib/road-address.mjs`), so it never replaces another address, and an entry whose point has moved is refused. Today: ecoles, cliniques, pharmacies.
_Avoid_: street address, derived address, geocoded address

### Search and normalization

**Search key**:
The umbrella term for a folded form of a name, produced by the shared normalization package and matched against instead of the display name. Always qualified as a **Conservative key** or a **Loose key**; unqualified "search key" names the concept, never one of the two.
_Avoid_: slug (that is a URL identity), normalized name, canonical name, search string

**Conservative key**:
The strict fold every consumer must reproduce byte for byte: presentation forms, alef and hamza variants, tatweel, combining marks, Arabic-Indic digits and case are all resolved, word boundaries are preserved, and nothing that changes which letter a reader sees is folded away. A published catalog's keys are this fold, so a change to it is a major version.
_Avoid_: strict key, exact key, base key

**Loose key**:
The additional equivalence tier over the Conservative key, folding the pairs a speaker may spell either way (alef maqsura with yaa, taa marbuta with haa). It exists so a loose hit can be ranked below an exact one instead of being indistinguishable from it.
_Avoid_: fuzzy key, relaxed key, approximate key

**Rule**:
One reviewed fold or alias in the normalization package's frozen table, carrying an id (`ar.taa-marbuta-haa`), its class, the script it applies to, one sentence a speaker can argue with, and a review record. A Rule states something about the script and is safe for every name; a statement about one record is that record's own alias, carrying its own Source, not a Rule.
_Avoid_: mapping, transform, substitution

**Golden corpus**:
The exported fixture of cases every consumer asserts against, so the package, the release generator, Web and Mobile all prove the same keys from the same inputs. Every Rule is exercised by at least one case, and every case declares which Rule it proves.
_Avoid_: test fixtures, sample data, test corpus

**Match class**:
What a query and a name amount to, decided from the keys and their tokens alone: `exact`, `prefix`, `loose` or `none`. It stops short of ranking, which is private to the products, so a Match class says what the keys agree on and never which result comes first. The Golden corpus publishes the classes as `matchCases`, and every consumer proves its own classifier against them.
_Avoid_: match type, match quality, relevance, tier (a tier is a ranking, not a class)

### Provenance

**Source**:
The authoritative origin of a record or dataset (e.g. JORA, ONS, Algérie Poste, OpenStreetMap, Wikidata). Every record must be sourced. A record's `source` keys into `metadata.sources[]`; the first key is the authoritative "this exists" source, later keys (`msp+osm`) are geocoding aids.
_Avoid_: provenance, origin, reference

**Evidence type**:
How a source establishes its records, `official` (a government register or first-party operator feed), `crowdsourced` (community maps: OSM, Wikidata), or `derived` (computed). Declared per source (`SourceRef.evidence_type`), inferred from the source key via `evidenceForSourceKey`.
_Avoid_: verification, confidence (that's geometry), trust

**Lifecycle**:
A facility/asset's operational status, `operating`, `planned`, `closed`, or `unknown`. Optional per record (`GeoRecord.lifecycle`); absent means unknown.
_Avoid_: status, state, active/inactive

**Retrieved**:
The ISO date a source was last pulled (`SourceRef.retrieved`), distinct from `metadata.updated` (when the dataset was regenerated). Together they answer "is this stale because the source didn't change, or because we didn't re-pull?".
For hash-only scheduled checks that deliberately avoid date-only commits, `retrieved` remains the date of the canonical payload capture; the newer no-change check is recorded by the successful scheduled workflow run.
_Avoid_: fetched, scraped, synced

**Geometry confidence**:
How honest a coordinate is: `exact` (a real per-facility point → a Pin, including the centre of the facility's own mapped outline, ADR 0008) vs `approximate` (a commune/wilaya centroid, a shared point, a rounded placeholder, or an outline centre that sits off its outline or could not be measured → a Dot) vs `null` (there is no coordinate at all → neither). Coarse-grained in `geo_precision`, which is null if and only if `lat`/`lng` are null; method detail (`osm_node`, `commune_centroid`) lives in `geo_method`, null on those same records because no method produced a point.
_Avoid_: accuracy, precision score

**Rounded placeholder**:
A coordinate a source rounded instead of measuring, so it names an area and not a facility and can never be `exact`. ADR 0001 rules one out at L0. Two shapes, and the second hides inside the first's blind spot: rounded in **decimal degrees**, which `MIN_EXACT_DECIMALS` catches by counting fraction digits (35, 8 locates a degree square); and **degrees and minutes with the seconds dropped**, which survives that count because minutes divided by 60 leave a long tail, so `onArcminuteGrid` tests the whole-arcminute grid on both axes instead (33.58333, 2.66667 is 33°35'N 2°40'E, a cell about 1.5 km across). A third shape is a point borrowed from elsewhere, which is a Copied claim rather than a rounding.
_Avoid_: rounded coordinate, low-precision point, DMS artifact, placeholder (unqualified)

### Source rights

**Source rights record**:
One Source's rights decision as data: its permanent Source key, the keys packages capture it under, its Access class and Rights class, the Targets it is cleared for, its attribution and NOTICE text, the evidence the classification was read from with a retrieval date, a review date, and a slot for a Recorded refusal. One record per Source, never per package, because packages mix Sources. Lives in `packages/schema/rights/registry.json`, a repository file read by path from a checkout and published in no package; `isSourceClearedFor` is the only question asked of it.
_Avoid_: licence record, rights manifest, permission table

**Access class**:
How a Source is reached: `public-access`, `account-access`, `permissioned-access` or `private-research`. Separate from the Rights class, because being able to read something is not permission to republish it.
_Avoid_: visibility, availability, public/private

**Rights class**:
What GeoAlgeria may do with a Source: `open-licensed`, `public-domain-or-cc0`, `permissioned`, `rights-unconfirmed`, `restricted-research` or `prohibited`. `rights-unconfirmed` is the honest default for a Source whose terms were read and grant nothing; `evidence_type: official` describes authority and is never a Rights class.
_Avoid_: licence class, permission level, trust tier

**Target**:
A place GeoAlgeria publishes to, and the unit a Source is cleared for: `web`, `npm`, `cdn` (the signed Content release), `mobile-pack` (an offline catalog on a device) or `live` (the app's Live layer). A Source with no record is cleared for none of them.
_Avoid_: channel, destination, distribution

**Recorded refusal**:
A written refusal from a Source owner, with the date it was recorded. Once recorded it removes every Target, so the next Content release drops that Source and installed apps drop it when they activate that release.
_Avoid_: takedown, opt-out, objection

### Coordinate review

**Claim**:
One source's statement of where a place is, with its source, licence and snapshot date (the OSM seat, the Wikidata coordinate, the record median, a Google verdict, an Owner reading). See ADR 0001.
_Avoid_: evidence, reading, observation

**Candidate**:
A point a place's coordinate could be set to: the published point, the OSM seat, the Wikidata point or the record median. A Claim never votes for the Candidate it produced.
_Avoid_: option, proposal, suggestion

**Vote**:
A Claim that lands within the agreement radius of a Candidate (2 km for a commune centre) and is not a Copied claim.
_Avoid_: match, hit, support score

**Answer**:
The Candidates that agree with each other, every pair of them within the agreement radius: one place, stated by however many sources reached it. Votes are counted per Answer, because three sources landing 400 m apart are not three rivals. See ADR 0001, "Rules 2 to 4 in detail".
_Avoid_: cluster, group, consensus point

**Copied claim**:
A Claim within 50 m of the point it would vote for, because that point was copied from it. It proves nothing and casts no Vote. Two Claims within 50 m of **each other** are copies in the same sense, whichever way the copying went, so they cast one Vote between them and not two; the ledger records the silenced one under `not_independent` as a `copy_of` the one that stands.
_Avoid_: duplicate, echo, reading (a Claim is a Claim)

**Consensus**:
At least two independent Votes for one Answer, none for any Candidate outside it, and the Answer's winning Candidate inside the commune outline. **Strong consensus** (three Votes, or two with the record median among them) is the tier that fixes data without the Owner. The Candidate that ships is the published point where the Answer holds it, then the OpenStreetMap seat, then the Wikidata point, then the record median.
_Avoid_: confidence score (there is no score, only Votes), ground truth, verified (an Owner reading is recorded as `owner_confirmation` of an open Candidate)

**Review queue**:
The places the engine leaves for the Owner: plain consensus, no consensus, or a move over 25 km.
_Avoid_: backlog, inbox, todo list

**Record median set**:
The L2 record-median Claim of every commune one run reviewed, frozen into `record-medians-<run>.json` and landed with that run's ledger: the record count, the number of packages behind it and the median. The records it is taken from are the packages, which move at every release, so the set is what keeps a landed run replaying. See ADR 0001, "Rule 8 in detail".
_Avoid_: median cache, snapshot of the records, baseline

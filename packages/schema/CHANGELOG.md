# @geoalgeria/schema

## 1.3.0

### Minor Changes

- 6b29dc3: `LATIN_CASE_KEEP` adds ALN, ANP, BBA, CNRA, LPA, VIP and VSA, the acronyms the Mobilis casing review found, so the casing rule keeps them in capitals.
- 2d42978: `LATIN_CASE_KEEP` adds CMA, DRE, PO, RAP, SAFEX, SNVI and UV, the keep-list acronyms the bank branch casing review found, so the casing rule keeps them in capitals.
- 9f53fbc: `LATIN_CASE_KEEP` adds 55 acronyms found in school, university, culture, mosque, tourism and agriculture records, so the casing rule keeps them in capitals: AGF, AMC, ANDI, APMA, AVM, AWIT, CAAT, CAREX, CEA, CEG, CEJ, CEP, CES, CET, CIEES, CIR, CMCI, CNCA, CNEPS, CNRPAH, CPIE, CPPEHM, DPA, DPE, EFTPA, EIFCM, EJAS, ENGCB, ENGTP, ENSP, EPSECG, EPSIMA, EPW, EREPEV, ESMRE, ESRS, FOSC, GCA, GVAPRO, IAP, IFB, ISNA, ISTAM, IT, ITMA, LSA, OGEBC, ONAB, ONEFD, SAS, SMA, TIC, UFC, USC and UTMB.
- 9ee86f9: `LATIN_CASE_KEEP` adds 6 acronyms found in employment-agency addresses, so the casing rule keeps them in capitals: ENPI, ETRAVIA, ORVE, SAP, SATO and URBACO.
- a09e721: `LATIN_CASE_KEEP` adds 74 keep-list acronyms the vocational-training casing review found, so the casing rule keeps them in capitals: establishment types (EFP, EFPP, EPFEP, EPFP, IEP, IFEP, INSIM, CNFEPD), private school acronyms (ABP, AMTC, APTI, CACEG, CEFAST, CESI, CETI, CFE, ECTI, EFAG, EFED, EFC, EFCO, EGAOGEP, EGIC, EHDEC, EMEB, EPITA, ESG, ESGI, ETFP, ETHT, GFA, GMCE, IBM, IBMI, IBSA, ICG, ICT, IDL, IECI, IEMA, IFDP, IFIG, IFPP, IFPS, IFPSM, IFTGC, IFTGIE, IGS, IHS, IME, INCG, INSC, ISEC, ISGT, ISILIC, ISLM, ISM, ITAD, ITEEM, ITM, LCI, MBA, MEF, MGI, OCT, ONF, SMI, TEMA, UFD, UMDAS, WTCA, YWS), the ADL housing programme and the OGX code.
- ef51ae6: `LATIN_CASE_KEEP` adds 32 acronyms found in pharmacy, clinic, manufacturer and civil-protection records, so the casing rule keeps them in capitals: AMG, ASL, CAMSP, CBA, CCI, CGSA, CIM, CMPA, CNEMPN, CPPA, DAT, EFR, EHP, ESP, GIAP, IMC, IMGSA, KPMA, LAD, MGAPC, ONAAPH, ORL, OSPA, PMA, PME, PMI, SCAS, SEMEP, SOC, UDS, UMC and UNII.
- 4e0b625: `LATIN_CASE_KEEP` adds ADDL, AEH, BEO, CADM, CED, CIA, CTA, DUPW, EAK, EHU, EPI, EPLF, EPRS, ITFC, OEA, OEB, OEM, PELM, RADP, RCU, ROSF, SBA and UPW, the acronyms the Algérie Poste casing review found, so the casing rule keeps them in capitals.
- 31e330e: `LATIN_CASE_KEEP` adds ABK, AJ, ATCO, CNAC, CREPS, CRRPTES, CTRI, DSA, EBRC, ENTP, EPDM, FAJ, IGCO, IND, INFS, INH, ITAS, ODEJ, POS and UNV, the keep-list acronyms the sports and youth establishment casing review found, so the casing rule keeps them in capitals.
- 5c62f4a: `LATIN_CASE_KEEP` adds 11 acronyms found in telecom site names and Ooredoo store addresses, so the casing rule keeps them in capitals: APN, CIC, CNEG, COJAAL, CRAAG, ENSET, ENTV, OBP, OTA, TCE and TDA.
- d05c3c6: `LATIN_CASE_KEEP` adds 16 acronyms found in airport, bus, rail, road Station and stop-desk records, so the casing rule keeps them in capitals: AGB, AVA, CDER, ENNA, ETO, ETUL, ETUS, ETUSA, ETUSTO, IGMO, ISFF, ONA, SAA, SEAAL, UDES and UPS. `caseLatin` also keeps a code of one to four capitals joined to a number by a hyphen whole, so a bus line "AD-1" no longer reads "Ad-1"; no value already published in a cased package changes.
- 9e09f0e: Adds the internal `caseLatin` casing rule (with `LATIN_CASE_KEEP` and `caseLatinChanges`) that package builders apply to Latin names and addresses; no package data changes.
- 02a0344: `caseLatin` writes a French ordinal in capitals as its French abbreviation (Académie française, Imprimerie nationale): "1ER" and "1 ER" read "1er", "1ERE" and "1 ÈRE" read "1re", "4EME", "4 ÈME" and "4EM" read "4e". Only 1 takes "er" or "re": "1EME" reads "1er", the masculine being the default when the source gives no gender, and "2ER" reads "2e". Before a month the ordinal is a date, so the first is always "1er" with no leading zero: "01 ERE NOVEMBRE" and "1ERE NOVEMBRE" read "1er Novembre", while "1ERE TRANCHE" still reads "1re Tranche". It wrote "1ere" and "4eme" before, which are wrong in any French style. An ordinal the source already wrote in lower case ("1ère", "2eme") is kept as written, like every word not entirely in capitals.
- d6844fb: `caseLatin` and `caseLatinChanges` take an optional second argument, `keep`: extra acronyms kept in capitals for that call, on top of `LATIN_CASE_KEEP`. It serves words that are an acronym in one dataset and a word in another ("EP" is a primary school in one, "épouse" in another). Calls without it behave as before.
- 51a59c8: `caseLatin` refines five rules. A `LATIN_CASE_KEEP` word that follows the article El or Al is cased as a name, so "HAI EL BADR" reads "Hai El Badr" while the bank "BADR" stays. After a one-letter elision other than French d'/l', the next word is capitalised ("E'CHAHID" reads "E'Chahid", "M'SILA" reads "M'Sila"). A word glued to a number is cased when its letters run four or more ("119LOGEMENTS" reads "119Logements"; short codes such as "LS1" stay). The chahid abbreviation "CH-" reads "Ch-". A French ordinal is written in lower case joined to its number ("1 ER" and "1ER" read "1er"), the one change the rule makes beyond case.

### Patch Changes

- 9f36b7e: `caseLatin` keeps ENIEM (the national appliance maker) in capitals.
- 5ee3006: `applyReviewedOverrides` now reads a live row's unmarked `commune_ar` or `name_ar` as the publisher's when a decision names `commune_ar_source` or `name_ar_source`, so a decision that holds on a replay of marked rows also holds on a live fetch, before the language pass has marked them. Other `_source` fields are unchanged.

## 1.2.0

### Minor Changes

- 1266f25: A review ledger's evidence item can now carry `"published": false`, which keeps its link in the ledger and out of a corrected record's `review_evidence`.

  Some sources' terms forbid reuse, so their link is evidence for the reviewer only. `published` must be a boolean when present, and a `patch` or `exclude` decision still needs at least one published item, so `review_evidence` is never empty. A new `publishedEvidenceUrls(decision)` export returns the URLs a corrected record publishes; `applyReviewedOverrides` and its re-apply check both use it, so a second build stays a no-op. Ledgers without the flag behave exactly as before.

### Patch Changes

- cfad15b: Wilaya boundaries now follow commune boundaries exactly. Both wilaya files are built from the commune outlines: each wilaya is the union of its own communes, so a wilaya boundary is the commune boundaries on either side of it, and neighbouring wilayas share one line and never overlap.

  - `data/geojson/commune-boundaries.geojson` (and the per-wilaya files in `data/geojson/commune-boundaries/`) is now one cleaned coverage: neighbouring communes share their boundary vertex for vertex, no two communes overlap (the worst pair overlapped by 1.03 km2 before), and no commune gains a detached fragment: a commune has more than one part only where OpenStreetMap draws one.
  - `data/geojson/wilaya-boundaries-detailed.geojson` is the exact union, 69 features, 7 of them `MultiPolygon` for coastal islands. Use it to find which wilaya a point is in.
  - `data/geojson/wilaya-boundaries.geojson` keeps its role as the light file for national maps, now simplified at 800 m as one network with coordinates at 4 decimals (it was the OpenStreetMap `admin_level=4` outline at 3 decimals). It still has 69 features, 68 `Polygon` and 1 `MultiPolygon` for Alger.

  The two earlier hand corrections (El Aricha out of Tlemcen, and the three communes moved to Touggourt and Ghardaïa) are now kept by construction, because commune membership draws the line. Against the old outline, measured as area on the sphere: in the detailed file Alger, the coarsest coast before, loses 11 km2 (1.4%) and every other wilaya moves by under 0.7%; in the display file Boumerdès loses 12 km2 (0.83%), Alger 6 km2 (0.76%), and every other wilaya moves by under 0.5%.

  `@geoalgeria/schema`'s point-in-wilaya check should be given the detailed file. Against it, every one of the 1,541 commune centres lies inside its own wilaya, and every capital lies inside its wilaya in both files. The burned-area totals in `data/fires/burned-area.json` move by one 21 ha cell in 20 wilaya-months along a boundary, where a cell's centre changed sides.

  Source: OpenStreetMap `admin_level=8` relations (ODbL 1.0, © OpenStreetMap contributors), Overpass `timestamp_osm_base` 2026-09-29T13:04:54Z, cleaned and dissolved with mapshaper 0.8.18.

## 1.1.2

### Patch Changes

- 4deabd3: Replace em dashes in source names and citations with plain separators.

  - Every source `name` reads `Operator: descriptor`, where it used to carry a
    U+2014 em dash, in `data/metadata.json` and in the `dataset-metadata.json`
    descriptor built from it.
  - The schema.org/DCAT `citation` entries join a source name and its licence with
    a comma: `OpenStreetMap: schools & kindergartens in Algeria, ODbL 1.0 (© OpenStreetMap contributors)`.
  - Coverage notes, package `description`s, the `types/index.d.ts` documentation and
    the `index.js` headers carry a colon, comma or semicolon in place of the dash.

  No count, coordinate, licence or date changes. Consumers that match a source name
  or a citation string literally need to update the separator; anything keyed on
  `sources[].key` is unaffected. `pnpm validate` now fails on an em dash in
  published metadata, so it cannot come back through a generator.

## 1.1.1

### Patch Changes

- 76dfd0d: Confirm the MIT licence field against the new licence-terms validator rule.

## 1.1.0

### Minor Changes

- da9af34: Add a reusable reviewed-correction ledger contract with stale-baseline protection,
  public evidence requirements, and deterministic keep, patch, and exclusion actions.

## 1.0.1

### Patch Changes

- 64b10a1: Replace duplicated and missing `code_commune` values with the 1,541 unique codes from the official ONS 2021 Code Géographique National. Cascade the corrected foreign keys through every linked dataset, preserve Algérie Poste's differing provider-native values, enforce the SQL and repository-wide FK contracts, retain the 2021 mother-wilaya prefix for communes promoted in later reforms, and document the code contract.

## 1.0.0

Initial release. The canonical GeoAlgeria data contract (schema v2):

- TypeScript types: `GeoRecord`, `DatasetMetadata`, `SourceRef`, `Manifest`, `Refs`, `GeoPrecision`.
- Zero-dependency runtime validator: `validateRecords`, `validateMetadata` — string `wilaya_code`,
  string ONS `commune_code`, `geo_precision: exact|approximate`, coordinate pairing, an Algeria-bbox
  guard (catches lat/lng swaps + sign flips), and an optional point-in-wilaya boundary check.
- `loadBoundaries` throws on an index it could not build in full (no usable features, a feature it
  cannot index, a duplicate wilaya code) instead of returning an empty/partial Map — an un-indexed
  wilaya reads as "every point inside", so a silent index is a check that is off, not a check.
- Builders: `buildMetadata`, `buildManifest`, `buildDcat` (schema.org Dataset).
- Emit helpers: `toCSV`, `toGeoJSON`, `wcode`, `round6`, `haversine`, `bbox`.

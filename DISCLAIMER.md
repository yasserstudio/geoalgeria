# Disclaimer

GeoAlgeria is an independent, community open-data project by Yasser's studio.
Please read this before relying on any dataset in this repository, especially
the bank/financial, postal, employment, telecom, and aviation data.

## Not official, not affiliated

GeoAlgeria is **not affiliated with, endorsed by, sponsored by, or connected to**
any government body, regulator, operator, or institution whose data it references,
including, without limitation, the **Banque d'Algérie**, any bank or financial
institution listed, **Algérie Poste**, **ANEM**, **ANAC**, **MFEP**, **Mobilis**,
**Djezzy**, or **Ooredoo**, or their parent groups. All product, company, and institution names,
acronyms, logos, **SWIFT/BIC** and bank codes are the property of their respective
owners and are used here for **identification (nominative) purposes only**, not to
imply any association or endorsement.

## Sources & how the data is made

The datasets are **compiled from publicly available sources**, official regulatory
listings (e.g. the Banque d'Algérie's published list of licensed institutions in the
*Journal Officiel*) and each organisation's own **public** website or locator, and
fall into three classes: open data under the ODbL (the packages built on
OpenStreetMap), factual public listings from ministries and agencies (reuse with
credit to the source; no open licence is granted), and operator-owned records
(Algérie Poste, SOGRAL, telecom operators, banks, delivery companies, DGPC),
**redistributed for reference**. Factual information such as names, addresses,
postal codes, and identifiers is not, in itself, subject to copyright. Where a data
point could not be confirmed against an official source, it is left empty rather than
guessed.

## No warranty – verify before you rely on it

The data and software are provided **"as is", without warranty of any kind**, express
or implied, including (without limitation) accuracy, completeness, currentness, or
fitness for a particular purpose. The data **may be incomplete, outdated, or contain
errors**.

**Do not rely on this data for financial, payment, banking, KYC/AML, legal,
compliance, routing, or safety-critical purposes without independently verifying it
against the official, authoritative source.** RIB / `bank_code` and SWIFT/BIC values
in particular **must be verified** with the relevant institution before being used in
any transaction. Nothing in this project constitutes financial, legal, or professional
advice.

## Limitation of liability

To the maximum extent permitted by applicable law, the authors and contributors accept
**no liability** for any loss, damage, or claim arising from the use of, or reliance
on, this data or software. Use is entirely at your own risk. This is in addition to
the warranty and liability terms of the [MIT License](LICENSE) under which the code is
distributed.

## Corrections & takedown

Spotted an error, or do you represent an institution and want a record corrected or
removed? **[Open an issue](https://github.com/yasserstudio/geoalgeria/issues/new/choose)**
(or email the address on https://yasser.studio). Corrections and good-faith removal
requests are handled promptly.

## Licensing

- **Code** (loaders, scripts, schema, TypeScript types): [MIT](LICENSE).
- **Data**: each package's `LICENSE` names its class. Data derived from OpenStreetMap is
  under the [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/); factual
  public listings are reused with credit to the source and to GeoAlgeria; operator-owned
  records are redistributed for reference under the operator's terms. You remain
  responsible for complying with the terms of the original/underlying sources for
  your particular use.

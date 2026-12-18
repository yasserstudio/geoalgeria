# Receipt: Lille to Constantine fare search, read by the Owner, 18 Dec 2026 (#672)

A fare search the Owner ran on 18 Dec 2026 at 18:59 (screenshot), filtered to
direct flights. Booking inventory is an announcement, not an operation
(section 36): this receipt shows that a forward schedule is on sale, and it is a
lead for the flight numbers. It does not show that the leg has flown.

| Date | Carrier | From | Dep | To | Arr | Block | Stops | Fare |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Wed 6 Jan 2027 | Air Algérie | LIL | 11:40 | CZL | 14:20 | 2h 40 | Direct | 147 € (9 deals) |

"1 of 8 results" with the Direct filter on, so one nonstop that day. The
screenshot shows no flight number.

An Air Algérie aircraft leaving Lille at 11:40 has to come in from Algeria
that morning, which makes a Constantine to Lille outbound on the same day
likely. That is an inference, and the CZL-LIL row stays in `FAILED_JULY_TEST`
until a landed outbound is read.

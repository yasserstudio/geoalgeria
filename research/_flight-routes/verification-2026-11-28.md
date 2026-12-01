# Verification pass, 2026-11-28

The Owner read three Air Algérie flight histories on Flightradar24 on 28 Nov 2026
and sent screenshots; the observations are written out here under section 36,
because the free history window is about seven days. Times are as the page shows
them; dates are departure dates.

## `alg-jed`, Algiers to Jeddah, AH 486 (new)

<https://www.flightradar24.com/data/flights/ah486>

| Date | From | Reg | Off | Status |
| --- | --- | --- | --- | --- |
| Sat 21 Nov 2026 | ALG | 7T-VKJ | 21:20 | Landed 04:07 (flight time 4h46) |
| Mon 23 Nov 2026 | AAE | 7T-VKA | 22:15 | Landed 04:25 |
| Wed 25 Nov 2026 | AAE | 7T-VKH | 22:56 | Estimated 05:18, no Landed time |
| Mon 30 Nov 2026 | AAE | | | Scheduled |
| Wed 2 Dec 2026 | AAE | | | Scheduled |

The Algiers sector the 21 Nov read saw as Scheduled did fly. It is the only
Algiers row in the window, so `alg-jed` ships `unclear` with null days and
`ALG-JED` leaves `OPERATED_BY_OTHERS` (section 39, Owner decision). `aae-jed`
keeps mon/wed: the 23 Nov Landed row is one more Monday.

## Doha, AH 4078 and AH 4079: no change

<https://www.flightradar24.com/data/flights/ah4078>
<https://www.flightradar24.com/data/flights/ah4079>

`alg-doh` (AH 4078):

| Date | Reg | Status |
| --- | --- | --- |
| Sun 22 Nov 2026 | | Canceled |
| Tue 24 Nov 2026 | 7T-VJC | off 00:44, Landed 08:37 |
| Wed 25 Nov 2026 | | Canceled |
| Fri 27 Nov 2026 | | Canceled |
| Sun 29 Nov 2026 | | Canceled |
| Tue 1 and Wed 2 Dec 2026 | | Scheduled |

`doh-alg` (AH 4079):

| Date | Reg | Status |
| --- | --- | --- |
| Sat 21 Nov 2026 | 7T-VJC | off 09:19, Estimated 14:10, no Landed time |
| Mon 23 Nov 2026 | | Canceled |
| Tue 24 Nov 2026 | 7T-VJC | off 10:24, Landed 15:30 |
| Thu 26, Sat 28 and Mon 30 Nov 2026 | | Canceled |
| Tue 1 and Thu 3 Dec 2026 | | Scheduled |

The daily programme announced for 25 Oct is not what flies: one Landed rotation
each way in the week, on Tuesday, and every other slot Canceled. Section 36 reads
a Canceled row as nothing, so neither leg is suspended, and one Tuesday is no
reason to rewrite the sun/tue/fri the launch report gave. `alg-doh` and `doh-alg`
are unchanged. The "Doha going daily" item is closed as not observed.

# TN-SMART · Impact-Based Forecasting (demonstration)

A new demonstration website for **impact-based forecasting**. It is separate from the earlier line-department sample, which is kept in `_previous_sample/`.

Impact-based forecasting answers: **what will the hazard do**, and **what should officers and the public do** — not only how much rain or wind is expected.

All users, events and figures are **dummy data**.

## Open it

Open `index.html` in Chrome, Edge or Firefox. Keep `tn_map.js` and the `assets/` folder next to it. A local web server also works.

## Who it is for

The first screen is an officer sign-in. The public advisory can be opened without an officer account.

Demonstration password for every officer account: `demo`

Urban flood line departments use a separate login, opened from **Urban flood line-department login** on the officer sign-in screen. Password for those accounts is also `demo`. Each department submits only its own PRE, DURING and POST sheet. The nodal desk `uf_nodal` verifies or returns those inputs. State Command can also see, correct, verify or return them from **Disaster data → Line departments**.

| User ID | Desk | Jurisdiction |
|---|---|---|
| `state_command` | State Command | All 38 districts |
| `ddma_chennai` | DDMA | Chennai |
| `ddma_cuddalore` | DDMA | Cuddalore |
| `ddma_nilgiris` | DDMA | Nilgiris |
| `ddma_madurai` | DDMA | Madurai |
| `gcc_zone15` | Local desk | GCC Zone 15 Sholinganallur |
| `taluk_cuddalore` | Local desk | Cuddalore taluk |
| `tangedco_state` | TANGEDCO | Power impact, Tamil Nadu |

## Screens

1. **Command dashboard** — current alert, impact chain, map, action for the desk
2. **Impact forecast** — one page for the Tamil Nadu map, division impacts, hazard chart, observed reports and the impact sheet. Taluks and GCC zones open from the same map.
3. **Disaster data** — collect reports, verify them, and keep PRE, DURING and POST separate
4. **Past impacts** — earlier years of the same hazard, used as the impact analogue

Hazard and time horizon can be changed on the officer screens: urban flood, cyclone, heavy rain, heat wave, landslide.

## Demonstration actions

- Sign in with a demonstration account, then use the left menu.
- Click any district on the Tamil Nadu map to open its taluks.
- On **Disaster data**, open **Collect** and submit a report as a field form, CSV sheet, JSON packet, situation text, or photo/document. Automatic feeds are listed separately.
- Taluk and zone reports wait for the district DDMA. District and TANGEDCO reports wait for State Command. Use **Verify** or **Return**.
- POST collection opens after State Command marks the event as receding.
- Urban flood line-department inputs are entered on the separate urban-flood login. The urban-flood nodal officer verifies or returns them. State Command can also see, correct, verify or return those inputs from **Disaster data → Line departments**.
- A line-department input can take latitude and longitude by typing, by clicking the map, or by drawing or pasting an inundation polygon. Demonstration PRE and POST inputs are already listed for review.
- One incident keeps one ID through PRE, DURING and POST. The last 8 digits are the year, date and month: `20262412` is 2026, 24 December. The flood incident is `FL-TN-20262412`. A GCC Adyar line-department incident is `UF-GCC-CHN-ADY-20262412` in every stage. A Cuddalore taluk desk incident is `CUD-CUD-20262412`.

## Files

```
index.html
tn_map.js                 Tamil Nadu district and taluk / GCC zone boundaries
assets/css/ibf.css
assets/js/data.js         dummy forecasts, history, packets
assets/js/urban_flood_forms.js  urban-flood line-department fields
assets/js/urban_flood.js  separate urban-flood login and collection
assets/js/map.js
assets/js/app.js
_previous_sample/         earlier portal sample, not used by this site
```

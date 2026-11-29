---
title: "Interactive Maps — The Land"
description: "An interactive map of Tigray's main towns and heritage sites, with links to authoritative geospatial data."
tags:
  - geography
  - maps
---

# Interactive Maps

Use the map below to explore Tigray's main towns and some of its most important heritage sites. Click a marker for details. Zoom with the + and − buttons, or click the map and then use the scroll wheel. Use the box in the top-right corner to show or hide layers.

<div id="tkb-map" style="height:520px;border-radius:12px;margin:1rem 0;border:1px solid var(--md-default-fg-color--lightest);" role="region" aria-label="Interactive map of Tigray"></div>

<noscript>The interactive map needs JavaScript. See the list of places below.</noscript>

!!! note "Accuracy"
    Marker positions are approximate (to within about 1–2 km) and are for orientation only. The base map comes from OpenStreetMap contributors. For boundaries and analysis, use the authoritative datasets listed under [Maps & GIS](../resources/maps-gis.md).

<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" crossorigin=""></script>
<script>
(function () {
  function init() {
    var el = document.getElementById('tkb-map');
    if (!el || typeof L === 'undefined' || el.dataset.ready) return;
    el.dataset.ready = '1';
    var map = L.map(el, { scrollWheelZoom: false }).setView([13.7, 38.9], 7);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    map.on('focus', function () { map.scrollWheelZoom.enable(); });
    var towns = [
      ['Mekelle', 13.4967, 39.4753, 'Regional capital; Yohannes IV Palace museum; Ayder Referral Hospital.'],
      ['Aksum', 14.1211, 38.7234, 'Capital of the Aksumite Empire; UNESCO World Heritage site; Church of St Mary of Zion.'],
      ['Adwa', 14.1640, 38.8960, 'Near the site of the 1896 Battle of Adwa.'],
      ['Adigrat', 14.2770, 39.4620, 'Centre of Eastern Zone; Adigrat University.'],
      ['Shire (Inda Selassie)', 14.1000, 38.2830, 'Centre of North Western Zone; major IDP hub.'],
      ['Wukro', 13.7900, 39.6000, 'Gateway to the Atsbi rock-hewn churches; Wukro Chirkos.'],
      ['Humera', 14.2950, 36.6170, 'Western lowland town on the Sudan and Eritrea borders.'],
      ['Alamata', 12.4170, 39.5550, 'Southern gateway town in the Raya lowlands.'],
      ['Maychew', 12.7830, 39.5400, 'Centre of Southern Zone; site of the 1936 Battle of Maychew.'],
      ['Korem', 12.5050, 39.5230, 'Highland town near Lake Hashenge.'],
      ['Abiy Adi', 13.6200, 39.0000, 'Centre of the Tembien highlands.'],
      ['Sheraro', 14.4000, 37.7700, 'North-western town near Kafta Sheraro National Park.']
    ];
    var heritage = [
      ['Yeha', 14.2870, 39.0190, 'Pre-Aksumite Great Temple, first millennium BCE.'],
      ['Debre Damo', 14.3730, 39.2910, 'Cliff-top monastery founded in the Aksumite period, reached by rope.'],
      ['Negash', 13.8800, 39.6000, 'Al-Nejashi Mosque; one of the oldest Muslim communities in Africa.'],
      ['Gheralta (Abuna Yemata Guh)', 13.9100, 39.3600, 'Cluster of rock-hewn churches in the Gheralta massif.'],
      ['Abreha we Atsbeha', 13.8330, 39.6130, 'Rock-hewn church; also a district known for land restoration.']
    ];
    var townIcon = L.divIcon({ className: 'tkb-pin tkb-pin--town', html: '<span></span>', iconSize: [14, 14] });
    var siteIcon = L.divIcon({ className: 'tkb-pin tkb-pin--site', html: '<span></span>', iconSize: [14, 14] });
    var tLayer = L.layerGroup(towns.map(function (t) {
      return L.marker([t[1], t[2]], { icon: townIcon, title: t[0] }).bindPopup('<strong>' + t[0] + '</strong><br>' + t[3]);
    })).addTo(map);
    var hLayer = L.layerGroup(heritage.map(function (t) {
      return L.marker([t[1], t[2]], { icon: siteIcon, title: t[0] }).bindPopup('<strong>' + t[0] + '</strong><br>' + t[3]);
    })).addTo(map);
    L.control.layers(null, { 'Towns': tLayer, 'Heritage sites': hLayer }, { collapsed: false }).addTo(map);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
</script>

## Places on the map

| Place | Type | Why it matters |
|---|---|---|
| Mekelle | Town | Regional capital |
| Aksum | Town / heritage | Capital of the Aksumite Empire; UNESCO site |
| Adwa | Town | Battle of Adwa, 1896 |
| Adigrat | Town | Eastern Zone centre |
| Shire | Town | North Western Zone centre; displacement hub |
| Wukro | Town | Rock-hewn churches of Atsbi |
| Humera | Town | Western lowlands; disputed since 2020 |
| Alamata, Maychew, Korem | Towns | Southern Tigray |
| Abiy Adi, Sheraro | Towns | Central and North Western Tigray |
| Yeha | Heritage | Pre-Aksumite temple |
| Debre Damo | Heritage | Aksumite-era monastery |
| Negash | Heritage | Al-Nejashi Mosque |
| Gheralta | Heritage | Rock-hewn church cluster |
| Abreha we Atsbeha | Heritage | Rock-hewn church |

## More maps

- **[Maps & GIS](../resources/maps-gis.md)** — authoritative boundary data, satellite imagery tools, and humanitarian maps.
- **[Administrative Divisions](administrative-divisions.md)** — zones, woredas, and disputed areas explained.
- **[Geography & Topography](geography-topography.md)** — the physical landscape.

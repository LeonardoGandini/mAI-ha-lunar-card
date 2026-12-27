/*
 * mAI HA Lunar Card
 * Moon horizon, month of moons and rare sky events for Home Assistant,
 * calculated from the Home Assistant location.
 * No dependencies, no build step: this file is the source.
 *
 * Testing project, built with AI. See the README.
 */
{
  const VERSION = "0.4.0";
  const TAG = "mai-ha-lunar-card";

  /* ------------------------------------------------------------------ */
  /* Texts. Every key can be overridden in the card config under `texts` */
  /* ------------------------------------------------------------------ */
  const TEXTS = {
    en: {
      moon_new: "New moon",
      moon_waxing_crescent: "Waxing crescent",
      moon_first_quarter: "First quarter",
      moon_waxing_gibbous: "Waxing gibbous",
      moon_full: "Full moon",
      moon_waning_gibbous: "Waning gibbous",
      moon_last_quarter: "Last quarter",
      moon_waning_crescent: "Waning crescent",
      detail_up: "Up until {moonset}",
      detail_down: "Rises at {moonrise}",
      detail_always_up: "Up all day",
      detail_always_down: "Below the horizon all day",
      lit: "lit",
      field_moonrise: "Moonrise",
      field_moonset: "Moonset",
      field_dark: "Dark sky",
      field_highest: "Highest",
      field_elevation: "Moon height",
      field_azimuth: "Moon direction",
      field_distance: "Distance",
      field_age: "Moon age",
      field_new: "New moon",
      field_full: "Full moon",
      field_sunset: "Sunset",
      field_sunrise: "Sunrise",
      field_clouds: "Clouds",
      dark_none: "None",
      age_days: "{days} days",
      month_tonight: "Tonight",
      month_new: "New moon {date}",
      month_full: "Full moon {date}",
      bar_days: "{in}, {date}",
      bar_today: "Today at {start}",
      bar_evening: "Tonight at {start}",
      bar_tonight: "Tonight at {start}",
      bar_all_day: "Today, {time}",
      bar_soon: "In {minutes} min",
      bar_now: "Now, until {end}",
      bar_preview: "Preview",
      wiki_link: "Wikipedia: {page}",
      cloud_note: "Clouds {clouds}%, may be hidden",
      ev_lunar_total: "Total lunar eclipse",
      ev_lunar_partial: "Partial lunar eclipse",
      ev_solar: "Solar eclipse",
      ev_super: "Supermoon",
      ev_blue: "Blue moon",
      ev_black: "Black moon",
      ev_harvest: "Harvest moon",
      ev_shine: "Earthshine",
      ev_meteor: "{shower}",
      ev_pair: "{planet1} and {planet2}",
      ev_occ: "Moon covers {planet}",
      ev_aurora: "Northern lights",
      ev_aurora_south: "Southern lights",
      ev_iss: "Space station",
      ev_season_spring: "Spring equinox",
      ev_season_summer: "Summer solstice",
      ev_season_autumn: "Autumn equinox",
      ev_season_winter: "Winter solstice",
      lunar_blood: "Blood moon",
      lunar_before: "Starts at {start}",
      lunar_in: "Shadow moving in",
      lunar_total: "Total until {total_end}",
      lunar_out: "Shadow leaving",
      lunar_after: "Over at {end}",
      solar_before: "Starts at {start}",
      solar_during: "{covered}% of the sun covered",
      solar_after: "Over at {end}",
      super_a: "{percent}% wider than the smallest",
      super_b: "Rises at {moonrise}",
      blue_a: "Second full moon of the month",
      blue_b: "Rises at {moonrise}",
      black_a1: "The moon on its way around",
      black_a2: "The lit side faces away from us",
      black_b: "Dark from {start} to {end}",
      harvest_a: "{day}: rises at {rise}",
      harvest_b: "Rises at {moonrise}",
      shine_a: "Light from Earth on the dark side",
      shine_evening: "Look {direction} after sunset",
      shine_morning: "Look {direction} before sunrise",
      meteor_a: "Best from {start} to {end}",
      meteor_b: "Up to {rate} an hour, moon {moon_lit}% lit",
      pair_a: "{separation}° apart",
      pair_evening: "Look {direction} from {start}",
      pair_morning: "Look {direction} until {end}",
      occ_before: "Disappears at {start}",
      occ_hidden: "Hidden for {minutes} minutes",
      occ_after: "Back at {end}",
      aurora_a: "Activity {level}, needed here {needed}",
      aurora_b: "Look {direction}, away from city lights",
      iss_a: "{minutes} minutes, up to {height}° high",
      iss_ground: "Moving from {from} to {to}",
      iss_orbit: "About 420 km up, at 27,600 km/h",
      season_a: "Path of the sun over {name}",
      season_equal: "Day and night are almost equal",
      season_longest: "The longest day of the year",
      season_shortest: "The shortest day of the year",
      label_sun: "Sun",
      label_earth: "Earth",
      label_moon: "Moon",
      label_sunset: "Sunset",
      label_needed: "Needed here",
      label_dashed: "Dashed circle:",
      label_moon_size: "full moon size",
      label_highest: "{height}° at its highest",
      label_rises: "Rises",
      label_top: "Highest",
      label_fades: "Fades",
      planet_venus: "Venus",
      planet_mars: "Mars",
      planet_jupiter: "Jupiter",
      planet_saturn: "Saturn",
      shower_quadrantids: "Quadrantids",
      shower_lyrids: "Lyrids",
      shower_eta_aquariids: "Eta Aquariids",
      shower_perseids: "Perseids",
      shower_orionids: "Orionids",
      shower_leonids: "Leonids",
      shower_geminids: "Geminids",
      dir_n: "north", dir_ne: "northeast", dir_e: "east", dir_se: "southeast", dir_s: "south", dir_sw: "southwest", dir_w: "west", dir_nw: "northwest",
      points: "N,NE,E,SE,S,SW,W,NW",
    },
    it: {
      moon_new: "Luna nuova",
      moon_waxing_crescent: "Falce crescente",
      moon_first_quarter: "Primo quarto",
      moon_waxing_gibbous: "Gibbosa crescente",
      moon_full: "Luna piena",
      moon_waning_gibbous: "Gibbosa calante",
      moon_last_quarter: "Ultimo quarto",
      moon_waning_crescent: "Falce calante",
      detail_up: "Visibile fino alle {moonset}",
      detail_down: "Sorge alle {moonrise}",
      detail_always_up: "Sopra l'orizzonte tutto il giorno",
      detail_always_down: "Sotto l'orizzonte tutto il giorno",
      lit: "illuminata",
      field_moonrise: "Sorge",
      field_moonset: "Tramonta",
      field_dark: "Cielo buio",
      field_highest: "Più alta",
      field_elevation: "Altezza luna",
      field_azimuth: "Direzione luna",
      field_distance: "Distanza",
      field_age: "Età della luna",
      field_new: "Luna nuova",
      field_full: "Luna piena",
      field_sunset: "Tramonto",
      field_sunrise: "Alba",
      field_clouds: "Nuvole",
      dark_none: "Assente",
      age_days: "{days} giorni",
      month_tonight: "Stasera",
      month_new: "Luna nuova {date}",
      month_full: "Luna piena {date}",
      bar_days: "{in}, {date}",
      bar_today: "Oggi alle {start}",
      bar_evening: "Stasera alle {start}",
      bar_tonight: "Stanotte alle {start}",
      bar_all_day: "Oggi, {time}",
      bar_soon: "Tra {minutes} min",
      bar_now: "Adesso, fino alle {end}",
      bar_preview: "Anteprima",
      wiki_link: "Wikipedia: {page}",
      cloud_note: "Nuvole {clouds}%, forse non si vede",
      ev_lunar_total: "Eclissi totale di luna",
      ev_lunar_partial: "Eclissi parziale di luna",
      ev_solar: "Eclissi di sole",
      ev_super: "Superluna",
      ev_blue: "Luna blu",
      ev_black: "Luna nera",
      ev_harvest: "Luna del raccolto",
      ev_shine: "Luce cinerea",
      ev_meteor: "{shower}",
      ev_pair: "{planet1} e {planet2}",
      ev_occ: "La luna copre {planet}",
      ev_aurora: "Aurora boreale",
      ev_aurora_south: "Aurora australe",
      ev_iss: "Stazione spaziale",
      ev_season_spring: "Equinozio di primavera",
      ev_season_summer: "Solstizio d'estate",
      ev_season_autumn: "Equinozio d'autunno",
      ev_season_winter: "Solstizio d'inverno",
      lunar_blood: "Luna di sangue",
      lunar_before: "Inizia alle {start}",
      lunar_in: "L'ombra avanza",
      lunar_total: "Totale fino alle {total_end}",
      lunar_out: "L'ombra si ritira",
      lunar_after: "Finisce alle {end}",
      solar_before: "Inizia alle {start}",
      solar_during: "Sole coperto al {covered}%",
      solar_after: "Finisce alle {end}",
      super_a: "{percent}% più larga della più piccola",
      super_b: "Sorge alle {moonrise}",
      blue_a: "Seconda luna piena del mese",
      blue_b: "Sorge alle {moonrise}",
      black_a1: "La luna nel suo giro",
      black_a2: "Il lato illuminato è dall'altra parte",
      black_b: "Buio dalle {start} alle {end}",
      harvest_a: "{day}: sorge alle {rise}",
      harvest_b: "Sorge alle {moonrise}",
      shine_a: "La luce della Terra sul lato buio",
      shine_evening: "Guarda a {direction} dopo il tramonto",
      shine_morning: "Guarda a {direction} prima dell'alba",
      meteor_a: "Meglio dalle {start} alle {end}",
      meteor_b: "Fino a {rate} all'ora, luna al {moon_lit}%",
      pair_a: "A {separation}° di distanza",
      pair_evening: "Guarda a {direction} dalle {start}",
      pair_morning: "Guarda a {direction} fino alle {end}",
      occ_before: "Sparisce alle {start}",
      occ_hidden: "Nascosto per {minutes} minuti",
      occ_after: "Torna alle {end}",
      aurora_a: "Attività {level}, qui serve {needed}",
      aurora_b: "Guarda a {direction}, lontano dalle luci",
      iss_a: "{minutes} minuti, fino a {height}° di altezza",
      iss_ground: "Passa da {from} a {to}",
      iss_orbit: "A circa 420 km, a 27.600 km/h",
      season_a: "Percorso del sole su {name}",
      season_equal: "Giorno e notte quasi uguali",
      season_longest: "Il giorno più lungo dell'anno",
      season_shortest: "Il giorno più corto dell'anno",
      label_sun: "Sole",
      label_earth: "Terra",
      label_moon: "Luna",
      label_sunset: "Tramonto",
      label_needed: "Serve qui",
      label_dashed: "Cerchio tratteggiato:",
      label_moon_size: "luna piena",
      label_highest: "{height}° al massimo",
      label_rises: "Sorge",
      label_top: "Più alta",
      label_fades: "Svanisce",
      planet_venus: "Venere",
      planet_mars: "Marte",
      planet_jupiter: "Giove",
      planet_saturn: "Saturno",
      shower_quadrantids: "Quadrantidi",
      shower_lyrids: "Liridi",
      shower_eta_aquariids: "Eta Aquaridi",
      shower_perseids: "Perseidi",
      shower_orionids: "Orionidi",
      shower_leonids: "Leonidi",
      shower_geminids: "Geminidi",
      dir_n: "nord", dir_ne: "nord-est", dir_e: "est", dir_se: "sud-est", dir_s: "sud", dir_sw: "sud-ovest", dir_w: "ovest", dir_nw: "nord-ovest",
      points: "N,NE,E,SE,S,SO,O,NO",
    },
  };

  const keys = (test) => Object.keys(TEXTS.en).filter((k) => test.test(k));
  const TEXT_GROUPS = {
    moon: keys(/^(moon|detail|lit|field|dark|age|month|cloud)/),
    events: keys(/^(bar|ev|wiki)_/),
    scenes: keys(/^(lunar|solar|super|blue|black|harvest|shine|meteor|pair|occ|aurora|iss|season)_/),
    words: keys(/^(label|planet|shower|dir|points)/),
  };

  /* Labels used in the visual editor */
  const EDITOR = {
    en: {
      name: "Title (empty = no title)", language: "Language", latitude: "Latitude", longitude: "Longitude", time_zone: "Time zone",
      _loc: "Location (empty = Home Assistant location)", _default: "Default", auto: "Same as Home Assistant",
      _moon: "Moon and month", show_header: "Show title and time", horizon: "Show the moon horizon", month: "Show the moon phases", month_style: "Moon phases style", strip: "Style 1: whole month", week: "Style 2: big moons, a week at a time", phases: "Style 3: main phases only", fields: "Values under the horizon",
      _ev: "Sky events", event_bar: "Countdown bar on top", wiki: "Wikipedia link at the bottom", event_days: "Announce events this many days before", diagram_days: "Open the diagram this many days before",
      event_view: "Where the event scene goes", replace: "In place of the horizon", stack: "Above the horizon", event_color: "Bar color", event: "Each event has its own",
      motion: "Motion", full: "Full", calm: "Calm: full for 20 seconds, then slow", still: "Still", preview_event: "Preview an event (turn off when done)", none: "Off",
      _pick: "What to show for each event", both: "Both: diagram, then effect", diagram: "Diagram only", effect: "Effect only", off: "Never",
      lunar: "Lunar eclipse", solar: "Solar eclipse", super: "Supermoon", blue: "Blue moon", black: "Black moon", harvest: "Harvest moon", shine: "Earthshine", meteor: "Meteor showers",
      pair: "Planets close together", occ: "Moon covers a planet", aurora: "Northern lights", iss: "Space station", season: "Equinox and solstice",
      field_icons: "Icons next to the values", _icons: "Icons", _live: "Live data (optional)", weather_entity: "Weather, for the clouds", clouds: "Draw clouds from the forecast", iss_entity: "Space station passes sensor", aurora_entity: "Northern lights sensor", aurora_from: "Northern lights from (0 = automatic)",
      _t_moon: "Moon and month texts", _t_events: "Event names and bar texts", _t_scenes: "Event scene texts", _t_words: "Labels, planets and directions",
    },
    it: {
      name: "Titolo (vuoto = nessun titolo)", language: "Lingua", latitude: "Latitudine", longitude: "Longitudine", time_zone: "Fuso orario",
      _loc: "Posizione (vuoto = posizione di Home Assistant)", _default: "Predefinito", auto: "Come Home Assistant",
      _moon: "Luna e mese", show_header: "Mostra titolo e ora", horizon: "Mostra l'orizzonte lunare", month: "Mostra le fasi lunari", month_style: "Stile delle fasi lunari", strip: "Stile 1: tutto il mese", week: "Stile 2: lune grandi, una settimana alla volta", phases: "Stile 3: solo le fasi principali", fields: "Valori sotto l'orizzonte",
      _ev: "Eventi del cielo", event_bar: "Barra con il conto alla rovescia", wiki: "Link a Wikipedia in basso", event_days: "Annuncia gli eventi quanti giorni prima", diagram_days: "Apri il diagramma quanti giorni prima",
      event_view: "Dove va la scena dell'evento", replace: "Al posto dell'orizzonte", stack: "Sopra l'orizzonte", event_color: "Colore della barra", event: "Ogni evento ha il suo",
      motion: "Movimento", full: "Completo", calm: "Calmo: completo per 20 secondi, poi lento", still: "Fermo", preview_event: "Anteprima di un evento (da spegnere dopo)", none: "Spenta",
      _pick: "Cosa mostrare per ogni evento", both: "Entrambi: diagramma, poi effetto", diagram: "Solo diagramma", effect: "Solo effetto", off: "Mai",
      lunar: "Eclissi di luna", solar: "Eclissi di sole", super: "Superluna", blue: "Luna blu", black: "Luna nera", harvest: "Luna del raccolto", shine: "Luce cinerea", meteor: "Stelle cadenti",
      pair: "Pianeti vicini", occ: "La luna copre un pianeta", aurora: "Aurora boreale", iss: "Stazione spaziale", season: "Equinozi e solstizi",
      field_icons: "Icone accanto ai valori", _icons: "Icone", _live: "Dati in tempo reale (facoltativi)", weather_entity: "Meteo, per le nuvole", clouds: "Disegna le nuvole previste", iss_entity: "Sensore passaggi stazione spaziale", aurora_entity: "Sensore aurora boreale", aurora_from: "Aurora boreale da (0 = automatico)",
      _t_moon: "Testi luna e mese", _t_events: "Nomi degli eventi e testi della barra", _t_scenes: "Testi delle scene", _t_words: "Etichette, pianeti e direzioni",
    },
  };

  const OPTIONS = {
    language: ["auto", "en", "it"],
    month_style: ["strip", "week", "phases"],
    event_view: ["replace", "stack"],
    motion: ["calm", "full", "still"],
  };
  const MODES = ["both", "diagram", "effect", "off"];
  const FIELDS = ["moonrise", "moonset", "dark", "highest", "elevation", "azimuth", "distance", "age", "new", "full", "sunset", "sunrise", "clouds"];
  const DEFAULTS = {
    language: "auto", show_header: true, horizon: true, month: true, month_style: "strip", fields: ["moonrise", "moonset", "dark"], field_icons: false,
    event_bar: true, wiki: true, event_days: 10, diagram_days: 3, event_view: "replace", event_color: "event", motion: "calm", preview_event: "none",
    clouds: true, aurora_from: 0,
  };

  /* ------------------------------------------------------------------ */
  /* Sky math. Everything is calculated here, for any place and date      */
  /* ------------------------------------------------------------------ */
  const RAD = Math.PI / 180, DAY = 864e5, HOUR = 36e5, MIN = 6e4, HORIZON = -0.833;
  const AU = 149597870.7, EARTH = 6378.137, MOON_R = 1737.4;
  const sin = (d) => Math.sin(d * RAD), cos = (d) => Math.cos(d * RAD);
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, k) => a + (b - a) * k;
  const wrap = (d) => ((((d + 180) % 360) + 360) % 360) - 180;
  const mod = (d) => ((d % 360) + 360) % 360;
  /* Centuries from J2000. Positions use terrestrial time, 69 s ahead of UTC in these years. */
  const centuries = (ms, ahead = 69200) => ((ms + ahead) / DAY + 2440587.5 - 2451545) / 36525;
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const angle = (a, b) => Math.acos(clamp(dot(a, b) / Math.sqrt(dot(a, a) * dot(b, b)), -1, 1)) / RAD;

  /* Moon (Meeus, Astronomical Algorithms, chapter 47), main terms: D, M, M', F, longitude, distance */
  const MOON_L = [0, 0, 1, 0, 6288774, -20905355, 2, 0, -1, 0, 1274027, -3699111, 2, 0, 0, 0, 658314, -2955968, 0, 0, 2, 0, 213618, -569925,
    0, 1, 0, 0, -185116, 48888, 0, 0, 0, 2, -114332, -3149, 2, 0, -2, 0, 58793, 246158, 2, -1, -1, 0, 57066, -152138, 2, 0, 1, 0, 53322, -170733,
    2, -1, 0, 0, 45758, -204586, 0, 1, -1, 0, -40923, -129620, 1, 0, 0, 0, -34720, 108743, 0, 1, 1, 0, -30383, 104755, 2, 0, 0, -2, 15327, 10321,
    0, 0, 1, 2, -12528, 0, 0, 0, 1, -2, 10980, 79661, 4, 0, -1, 0, 10675, -34782, 0, 0, 3, 0, 10034, -23210, 4, 0, -2, 0, 8548, -21636,
    2, 1, -1, 0, -7888, 24208, 2, 1, 0, 0, -6766, 30824, 1, 0, -1, 0, -5163, -8379, 1, 1, 0, 0, 4987, -16675, 2, -1, 1, 0, 4036, -12831,
    2, 0, 2, 0, 3994, -10445, 4, 0, 0, 0, 3861, -11650, 2, 0, -3, 0, 3665, 14403, 0, 1, -2, 0, -2689, -7003, 2, 0, -1, 2, -2602, 0,
    2, -1, -2, 0, 2390, 10056, 1, 0, 1, 0, -2348, 6322, 2, -2, 0, 0, 2236, -9884, 0, 1, 2, 0, -2120, 5751, 0, 2, 0, 0, -2069, 0,
    2, -2, -1, 0, 2048, -4950, 2, 0, 1, -2, -1773, 4130, 2, 0, 0, 2, -1595, 0, 4, -1, -1, 0, 1215, -3958, 0, 0, 2, 2, -1110, 0,
    3, 0, -1, 0, -892, 3258, 2, 1, 1, 0, -810, 2616, 4, -1, -2, 0, 759, -1897, 0, 2, -1, 0, -713, -2117, 2, 2, -1, 0, -700, 2354,
    2, 1, -2, 0, 691, 0, 2, -1, 0, -2, 596, 0, 4, 0, 1, 0, 549, -1423, 0, 0, 4, 0, 537, -1117, 4, -1, 0, 0, 520, -1571,
    1, 0, -2, 0, -487, -1739, 2, 1, 0, -2, -399, 0, 0, 0, 2, -2, -381, -4421, 1, 1, 1, 0, 351, 0, 2, 0, -1, -2, 0, 8752];
  /* D, M, M', F, latitude */
  const MOON_B = [0, 0, 0, 1, 5128122, 0, 0, 1, 1, 280602, 0, 0, 1, -1, 277693, 2, 0, 0, -1, 173237, 2, 0, -1, 1, 55413, 2, 0, -1, -1, 46271,
    2, 0, 0, 1, 32573, 0, 0, 2, 1, 17198, 2, 0, 1, -1, 9266, 0, 0, 2, -1, 8822, 2, -1, 0, -1, 8216, 2, 0, -2, -1, 4324, 2, 0, 1, 1, 4200,
    2, 1, 0, -1, -3359, 2, -1, -1, 1, 2463, 2, -1, 0, 1, 2211, 2, -1, -1, -1, 2065, 0, 1, -1, -1, -1870, 4, 0, -1, -1, 1828, 0, 1, 0, 1, -1794,
    0, 0, 0, 3, -1749, 0, 1, -1, 1, -1565, 1, 0, 0, 1, -1491, 0, 1, 1, 1, -1475, 0, 1, 1, -1, -1410, 0, 1, 0, -1, -1344, 1, 0, 0, -1, -1335,
    0, 0, 3, 1, 1107, 4, 0, 0, -1, 1021, 4, 0, -1, 1, 833, 0, 0, 1, -3, 777, 4, 0, -2, 1, 671, 2, 0, 0, -3, 607, 2, 0, 2, -1, 596,
    2, -1, 1, -1, 491, 2, 0, -2, 1, -451, 0, 0, 3, -1, 439, 2, 0, 2, 1, 422, 2, 0, -3, -1, 421, 2, 1, -1, 1, -366, 2, 1, 0, 1, -351];

  function moonGeo(T) {
    const L = 218.3164477 + T * (481267.88123421 - 0.0015786 * T), D = 297.8501921 + T * (445267.1114034 - 0.0018819 * T);
    const M = 357.5291092 + T * (35999.0502909 - 0.0001536 * T), N = 134.9633964 + T * (477198.8675055 + 0.0087414 * T);
    const F = 93.272095 + T * (483202.0175233 - 0.0036539 * T), E = 1 - T * (0.002516 + 0.0000074 * T);
    const A1 = 119.75 + 131.849 * T, A2 = 53.09 + 479264.29 * T, A3 = 313.45 + 481266.484 * T;
    let l = 3958 * sin(A1) + 1962 * sin(L - F) + 318 * sin(A2), r = 0;
    let b = -2235 * sin(L) + 382 * sin(A3) + 175 * (sin(A1 - F) + sin(A1 + F)) + 127 * sin(L - N) - 115 * sin(L + N);
    for (let i = 0; i < MOON_L.length; i += 6) {
      const a = (MOON_L[i] * D + MOON_L[i + 1] * M + MOON_L[i + 2] * N + MOON_L[i + 3] * F) * RAD, e = E ** Math.abs(MOON_L[i + 1]);
      l += MOON_L[i + 4] * e * Math.sin(a);
      r += MOON_L[i + 5] * e * Math.cos(a);
    }
    for (let i = 0; i < MOON_B.length; i += 5) {
      b += MOON_B[i + 4] * E ** Math.abs(MOON_B[i + 1]) * sin(MOON_B[i] * D + MOON_B[i + 1] * M + MOON_B[i + 2] * N + MOON_B[i + 3] * F);
    }
    return { lam: mod(L + l / 1e6), bet: b / 1e6, km: 385000.56 + r / 1000 };
  }

  /* Sun (Meeus, chapter 25) with the largest pulls of the planets and the moon added */
  function sunGeo(T) {
    const L = 280.46646 + T * (36000.76983 + T * 0.0003032), M = 357.52911 + T * (35999.05029 - 0.0001537 * T);
    const e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T), Q = T + 1;
    const C = sin(M) * (1.914602 - T * (0.004817 + 0.000014 * T)) + sin(2 * M) * (0.019993 - 0.000101 * T) + sin(3 * M) * 0.000289;
    const pull = 0.00134 * cos(153.23 + 22518.7541 * Q) + 0.00154 * cos(216.57 + 45037.5082 * Q) + 0.002 * cos(312.69 + 32964.3577 * Q)
      + 0.00179 * sin(297.85 + 445267.1114 * T) + 0.00178 * sin(231.19 + 20.2 * Q) - 0.00098;
    return { lam: mod(L + C - 0.00569 + pull), bet: 0, au: (1.000001018 * (1 - e * e)) / (1 + e * cos(M + C)) };
  }

  /* Ecliptic to an equatorial vector */
  function equator(p, r, T) {
    const ob = 23.4392911 - 0.0130042 * T, x = cos(p.bet) * cos(p.lam), y = cos(p.bet) * sin(p.lam), z = sin(p.bet);
    return [r * x, r * (y * cos(ob) - z * sin(ob)), r * (y * sin(ob) + z * cos(ob))];
  }

  /* Planets from mean orbits (Standish, valid 1800 to 2050): a, e, i, L, perihelion, node, each with its change per century */
  const ORBITS = {
    earth: [1.00000261, 0.00000562, 0.01671123, -0.00004392, -0.00001531, -0.01294668, 100.46457166, 35999.37244981, 102.93768193, 0.32327364, 0, 0],
    venus: [0.72333566, 0.0000039, 0.00677672, -0.00004107, 3.39467605, -0.0007889, 181.9790995, 58517.81538729, 131.60246718, 0.00268329, 76.67984255, -0.27769418],
    mars: [1.52371034, 0.00001847, 0.0933941, 0.00007882, 1.84969142, -0.00813131, -4.55343205, 19140.30268499, -23.94362959, 0.44441088, 49.55953891, -0.29257343],
    jupiter: [5.202887, -0.00011607, 0.04838624, -0.00013253, 1.30439695, -0.00183714, 34.39644051, 3034.74612775, 14.72847983, 0.21252668, 100.47390909, 0.20469106],
    saturn: [9.53667594, -0.0012506, 0.05386179, -0.00050991, 2.48599187, 0.00193609, 49.95424423, 1222.49362201, 92.59887831, -0.41897216, 113.66242448, -0.28867794],
  };
  const PLANETS = ["venus", "mars", "jupiter", "saturn"];
  function orbit(name, T) {
    const o = ORBITS[name], v = (i) => o[i] + o[i + 1] * T, a = v(0), e = v(2), inc = v(4), per = v(8), node = v(10), M = wrap(v(6) - per);
    let E = M + (e / RAD) * sin(M);
    for (let i = 0; i < 6; i++) E += (M - (E - (e / RAD) * sin(E))) / (1 - e * cos(E));
    const x = a * (cos(E) - e), y = a * Math.sqrt(1 - e * e) * sin(E), w = per - node;
    const p = x * cos(w) - y * sin(w), q = x * sin(w) + y * cos(w);
    return [p * cos(node) - q * sin(node) * cos(inc), p * sin(node) + q * cos(node) * cos(inc), q * sin(inc)];
  }
  function planetGeo(name, T) {
    let d = 1, lag = 0;
    const m = moonGeo(T), k = (0.01215 * m.km) / AU, shift = [k * cos(m.bet) * cos(m.lam - 1.397 * T), k * cos(m.bet) * sin(m.lam - 1.397 * T), k * sin(m.bet)];
    let v;
    for (let i = 0; i < 2; i++) {
      const e = orbit("earth", T - lag), p = orbit(name, T - lag);
      v = p.map((c, j) => c - e[j] + shift[j]);
      d = Math.sqrt(dot(v, v));
      lag = (d * 0.0057755) / 36525;
    }
    /* From the J2000 ecliptic to the ecliptic of the date */
    return { lam: mod(Math.atan2(v[1], v[0]) / RAD + 1.3969713 * T), bet: Math.asin(v[2] / d) / RAD, au: d };
  }

  /* Where a vector (km) appears from the ground: height, compass direction, and the local right and up directions */
  function look(ms, lat, lon, v) {
    const th = 280.46061837 + 360.98564736629 * (centuries(ms, 0) * 36525) + lon;
    const u = Math.atan(0.99664719 * Math.tan(lat * RAD)), rc = EARTH * Math.cos(u), rs = EARTH * 0.99664719 * Math.sin(u);
    const d = [v[0] - rc * cos(th), v[1] - rc * sin(th), v[2] - rs], km = Math.sqrt(dot(d, d)), n = d.map((c) => c / km);
    const zen = [cos(lat) * cos(th), cos(lat) * sin(th), sin(lat)], east = [-sin(th), cos(th), 0], north = [-sin(lat) * cos(th), -sin(lat) * sin(th), cos(lat)];
    const el = Math.asin(clamp(dot(n, zen), -1, 1)) / RAD, az = mod(Math.atan2(dot(n, east), dot(n, north)) / RAD);
    const right = east.map((c, i) => c * cos(az) - north[i] * sin(az)), flat = east.map((c, i) => c * sin(az) + north[i] * cos(az));
    return { el, az, km, n, right, up: zen.map((c, i) => c * cos(el) - flat[i] * sin(el)) };
  }
  /* Offset of b from a on the sky in degrees: right and up as seen from the ground */
  const offset = (a, b) => [dot(b.n, a.right) / RAD, dot(b.n, a.up) / RAD];

  const vectors = (ms) => {
    const T = centuries(ms), m = moonGeo(T), s = sunGeo(T);
    return { T, m, s, mv: equator(m, m.km, T), sv: equator(s, s.au * AU, T) };
  };
  const moonAge = (ms) => { const T = centuries(ms); return mod(moonGeo(T).lam - sunGeo(T).lam); };

  /* Moon from the ground. tilt turns a moon that is lit on the right into the real one, clockwise. */
  function moon(ms, lat, lon) {
    const { m, s, mv, sv } = vectors(ms), a = look(ms, lat, lon, mv), b = look(ms, lat, lon, sv), age = mod(m.lam - s.lam);
    const psi = Math.acos(clamp(cos(m.bet) * cos(age), -1, 1)), i = Math.atan2(s.au * AU * Math.sin(psi), m.km - s.au * AU * Math.cos(psi));
    const [x, y] = offset(a, b), pole = [0, -sin(23.436), cos(23.436)];
    /* face: how far the moon's own north is turned from straight up, clockwise. Its axis points to the pole of the ecliptic within 2°. */
    return { el: a.el, az: a.az, km: m.km, age, lit: (1 + Math.cos(i)) / 2, tilt: Math.atan2(x, y) / RAD - 90, face: Math.atan2(dot(pole, a.right), dot(pole, a.up)) / RAD, sun: b.el };
  }
  const moonEl = (ms, lat, lon) => { const T = centuries(ms), m = moonGeo(T); return look(ms, lat, lon, equator(m, m.km, T)).el; };
  const sunAt = (ms, lat, lon) => { const T = centuries(ms), s = sunGeo(T); return look(ms, lat, lon, equator(s, s.au * AU, T)); };
  const sunEl = (ms, lat, lon) => sunAt(ms, lat, lon).el;

  const MOONS = ["new", "waxing_crescent", "first_quarter", "waxing_gibbous", "full", "waning_gibbous", "last_quarter", "waning_crescent"];
  /* New, full and the quarters only count within about 14 hours of the exact moment */
  const moonPhase = (age) => { const q = Math.round(age / 90); return `moon_${MOONS[Math.abs(age - q * 90) < 7 ? (q * 2) % 8 : Math.floor(age / 90) * 2 + 1]}`; };

  /* ---- searching ---- */
  /* Where f changes sign between a and b */
  function root(f, a, b, n = 24) {
    const s = f(a) > 0;
    for (let i = 0; i < n; i++) { const m = (a + b) / 2; if (f(m) > 0 === s) a = m; else b = m; }
    return (a + b) / 2;
  }
  /* Every sign change from a to b: { t, up } */
  function changes(f, a, b, step) {
    const out = [];
    let p = f(a);
    for (let t = a; t < b; t += step) {
      const e = Math.min(b, t + step), q = f(e);
      if (p > 0 !== q > 0) out.push({ t: root(f, t, e), up: q > 0 });
      p = q;
    }
    return out;
  }
  function lowest(f, a, b, n = 40) {
    for (let i = 0; i < n; i++) { const p = a + (b - a) / 3, q = b - (b - a) / 3; if (f(p) < f(q)) b = q; else a = p; }
    return (a + b) / 2;
  }

  /* New (0) and full (180) moons between two times */
  function phases(a, b, target) {
    const out = [];
    let t = a + (mod(target - moonAge(a)) / 12.190749) * DAY - 2 * DAY;
    for (; t < b + 3 * DAY; t += 29.530588 * DAY) {
      let p = t;
      for (let i = 0; i < 6; i++) p += (wrap(target - moonAge(p)) / 12.19) * DAY;
      if (p >= a && p <= b && !(out.length && p - out[out.length - 1] < DAY)) out.push(p);
      t = p;
    }
    return out;
  }

  /* The night nearest to a time, from solar noon to solar noon */
  function night(ms, lat, lon) {
    let mid = ms;
    for (let i = 0; i < 2; i++) {
      const T = centuries(mid), v = equator(sunGeo(T), 1, T), ha = 280.46061837 + 360.98564736629 * (centuries(mid, 0) * 36525) + lon - Math.atan2(v[1], v[0]) / RAD;
      mid -= wrap(ha - 180) * 239345;
    }
    const start = mid - DAY / 2, end = mid + DAY / 2, at = (level, up) => {
      const f = (t) => sunEl(t, lat, lon) - level, a = up ? mid : start, b = up ? end : mid;
      return f(a) > 0 === f(b) > 0 ? null : root(f, a, b);
    };
    return { start, mid, end, set: at(HORIZON, 0), rise: at(HORIZON, 1), dusk: at(-6, 0), dawn: at(-6, 1), dark: at(-18, 0), light: at(-18, 1), low: sunEl(mid, lat, lon) };
  }
  const moonTimes = (a, b, lat, lon) => changes((t) => moonEl(t, lat, lon) - HORIZON, a, b, 15 * MIN);
  /* Moonrise nearest to a time, and the moonset after it */
  function moonNight(t, lat, lon) {
    const list = moonTimes(t - 15 * HOUR, t + 32 * HOUR, lat, lon), rise = list.filter((q) => q.up).sort((p, q) => Math.abs(p.t - t) - Math.abs(q.t - t))[0];
    if (!rise) return null;
    const set = list.find((q) => !q.up && q.t > rise.t);
    return { rise: rise.t, set: set ? set.t : rise.t + 12 * HOUR };
  }
  /* First stretch with the sun more than 18° down and no moon, that is not over yet */
  function darkSky(now, lat, lon) {
    const f = (t) => (sunEl(t, lat, lon) < -18 && moonEl(t, lat, lon) < HORIZON ? 1 : -1);
    const list = changes(f, now - 14 * HOUR, now + 26 * HOUR, 10 * MIN);
    for (let i = 0; i < list.length; i++) {
      if (!list[i].up) continue;
      const end = list[i + 1] ? list[i + 1].t : null;
      if (end && end > now && end - list[i].t > 15 * MIN) return { start: list[i].t, end };
    }
    return null;
  }

  /* Radiation on a flat surface under a cloudless sky, in W/m² (Haurwitz) */
  function clearSky(el) {
    const s = sin(el);
    return s > 0 ? 1098 * s * Math.exp(-0.059 / s) : 0;
  }

  /* ---- time zones ---- */
  function parts(ms, tz) {
    const p = {};
    new Intl.DateTimeFormat("en-US", {
      timeZone: tz, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric",
    }).formatToParts(ms).forEach((x) => (p[x.type] = +x.value));
    return p;
  }
  function tzOffset(ms, tz) {
    const p = parts(ms, tz);
    return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(ms / 1000) * 1000;
  }
  const dayNumber = (ms, tz) => Math.floor((ms + tzOffset(ms, tz)) / DAY);
  /* A wall clock time as a timestamp */
  function wallTime(y, m, d, h, tz) {
    const local = Date.UTC(y, m - 1, d, h), guess = local - tzOffset(local, tz);
    return local - tzOffset(guess, tz);
  }

  /* Does this language write 10 PM or 22? Asked once per language. */
  const TWELVE = new Map();
  const twelve = (lang) => {
    if (!TWELVE.has(lang)) TWELVE.set(lang, new Date(2023, 0, 1, 22).toLocaleString(lang).includes("10"));
    return TWELVE.get(lang);
  };

  /* ---- eclipses ---- */
  /* Earth's shadow from the ground: where it is and how big, in moon radii */
  function shadow(ms, lat, lon) {
    const { m, s, mv, sv } = vectors(ms), k = m.km / (s.au * AU), a = look(ms, lat, lon, mv), b = look(ms, lat, lon, sv.map((c) => -c * k));
    const [x, y] = offset(a, b), r = Math.asin(MOON_R / a.km) / RAD;
    return { x: x / r, y: y / r };
  }
  function lunarEclipse(full) {
    if (Math.abs(moonGeo(centuries(full)).bet) > 1.6) return null;
    const sep = (t) => { const { mv, sv } = vectors(t); return angle(mv, sv.map((c) => -c)); };
    const max = lowest(sep, full - 3 * HOUR, full + 3 * HOUR), { m, s } = vectors(max);
    const par = Math.asin(EARTH / m.km) / RAD, r = Math.asin(MOON_R / m.km) / RAD, sr = 0.266564 / s.au;
    const umbra = 1.01 * par + 0.002443 - sr, pen = 1.01 * par + 0.002443 + sr, low = sep(max), mag = (umbra + r - low) / (2 * r);
    if (mag < 0.01) return null;
    const pass = (level) => (low >= level ? [null, null] : [root((t) => sep(t) - level, max - 5 * HOUR, max), root((t) => sep(t) - level, max, max + 5 * HOUR)]);
    const [p1, p4] = pass(pen + r), [u1, u4] = pass(umbra + r), [u2, u3] = pass(umbra - r);
    return { max, mag, p1, p4, u1, u4, u2, u3, umbra: umbra / r, pen: pen / r, low: (low / r) * (m.bet > 0 ? 1 : -1), sep: (t) => sep(t) / r };
  }
  /* Share of the sun covered: distance and moon size in sun radii */
  function cover(s, k) {
    if (s >= 1 + k) return 0;
    if (s <= Math.abs(k - 1)) return k >= 1 ? 1 : k * k;
    const a = Math.acos((s * s + 1 - k * k) / (2 * s)), b = Math.acos((s * s + k * k - 1) / (2 * s * k));
    return (a - Math.sin(2 * a) / 2 + k * k * (b - Math.sin(2 * b) / 2)) / Math.PI;
  }
  /* Moon in front of the sun from the ground, in sun radii */
  function bite(ms, lat, lon) {
    const { s, mv, sv } = vectors(ms), a = look(ms, lat, lon, sv), b = look(ms, lat, lon, mv), r = 0.266564 / s.au, [x, y] = offset(a, b);
    const k = Math.asin(MOON_R / b.km) / RAD / r, d = angle(a.n, b.n) / r;
    return { x: x / r, y: y / r, k, d, el: a.el, covered: cover(d, k) };
  }
  function solarEclipse(fresh, lat, lon) {
    if (Math.abs(moonGeo(centuries(fresh)).bet) > 1.7) return null;
    const gap = (t) => { const b = bite(t, lat, lon); return b.d - 1 - b.k; };
    const mid = lowest(gap, fresh - 4 * HOUR, fresh + 4 * HOUR);
    if (gap(mid) >= 0) return null;
    let start = root(gap, mid - 3 * HOUR, mid), end = root(gap, mid, mid + 3 * HOUR), max = null, best = 0;
    const seen = [];
    for (let t = start; t <= end; t += MIN) {
      const b = bite(t, lat, lon);
      if (b.el < HORIZON) continue;
      seen.push(t);
      if (b.covered > best) { best = b.covered; max = t; }
    }
    if (best < 0.01) return null;
    start = Math.max(start, seen[0]); end = Math.min(end, seen[seen.length - 1] + MIN);
    return { start, end, max, covered: best };
  }

  /* ---- meteor showers: solar longitude of the peak (J2000), rate, how fast it fades, radiant ----
     From the International Meteor Organization calendar for 2027, table 5 */
  const SHOWERS = [
    ["quadrantids", 283.15, 80, 2.2, 230, 49], ["lyrids", 32.32, 18, 0.25, 271, 34], ["eta_aquariids", 45.5, 50, 0.08, 338, -1],
    ["perseids", 140, 100, 0.3, 48, 58], ["orionids", 208, 20, 0.12, 95, 16], ["leonids", 235.27, 15, 0.4, 152, 22], ["geminids", 262.2, 150, 0.5, 112, 33],
  ];
  const sunLon = (ms) => { const T = centuries(ms); return mod(sunGeo(T).lam - 1.3969713 * T); };
  /* When the sun reaches a longitude, for the first time after `from` */
  function sunReaches(lam, from, f = sunLon) {
    let t = from + (mod(lam - f(from)) / 0.98565) * DAY;
    for (let i = 0; i < 6; i++) t += (wrap(lam - f(t)) / 0.98565) * DAY;
    return t;
  }
  function meteorNight(shower, peak, lat, lon) {
    const [, , zhr, fade, ra, dec] = shower, v = [cos(dec) * cos(ra) * 1e12, cos(dec) * sin(ra) * 1e12, sin(dec) * 1e12];
    /* Meteors per hour you can hope for: height of the radiant, distance from the peak, moonlight and twilight */
    const rate = (t) => {
      const s = sunEl(t, lat, lon);
      if (s > -9) return 0;
      const m = moon(t, lat, lon), glare = m.el > 0 ? m.lit ** 1.4 * clamp(0.35 + sin(m.el)) : 0;
      return zhr * 10 ** ((-fade * Math.abs(t - peak)) / DAY) * Math.max(0, sin(look(t, lat, lon, v).el)) * (1 - 0.75 * glare) * clamp((-s - 9) / 7);
    };
    let best = 0, max = peak;
    for (let t = Math.floor((peak - 1.5 * DAY) / HOUR) * HOUR; t < peak + 1.5 * DAY; t += 30 * MIN) { const r = rate(t); if (r > best) { best = r; max = t; } }
    if (best < 5) return null;
    const n = night(max, lat, lon);
    let start = max, end = max;
    while (max - start < 8 * HOUR && rate(start - 15 * MIN) > best * 0.72) start -= 15 * MIN;
    while (end - max < 8 * HOUR && rate(end + 15 * MIN) > best * 0.72) end += 15 * MIN;
    const m = moon(max, lat, lon);
    return { max, start, end: Math.max(end, start + 30 * MIN), best, lit: m.lit, up: m.el > 0, night: n, rate };
  }

  /* ------------------------------------------------------------------ */
  /* Finding the events                                                  */
  /* ------------------------------------------------------------------ */
  const EVENTS = ["lunar", "solar", "super", "blue", "black", "harvest", "shine", "meteor", "pair", "occ", "aurora", "iss", "season"];
  /* Which one wins when two fall together, how many days ahead it may be announced, and its color */
  const RANK = { solar: 13, lunar: 12, aurora: 11, occ: 10, iss: 9, super: 8, blue: 7, pair: 6, harvest: 5, meteor: 4, black: 3, season: 2, shine: 1 };
  const AHEAD = { shine: 1, iss: 0.5, aurora: 0 };

  function findEvents(a, b, lat, lon, tz, only = EVENTS) {
    const out = [], want = (id) => only.includes(id), add = (id, e) => { if (e.end >= a && e.start <= b) out.push({ id, uid: `${id}-${Math.round(e.t / HOUR)}`, ...e }); };
    const fulls = phases(a - 34 * DAY, b + 34 * DAY, 180), news = phases(a - 34 * DAY, b + 34 * DAY, 0), month = (t) => { const p = parts(t, tz); return p.year * 12 + p.month; };

    if (want("lunar")) for (const f of fulls) {
      if (f < a - DAY || f > b + DAY) continue;
      const e = lunarEclipse(f);
      if (!e) continue;
      const seen = [];
      for (let t = e.u1; t <= e.u4; t += 2 * MIN) if (moonEl(t, lat, lon) > HORIZON) seen.push(t);
      if (seen.length > 5) add("lunar", { ...e, t: e.max, start: seen[0], end: seen[seen.length - 1], total: e.mag >= 1 });
    }
    if (want("solar")) for (const n of news) {
      if (n < a - DAY || n > b + DAY) continue;
      const e = solarEclipse(n, lat, lon);
      if (e) add("solar", { ...e, t: e.max });
    }
    fulls.forEach((f, i) => {
      if (f < a - DAY || f > b + DAY) return;
      const km = moonGeo(centuries(f)).km, blue = i && month(f) === month(fulls[i - 1]);
      const near = want("super") && km < 360000, harvest = want("harvest") && isHarvest(f, lat);
      if (!near && !harvest && !(blue && want("blue"))) return;
      const m = moonNight(f, lat, lon);
      if (!m) return;
      const e = { t: f, start: m.rise, end: m.set, rise: m.rise, km, face: moon(m.rise + HOUR, lat, lon).face };
      if (near) add("super", { ...e, far: farthestFull(f) });
      if (blue && want("blue")) add("blue", { ...e, first: fulls[i - 1] });
      if (harvest) {
        const evenings = [];
        for (let d = -3; d <= 2; d++) { const q = moonNight(m.rise + d * DAY, lat, lon); if (q) evenings.push({ rise: q.rise, set: night(q.rise + 3 * HOUR, lat, lon).set, lit: moon(q.rise, lat, lon) }); }
        add("harvest", { ...e, evenings });
      }
    });
    if (want("black")) news.forEach((n, i) => {
      if (!i || month(n) !== month(news[i - 1])) return;
      const q = night(n, lat, lon);
      add("black", { t: n, start: q.dark || q.dusk || q.mid - 2 * HOUR, end: q.light || q.dawn || q.mid + 2 * HOUR });
    });
    if (want("shine")) for (const n of news) for (const side of [-1, 1]) {
      /* Two to four days from new moon, with a thin crescent up in twilight */
      let best = null;
      for (let d = 1; d <= 4 && !best; d++) {
        const q = night(n + side * d * DAY - (side < 0 ? DAY / 2 : 0), lat, lon), t = side > 0 ? q.dusk : q.dawn;
        if (!t || (t - n) * side < 1.2 * DAY) continue;
        const m = moon(t, lat, lon);
        if (m.el > 6 && m.lit < 0.16) best = { t, start: side > 0 ? t - 20 * MIN : t - 70 * MIN, end: side > 0 ? t + 70 * MIN : t + 20 * MIN, evening: side > 0, az: m.az, lit: m.lit, tilt: m.tilt, face: m.face };
      }
      if (best) add("shine", best);
    }
    if (want("meteor")) for (const s of SHOWERS) {
      for (let p = sunReaches(s[1], a - 3 * DAY); p <= b + 2 * DAY; p = sunReaches(s[1], p + 300 * DAY)) {
        const e = meteorNight(s, p, lat, lon);
        if (e) add("meteor", { ...e, t: e.max, shower: s[0], radiant: [s[4], s[5]] });
      }
    }
    if (want("season")) for (let q = 0; q < 4; q++) {
      /* With nutation, which shifts the moment by up to seven minutes */
      const lam = (x) => { const T = centuries(x); return mod(sunGeo(T).lam - 0.00478 * sin(125.04 - 1934.136 * T)); };
      for (let t = sunReaches(q * 90, a - 2 * DAY, lam); t <= b + DAY; t = sunReaches(q * 90, t + 300 * DAY, lam)) {
        const p = parts(t, tz), from = wallTime(p.year, p.month, p.day, 0, tz);
        add("season", { t, start: from, end: from + DAY - MIN, quarter: q, allDay: true });
      }
    }
    if (want("pair")) pairs(a, b, lat, lon).forEach((e) => add("pair", e));
    if (want("occ")) hidden(a, b, lat, lon).forEach((e) => add("occ", e));
    return out.sort((p, q) => p.start - q.start);
  }

  /* The full moon closest to the start of autumn */
  function isHarvest(f, lat) {
    const target = lat >= 0 ? 180 : 0, off = wrap(sunGeo(centuries(f)).lam - target);
    return Math.abs(off) <= 14.8 && Math.abs(off) <= Math.abs(wrap(sunGeo(centuries(f + (off < 0 ? 1 : -1) * 29.53 * DAY)).lam - target));
  }
  /* The most distant full moon within seven months */
  function farthestFull(f) {
    return phases(f - 210 * DAY, f + 210 * DAY, 180).map((t) => ({ t, km: moonGeo(centuries(t)).km })).sort((p, q) => q.km - p.km)[0];
  }

  /* ---- Wikipedia: page name and code of Wikipedia's own short address, https://w.wiki/code ---- */
  const WIKI = {
    lunar: { en: ["Lunar eclipse", "3kM8"], it: ["Eclissi lunare", "7tzJ"] },
    solar: { en: ["Solar eclipse", "3ikQ"], it: ["Eclissi solare", "3NSij"] },
    super: { en: ["Supermoon", "3NSZz"], it: ["Superluna", "3NSin"] },
    blue: { en: ["Blue moon", "3NSaQ"], it: ["Luna blu", "3NSio"] },
    black: { en: ["New moon", "AVdN"], it: ["Novilunio", "3NSit"] },
    harvest: { en: ["Harvest moon", "3NSaT"] },
    shine: { en: ["Earthlight", "3NSaX"], it: ["Luce cinerea", "3NSix"] },
    quadrantids: { en: ["Quadrantids", "3NSab"], it: ["Quadrantidi", "3NSi$"] },
    lyrids: { en: ["Lyrids", "3NSae"], it: ["Liridi", "3NSmu"] },
    eta_aquariids: { en: ["Eta Aquariids", "9x6M"], it: ["Eta Aquaridi", "3NSmx"] },
    perseids: { en: ["Perseids", "LQx"], it: ["Perseidi", "3K9jD"] },
    orionids: { en: ["Orionids", "3NSfR"], it: ["Orionidi", "3NSn2"] },
    leonids: { en: ["Leonids", "3NSfV"], it: ["Leonidi", "3NSn4"] },
    geminids: { en: ["Geminids", "AtSP"], it: ["Geminidi", "3NSn8"] },
    pair: { en: ["Conjunction", "8SCT"], it: ["Congiunzione", "3NSn9"] },
    occ: { en: ["Occultation", "3NSfc"], it: ["Occultazione", "3NSnB"] },
    aurora: { en: ["Aurora", "3ice"], it: ["Aurora polare", "CDUP"] },
    iss: { en: ["International Space Station", "tTY"], it: ["Stazione spaziale internazionale", "AUDG"] },
    season0: { en: ["March equinox", "76AY"], it: ["Equinozio", "3NSpy"] },
    season1: { en: ["June solstice", "439j"], it: ["Solstizio", "3NSp$"] },
    season2: { en: ["September equinox", "76AZ"], it: ["Equinozio", "3NSpy"] },
    season3: { en: ["December solstice", "6fve"], it: ["Solstizio", "3NSp$"] },
    "solar 2027-08-02": { en: ["Solar eclipse of August 2, 2027", "TYw7"], it: ["Eclissi solare del 2 agosto 2027", "3NSwa"] },
    "lunar 2028-01-12": { en: ["January 2028 lunar eclipse", "3NSqG"] },
    "solar 2028-01-26": { en: ["Solar eclipse of January 26, 2028", "3NSq3"], it: ["Eclissi solare del 26 gennaio 2028", "3NSwc"] },
    "lunar 2028-07-06": { en: ["July 2028 lunar eclipse", "3NStZ"] },
    "lunar 2028-12-31": { en: ["December 2028 lunar eclipse", "3NStd"] },
    "solar 2029-06-12": { en: ["Solar eclipse of June 12, 2029", "3NSq4"], it: ["Eclissi solare del 12 giugno 2029", "3NSwe"] },
    "lunar 2029-06-26": { en: ["June 2029 lunar eclipse", "3NStg"] },
    "lunar 2029-12-20": { en: ["December 2029 lunar eclipse", "3NStk"] },
    "solar 2030-06-01": { en: ["Solar eclipse of June 1, 2030", "3NSq7"], it: ["Eclissi solare del 1º giugno 2030", "3NSwi"] },
    "lunar 2030-06-15": { en: ["June 2030 lunar eclipse", "3NStm"] },
    "lunar 2032-10-18": { en: ["October 2032 lunar eclipse", "3NStn"] },
    "solar 2033-03-30": { en: ["Solar eclipse of March 30, 2033", "3NSqA"], it: ["Eclissi solare del 30 marzo 2033", "3NSwk"] },
    "lunar 2033-04-14": { en: ["April 2033 lunar eclipse", "3NStp"] },
    "solar 2034-03-20": { en: ["Solar eclipse of March 20, 2034", "3NSqD"], it: ["Eclissi solare del 20 marzo 2034", "3NSwm"] },
    "lunar 2034-09-28": { en: ["September 2034 lunar eclipse", "3NSts"] },
    "lunar 2035-08-19": { en: ["August 2035 lunar eclipse", "3NStu"] },
    "lunar 2036-02-11": { en: ["February 2036 lunar eclipse", "3NSty"] },
    "lunar 2036-08-07": { en: ["August 2036 lunar eclipse", "3NSwY"] },
    "solar 2036-08-21": { en: ["Solar eclipse of August 21, 2036", "3NSqF"], it: ["Eclissi solare del 21 agosto 2036", "3NSwo"] },
  };
  /* The page of an event. Eclipses have one for their exact date. Without a page in your language, the English one. */
  function wikiPage(e, lang) {
    const exact = WIKI[`${e.id} ${new Date(e.max || 0).toISOString().slice(0, 10)}`] || {}, any = WIKI[e.id === "meteor" ? e.shower : e.id === "season" ? `season${e.quarter}` : e.id] || {};
    const own = exact[lang] || any[lang], hit = own || exact.en || any.en;
    return hit ? { page: own ? hit[0] : `${hit[0]} (EN)`, short: `w.wiki/${hit[1]}`, url: `https://w.wiki/${hit[1]}` } : null;
  }

  /* Two planets less than a degree apart, when you can see both */
  function pairs(a, b, lat, lon) {
    const out = [], days = [];
    for (let t = a - 3 * DAY; t <= b + 3 * DAY; t += DAY) { const T = centuries(t); days.push(PLANETS.map((n) => planetGeo(n, T))); }
    const apart = (p, q) => angle([cos(p.bet) * cos(p.lam), cos(p.bet) * sin(p.lam), sin(p.bet)], [cos(q.bet) * cos(q.lam), cos(q.bet) * sin(q.lam), sin(q.bet)]);
    for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) for (let d = 1; d < days.length - 1; d++) {
      const s = [-1, 0, 1].map((k) => apart(days[d + k][i], days[d + k][j]));
      if (s[1] > 2 || s[1] > s[0] || s[1] >= s[2]) continue;
      const f = (t) => { const T = centuries(t); return apart(planetGeo(PLANETS[i], T), planetGeo(PLANETS[j], T)); };
      const t0 = a - 3 * DAY + d * DAY, t = lowest(f, t0 - DAY, t0 + DAY, 24);
      if (f(t) > 1) continue;
      const e = seenPair(PLANETS[i], PLANETS[j], t, lat, lon);
      if (e) out.push({ ...e, sep: f(e.t), apart: f });
    }
    return out;
  }
  function seenPair(p, q, t, lat, lon) {
    const at = (n, x) => { const T = centuries(x), g = planetGeo(n, T); return look(x, lat, lon, equator(g, g.au * AU, T)); };
    const ok = (x) => sunEl(x, lat, lon) < -4 && at(p, x).el > 2.5 && at(q, x).el > 2.5;
    let near = null;
    for (let d = 0; d <= 30 * HOUR && near === null; d += 10 * MIN) near = ok(t + d) ? t + d : ok(t - d) ? t - d : null;
    if (near === null) return null;
    let start = near, end = near;
    while (near - start < 12 * HOUR && ok(start - 5 * MIN)) start -= 5 * MIN;
    while (end - near < 12 * HOUR && ok(end + 5 * MIN)) end += 5 * MIN;
    /* A few minutes in bright twilight are not worth an announcement */
    if (end - start < 15 * MIN) return null;
    const mid = night(near, lat, lon).mid, evening = Math.abs(start - mid) > Math.abs(end - mid), best = evening ? Math.min(end, start + 20 * MIN) : Math.max(start, end - 20 * MIN);
    const A = at(p, best);
    return { t: best, start, end, evening, planets: [p, q], az: A.az };
  }

  /* The moon passing in front of a planet. Only Venus is bright enough for daylight. */
  function hidden(a, b, lat, lon) {
    const out = [];
    for (const n of PLANETS) {
      const gap = (t) => { const T = centuries(t); return wrap(moonGeo(T).lam - planetGeo(n, T).lam); };
      for (const c of changes(gap, a - DAY, b + DAY, DAY / 2)) {
        if (!c.up || Math.abs(gap(c.t)) > 5) continue;
        const T = centuries(c.t);
        if (Math.abs(moonGeo(T).bet - planetGeo(n, T).bet) > 1.6) continue;
        const rel = (t) => {
          const Q = centuries(t), m = moonGeo(Q), g = planetGeo(n, Q), A = look(t, lat, lon, equator(m, m.km, Q)), B = look(t, lat, lon, equator(g, g.au * AU, Q));
          const r = Math.asin(MOON_R / A.km) / RAD, [x, y] = offset(A, B);
          return { x: x / r, y: y / r, d: angle(A.n, B.n) / r, el: A.el };
        };
        const f = (t) => rel(t).d - 1, mid = lowest(f, c.t - 3.5 * HOUR, c.t + 3.5 * HOUR);
        if (f(mid) >= 0) continue;
        const start = root(f, mid - 2 * HOUR, mid), end = root(f, mid, mid + 2 * HOUR), clear = (t) => rel(t).el > 3 && (n === "venus" || sunEl(t, lat, lon) < -3);
        if (!clear(start) && !clear(end)) continue;
        const m = moon(mid, lat, lon);
        out.push({ t: start, start, end, planet: n, lit: m.lit, tilt: m.tilt, face: m.face, in: rel(start), out: rel(end), day: m.sun > -3 });
      }
    }
    return out;
  }

  /* ------------------------------------------------------------------ */
  /* Colors                                                              */
  /* ------------------------------------------------------------------ */
  const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const mix = (a, b, k) => { const A = hex(a), B = hex(b); return `#${A.map((v, i) => Math.round(lerp(v, B[i], clamp(k))).toString(16).padStart(2, "0")).join("")}`; };
  const rgba = (c, a) => `rgba(${hex(c)},${clamp(a).toFixed(3)})`;
  /* White or near-black, whichever reads better on a color */
  function inkOn(c) {
    const [r, g, b] = hex(c).map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    const l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    return 1.05 / (l + 0.05) >= (l + 0.05) / 0.06 ? "#ffffff" : "#14162b";
  }
  /* Any CSS color as hex. Unknown colors fall back. */
  function toHexColor(c, fallback) {
    if (/^#[0-9a-f]{6}$/i.test(c)) return c;
    const g = document.createElement("canvas").getContext("2d");
    g.fillStyle = fallback;
    g.fillStyle = Array.isArray(c) ? `rgb(${c.join(",")})` : c;
    return /^#/.test(g.fillStyle) ? g.fillStyle : fallback;
  }
  const COLORS = {
    lunar: "#b5472c", solar: "#ffd45e", super: "#f3e4ba", blue: "#3b78c9", black: "#04050f", harvest: "#eb9b45", shine: "#5b73b3",
    meteor: "#6456c4", pair: "#f79b6d", occ: "#a9d6f4", aurora: "#41d391", iss: "#ffd86b", season: "#86c98f",
  };
  /* Any icon Home Assistant knows can replace these, also from custom icon sets */
  const ICONS = {
    lunar: "mdi:moon-waning-gibbous", solar: "mdi:weather-sunny", super: "mdi:moon-full", blue: "mdi:circle-double", black: "mdi:moon-new", harvest: "mdi:barley", shine: "mdi:moon-waxing-crescent",
    meteor: "mdi:star-shooting", pair: "mdi:creation", occ: "mdi:telescope", aurora: "mdi:aurora", iss: "mdi:space-station", season: "mdi:sun-angle",
    moonrise: "mdi:weather-moonset-up", moonset: "mdi:weather-moonset-down", dark: "mdi:weather-night", highest: "mdi:arrow-collapse-up", elevation: "mdi:angle-acute", azimuth: "mdi:compass-outline",
    distance: "mdi:map-marker-distance", age: "mdi:calendar-clock", new: "mdi:moon-new", full: "mdi:moon-full", sunset: "mdi:weather-sunset-down", sunrise: "mdi:weather-sunset-up", clouds: "mdi:weather-partly-cloudy", wiki: "mdi:wikipedia",
  };
  const GROUND = "#10132e", N1 = "#0c1130", N2 = "#242c66", PLANET = { venus: "#fff4cf", mars: "#ff8a5a", jupiter: "#ffdfb0", saturn: "#f1d38f" };

  /* Sky color at the top and at the horizon, by sun height */
  const SKY = [[-18, "#070b1f", "#18214a"], [-10, "#121a42", "#3f4079"], [-4, "#2a3265", "#c0705a"], [0, "#374a80", "#f0a067"],
    [6, "#38639d", "#f4cd9c"], [15, "#2667a8", "#a6d2f1"], [90, "#1f5fa3", "#93ccf5"]];
  function skyColors(el) {
    let i = SKY.findIndex((k) => el < k[0]);
    if (i < 0) i = SKY.length - 1;
    const a = SKY[Math.max(0, i - 1)], b = SKY[i], k = a === b ? 0 : (el - a[0]) / (b[0] - a[0]);
    return { top: mix(a[1], b[1], k), low: mix(a[2], b[2], k) };
  }

  /* ------------------------------------------------------------------ */
  /* Drawing kit                                                         */
  /* Scenes are drawn in a space 340 wide and 226 high. On wider cards    */
  /* the background goes on to L and R, on taller ones up to T.           */
  /* ------------------------------------------------------------------ */
  const W = 340, H = 226, TAU = Math.PI * 2, PI = Math.PI;
  let L = 0, R = W, T = 0, FONT = "sans-serif", SMALL = 11;
  const ease = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
  const loop = (t, d) => (((t % d) + d) % d) / d;
  const ping = (t, d) => { const p = loop(t, d) * 2; return p < 1 ? p : 2 - p; };
  const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  const fillBg = (g, a, b) => { const q = g.createLinearGradient(0, T, 0, H); q.addColorStop(0, a); q.addColorStop(1, b); g.fillStyle = q; g.fillRect(L, T, R - L, H - T); };
  const disc = (g, x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); g.fill(); };
  const ring = (g, x, y, r, c, w = 1.5, d = []) => { g.strokeStyle = c; g.lineWidth = w; g.setLineDash(d); g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); g.stroke(); g.setLineDash([]); };
  const trace = (g, p) => { g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); };
  const line = (g, p, c, w = 1.5, d = []) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = "round"; g.lineJoin = "round"; g.setLineDash(d); trace(g, p); g.stroke(); g.setLineDash([]); };
  const glow = (g, x, y, r, c, a) => {
    if (r <= 0 || a <= 0) return;
    const q = g.createRadialGradient(x, y, 0, x, y, r);
    q.addColorStop(0, rgba(c, a)); q.addColorStop(0.35, rgba(c, a * 0.42)); q.addColorStop(1, rgba(c, 0));
    g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2);
  };
  /* Rounded box. Older tablets have no roundRect, there the corners stay square */
  const box = (g, x, y, w, h, r) => { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); g.fill(); };
  const setFont = (g, z, w) => { g.font = `${w || 400} ${Math.max(z, SMALL)}px ${FONT}`; };
  const txt = (g, s, x, y, z = 13, o = {}) => { setFont(g, z, o.w); g.textAlign = o.al || "left"; g.fillStyle = o.c || "#fff"; g.fillText(s, x, y); };
  const wide = (g, s, z, w) => { setFont(g, z, w); return g.measureText(s).width; };
  const stars = (g, t, n, al = 1, o = {}) => {
    const x0 = o.x ?? L, y0 = o.y ?? T, w = o.w ?? R - L, h = o.h ?? H - T;
    for (let i = 0; i < n; i++) {
      const s = i + (o.seed || 0) * 97, tw = 0.65 + 0.35 * Math.sin(t * (0.6 + rnd(s + 5) * 1.8) + i);
      g.globalAlpha = clamp(al * (0.25 + 0.75 * rnd(s + 9)) * tw);
      disc(g, x0 + rnd(s) * w, y0 + rnd(s + 3) * h, rnd(s + 7) > 0.88 ? 1.3 : 0.75, "#fff");
    }
    g.globalAlpha = 1;
  };
  const hills = (g, y, c, s = 1, a = 9) => {
    g.fillStyle = c; g.beginPath(); g.moveTo(L, H + 1);
    for (let x = L; x <= R + 5; x += 5) g.lineTo(x, y + a * Math.sin(x * 0.021 * s + s) + a * 0.5 * Math.sin(x * 0.053 + s * 2.3));
    g.lineTo(R + 5, H + 1); g.fill();
  };

  /* The moon's surface: seas, craters and the rays of Tycho, drawn once and kept in three sizes */
  let TEX = null;
  function surface(r) {
    if (!TEX) {
      const c = document.createElement("canvas"), g = c.getContext("2d"), Q = 160;
      c.width = c.height = 320;
      g.translate(Q, Q); g.beginPath(); g.arc(0, 0, Q, 0, TAU); g.clip();
      const q = g.createRadialGradient(-30, -40, 20, 0, 0, Q);
      q.addColorStop(0, "#fffaec"); q.addColorStop(0.75, "#efe6cd"); q.addColorStop(1, "#cfc4a6");
      g.fillStyle = q; g.fillRect(-Q, -Q, 320, 320);
      /* The real seas, north up: Procellarum, Imbrium, Serenitatis, Tranquillitatis, Crisium, Fecunditatis, Nectaris, Vaporum,
         Insularum, Nubium, Humorum, Frigoris. Soft ellipses on a layer of their own, so that they melt together.
         Made with gradients, because canvas blur does not work in Safari. */
      const seas = document.createElement("canvas"), q2 = seas.getContext("2d");
      seas.width = seas.height = 320; q2.translate(Q, Q);
      for (const [x, y, a, b, turn] of [[-92, -30, 30, 50, 0.2], [-84, 22, 26, 34, -0.3], [-104, -62, 18, 26, 0.5], [-42, -66, 43, 36, 0], [-14, -58, 22, 20, 0], [30, -54, 27, 23, 0.3], [56, -16, 33, 23, 0.35], [36, -8, 20, 15, 0], [76, -2, 20, 18, 0],
        [105, -46, 14, 18, 0.2], [88, 24, 17, 27, 0.2], [62, 34, 13, 13, 0], [4, -24, 14, 9, 0.2], [-48, 2, 28, 18, 0], [-24, 40, 28, 20, 0.2], [-46, 46, 22, 18, 0], [-76, 58, 15, 16, 0], [-32, -115, 40, 3, -0.1], [26, -113, 36, 3, 0.14]]) {
        q2.save(); q2.translate(x, y); q2.rotate(turn); q2.scale(a + 6, b + 6);
        const s = q2.createRadialGradient(0, 0, 0, 0, 0, 1);
        s.addColorStop(0, "rgba(146,139,127,1)"); s.addColorStop(0.7, "rgba(146,139,127,.92)"); s.addColorStop(0.87, "rgba(146,139,127,.4)"); s.addColorStop(1, "rgba(146,139,127,0)");
        q2.fillStyle = s; q2.fillRect(-1, -1, 2, 2); q2.restore();
      }
      g.globalAlpha = 0.6; g.drawImage(seas, -Q, -Q); g.globalAlpha = 1;
      /* Craters: mostly in the south, few in the seas */
      for (let i = 0; i < 90; i++) {
        const a = rnd(i + 400) * TAU, d = Math.sqrt(rnd(i + 500)) * 150, s = 1.5 + rnd(i + 600) ** 4 * 10, x = d * Math.cos(a), y = d * Math.sin(a);
        if (y < 55 && rnd(i + 700) < 0.72) continue;
        disc(g, x, y, s, "rgba(120,110,90,.17)");
        g.strokeStyle = "rgba(255,252,240,.4)"; g.lineWidth = 1.1; g.beginPath(); g.arc(x + 0.7, y + 0.7, s, 0.2, 2.6); g.stroke();
      }
      /* Tycho with its long rays, then Copernicus, Kepler and Aristarchus */
      const rays = (x, y, r, n, len, al) => {
        for (let i = 0; i < n; i++) {
          const a = (i / n) * TAU + rnd(i + x) * 0.5, l = len * (0.55 + 0.45 * rnd(i + 31 + y)), s = g.createLinearGradient(x, y, x + l * Math.cos(a), y + l * Math.sin(a));
          s.addColorStop(0, `rgba(255,253,244,${al})`); s.addColorStop(1, "rgba(255,253,244,0)"); g.strokeStyle = s; g.lineWidth = r * 0.42; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l * Math.cos(a), y + l * Math.sin(a)); g.stroke();
        }
        disc(g, x, y, r, "rgba(255,253,244,.8)"); disc(g, x, y, r * 0.5, "rgba(170,160,138,.45)");
      };
      rays(-14, 108, 7, 13, 118, 0.42); rays(-54, -14, 5, 9, 30, 0.5); rays(-98, -12, 3.2, 7, 18, 0.5); rays(-116, -46, 3, 5, 12, 0.5);
      const half = (s) => { const n = document.createElement("canvas"); n.width = n.height = s.width / 2; n.getContext("2d").drawImage(s, 0, 0, n.width, n.width); return n; };
      const a = half(c), b = half(half(a));
      TEX = [c, a, b];
    }
    return TEX[r > 40 ? 0 : r > 12 ? 1 : 2];
  }
  /* Moon with its phase, lit on the right before the tilt. dark: color of the unlit side, null for none */
  const paintMoon = (g, x, y, r, o = {}) => {
    const k = o.lit ?? 1, face = surface(r);
    g.save(); g.translate(x, y); g.rotate(((o.tilt || 0) * PI) / 180);
    if (o.dark !== null) disc(g, 0, 0, r, o.dark || "#262b52");
    if (o.shine) {
      g.save(); g.beginPath(); g.arc(0, 0, r, 0, TAU); g.clip(); g.rotate((((o.face || 0) - (o.tilt || 0)) * PI) / 180);
      g.globalAlpha = o.shine; g.drawImage(face, -r, -r, r * 2, r * 2); g.globalCompositeOperation = "multiply"; disc(g, 0, 0, r, "#7f9fd0"); g.restore();
    }
    g.beginPath(); g.arc(0, 0, r, -PI / 2, PI / 2);
    if (k < 0.995) g.ellipse(0, 0, r * Math.abs(1 - 2 * k), r, 0, PI / 2, k < 0.5 ? -PI / 2 : PI * 1.5, k < 0.5);
    else g.arc(0, 0, r, PI / 2, PI * 1.5);
    g.save(); g.clip(); g.rotate((((o.face || 0) - (o.tilt || 0)) * PI) / 180); g.drawImage(face, -r, -r, r * 2, r * 2);
    if (o.tint) { g.globalCompositeOperation = "multiply"; disc(g, 0, 0, r, o.tint); }
    g.restore(); g.restore();
  };
  const paintSun = (g, x, y, r, a = 1) => { glow(g, x, y, r * 3.4, "#ffdf8a", 0.75 * a); disc(g, x, y, r, "#ffd45e"); };
  const spark = (g, x, y, r, c, t = 0) => {
    glow(g, x, y, r * 5, c, 0.55);
    const k = 1 + 0.18 * Math.sin(t * 5);
    g.save(); g.translate(x, y);
    for (let i = 0; i < 4; i++) { g.rotate(PI / 2); g.fillStyle = rgba(c, 0.8); g.beginPath(); g.moveTo(-r * 0.28, 0); g.lineTo(0, -r * 3.4 * k); g.lineTo(r * 0.28, 0); g.fill(); }
    g.restore(); disc(g, x, y, r * 0.8, "#fff");
  };
  /* Moon with Earth's shadow over it. dx, dy: shadow center from the moon's center, U: shadow size, all in moon radii */
  const eclipsed = (g, x, y, r, dx, dy, U = 2.7, dim = 1, face = 0) => {
    const tot = ease((U + 0.15 - Math.hypot(dx, dy)) / 1 - 0.35);
    glow(g, x, y, r * 2.1, mix("#f6eccb", "#d2532a", tot), lerp(0.34, 0.42, tot) * dim);
    paintMoon(g, x, y, r, { face });
    g.save(); g.beginPath(); g.arc(x, y, r + 0.4, 0, TAU); g.clip();
    const cx = x + dx * r, cy = y + dy * r, q = g.createRadialGradient(cx, cy, r * (U - 1.2), cx, cy, r * (U + 0.12));
    q.addColorStop(0, rgba("#a3381a", lerp(0.94, 0.74, tot))); q.addColorStop(0.72, rgba("#7a2a18", lerp(0.95, 0.78, tot)));
    q.addColorStop(0.95, "rgba(42,20,32,.93)"); q.addColorStop(1, "rgba(42,20,32,0)");
    g.globalCompositeOperation = "multiply"; g.fillStyle = q; g.fillRect(x - r - 1, y - r - 1, r * 2 + 2, r * 2 + 2);
    if (tot > 0) { g.globalCompositeOperation = "screen"; disc(g, x, y, r, rgba("#7a2408", 0.5 * tot)); }
    g.restore();
    return tot;
  };
  /* A soft cloud, drawn once */
  let PUFF = null;
  const cloud = (g, x, y, w, a) => {
    if (a <= 0.01) return;
    if (!PUFF) {
      PUFF = document.createElement("canvas"); PUFF.width = 240; PUFF.height = 110;
      const q = PUFF.getContext("2d");
      for (const [cx, cy, r] of [[60, 66, 42], [98, 50, 48], [142, 52, 50], [182, 66, 42], [120, 74, 46], [84, 76, 34], [160, 78, 34]]) {
        const s = q.createRadialGradient(cx, cy, 0, cx, cy, r);
        s.addColorStop(0, "rgba(206,213,235,.62)"); s.addColorStop(0.55, "rgba(186,194,222,.32)"); s.addColorStop(1, "rgba(176,185,216,0)");
        q.fillStyle = s; q.fillRect(cx - r, cy - r, r * 2, r * 2);
      }
    }
    g.globalAlpha = clamp(a); g.drawImage(PUFF, x - w / 2, y - w * 0.23, w, w * 0.46); g.globalAlpha = 1;
  };

  /* Clouds drifting across a scene, by cloud cover in percent */
  const veil = (g, t, cover) => {
    if (cover === null || cover === undefined || cover <= 20) return;
    for (let i = 0; i < 9; i++) {
      const w = 130 + rnd(i + 30) * 120, far = R - L + w;
      cloud(g, L - w / 2 + ((rnd(i + 10) * far + t * (3 + rnd(i) * 4)) % far), T + 50 + rnd(i + 20) * 130, w, ((cover - 20) / 80) * 0.8);
    }
  };

  /* ------------------------------------------------------------------ */
  /* The space station                                                   */
  /* ------------------------------------------------------------------ */
  /* About 108 units wide, like the real one in meters. sun: where the light glints along the panels, 0 to 1 */
  function station(g, x, y, size, turn, t, glint) {
    const s = size / 108;
    g.save(); g.translate(x, y); g.rotate(turn); g.scale(s, s); g.transform(1, 0.1, -0.3, 0.86, 0, 0);
    const slab = (a, b, w, h, c) => { g.fillStyle = c; g.fillRect(a, b, w, h); };
    const shade = (a, b, w, h, up, c0 = "#f4f6fa", c1 = "#8d94a8") => {
      const q = up ? g.createLinearGradient(a, 0, a + w, 0) : g.createLinearGradient(0, b, 0, b + h);
      q.addColorStop(0, mix(c1, "#ffffff", 0.35)); q.addColorStop(0.35, c0); q.addColorStop(1, c1);
      g.fillStyle = q; box(g, a, b, w, h, Math.min(w, h) * 0.32);
    };
    const fine = size > 70, face = 0.84 + 0.16 * Math.cos(t * 0.25);
    /* Eight solar wings, two blankets each, turning slowly to follow the sun */
    const wing = (cx, dir, i) => {
      const len = 34, w = 5 * face, q = g.createLinearGradient(0, dir * 5, 0, dir * (5 + len));
      q.addColorStop(0, "#8c4d1e"); q.addColorStop(0.5, "#c9812f"); q.addColorStop(1, "#7a3f1c");
      for (const side of [-1, 1]) {
        const a = side < 0 ? cx - 0.6 - w : cx + 0.6, top = dir < 0 ? -5 - len : 5;
        g.fillStyle = q; g.fillRect(a, top, w, len);
        if (fine) {
          g.strokeStyle = "rgba(255,214,150,.45)"; g.lineWidth = 0.22; g.beginPath();
          for (let k = 1; k < 17; k++) { g.moveTo(a, top + k * 2); g.lineTo(a + w, top + k * 2); }
          g.moveTo(a + w / 2, top); g.lineTo(a + w / 2, top + len); g.stroke();
        }
        /* Light running along the panel */
        const p = clamp(1 - Math.abs(glint * 1.5 - 0.25 - (cx + 54) / 108 - (dir > 0 ? 0.08 : 0)) * 4.5);
        if (p > 0) { g.fillStyle = `rgba(255,240,205,${(p * 0.75).toFixed(3)})`; g.fillRect(a, top, w, len); }
        /* The newer, shorter panels in front */
        if (i % 2) slab(a + 0.3, dir < 0 ? -5 - len * 0.62 : 7, w - 0.6, len * 0.56, "rgba(36,42,92,.72)");
      }
      slab(cx - 0.35, dir < 0 ? -5 - len : 3, 0.7, len + 2, "#d9dde8");
    };
    [-48.5, -35, 35, 48.5].forEach((c, i) => { wing(c, -1, i); wing(c, 1, i); });
    /* Truss */
    slab(-54, -1.7, 108, 3.4, "#7f879c"); slab(-54, -1.7, 108, 1.1, "#dfe3ec");
    if (fine) {
      g.strokeStyle = "rgba(28,32,60,.55)"; g.lineWidth = 0.4; g.beginPath();
      for (let k = -54; k < 54; k += 4) { g.moveTo(k, -1.7); g.lineTo(k + 2, 1.7); g.lineTo(k + 4, -1.7); }
      g.stroke();
    }
    /* White radiators */
    for (const c of [-20.5, 13.5]) for (let k = 0; k < 3; k++) {
      slab(c + k * 2.5, 2.6, 2.1, 17, k % 2 ? "#e8ebf3" : "#ffffff");
      if (fine) { g.strokeStyle = "rgba(110,120,150,.5)"; g.lineWidth = 0.25; g.beginPath(); for (let j = 1; j < 7; j++) { g.moveTo(c + k * 2.5, 2.6 + j * 2.43); g.lineTo(c + k * 2.5 + 2.1, 2.6 + j * 2.43); } g.stroke(); }
    }
    for (const c of [-41.8, 41.8]) slab(c - 1.2, 2, 2.4, 11, "#eef0f6");
    /* Modules: Russian part at the back, labs in front */
    shade(-2.3, 3, 4.6, 8, true); shade(-2.1, 11.6, 4.2, 12, true, "#e6e3d6", "#8b8878"); shade(-2.5, 24, 5, 13, true, "#dcdccf", "#85857a");
    for (const d of [-1, 1]) { slab(d < 0 ? -13.5 : 3, 28.5, 10.5, 2.8, "#39467e"); if (fine) slab(d < 0 ? -13.5 : 3, 29.7, 10.5, 0.3, "#8fa0d8"); }
    shade(-2.6, -11.5, 5.2, 9.5, true); shade(-2.4, -20.5, 4.8, 8.4, true);
    shade(-10.2, -19.2, 7.6, 4.8, false); shade(2.6, -19.6, 11.8, 5.2, false); shade(8.2, -23.6, 4.2, 3.6, true);
    shade(2.7, 4.2, 6, 3.6, false); shade(-8.8, 4.2, 6, 3.6, false, "#e9e4da", "#8f897b");
    /* A docked capsule and the round window of the cupola */
    g.fillStyle = "#fbfbfd"; g.beginPath(); g.moveTo(-1.9, -21); g.lineTo(1.9, -21); g.lineTo(1.1, -25.6); g.lineTo(-1.1, -25.6); g.fill();
    disc(g, 0, 6.6, 1.1, "#7fd0ff");
    g.restore();
  }

  /* Earth from orbit: night side with city lights, thin blue air, and a sunrise coming along the edge */
  function orbitView(g, t, q) {
    fillBg(g, "#02030b", "#0a1030"); stars(g, t * 0.4, 90, 0.75, { seed: 4 });
    const cx = 170, r = 620, top = 168, cy = top + r, day = ease(q * 1.25 - 0.1), sx = lerp(R + 30, 262, day), a = Math.asin(clamp((sx - cx) / r, -0.6, 0.6)), sy = cy - r * Math.cos(a);
    glow(g, sx, sy, 210, "#5fb4ff", 0.35 + 0.35 * day);
    for (const [w, c, k] of [[16, "#2f7fe0", 0.12], [9, "#4fa8f5", 0.22], [4, "#9adcff", 0.5]]) ring(g, cx, cy, r + w / 2 - 1, rgba(c, k), w);
    const e = g.createRadialGradient(sx, sy + 40, 10, sx, sy + 40, 330);
    e.addColorStop(0, mix("#0c1c46", "#5a9ede", day * 0.75)); e.addColorStop(0.45, mix("#081030", "#17397a", day * 0.7)); e.addColorStop(1, "#050a20");
    disc(g, cx, cy, r, e);
    g.save(); g.beginPath(); g.arc(cx, cy, r - 1, 0, TAU); g.clip();
    /* Cities in clusters, thinner near the edge, drifting as the station moves */
    const span = 0.9, drift = t * 0.006;
    for (let i = 0; i < 260; i++) {
      const c = Math.floor(rnd(i + 900) * 13), u = rnd(c + 40) * span + (rnd(i + 60) + rnd(i + 61) - 1) * 0.055, v = rnd(c + 80) + (rnd(i + 62) + rnd(i + 63) - 1) * 0.16;
      const th = ((((u - drift) % span) + span) % span) - span / 2, d = 3 + clamp(v, 0.02, 1.2) ** 1.7 * 62, x = cx + (r - d) * Math.sin(th), y = cy - (r - d) * Math.cos(th);
      const lit = clamp(1 - (1 - Math.abs(x - sx) / 190) * day * 1.4);
      if (lit > 0.03) { g.globalAlpha = lit * (0.35 + 0.65 * rnd(i + 70)); disc(g, x, y, 0.45 + rnd(i + 71) * 0.75, i % 4 ? "#ffcf80" : "#fff1cf"); }
    }
    g.globalAlpha = 1;
    for (let i = 0; i < 9; i++) {
      const th = ((((rnd(i + 300) * span - drift * 1.2) % span) + span) % span) - span / 2, d = 9 + rnd(i + 310) * 46, x = cx + (r - d) * Math.sin(th), y = cy - (r - d) * Math.cos(th);
      g.save(); g.translate(x, y); g.rotate(th); g.scale(1, 0.2); cloud(g, 0, 0, 70 + rnd(i + 320) * 80, 0.16 + 0.4 * day); g.restore();
    }
    g.restore();
    glow(g, sx, sy, 46 * day, "#fff3cf", day); glow(g, sx, sy, 120 * day, "#ffd58a", 0.5 * day);
    if (day > 0.2) line(g, [[sx - 90 * day, sy], [sx + 90 * day, sy]], `rgba(255,240,205,${(0.4 * day).toFixed(2)})`, 1);
  }

  /* ------------------------------------------------------------------ */
  /* Scenes: for each event a diagram and an effect                      */
  /* Every scene gets (g, t, s) and returns the line under the title, or  */
  /* [line, title]. s.e is the event, s.live is true while it happens.    */
  /* ------------------------------------------------------------------ */
  const span = (s, from, to, seconds, t) => (s.live ? clamp((s.now - from) / (to - from)) : loop(t, seconds));
  const lunarStage = (e, m) => (m < e.u1 ? "before" : e.total && m >= e.u2 && m <= e.u3 ? "total" : m < e.max ? "in" : m <= e.u4 ? "out" : "after");
  const SCENES = {
    lunar: {
      diagram(g, t, s) {
        const e = s.e, a = e.u1 - 22 * MIN, b = e.u4 + 22 * MIN, m = lerp(a, b, span(s, a, b, 13, t)), flip = s.lat < 0 ? -1 : 1;
        fillBg(g, N1, "#171c47"); stars(g, t, 40, 0.6);
        /* The moon moves east, which is left when you look at it from the north */
        const cx = 170, U = e.umbra, P = e.pen, r = Math.min(15.4, 65 / P), cy = 124, off = e.low, X = (k) => { const d = Math.sqrt(Math.max(0, e.sep(k) ** 2 - off * off)); return cx - (k < e.max ? -d : d) * r * flip; };
        disc(g, cx, cy, r * P, "rgba(255,255,255,.055)"); disc(g, cx, cy, r * U, "rgba(150,52,26,.42)");
        ring(g, cx, cy, r * U, "#e0764a", 1.3); ring(g, cx, cy, r * P, "rgba(255,255,255,.28)", 1, [3, 4]);
        const y = cy - r * off * flip, x = X(m);
        line(g, [[X(a) + 12 * flip, y], [X(b) - 12 * flip, y]], "rgba(255,255,255,.35)", 1);
        eclipsed(g, x, y, r, (cx - x) / r, (cy - y) / r, U, 0.7);
        const x0 = 24, q = (k) => x0 + ((k - a) / (b - a)) * (W - 2 * x0);
        g.fillStyle = "rgba(255,255,255,.16)"; g.fillRect(x0, 200, W - 2 * x0, 5);
        g.fillStyle = "#8d5a63"; g.fillRect(q(e.u1), 200, q(e.u4) - q(e.u1), 5);
        if (e.total) { g.fillStyle = "#e0603a"; g.fillRect(q(e.u2), 200, q(e.u3) - q(e.u2), 5); }
        disc(g, q(m), 202.5, 5.5, "#fff"); txt(g, s.time(m), clamp(q(m), 34, W - 34), 194, 12.5, { al: "center", w: 500 });
        (e.total ? [e.u1, e.u2, e.u3, e.u4] : [e.u1, e.max, e.u4]).forEach((k) => txt(g, s.time(k), q(k), 219, 11, { al: "center" }));
        return s.v(`lunar_${lunarStage(e, m)}`, { start: s.time(e.u1), end: s.time(e.u4) });
      },
      effect(g, t, s) {
        const e = s.e, a = e.u1 - 30 * MIN, b = e.u4 + 30 * MIN, m = lerp(a, b, span(s, a, b, 16, t)), h = s.shadow(m), d = Math.hypot(h.x, h.y), tot = ease((e.umbra + 0.15 - d) / 1 - 0.35);
        fillBg(g, mix(N1, "#0a0714", tot), mix(N2, "#2a1226", tot)); stars(g, t, 90, lerp(0.35, 1.1, tot));
        eclipsed(g, 186, 143, 66, h.x, -h.y, e.umbra, 1, s.moon(m).face);
        const stage = lunarStage(e, m);
        return [s.v(`lunar_${stage}`, { start: s.time(e.u1), end: s.time(e.u4) }), stage === "total" ? s.v("lunar_blood") : null];
      },
    },
    solar: {
      diagram(g, t, s) {
        const e = s.e, pad = (e.end - e.start) * 0.17, a = e.start - pad, b = e.end + pad, m = lerp(a, b, span(s, a, b, 12, t)), X = (k) => 16 + ((k - a) / (b - a)) * 308;
        fillBg(g, "#235a96", "#6fb0e2");
        const top = Math.max(...e.curve.map((q) => q.clear), 1), Y = (v) => 204 - (v / top) * 104, P = [], Q = e.curve.map((q) => [X(q.t), Y(q.clear)]);
        e.curve.forEach((q) => q.t <= m && P.push([X(q.t), Y(q.clear * (1 - q.covered))]));
        const now = s.bite(m), last = [X(m), Y(clearSky(now.el) * (1 - now.covered))];
        P.push(last);
        g.fillStyle = "rgba(255,212,94,.55)"; g.beginPath(); g.moveTo(16, 204); P.forEach((q) => g.lineTo(...q)); g.lineTo(last[0], 204); g.fill();
        line(g, Q, "rgba(255,255,255,.8)", 1.4, [5, 4]); line(g, P, "#ffd45e", 2.4); line(g, [[16, 204], [324, 204]], "rgba(255,255,255,.8)", 1); disc(g, ...last, 5, "#fff");
        const r = 22, sx = 296, sy = 38;
        g.save(); g.beginPath(); g.arc(sx, sy, r, 0, TAU); g.clip(); disc(g, sx, sy, r, "#ffd45e"); disc(g, sx + now.x * r, sy - now.y * r, r * now.k, "#1d4c80"); g.restore();
        [e.start, e.max, e.end].forEach((k, i, l) => (i !== 1 || (X(k) - X(l[0]) > 44 && X(l[2]) - X(k) > 44)) && txt(g, s.time(k), clamp(X(k), 30, 310), 220, 11.5, { al: "center" }));
        return s.v("solar_during", { covered: Math.round(now.covered * 100) });
      },
      effect(g, t, s) {
        const e = s.e, pad = (e.end - e.start) * 0.08, a = e.start - pad, b = e.end + pad, m = lerp(a, b, span(s, a, b, 13, t)), q = s.bite(m), c = q.covered, sky = skyColors(q.el);
        const p = mix(sky.top, "#122546", c * 1.1), l = mix(sky.low, "#4c5f86", c);
        fillBg(g, p, l);
        const x = 176, y = 140, r = 50;
        glow(g, x, y, r * lerp(3.2, 2.2, c), "#ffe6a0", lerp(0.85, 0.55, c)); disc(g, x, y, r, "#ffd45e");
        g.save(); g.beginPath(); g.arc(x, y, r + 0.6, 0, TAU); g.clip(); disc(g, x + q.x * r, y - q.y * r, r * q.k, mix(p, l, 0.42)); g.restore();
        hills(g, 212, mix("#1f5a4a", "#0c1c2c", c), 1, 6);
        return c > 0.004 ? s.v("solar_during", { covered: Math.round(c * 100) }) : s.v(m < e.max ? "solar_before" : "solar_after");
      },
    },
    super: {
      diagram(g, t, s) {
        fillBg(g, N1, N2); stars(g, t, 46, 0.6);
        const x = 170, y = 136, b = 66, a = (b * s.e.km) / s.e.far.km, k = ease(ping(t, 7) * 1.4 - 0.2);
        glow(g, x + 20, y, 120, "#f6eccb", 0.25);
        g.save(); g.beginPath(); g.rect(L, T, x - L, H - T); g.clip(); paintMoon(g, x, y, a, { tint: "#c9cbe0" }); g.restore();
        g.save(); g.beginPath(); g.rect(x, T, R - x, H - T); g.clip(); paintMoon(g, x, y, lerp(a, b, k)); g.restore();
        line(g, [[x, y - 70], [x, y + 74]], "#fff", 1.3, [3, 4]);
        txt(g, s.km(s.e.far.km), x - 76, y + 4, 12.5, { al: "right" }); txt(g, s.km(s.e.km), x + 76, y + 4, 12.5, { w: 500 });
        txt(g, s.day(s.e.far.t, { month: "short", year: "numeric" }), x - 14, 219, 12, { al: "right" }); txt(g, s.day(s.e.t), x + 14, 219, 12);
        return s.v("super_a", { percent: Math.round((s.e.far.km / s.e.km - 1) * 100) });
      },
      effect(g, t, s) {
        const k = ease(ping(t, 14) * 1.25 - 0.1);
        fillBg(g, mix("#1a1d4a", "#10153c", k), mix("#a5566a", "#3a4390", k)); stars(g, t, 50, 0.2 + 0.6 * k);
        const y = lerp(228, 134, k);
        glow(g, 206, y, 190, mix("#ff9c56", "#f8efd2", k), 0.5); paintMoon(g, 206, y, 80, { tint: mix("#ffa45c", "#ffffff", k), face: s.e.face });
        hills(g, 188, "#1b1d45", 1, 10); hills(g, 204, "#0d0f2a", 1.7, 8);
        return s.v("super_b");
      },
    },
    blue: {
      diagram(g, t, s) {
        fillBg(g, "#101a48", "#22397c");
        const d = s.month, rows = Math.ceil((d.first + d.days) / 7), gap = rows > 5 ? 26 : 29;
        for (let i = 1; i <= d.days; i++) {
          const c = i - 1 + d.first, x = 43 + (c % 7) * 42.4, y = 78 + Math.floor(c / 7) * gap, two = i === d.b, on = two || i === d.a, age = d.ages[i - 1];
          if (on) glow(g, x, y, 26, two ? "#6fb7ff" : "#f6eccb", 0.6);
          paintMoon(g, x, y, on ? 11 : 8, { lit: on ? 1 : (1 - cos(age)) / 2, tilt: (age > 180) !== (s.lat < 0) ? 180 : 0, dark: "#1a2658" });
          if (two) { const q = loop(t, 2.6); ring(g, x, y, 13 + q * 11, rgba("#8fd0ff", 1 - q), 2); ring(g, x, y, 13.5, "#8fd0ff", 2); }
          if (on) txt(g, i, x + 16, y + 4, 12, { w: 500 });
        }
        return s.v("blue_a");
      },
      effect(g, t, s) {
        fillBg(g, "#071233", "#17448c"); stars(g, t, 70, 0.8);
        const x = 176, y = 142;
        glow(g, x, y, 150, "#59a9ff", 0.55);
        for (let i = 0; i < 4; i++) { const q = loop(t + i * 1.5, 6); ring(g, x, y, 54 + q * 92, rgba("#9cd2ff", 0.55 * (1 - q) ** 1.4), 2); }
        paintMoon(g, x, y, 54, { tint: "#b9dcff", face: s.e.face });
        return s.v("blue_b");
      },
    },
    black: {
      diagram(g, t, s) {
        fillBg(g, N1, "#171c47"); stars(g, t, 40, 0.5);
        const cx = 196, cy = 138, r = 60, p = loop(t, 14), k = p < 0.8 ? ease(p / 0.8) : 1, a = lerp(PI * 3, PI, k);
        for (let i = 0; i < 6; i++) { const y = 90 + i * 19; line(g, [[L, y], [78, y]], "rgba(255,212,94,.4)", 1.2); disc(g, lerp(L, 78, loop(t * 0.8 + i * 0.17, 1)), y, 2, "#ffd45e"); }
        glow(g, L - 6, 138, 96 - L * 0.4, "#ffd45e", 0.8); ring(g, cx, cy, r, "rgba(255,255,255,.35)", 1.2, [3, 4]);
        const half = (x, y, z, c, d) => { disc(g, x, y, z, d); g.fillStyle = c; g.beginPath(); g.arc(x, y, z, PI / 2, PI * 1.5); g.fill(); };
        half(cx, cy, 17, "#5fa8e8", "#1b2f5e");
        const mx = cx + r * Math.cos(a), my = cy + r * Math.sin(a);
        half(mx, my, 9, "#f4edd6", "#343a66");
        if (k >= 1) ring(g, mx, my, 14, "#fff", 1.4);
        txt(g, s.v("label_earth"), cx, cy + 34, 12, { al: "center" }); txt(g, s.v("label_sun"), L + 14, 218, 12);
        return s.v(k >= 1 ? "black_a2" : "black_a1");
      },
      effect(g, t, s) {
        fillBg(g, "#04050f", "#0e1230");
        const far = Math.max(1, (R - L) / W);
        g.save(); g.translate(170, 150); g.rotate(-0.5 + Math.sin(t * 0.03) * 0.08);
        for (let i = 0; i < 11; i++) glow(g, (-275 + i * 55) * far, Math.sin(i * 1.7) * 14, 74 * far, i % 2 ? "#8b7fd0" : "#6f8fd6", 0.2);
        for (let i = 0; i < 330 * far; i++) {
          const x = (rnd(i) - 0.5) * 600 * far, b = rnd(i + 40) < 0.55, y = b ? (rnd(i + 80) + rnd(i + 90) - 1) * 46 : (rnd(i + 80) - 0.5) * 420 * far;
          g.globalAlpha = (0.3 + 0.7 * rnd(i + 20)) * (0.7 + 0.3 * Math.sin(t * 1.4 + i)); disc(g, x, y, rnd(i + 60) > 0.93 ? 1.3 : 0.7, "#fff");
        }
        g.restore(); g.globalAlpha = 1;
        disc(g, 186, 142, 46, "#04050f"); ring(g, 186, 142, 46, "rgba(190,205,255,.5)", 1.2);
        return s.v("black_b");
      },
    },
    harvest: {
      diagram(g, t, s) {
        fillBg(g, "#3a2550", "#c56a4a");
        const D = s.e.evenings, n = D.length, mins = (k) => s.minutes(k), all = D.flatMap((q) => [mins(q.rise), mins(q.set)]), lo = Math.min(...all), hi = Math.max(...all);
        const gap = 250 / Math.max(1, n - 1), X = (i) => 46 + i * gap, Y = (m) => 88 + ((m - lo) / Math.max(30, hi - lo)) * 100, i0 = Math.min(n - 1, Math.floor(loop(t, 9) * n));
        line(g, D.map((q, i) => [X(i), Y(mins(q.set))]), "rgba(255,212,94,.9)", 1.5, [5, 4]);
        const right = Y(mins(D[n - 1].set)) - 8;
        txt(g, s.v("label_sunset"), 326, right < 70 ? right + 20 : right, 12, { al: "right", c: "#ffe29a" });
        line(g, D.map((q, i) => [X(i), Y(mins(q.rise))]), "rgba(255,255,255,.35)", 1.2);
        D.forEach((q, i) => {
          const on = i === i0, y = Y(mins(q.rise));
          if (on) glow(g, X(i), y, 32, "#ffd08a", 0.7);
          paintMoon(g, X(i), y, on ? 13 : 9, { tint: "#ffcf8f", lit: q.lit.lit, tilt: q.lit.tilt, dark: "#5a3350" });
          txt(g, s.day(q.rise, { day: "numeric" }), X(i), 219, 11.5, { al: "center", w: on ? 500 : 400 });
        });
        return s.v("harvest_a", { day: s.day(D[i0].rise), rise: s.time(D[i0].rise) });
      },
      effect(g, t, s) {
        fillBg(g, "#2b1c47", "#e08646"); glow(g, 196, 142, 170, "#ffb54d", 0.65); paintMoon(g, 196, 142, 60, { tint: "#ffc066", face: s.e.face }); hills(g, 196, "#5a2f33", 1, 5);
        for (let l = 0; l < 2; l++) {
          const step = l ? 7.8 : 9.4;
          for (let i = Math.floor(L / step); i < R / step + 1; i++) {
            const x = (i + rnd(i + l * 50 + 300) * 0.7) * step - 6, h = (l ? 40 : 54) + rnd(i + 309) * 18, w = Math.sin(t * 1.2 + x * 0.025 + l) * 5 + 3, c = l ? "#2a1426" : "#4a2430", by = H + 4, tx = x + w, ty = by - h;
            g.strokeStyle = c; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, by); g.quadraticCurveTo(x, by - h * 0.6, tx, ty); g.stroke();
            g.fillStyle = c; g.beginPath();
            for (let k = 0; k < 5; k++) for (const e of [-1, 1]) { const ex = tx - w * 0.06 * k + e * 1.8, ey = ty + k * 4.2; g.moveTo(ex, ey); g.ellipse(ex, ey, 1.7, 3.8, e * 0.5 + w * 0.03, 0, TAU); }
            g.fill();
          }
        }
        return s.v("harvest_b");
      },
    },
    shine: {
      diagram(g, t, s) {
        fillBg(g, N1, "#171c47"); stars(g, t, 36, 0.5);
        const S = [L + 8, 152], e = [262, 158], m = [150, 94], go = (a, b, q, c) => disc(g, lerp(a[0], b[0], q), lerp(a[1], b[1], q), 2.6, c), back = [[m[0] + 4, m[1] + 12], [e[0] - 14, e[1] + 14]];
        glow(g, ...S, 100, "#ffd45e", 0.8); line(g, [S, e], "rgba(255,212,94,.45)", 1.4); line(g, [e, m], "rgba(120,190,255,.5)", 1.4); line(g, back, "rgba(255,255,255,.3)", 1.4, [3, 4]);
        for (let i = 0; i < 3; i++) { const q = loop(t + i, 3); go(S, e, q, "#ffd45e"); go(e, m, q, "#8fd0ff"); go(...back, q, "#fff"); }
        disc(g, ...e, 27, "#1b2f5e");
        g.save(); g.beginPath(); g.arc(...e, 27, 0, TAU); g.clip(); disc(g, e[0] - 9, e[1], 27, "#4f9be0"); disc(g, e[0] - 16, e[1] - 8, 9, "#79c08a"); disc(g, e[0] - 6, e[1] + 13, 7, "#79c08a"); g.restore();
        paintMoon(g, ...m, 17, { lit: 0.1, tilt: 180, shine: 0.5 });
        txt(g, s.v("label_sun"), L + 16, 218, 12); txt(g, s.v("label_earth"), e[0], 204, 12, { al: "center" }); txt(g, s.v("label_moon"), m[0] - 24, m[1] + 4, 12, { al: "right" });
        return s.v("shine_a");
      },
      effect(g, t, s) {
        const k = 0.12 + 0.42 * ease(ping(t, 8));
        fillBg(g, "#131a4e", "#c97a6a"); stars(g, t, 40, 0.5, { h: 120 - T }); glow(g, 186, 138, 120, "#cfe0ff", 0.22);
        paintMoon(g, 186, 138, 58, { lit: Math.max(0.03, s.e.lit), tilt: s.e.tilt, face: s.e.face, dark: "#232a63", shine: k }); hills(g, 208, "#141433", 1.3, 7);
        return s.v(s.e.evening ? "shine_evening" : "shine_morning");
      },
    },
    meteor: {
      diagram(g, t, s) {
        fillBg(g, N1, N2); stars(g, t, 60, 0.6, { h: 160 - T });
        const cx = 206, cy = 100;
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * TAU + 0.2, c = Math.cos(a), d = Math.sin(a) * 0.72;
          line(g, [[cx + c * 18, cy + d * 18], [cx + c * 92, cy + d * 92]], "rgba(255,255,255,.16)", 1);
          const q = loop(t * 0.7 + rnd(i) * 3, 2.2) * 1.8;
          if (q < 1) { const r = lerp(20, 92, q), b = Math.max(18, r - 26); line(g, [[cx + c * b, cy + d * b], [cx + c * r, cy + d * r]], `rgba(255,255,255,${(1 - q).toFixed(2)})`, 2); }
        }
        ring(g, cx, cy, 9, "#ffd86b", 2);
        /* Meteors per hour through the night */
        const B = s.e.hours, n = B.length, top = Math.max(...B.map((q) => q.rate), 1), w = 308 / n;
        g.fillStyle = "rgba(12,17,48,.75)"; g.fillRect(L, 168, R - L, H - 168);
        const skip = Math.ceil(26 / w);
        B.forEach((q, i) => {
          const h = Math.max(1, (q.rate / top) * 32), x = 16 + i * w;
          g.fillStyle = q.t >= s.e.start - 20 * MIN && q.t <= s.e.end ? "#ffd86b" : "rgba(255,255,255,.5)"; g.fillRect(x + w * 0.12, 206 - h, w * 0.76, h);
          if (i % skip === 0) txt(g, s.hour(q.t), x + w / 2, 220, 11, { al: "center" });
        });
        return s.v("meteor_a");
      },
      effect(g, t, s) {
        fillBg(g, "#080c26", "#2a3578"); stars(g, t, 110, 0.9);
        const n = Math.round(3 + 5 * clamp(s.e.best / 80));
        for (let i = 0; i < n; i++) {
          const d = 2.6 + rnd(i + 70) * 2.6, c = Math.floor((t + i * 1.1) / d), q = loop(t + i * 1.1, d) * 3.2;
          if (q > 1) continue;
          const k = c * 13 + i * 7, x = L + 80 + rnd(k) * (R - L - 40), y = T - 10 + rnd(k + 1) * 90, len = 60 + rnd(k + 2) * 70, dx = -0.86, dy = 0.5, x1 = x + dx * len * 2 * q, y1 = y + dy * len * 2 * q, a = Math.sin(q * PI);
          const f = g.createLinearGradient(x1, y1, x1 - dx * len, y1 - dy * len);
          f.addColorStop(0, `rgba(255,255,255,${a.toFixed(3)})`); f.addColorStop(0.3, `rgba(170,215,255,${(a * 0.6).toFixed(3)})`); f.addColorStop(1, "rgba(170,215,255,0)");
          g.strokeStyle = f; g.lineWidth = 2.4; g.lineCap = "round"; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 - dx * len, y1 - dy * len); g.stroke(); glow(g, x1, y1, 12, "#dff0ff", a * 0.9);
        }
        hills(g, 196, "#10143a", 1.2, 10); hills(g, 210, "#080a20", 2, 6);
        return s.v("meteor_b");
      },
    },
    pair: {
      diagram(g, t, s) {
        fillBg(g, N1, "#171c47");
        const x = 222, y = 136, r = 78, path = s.e.path, f = ease(ping(t, 12)) * (path.length - 1), i = Math.min(path.length - 2, Math.floor(f)), k = f - i, dx = lerp(path[i].x, path[i + 1].x, k), dy = lerp(path[i].y, path[i + 1].y, k);
        /* Two degrees across, a little more than strong binoculars */
        const z = r / 0.95;
        g.save(); g.beginPath(); g.arc(x, y, r, 0, TAU); g.clip(); fillBg(g, "#1b2360", "#3a4694"); stars(g, t, 50, 0.6, { x: x - r, y: y - r, w: r * 2, h: r * 2, seed: 3 });
        ring(g, x, y, z * 0.26, "rgba(255,255,255,.55)", 1.2, [3, 4]);
        const [p, q] = s.e.planets, A = [x - (dx * z) / 2, y + (dy * z) / 2], B = [x + (dx * z) / 2, y - (dy * z) / 2];
        const spot = (n, [a, b]) => (n === "venus" || n === "jupiter" ? spark(g, a, b, n === "venus" ? 3.6 : 3, PLANET[n], t) : (glow(g, a, b, 14, PLANET[n], 0.6), disc(g, a, b, 3, PLANET[n])));
        spot(q, B); spot(p, A); g.restore();
        ring(g, x, y, r, "rgba(255,255,255,.7)", 2.5);
        const day = lerp(path[i].t, path[i + 1].t, k);
        txt(g, s.day(day), 16, 100, 15, { w: 500 }); txt(g, s.v("pair_a", { separation: s.num(Math.hypot(dx, dy), 1) }), 16, 119, 12.5);
        txt(g, s.v("label_dashed"), 16, 200, 11.5); txt(g, s.v("label_moon_size"), 16, 215, 11.5);
        return s.v(s.e.evening ? "pair_evening" : "pair_morning");
      },
      effect(g, t, s) {
        const [p, q] = s.e.planets, c = s.e.path.mid, z = clamp(34 / Math.max(0.3, Math.hypot(c.x, c.y)), 30, 90), big = (n) => ({ venus: 5.4, jupiter: 4.4, mars: 3, saturn: 3 })[n];
        fillBg(g, "#1a2158", s.e.evening ? "#f0945c" : "#e88f86"); stars(g, t, 26, 0.35, { h: 100 - T });
        const x = 198, y = 128 + Math.sin(t * 0.25) * 3, a = [x - (c.x * z) / 2, y + (c.y * z) / 2], b = [x + (c.x * z) / 2, y - (c.y * z) / 2];
        spark(g, ...a, big(p), PLANET[p], t); spark(g, ...b, big(q), PLANET[q], t + 1);
        hills(g, 196, "#3a2450", 1.1, 8); hills(g, 210, "#1a1230", 1.8, 6);
        return s.v(s.e.evening ? "pair_evening" : "pair_morning");
      },
    },
    occ: {
      diagram(g, t, s) {
        const day = s.e.day;
        fillBg(g, day ? "#2b6fb4" : N1, day ? "#9fd0f2" : N2);
        if (!day) stars(g, t, 40, 0.6);
        const x = 170, y = 140, r = 52, { in: a, out: b } = s.e, P = (k) => [x + lerp(a.x, b.x, k) * r, y - lerp(a.y, b.y, k) * r], far = 1.15 / Math.max(0.6, Math.hypot(a.x - b.x, a.y - b.y));
        const k = s.live ? clamp((s.now - s.e.start) / (s.e.end - s.e.start), -far, 1 + far) : lerp(-far, 1 + far, loop(t, 9)), gone = k > 0 && k < 1;
        if (day) disc(g, x, y, r, "rgba(255,255,255,.13)");
        paintMoon(g, x, y, r, { lit: Math.max(0.045, s.e.lit), tilt: s.e.tilt, face: s.e.face, dark: day ? null : "#262b52" }); ring(g, x, y, r, "rgba(255,255,255,.75)", 1.2);
        line(g, [P(-far), P(0)], "#fff", 1.3); line(g, [P(0), P(1)], "rgba(255,255,255,.6)", 1.3, [3, 5]); line(g, [P(1), P(1 + far)], "#fff", 1.3);
        disc(g, ...P(0), 2.6, "#fff"); disc(g, ...P(1), 2.6, "#fff");
        if (!gone) spark(g, ...P(k), 3.6, PLANET[s.e.planet], t);
        for (const [p, m] of [[P(0), s.e.start], [P(1), s.e.end]]) {
          /* On the side of the line that is free */
          const left = p[0] < x, rises = (P(1)[1] - P(0)[1]) * (P(1)[0] - P(0)[0]) < 0;
          txt(g, s.time(m), p[0] + (left ? -10 : 10), p[1] + (left === rises ? -8 : 16), 13, { al: left ? "right" : "left", w: 500 });
        }
        return s.v(gone ? "occ_hidden" : k <= 0 ? "occ_before" : "occ_after");
      },
      effect(g, t, s) {
        const day = s.e.day;
        fillBg(g, day ? "#3f86c9" : "#0a0f30", day ? "#ffd9ae" : "#343f86");
        if (!day) stars(g, t, 60, 0.7);
        const x = 206, y = 144, r = 60, p = s.live ? clamp((s.now - s.e.start) / (s.e.end - s.e.start)) * 0.26 + 0.36 : loop(t, 8), { in: a, out: b } = s.e, n = Math.max(0.4, Math.hypot(b.x - a.x, b.y - a.y)), dx = (b.x - a.x) / n, dy = (b.y - a.y) / n;
        const at = (q, far) => [x + (q.x + dx * far) * r, y - (q.y + dy * far) * r], c = PLANET[s.e.planet];
        if (day) disc(g, x, y, r, "rgba(255,255,255,.12)");
        glow(g, x, y, 110, "#ffffff", 0.2); paintMoon(g, x, y, r, { lit: Math.max(0.05, s.e.lit), tilt: s.e.tilt, face: s.e.face, dark: day ? null : "#262b52" });
        const back = p > 0.62;
        if (p < 0.36) { const q = p / 0.36; spark(g, ...at(a, -1.3 * (1 - q)), q > 0.92 ? (4.6 * (1 - q)) / 0.08 : 4.6, c, t); }
        else if (back) { const q = (p - 0.62) / 0.38, f = q < 0.12 ? 1 + 2.6 * (1 - q / 0.12) : 1, o = at(b, q * 0.9); glow(g, ...o, 16 * f, "#ffffff", 0.75); spark(g, ...o, 4.2, c, t); }
        return s.v(p < 0.36 ? "occ_before" : back ? "occ_after" : "occ_hidden");
      },
    },
    aurora: {
      diagram(g, t, s) {
        fillBg(g, "#071a2c", "#0f3a46"); stars(g, t, 40, 0.4);
        /* One bar per step of the scale, lit up to the level now */
        const e = s.e, n = 10, k = ease(loop(t, 7) * 4), now = e.level / e.max, need = clamp(e.needed / e.max), Y = (v) => 200 - v * 112;
        for (let i = 0; i < n; i++) {
          const v = (i + 1) / n, on = v <= now + 0.05, h = 112 * v * (on ? k : 1), c = v >= need ? "#5cf0a0" : "#3f9f96", x = 24 + i * 29.6;
          if (on && v >= need) glow(g, x + 12, 200 - h + 8, 34, "#5cf0a0", 0.4 * k);
          g.fillStyle = on ? c : "rgba(255,255,255,.13)"; g.fillRect(x, 200 - h, 23, h);
          txt(g, s.num((e.max / n) * (i + (e.max === 9 ? 0 : 1)) * (e.max === 9 ? 10 / 9 : 1)), x + 11.5, 216, 11, { al: "center" });
        }
        line(g, [[16, Y(need)], [W - 16, Y(need)]], "rgba(255,255,255,.85)", 1.3, [5, 4]); txt(g, s.v("label_needed"), 18, Y(need) - 6, 12, { w: 500 });
        return s.v("aurora_a");
      },
      effect(g, t, s) {
        fillBg(g, "#050a20", "#0e2d42"); stars(g, t, 80, 0.7);
        g.globalCompositeOperation = "lighter";
        for (const [y0, c, al, k] of [[104, "#3df58f", 1, 0], [90, "#2fd6b0", 0.7, 2.4], [74, "#a45cf0", 0.62, 4.4]]) {
          for (let x = L - 6; x < R + 6; x += 4) {
            const u = x * 0.018 + k, y = y0 + 22 * Math.sin(u + t * 0.32) + 12 * Math.sin(u * 2.3 - t * 0.45), h = 66 + 30 * Math.sin(u * 1.7 + t * 0.5) + 14 * Math.sin(x * 0.21 + t * 1.3), a = al * (0.2 + 0.17 * Math.sin(x * 0.11 + t * 0.8 + k) + 0.1 * Math.sin(x * 0.37 - t));
            if (a <= 0) continue;
            const q = g.createLinearGradient(0, y - h, 0, y + 20);
            q.addColorStop(0, rgba(c, 0)); q.addColorStop(0.72, rgba(c, a)); q.addColorStop(1, rgba(c, 0)); g.fillStyle = q; g.fillRect(x, y - h, 4.6, h + 20);
          }
        }
        g.globalCompositeOperation = "source-over"; hills(g, 190, "#0a1826", 1, 9); hills(g, 207, "#050c16", 1.9, 7);
        return s.v("aurora_b", { direction: s.dir(s.lat < 0 ? 180 : 0) });
      },
    },
    iss: {
      diagram(g, t, s) {
        fillBg(g, N1, "#171c47");
        const x = 232, y = 137, r = 74, e = s.e, p = s.live ? clamp((s.now - e.start) / (e.end - e.start)) : loop(t, 10);
        disc(g, x, y, r, "#232c6c"); g.save(); g.beginPath(); g.arc(x, y, r, 0, TAU); g.clip(); stars(g, t, 50, 0.6, { x: x - r, y: y - r, w: r * 2, h: r * 2, seed: 5 }); g.restore();
        [1, 0.66, 0.33].forEach((k) => ring(g, x, y, r * k, "rgba(255,255,255,.3)", 1, k < 1 ? [2, 4] : []));
        /* The sky from below: north up, east on the left */
        const c = s.points; [[c[0], 0, -r - 5], [c[4], 0, r + 12], [c[2], -r - 11, 4], [c[6], r + 11, 4]].forEach(([w, a, b]) => txt(g, w, x + a, y + b, 11.5, { al: "center", w: 500 }));
        const P = ([az, el]) => [x - r * (1 - el / 90) * sin(az), y - r * (1 - el / 90) * cos(az)], A = P(e.from), M = P(e.top), B = P(e.to), k = clamp((e.max - e.start) / Math.max(1, e.end - e.start), 0.2, 0.8);
        /* A curve through the three known points */
        const C = [0, 1].map((i) => (M[i] - (1 - k) ** 2 * A[i] - k * k * B[i]) / (2 * k * (1 - k))), q = (u) => [0, 1].map((i) => (1 - u) ** 2 * A[i] + 2 * u * (1 - u) * C[i] + u * u * B[i]), pts = [];
        for (let u = 0; u <= 1.001; u += 0.04) pts.push(q(u));
        line(g, pts, "rgba(255,255,255,.5)", 1.4, [3, 4]); line(g, [...pts.filter((_, i) => i / 25 <= p), q(p)], "#ffd86b", 2.4);
        const o = q(p), o2 = q(Math.min(1, p + 0.02)), o1 = q(Math.max(0, p - 0.02));
        glow(g, ...o, 24, "#fff2c0", 0.5); station(g, ...o, 38, Math.atan2(o2[1] - o1[1], o2[0] - o1[0]) + PI / 2, t, loop(t, 3));
        const now = p < 0.12 ? 0 : p > 0.9 ? 2 : Math.abs(p - k) < 0.16 ? 1 : -1;
        [["label_rises", e.start, s.dir(e.from[0])], ["label_top", e.max, `${Math.round(e.top[1])}°`], ["label_fades", e.end, s.dir(e.to[0])]].forEach(([w, m, d], i) => {
          txt(g, s.time(m), 16, 98 + i * 41, 16, { w: 500, c: i === now ? "#ffd86b" : "#fff" }); txt(g, `${s.v(w)}, ${d}`, 16, 114 + i * 41, 11.5);
        });
        return s.v("iss_a");
      },
      /* A light crosses your sky, then a lens opens on the station itself */
      effect(g, t, s) {
        const d = 26, q = loop(t, d) * d, p = q < 7 ? (q / 7) * 0.5 : q < 21 ? 0.5 : 0.5 + ((q - 21) / 5) * 0.5, open = ease((q - 6) / 1.8) * (1 - ease((q - 20) / 1.6));
        const at = (k) => [lerp(L - 20, R + 20, k), 190 - Math.sin(clamp(k, 0, 1) * PI) * 92];
        if (open < 1) {
          fillBg(g, "#0a1034", "#4a4a90"); stars(g, t, 80, 0.7);
          const a = []; for (let i = 0; i <= 26; i++) a.push(at(p - i * 0.013));
          for (let i = 0; i < 26; i++) line(g, [a[i], a[i + 1]], `rgba(255,244,205,${(0.7 * (1 - i / 26) ** 1.6).toFixed(3)})`, 3 * (1 - i / 30));
          glow(g, ...a[0], 26, "#fff4cf", 0.9); disc(g, ...a[0], 3.4, "#fff"); veil(g, t, s.cloud); hills(g, 196, "#1a1c48", 1.3, 8); hills(g, 210, "#0c0e28", 2, 6);
        }
        if (open > 0) {
          const [ox, oy] = at(0.5), far = Math.hypot(Math.max(ox - L, R - ox), H - T) + 10, z = clamp((q - 6) / 15), r = far * open ** 1.5;
          g.save(); g.beginPath(); g.arc(ox, oy, r, 0, TAU); g.clip();
          orbitView(g, t, z);
          const sx = lerp(128, 222, z), sy = 121 + Math.sin(t * 0.5) * 2.5;
          glow(g, sx, sy, 110, "#9fc4ff", 0.12);
          station(g, sx, sy, 164, -0.16 + z * 0.1 + Math.sin(t * 0.3) * 0.015, t, loop(t, 6.5));
          g.restore();
          if (open < 1) { ring(g, ox, oy, r, "rgba(255,244,205,.9)", 2); ring(g, ox, oy, r + 4, "rgba(255,244,205,.25)", 4); }
        }
        return s.v(open > 0.5 ? "iss_orbit" : "iss_ground");
      },
    },
    season: {
      diagram(g, t, s) {
        fillBg(g, "#2667a8", "#a6d2f1");
        const by = 180, lat = Math.abs(s.lat), high = (d) => clamp(90 - Math.abs(lat - d), 0, 90), name = [["winter", -23.44], ["spring", 0], ["summer", 23.44]], me = s.e.name === "autumn" ? 1 : name.findIndex(([n]) => n === s.e.name);
        const hs = name.map(([, d]) => high(d)), top = Math.max(60, ...hs), w = [74, 112, 146], P = (i, k) => [170 - Math.cos(k * PI) * w[i], by - Math.sin(k * PI) * hs[i] * (112 / top)];
        g.fillStyle = "#143a5e"; g.fillRect(L, by, R - L, H - by);
        [0, 1, 2].forEach((i) => { const q = []; for (let k = 0; k <= 1.001; k += 0.04) q.push(P(i, k)); line(g, q, i === me ? "#ffd45e" : "rgba(255,255,255,.6)", i === me ? 2.6 : 1.3, i === me ? [] : [4, 4]); });
        paintSun(g, ...P(me, lerp(0.04, 0.96, loop(t, 7))), 10); g.fillStyle = "#143a5e"; g.fillRect(L, by + 0.5, R - L, 12); line(g, [[L, by], [R, by]], "#fff", 1);
        txt(g, s.day(s.e.t), 170, 202, 15, { al: "center", w: 500 }); txt(g, s.v("label_highest", { height: Math.round(hs[me]) }), 170, 218, 12, { al: "center" });
        return s.v("season_a");
      },
      effect(g, t, s) {
        fillBg(g, "#070a22", "#1a2050"); stars(g, t, 70, 0.6);
        /* Starts at this event and goes once around the year, counterclockwise as seen from the north */
        const cx = 170, cy = 138, at = [PI / 2, 0, PI * 1.5, PI][s.e.quarter], u = loop(t, 24), p = at - ease(u * 1.35) * TAU, x = cx + 122 * Math.cos(p), y = cy + 44 * Math.sin(p), z = 15 + 5 * Math.sin(p);
        g.strokeStyle = "rgba(255,255,255,.28)"; g.setLineDash([3, 4]); g.lineWidth = 1.2; g.beginPath(); g.ellipse(cx, cy, 122, 44, 0, 0, TAU); g.stroke(); g.setLineDash([]);
        const E = () => {
          g.save(); g.translate(x, y); line(g, [[-z * 0.62, -z * 1.4], [z * 0.62, z * 1.4]], "rgba(255,255,255,.7)", 1.4); disc(g, 0, 0, z, "#14284f"); g.beginPath(); g.arc(0, 0, z, 0, TAU); g.clip();
          const a = Math.atan2(cy - y, cx - x), q = g.createLinearGradient(-z * 0.25, 0, z * 0.35, 0);
          g.rotate(a); q.addColorStop(0, "rgba(79,155,224,0)"); q.addColorStop(1, "#5aa9ec"); g.fillStyle = q; g.fillRect(-z, -z, z * 2, z * 2); g.rotate(-a);
          disc(g, -z * 0.2, -z * 0.4, z * 0.34, "rgba(121,192,138,.75)"); disc(g, z * 0.35, z * 0.3, z * 0.26, "rgba(121,192,138,.75)"); g.restore();
        };
        if (Math.sin(p) < 0) E(); paintSun(g, cx, cy, 20); if (Math.sin(p) >= 0) E();
        /* Name the point of the year as Earth passes it */
        const turn = ease(u * 1.35) * 4, q = Math.round(turn), near = clamp(1.6 - Math.abs(turn - q) * 6), order = ["spring", "summer", "autumn", "winter"];
        g.globalAlpha = near; txt(g, s.v(`ev_season_${order[(order.indexOf(s.e.name) + q) % 4]}`), clamp(x, 70, 270), y > cy ? 218 : y < cy - 20 ? y - z * 1.4 - 7 : y + z * 1.4 + 15, 12, { al: "center", w: 500 }); g.globalAlpha = 1;
        return s.v({ spring: "season_equal", autumn: "season_equal", summer: "season_longest", winter: "season_shortest" }[s.e.name]);
      },
    },
  };

  /* ------------------------------------------------------------------ */
  /* The card                                                            */
  /* ------------------------------------------------------------------ */
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  /* Cloud cover for weather states, used when the forecast has no percentage */
  const CLOUDS = { "clear-night": 0, sunny: 0, windy: 20, partlycloudy: 45, "windy-variant": 60, cloudy: 90, lightning: 90, fog: 95, rainy: 95, "lightning-rainy": 95, snowy: 95, "snowy-rainy": 95, hail: 95, pouring: 100 };
  /* Rough activity (Kp) needed to see the northern lights, from the distance to the magnetic pole */
  function kpNeeded(lat, lon) {
    const m = Math.asin(sin(lat) * sin(80.7) + cos(lat) * cos(80.7) * cos(lon + 72.7)) / RAD;
    return clamp(Math.round((66.5 - Math.abs(m)) / 2.05 + 0.5), 1, 9);
  }
  /* The next space station pass from a sensor with an N2YO `passes` list */
  function nextPass(list, now) {
    const e = (Array.isArray(list) ? list : []).map((p) => ({ start: p.startUTC * 1000, max: p.maxUTC * 1000, end: p.endUTC * 1000, from: [+p.startAz, +p.startEl || 0], top: [+p.maxAz, +p.maxEl], to: [+p.endAz, +p.endEl || 0] }))
      .filter((p) => p.end > now && p.start && !p.top.concat(p.from, p.to).some(Number.isNaN)).sort((p, q) => p.start - q.start)[0];
    return e ? { id: "iss", uid: `iss-${e.start}`, t: e.start, ...e } : null;
  }
  /* now: happening. night: the effect. near: the diagram opens by itself. soon: only the bar. */
  const EFFECT_LEAD = { iss: 10 * MIN, shine: 2 * HOUR, solar: 10 * HOUR, season: 0 }, NEAR = { iss: HOUR, shine: 10 * HOUR };
  function phaseOf(e, now, c) {
    if (now > e.end + (e.id === "iss" ? MIN : 0)) return null;
    if (now >= e.start) return "now";
    const left = e.start - now, ahead = Math.min(+c.event_days || 0, AHEAD[e.id] ?? 999) * DAY;
    if (left <= (EFFECT_LEAD[e.id] ?? 12 * HOUR)) return "night";
    if (left <= Math.min(ahead, NEAR[e.id] ?? (+c.diagram_days || 0) * DAY)) return "near";
    return left <= ahead ? "soon" : null;
  }
  const modeOf = (c, id) => (c.events || {})[id] || "both";
  /* The event to show, with its phase */
  function pickEvent(list, now, c) {
    const score = { now: 4, night: 3, near: 2, soon: 1 };
    return list.filter((e) => modeOf(c, e.id) !== "off").map((e) => ({ e, phase: phaseOf(e, now, c) })).filter((q) => q.phase)
      .sort((p, q) => score[q.phase] - score[p.phase] || RANK[q.e.id] - RANK[p.e.id] || p.e.start - q.e.start)[0] || null;
  }

  const CSS = `
    :host{display:block}
    [hidden]{display:none!important}
    ha-card{overflow:hidden;background:${GROUND};background-clip:padding-box;color:#fff;--dim:rgba(255,255,255,.82)}
    .scene{position:relative;overflow:hidden;display:block}
    canvas{display:block;width:100%}
    .hd{position:absolute;inset:0 0 auto;display:flex;justify-content:space-between;gap:12px;padding:14px 16px 0;pointer-events:none}
    .hd>div+div{text-align:right;flex:none}
    .sub{font-size:13px;line-height:1.45;color:var(--dim)}
    .big{font-size:24px;font-weight:500;line-height:1.25;letter-spacing:-.01em;margin-top:1px}
    .num{font-size:20px;font-weight:500;line-height:1.5;margin-top:1px}
    #ev{cursor:pointer}#ev .big{font-size:20px;margin:0}#ev .sub{color:#fff}#ev.one{cursor:default}
    .dots{position:absolute;right:14px;top:12px;display:flex;gap:5px}.dots i{width:6px;height:6px;border-radius:3px;background:#fff;opacity:.4}.dots i.on{opacity:1}
    .low .dots{top:auto;bottom:10px}
    .fields{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px 8px;padding:10px 16px 14px}
    .fields div{font-size:15px;font-weight:500;line-height:1.35;font-variant-numeric:tabular-nums}
    .fields span{display:block;font-size:12px;font-weight:400;color:var(--dim)}
    .fields div:nth-child(3n+2){text-align:center}.fields div:nth-child(3n){text-align:right}
    ha-icon{--mdc-icon-size:20px;display:inline-flex;flex:none}ha-icon:not(:defined){display:none}
    .fields ha-icon{--mdc-icon-size:16px;vertical-align:-3px;margin-right:5px}
    .fields i{display:inline-block;width:12px;height:3px;border-radius:2px;background:#8f9bff;vertical-align:3px;margin-right:5px}
    .month{border-top:1px solid rgba(255,255,255,.14)}
    .month button{all:unset;box-sizing:border-box;cursor:pointer;-webkit-tap-highlight-color:transparent}
    .month button:focus-visible{outline:2px solid #8fd0ff;outline-offset:-2px}
    .row{display:flex;justify-content:space-between;padding:0 6px;font-size:13px;line-height:1.45}
    .row button{display:flex;align-items:center;min-height:44px;padding:0 10px;border-radius:10px;color:var(--dim)}.row button:last-child{text-align:right}.row .on{color:#ffd86b}
    #strip{cursor:pointer;touch-action:pan-y}
    .reel{position:relative;display:flex;overflow-x:auto;scroll-snap-type:x proximity;scrollbar-width:none;padding:0 6px 6px}.reel::-webkit-scrollbar{display:none}.reel.big{padding-top:8px}
    .reel button{flex:0 0 var(--cell);scroll-snap-align:center;display:flex;flex-direction:column;align-items:center;padding:8px 0;border-radius:14px}
    .reel canvas{width:var(--size);height:var(--size);margin:9px 0 10px;border-radius:50%;transition:transform .18s,box-shadow .18s}
    .reel button[aria-current=true]{background:rgba(255,255,255,.09)}
    .reel button[aria-current=true] canvas{transform:scale(1.1);box-shadow:0 0 0 2.5px ${GROUND},0 0 0 4.2px #ffd86b,0 0 16px 4px rgba(246,236,203,.28)}
    .reel span{font-size:12px;line-height:1.3;color:var(--dim);white-space:nowrap}.reel b{font-size:13px;font-weight:500;line-height:1.3;white-space:nowrap}
    .reel i{display:flex;gap:3px;height:6px;margin-top:4px}.reel u{width:6px;height:6px;border-radius:3px}
    .big span{display:grid;place-items:center;min-height:2.6em;font-size:13px;color:#fff;white-space:normal;text-align:center}
    .nav{display:flex;align-items:center;gap:8px;padding:2px 12px 12px}
    .nav .ar{flex:none;display:grid;place-items:center;width:52px;height:52px;border-radius:26px;background:rgba(255,255,255,.1);touch-action:manipulation;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
    .nav .ar:active{background:rgba(255,255,255,.24)}.nav .ar:disabled{opacity:.3;cursor:default}
    .nav path{fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
    #mid{flex:1;min-width:0;min-height:60px;display:flex;flex-direction:column;justify-content:center;text-align:center;border-radius:12px}
    #mid b{font-size:16px;font-weight:500;line-height:1.35}#mid span{font-size:13px;line-height:1.4;color:var(--dim);text-wrap:balance}
    .bar{display:flex;flex-wrap:wrap;align-items:center;gap:0 10px;width:100%;box-sizing:border-box;margin:0;border:0;padding:8px 14px 8px 16px;font:inherit;font-size:14px;line-height:1.45;text-align:left;cursor:pointer}
    .bar ha-icon{margin:-2px -2px -2px 0}
    .bar b{font-weight:500}.bar span{font-size:13px;margin-left:auto;text-align:right}
    .bar svg{flex:none;transition:transform .2s}.bar[aria-expanded=true] svg{transform:rotate(180deg)}
    .bar path{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
    .wiki{border-top:1px solid rgba(255,255,255,.14)}
    .wiki a{display:flex;align-items:center;gap:8px;min-height:42px;box-sizing:border-box;padding:8px 16px;font-size:13px;line-height:1.45;color:var(--dim);text-decoration:none}
    .wiki a+a{padding-top:0}.wiki ha-icon{--mdc-icon-size:18px}.wiki span{min-width:0}.wiki b{flex:none;margin-left:auto;font-weight:500;color:#b9c4ff}
    .wiki a:hover{color:#fff}.wiki a:hover b{text-decoration:underline}
    :focus-visible{outline:2px solid #8fd0ff;outline-offset:-2px}
    @media (prefers-reduced-motion:reduce){.bar svg,.reel canvas{transition:none}}
  `;
  const ARROW = (id, d) => `<button class="ar" id="${id}" type="button"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="${d}"/></svg></button>`;
  const BODY = `<ha-card>
    <button class="bar" id="bar" hidden></button>
    <div class="scene" id="ev" hidden tabindex="0"><canvas></canvas><div class="hd"><div><div class="big"></div><div class="sub"></div><div class="sub note"></div></div></div><div class="dots" aria-hidden="true"><i></i><i></i></div></div>
    <div class="scene" id="hz" role="img"><canvas></canvas><div class="hd"></div></div>
    <div class="fields" id="fields"></div>
    <div class="month" id="mo"><div class="row" id="dates"></div><canvas id="strip" tabindex="0" role="slider"></canvas><div class="reel" id="reel" role="group"></div>
      <div class="nav">${ARROW("prev", "M14.5 5.5 8 12l6.5 6.5")}<button id="mid" type="button" aria-live="polite"></button>${ARROW("next", "M9.5 5.5 16 12l-6.5 6.5")}</div></div>
    <div class="wiki" id="wiki" hidden></div>
  </ha-card>`;
  /* Event searches are shared, so several cards on a dashboard don't repeat them */
  const SHARED = new Map();
  function shared(key, make) {
    if (!SHARED.has(key)) { if (SHARED.size > 60) SHARED.clear(); SHARED.set(key, make()); }
    return SHARED.get(key);
  }
  /* A black moon has a dark bar, so its dot is lighter */
  const DOT = (id) => (id === "black" ? "#9aa2d8" : COLORS[id]);
  const put = (n, html) => { if (n._html !== html) { n._html = html; n.innerHTML = html; } };

  class MaiHaLunarCard extends HTMLElement {
    constructor() {
      super();
      const root = this.attachShadow({ mode: "open" });
      root.innerHTML = `<style>${CSS}</style>${BODY}`;
      this._$ = Object.fromEntries(["bar", "ev", "hz", "fields", "mo", "wiki", "dates", "strip", "reel", "prev", "mid", "next"].map((k) => [k, root.getElementById(k)]));
      this._width = 0; this._night = 0; this._clock = 5; this._cache = {}; this._forecast = []; this._seen = true;
      const { bar, ev, dates, strip, reel, prev, mid, next } = this._$, key = (f) => (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); f(); } };
      bar.addEventListener("click", () => this._choose({ open: !this._view.open }));
      const flip = () => { if (this._view.both) this._choose({ open: true, side: this._view.side === "effect" ? "diagram" : "effect" }); };
      ev.addEventListener("click", flip); ev.addEventListener("keydown", key(flip));
      /* Moon phases: tap a night, or slide a finger along the month */
      const under = (e) => { const b = strip.getBoundingClientRect(); return Math.round((((e.clientX - b.left) / b.width) * this._width - 16) / this._gap()); };
      let from = null;
      strip.addEventListener("click", (e) => this._pickNight(under(e)));
      strip.addEventListener("pointerdown", (e) => { from = e.clientX; });
      strip.addEventListener("pointermove", (e) => { if (from !== null && e.buttons && Math.abs(e.clientX - from) > 5) { strip.setPointerCapture(e.pointerId); this._pickNight(under(e)); } });
      for (const k of ["pointerup", "pointercancel"]) strip.addEventListener(k, () => { from = null; });
      const keys = (e) => {
        const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
        if (d) { e.preventDefault(); this._pickNight(this._night + d); } else if (e.key === "Escape") this._pickNight(0);
        return d;
      };
      strip.addEventListener("keydown", keys);
      reel.addEventListener("keydown", (e) => { if (keys(e)) reel.querySelectorAll("button")[this._night].focus({ preventScroll: true }); });
      const pick = (e) => { const b = e.target.closest("button"); if (b) this._pickNight(+b.dataset.i); };
      dates.addEventListener("click", pick); reel.addEventListener("click", pick);
      /* After a swipe without a tap the row also goes back by itself */
      reel.addEventListener("pointerdown", () => this._later());
      mid.addEventListener("click", () => this._pickNight(0));
      /* Arrows: tap for one step, hold to keep going */
      for (const [b, d] of [[prev, -1], [next, 1]]) {
        let ran = false;
        const go = () => { const was = this._night; ran = true; this._pickNight(was + d); if (this._night !== was) this._hold = setTimeout(go, this._config.month_style === "phases" ? 420 : 130); };
        b.addEventListener("pointerdown", () => { ran = false; clearTimeout(this._hold); this._hold = setTimeout(go, 450); });
        for (const k of ["pointerup", "pointerleave", "pointercancel"]) b.addEventListener(k, () => clearTimeout(this._hold));
        b.addEventListener("click", () => { if (!ran) this._pickNight(this._night + d); ran = false; });
        b.addEventListener("contextmenu", (e) => e.preventDefault());
      }
    }

    /* ---- Home Assistant card API ---- */
    setConfig(config) {
      if (!config) throw new Error("Invalid configuration");
      const check = (key, value, list) => { if (value && !list.includes(value)) throw new Error(`${key}: "${value}" is not valid. Use one of: ${list.join(", ")}`); };
      for (const key of Object.keys(OPTIONS)) check(key, config[key], OPTIONS[key]);
      check("preview_event", config.preview_event, ["none", ...EVENTS]);
      [].concat(config.fields || []).forEach((f) => check("fields", f, FIELDS));
      /* YAML reads a bare off as false */
      const events = Object.fromEntries(Object.entries(config.events || {}).map(([k, v]) => [k, v === false ? "off" : v]));
      Object.entries(events).forEach(([k, v]) => { check("events", k, EVENTS); check(`events.${k}`, v, MODES); });
      Object.keys(config.icons || {}).forEach((k) => check("icons", k, Object.keys(ICONS)));
      this._config = { ...DEFAULTS, ...config, events, texts: config.texts || {}, icons: config.icons || {} };
      this._cache = {}; this._manual = null; this._opened = 0; this._night = 0; this._reeled = null;
      this._subscribe();
      this._update();
    }

    set hass(hass) {
      const old = this._hass;
      this._hass = hass;
      if (!old || old.connection !== hass.connection) this._subscribe();
      const c = this._config || {}, ids = [c.weather_entity, c.iss_entity, c.aurora_entity].filter(Boolean);
      if (!old || old.language !== hass.language || old.config !== hass.config || old.locale !== hass.locale || ids.some((e) => old.states[e] !== hass.states[e])) this._update();
    }

    getCardSize() { const c = this._config || DEFAULTS; return (c.horizon ? 6 : 1) + (c.month ? 2 : 0); }
    getGridOptions() { return { columns: 12, min_columns: 6, rows: "auto" }; }

    static getStubConfig(hass) {
      const all = hass ? Object.values(hass.states) : [], find = (test) => (all.find(test) || {}).entity_id, out = {};
      const weather = find((s) => s.entity_id.startsWith("weather.")), aurora = find((s) => /^sensor\..*aurora/.test(s.entity_id)), iss = find((s) => s.entity_id.startsWith("sensor.") && Array.isArray((s.attributes || {}).passes));
      if (hass && hass.config && hass.config.location_name) out.name = hass.config.location_name;
      if (weather) out.weather_entity = weather;
      if (aurora) out.aurora_entity = aurora;
      if (iss) out.iss_entity = iss;
      return out;
    }
    static getConfigElement() { return document.createElement(`${TAG}-editor`); }

    /* ---- Life cycle ---- */
    connectedCallback() {
      this._ro = new ResizeObserver(([e]) => { const w = Math.round(e.contentRect.width); if (w && w !== this._width) { this._width = w; this._update(); } });
      this._ro.observe(this);
      this._io = new IntersectionObserver((l) => { const on = l[l.length - 1].isIntersecting; if (on && !this._seen) this._opened = 0; this._seen = on; this._run(); });
      this._io.observe(this);
      this._still = matchMedia("(prefers-reduced-motion:reduce)");
      this._timer = setInterval(() => this._update(), MIN);
      this._subscribe();
      this._update();
    }
    disconnectedCallback() {
      if (this._ro) this._ro.disconnect();
      if (this._io) this._io.disconnect();
      clearInterval(this._timer); clearTimeout(this._back); clearTimeout(this._hold); cancelAnimationFrame(this._raf);
      this._raf = 0;
      this._unsubscribe();
    }

    /* ---- Data ---- */
    /* previewNow lets a demo page fix the clock. Home Assistant never sets it. */
    get _now() { return this.previewNow || Date.now(); }

    _place() {
      const c = this._config, h = this._hass.config || {}, num = (v) => (v === "" || v === null || v === undefined || Number.isNaN(+v) ? null : +v);
      const lat = num(c.latitude), lon = num(c.longitude), own = lat !== null && lon !== null;
      return { lat: own ? lat : h.latitude, lon: own ? lon : h.longitude, tz: c.time_zone || h.time_zone || Intl.DateTimeFormat().resolvedOptions().timeZone, name: c.name || h.location_name || "", title: c.show_header ? String(c.name || "").trim() : "" };
    }
    _once(name, key, make) {
      const old = this._cache[name];
      if (old && old.key === key) return old.value;
      const value = make();
      this._cache[name] = { key, value };
      return value;
    }

    /* Hourly forecast, for the clouds */
    _subscribe() {
      const id = this._config && this._config.weather_entity, c = this._hass && this._hass.connection;
      if (!this.isConnected || !id || !c || !c.subscribeMessage) { if (this._feed && !id) this._unsubscribe(); return; }
      if (this._feed && this._feed.id === id && this._feed.c === c) return;
      this._unsubscribe();
      const feed = this._feed = { id, c };
      feed.stop = c.subscribeMessage((m) => {
        if (this._feed !== feed) return;
        this._forecast = ((m && m.forecast) || []).map((f) => ({ t: Date.parse(f.datetime), v: typeof f.cloud_coverage === "number" ? f.cloud_coverage : CLOUDS[f.condition] })).filter((f) => f.t && f.v !== undefined);
        this._update();
      }, { type: "weather/subscribe_forecast", forecast_type: "hourly", entity_id: id });
      /* Some weather services have no hourly forecast: the current state is used instead */
      if (feed.stop && feed.stop.catch) feed.stop.catch(() => {});
    }
    _unsubscribe() {
      const f = this._feed;
      this._feed = null; this._forecast = [];
      if (f && f.stop) Promise.resolve(f.stop).then((stop) => typeof stop === "function" && stop()).catch(() => {});
    }
    /* Cloud cover in percent at a time, or null when unknown */
    _cloudAt(t) {
      const c = this._config, s = c.weather_entity && this._hass.states[c.weather_entity];
      if (!s) return null;
      if (Math.abs(t - this._now) < 45 * MIN) { const v = (s.attributes || {}).cloud_coverage; return typeof v === "number" ? v : CLOUDS[s.state] ?? null; }
      const f = this._forecast.reduce((p, q) => (!p || Math.abs(q.t - t) < Math.abs(p.t - t) ? q : p), null);
      return f && Math.abs(f.t - t) < 1.6 * HOUR ? f.v : null;
    }

    _aurora(now, p, n, force) {
      const c = this._config, s = c.aurora_entity && this._hass.states[c.aurora_entity], v = s ? parseFloat(s.state) : NaN, percent = s ? /%/.test((s.attributes || {}).unit_of_measurement || "") : false;
      if (Number.isNaN(v) && !force) return null;
      const max = percent ? 100 : 9, needed = +c.aurora_from || (percent ? 20 : kpNeeded(p.lat, p.lon)), level = Number.isNaN(v) ? Math.min(9, needed + 1) : v;
      if (level < needed && !force) return null;
      const dark = sunEl(now, p.lat, p.lon) < -6, start = dark ? now - MIN : n.dusk && n.dusk > now ? n.dusk : now + 6 * HOUR;
      return { id: "aurora", uid: `aurora-${Math.round(n.mid / DAY)}`, t: start, start, end: Math.max(start + HOUR, n.dawn || 0), level, max, needed, percent, south: p.lat < 0 };
    }

    /* Everything the drawings need that is not worth calculating on each frame */
    _enrich(e, p) {
      if (e.ready) return e;
      const { lat, lon, tz } = p;
      if (e.id === "solar") {
        const pad = (e.end - e.start) * 0.17, a = e.start - pad, b = e.end + pad;
        e.curve = [];
        for (let i = 0; i <= 90; i++) { const t = lerp(a, b, i / 90), q = bite(t, lat, lon); e.curve.push({ t, clear: clearSky(q.el), covered: q.covered }); }
      }
      if (e.id === "blue") {
        const q = parts(e.t, tz), days = new Date(Date.UTC(q.year, q.month, 0)).getUTCDate();
        e.month = { days, first: (new Date(Date.UTC(q.year, q.month - 1, 1)).getUTCDay() + 6) % 7, a: parts(e.first, tz).day, b: q.day, ages: Array.from({ length: days }, (_, i) => moonAge(wallTime(q.year, q.month, i + 1, 21, tz))) };
      }
      if (e.id === "meteor") {
        const n = e.night, a = Math.floor((n.dusk || n.mid - 5 * HOUR) / HOUR) * HOUR, b = n.dawn || n.mid + 5 * HOUR;
        e.hours = [];
        for (let t = a; t <= b; t += HOUR) e.hours.push({ t, rate: Math.max(e.rate(t), e.rate(t + 30 * MIN)) });
      }
      if (e.id === "pair") {
        const at = (n, t) => { const Q = centuries(t), g = planetGeo(n, Q); return look(t, lat, lon, equator(g, g.au * AU, Q)); };
        e.path = [];
        for (let d = -4; d <= 4; d += 0.5) {
          const t = e.t + d * DAY, [x, y] = offset(at(e.planets[0], t), at(e.planets[1], t)), q = { t, x, y };
          /* Only the days when both fit in the view */
          if (Math.hypot(x, y) < 1.75 || Math.abs(d) <= 0.5) e.path.push(q);
          if (d === 0) e.path.mid = q;
        }
      }
      if (e.id === "season") e.name = (lat >= 0 ? ["spring", "summer", "autumn", "winter"] : ["autumn", "winter", "spring", "summer"])[e.quarter];
      e.ready = true;
      return e;
    }

    /* The next time an event happens, for the preview */
    _preview(id, now, p, n) {
      if (id === "aurora") return this._aurora(now, p, n, true);
      if (id === "iss") {
        const c = this._config, s = c.iss_entity && this._hass.states[c.iss_entity], real = s && nextPass((s.attributes || {}).passes, now), t = (n.dusk || n.mid) + 50 * MIN;
        return real || { id, uid: "iss-sample", t, start: t, max: t + 170e3, end: t + 330e3, from: [258, 10], top: [338, 62], to: [74, 12] };
      }
      return shared(["preview", id, p.lat, p.lon, p.tz, dayNumber(now, p.tz)].join(), () => {
        for (let a = now; a < now + 2600 * DAY; a += 200 * DAY) { const e = findEvents(a, a + 200 * DAY, p.lat, p.lon, p.tz, [id]).find((q) => q.end > now); if (e) return e; }
        return null;
      });
    }

    /* ---- Words and numbers ---- */
    _lang() {
      const c = this._config.language, l = c && c !== "auto" ? c : this._hass.language || "en";
      return l.startsWith("it") ? "it" : "en";
    }
    /* English (GB) keeps its own way of writing, unless the card speaks another language */
    _locale() { const l = (this._hass.locale || {}).language || this._hass.language || ""; return l.startsWith(this._lang()) ? l : this._lang(); }
    /* 12 or 24 hours, chosen like Home Assistant does. On automatic, a card in Italian keeps 24. */
    _ampm() {
      const h = this._hass.locale || {}, f = h.time_format;
      if (f === "12" || f === "24") return f === "12";
      return twelve(f === "system" ? undefined : h.language || this._hass.language || "en") && twelve(this._locale());
    }
    _raw(k) { return this._config.texts[k] || TEXTS[this._lang()][k]; }
    _tr(k, ...vars) { return this._raw(k).replace(/\{(\w+)\}/g, (m, v) => { const o = vars.find((q) => q && v in q); return o ? o[v] : m; }); }
    _number(v, digits = 0) {
      const f = (this._hass.locale || {}).number_format, loc = { comma_decimal: "en-US", decimal_comma: "de", space_comma: "fr", quote_decimal: "de-CH" }[f] || this._lang();
      return new Intl.NumberFormat(loc, { maximumFractionDigits: digits, useGrouping: f === "none" ? false : "always" }).format(v);
    }
    _time(ms, tz) {
      if (ms === null || ms === undefined) return "-";
      const ap = this._ampm();
      return new Intl.DateTimeFormat(this._locale(), { hour: ap ? "numeric" : "2-digit", minute: "2-digit", hourCycle: ap ? "h12" : "h23", timeZone: tz }).format(ms);
    }
    _day(ms, tz, o = { month: "short", day: "numeric" }) { return new Intl.DateTimeFormat(this._locale(), { ...o, timeZone: tz }).format(ms); }
    _km(v) { const mi = ((this._hass.config || {}).unit_system || {}).length === "mi"; return `${this._number(Math.round((mi ? v * 0.621371 : v) / 100) * 100)} ${mi ? "mi" : "km"}`; }
    _dir(az) { return this._raw(`dir_${["n", "ne", "e", "se", "s", "sw", "w", "nw"][Math.round(mod(az) / 45) % 8]}`); }

    /* `none` hides an icon */
    _icon(k) {
      const own = this._config.icons[k], name = own === undefined || own === null || own === "" ? ICONS[k] : own;
      return name && name !== "none" ? `<ha-icon icon="${esc(name)}" aria-hidden="true"></ha-icon>` : "";
    }

    /* Values that can be used inside the texts of an event */
    _vars(e, p) {
      const time = (t) => this._time(t, p.tz), v = { name: p.name, start: time(e.start), end: time(e.end), date: this._day(e.t, p.tz), time: time(e.t), minutes: Math.round((e.end - e.start) / MIN) };
      if (e.rise) v.moonrise = time(e.rise);
      if (e.az !== undefined) v.direction = this._dir(e.az);
      if (e.id === "lunar") v.total_end = time(e.u3);
      if (e.id === "meteor") { v.shower = this._raw(`shower_${e.shower}`); v.rate = Math.max(5, Math.round(e.best / 5) * 5); v.moon_lit = Math.round(e.lit * 100); }
      if (e.id === "pair") { v.planet1 = this._raw(`planet_${e.planets[0]}`); v.planet2 = this._raw(`planet_${e.planets[1]}`); v.separation = this._number(e.sep, 1); }
      if (e.id === "occ") v.planet = this._raw(`planet_${e.planet}`);
      if (e.id === "iss") { v.from = this._dir(e.from[0]); v.to = this._dir(e.to[0]); v.height = Math.round(e.top[1]); }
      if (e.id === "aurora") { const u = e.percent ? "%" : ""; v.level = this._number(e.level, 1) + u; v.needed = this._number(e.needed) + u; }
      return v;
    }
    _title(e, v) { return this._tr(e.id === "lunar" ? `ev_lunar_${e.total ? "total" : "partial"}` : e.id === "season" ? `ev_season_${e.name}` : e.id === "aurora" && e.south ? "ev_aurora_south" : `ev_${e.id}`, v); }

    _countdown(e, phase, now, p, v) {
      const tz = p.tz, at = e.allDay ? e.t : e.start, days = dayNumber(at, tz) - dayNumber(now, tz), h = parts(at, tz).hour, left = Math.ceil((e.start - now) / MIN);
      if (this._config.preview_event !== "none") return this._raw("bar_preview");
      if (e.id === "aurora") return this._tr("aurora_a", v);
      if (e.allDay && days === 0) return this._tr("bar_all_day", v);
      if (phase === "now") return this._tr("bar_now", v);
      if (left <= 60) return this._tr("bar_soon", { minutes: left }, v);
      if (days === 0 || (days === 1 && h < 6 && parts(now, tz).hour >= 12)) return this._tr(h >= 18 ? "bar_evening" : h < 6 ? "bar_tonight" : "bar_today", v);
      const rel = this._inDays(days);
      return this._tr("bar_days", { in: rel[0].toUpperCase() + rel.slice(1), date: `${this._day(at, tz)}, ${this._time(at, tz)}` }, v);
    }

    _inDays(days) { return new Intl.RelativeTimeFormat(this._lang(), { numeric: "auto" }).format(days, "day"); }

    /* ---- Choices on the card itself, forgotten after five minutes ---- */
    _choose(o) {
      this._manual = { uid: this._view.e && this._view.e.uid, open: this._view.open, side: this._view.side, ...o };
      this._opened = 0;
      this._later();
      this._update();
    }
    /* A night of the month, or a phase in the third style. 0 is where it starts. */
    _pickNight(i) { this._night = clamp(i, 0, (this._config.month_style === "phases" ? this._view.month.phases.length : 30) - 1); this._later(); this._update(); }
    _later() { clearTimeout(this._back); this._back = setTimeout(() => { this._manual = null; this._night = 0; this._reeled = null; this._update(); }, 5 * MIN); }
    _gap() { return (this._width - 32) / 29; }

    /* ---- Building the card ---- */
    _update() {
      if (!this._config || !this._hass || !this.isConnected || !this._width) return;
      const c = this._config, now = this._now, p = this._place(), { bar, ev, hz, fields, mo, wiki } = this._$;
      if (typeof p.lat !== "number" || typeof p.lon !== "number") return;
      const place = `${p.lat},${p.lon},${p.tz}`, n = this._once("night", `${place},${Math.floor(now / MIN)}`, () => night(now, p.lat, p.lon));
      const m = moon(now, p.lat, p.lon), next = this._once("times", `${place},${Math.floor(now / MIN)}`, () => moonTimes(now, now + 50 * HOUR, p.lat, p.lon));
      const rise = (next.find((q) => q.up) || {}).t ?? null, set = (next.find((q) => !q.up) || {}).t ?? null, up = m.el > HORIZON;
      const base = { name: p.name, time: this._time(now, p.tz), moonrise: this._time(rise, p.tz), moonset: this._time(set, p.tz), moon_lit: Math.round(m.lit * 100) };

      /* Which event, and what to show of it */
      const day = dayNumber(now, p.tz), far = c.month && c.month_style === "phases" ? 95 : 30, ahead = Math.max(far + 4, Math.min(90, +c.event_days || 0) + 2), known = shared(["events", place, day, ahead].join(), () => findEvents(now - 2 * DAY, now + ahead * DAY, p.lat, p.lon, p.tz));
      const live = [], iss = c.iss_entity && this._hass.states[c.iss_entity];
      if (iss) { const e = nextPass((iss.attributes || {}).passes, now - MIN); if (e) live.push(e); }
      const aurora = this._aurora(now, p, n);
      if (aurora) live.push(aurora);
      let hit = pickEvent([...live, ...known], now, c);
      const trial = c.preview_event && c.preview_event !== "none" ? this._preview(c.preview_event, now, p, n) : null;
      if (trial) hit = { e: trial, phase: phaseOf(trial, now, c) === "now" ? "now" : "night" };
      const view = this._view = { open: false, now, p, m };
      if (hit) {
        const e = this._enrich(hit.e, p), mode = trial && modeOf(c, e.id) === "off" ? "both" : modeOf(c, e.id), tonight = hit.phase === "now" || hit.phase === "night", mine = this._manual && this._manual.uid === e.uid ? this._manual : null;
        const auto = mode === "both" ? (tonight ? "effect" : "diagram") : mode;
        Object.assign(view, { e, phase: hit.phase, both: mode === "both", open: mine ? mine.open : tonight || (hit.phase === "near" && mode !== "effect"), side: mine && mode === "both" ? mine.side : auto, vars: { ...this._vars(e, p) } });
      }

      bar.hidden = !(view.e && c.event_bar);
      if (view.e) {
        const title = this._title(view.e, view.vars), bg = !c.event_color || c.event_color === "event" ? COLORS[view.e.id] : toHexColor(c.event_color, COLORS[view.e.id]);
        bar.style.background = bg; bar.style.color = inkOn(bg); bar.setAttribute("aria-expanded", view.open);
        put(bar, `${this._icon(view.e.id)}<b>${esc(title)}</b><span>${esc(this._countdown(view.e, view.phase, now, p, view.vars))}</span><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3.5 6l4.5 4.5L12.5 6"/></svg>`);
        view.title = title;
      }
      ev.hidden = !view.open;
      if (view.open) {
        ev.className = `scene${view.both ? "" : " one"}${view.e.id === "solar" && view.side === "diagram" ? " low" : ""}`;
        if (view.both) ev.setAttribute("role", "button"); else ev.setAttribute("role", "img");
        ev.querySelector(".dots").hidden = !view.both;
        ev.querySelectorAll(".dots i").forEach((d, i) => { d.className = (i === 0) === (view.side === "diagram") ? "on" : ""; });
        const cloudy = this._cloudAt(Math.max(now, view.e.start));
        view.cloud = c.clouds && view.side === "effect" && !trial ? cloudy : null;
        put(ev.querySelector(".note"), view.cloud !== null && view.cloud >= 60 ? esc(this._tr("cloud_note", { clouds: Math.round(view.cloud) })) : "");
        if (this._showing !== view.e.uid + view.side) { this._showing = view.e.uid + view.side; this._opened = 0; this._clock = 0.6; }
      } else this._showing = null;

      const horizon = c.horizon && !(view.open && c.event_view === "replace");
      hz.hidden = !horizon; view.horizon = horizon;
      const phase = this._raw(moonPhase(m.age)), detail = this._tr(rise === null && set === null ? (up ? "detail_always_up" : "detail_always_down") : up ? (set === null ? "detail_always_up" : "detail_up") : rise === null ? "detail_always_down" : "detail_down", base);
      if (horizon) {
        /* Without a title the whole first line goes, and the card gets shorter by as much */
        const head = p.title;
        put(hz.querySelector(".hd"), `<div>${head ? `<div class="sub">${esc(head)}</div>` : ""}<div class="big">${esc(phase)}</div><div class="sub">${esc(detail)}</div></div>`
          + `<div>${head ? `<div class="sub">${esc(base.time)}</div>` : ""}<div class="num">${base.moon_lit}%</div><div class="sub">${esc(this._raw("lit"))}</div></div>`);
        hz.setAttribute("aria-label", `${phase}, ${base.moon_lit}% ${this._raw("lit")}, ${detail}`);
        view.sky = this._once("sky", `${place},${Math.round(n.mid / HOUR)}`, () => this._skyData(n, p));
        view.n = n;
      }

      const list = c.fields || [];
      fields.hidden = !list.length;
      if (list.length) put(fields, list.map((f) => `<div><span>${c.field_icons || c.icons[f] ? this._icon(f) : ""}${f === "dark" ? "<i></i>" : ""}${esc(this._raw(`field_${f}`))}</span>${esc(this._field(f, now, p, m, n, rise, set))}</div>`).join(""));

      mo.hidden = !c.month;
      if (c.month) {
        view.month = this._once("month", `${place},${day}`, () => this._monthData(now, p));
        view.marks = this._once("marks", `${place},${day}`, () => known.filter((e) => modeOf(c, e.id) !== "off").map((e) => ({ e, i: dayNumber(e.allDay ? e.t : e.start, p.tz) - day })).filter((q) => q.i >= 0 && q.i < far));
        this._monthText(view, p);
      }

      /* Events of the night you picked, or the one in the bar */
      const picked = this._night && view.marks ? view.marks.filter((q) => q.i === view.night).map((q) => q.e) : [], about = picked.length ? picked : view.e && (c.event_bar || view.open) ? [view.e] : [];
      const links = c.wiki ? about.map((e) => wikiPage(e, this._lang())).filter(Boolean) : [];
      wiki.hidden = !links.length;
      put(wiki, links.map((q) => `<a href="${q.url}" target="_blank" rel="noopener noreferrer">${this._icon("wiki")}<span>${esc(this._tr("wiki_link", q))}</span><b>${q.short}</b></a>`).join(""));
      this._bake(view);
      this._paint(view);
      this._run();
    }

    _field(f, now, p, m, n, rise, set) {
      /* Times never break in the middle, a range may break after its hyphen */
      const time = (t) => this._time(t, p.tz).replace(/\s/g, "\u00a0");
      /* The weekday when it is not the coming night. Sunday in full: "Sun 07:20" would read as the sun. */
      const weekday = (t) => { const d = this._day(t, p.tz, { weekday: "short" }); return d === "Sun" ? "Sunday" : d; }, soon = (t) => (t === null ? "-" : t - now > 18 * HOUR ? `${weekday(t)} ${time(t)}` : time(t));
      const slow = (name, make) => this._once(name, `${p.lat},${p.lon},${Math.floor(now / (10 * MIN))}`, make);
      switch (f) {
        case "moonrise": return soon(rise);
        case "moonset": return soon(set);
        case "dark": { const d = slow("dark", () => darkSky(now, p.lat, p.lon)); return d ? `${time(d.start)}-\u200b${time(d.end)}` : this._raw("dark_none"); }
        case "highest": {
          const t = slow("highest", () => { const g = (x) => moonEl(x + 5 * MIN, p.lat, p.lon) - moonEl(x - 5 * MIN, p.lat, p.lon); return (changes(g, now, now + 26 * HOUR, 30 * MIN).find((q) => !q.up) || {}).t; });
          return t ? `${soon(t)}, ${Math.round(moonEl(t, p.lat, p.lon))}°` : "-";
        }
        case "elevation": return `${this._number(m.el, 1)}°`;
        case "azimuth": return `${Math.round(m.az)}° ${this._points()[Math.round(m.az / 45) % 8]}`;
        case "distance": return this._km(m.km);
        case "age": return this._tr("age_days", { days: this._number(slow("age", () => (now - phases(now - 31 * DAY, now, 0).pop()) / DAY), 1) });
        case "new": case "full": { const t = this._once(f, `${dayNumber(now, p.tz)}`, () => phases(now, now + 32 * DAY, f === "new" ? 0 : 180)[0]); return `${this._day(t, p.tz)}, ${time(t)}`; }
        case "sunset": return time(n.set);
        case "sunrise": return time(n.rise);
        case "clouds": { const v = this._cloudAt(now); return v === null ? "-" : `${Math.round(v)}%`; }
        default: return "";
      }
    }
    _points() { const l = this._raw("points").split(","); return l.length === 8 ? l : TEXTS.en.points.split(","); }

    _skyData(n, p) {
      const pts = [];
      for (let i = 0; i <= 144; i++) { const t = n.start + i * 10 * MIN, v = moon(t, p.lat, p.lon); pts.push({ t, moon: v.el, sun: v.sun, lit: v.lit }); }
      const f = (t) => (sunEl(t, p.lat, p.lon) < -18 && moonEl(t, p.lat, p.lon) < HORIZON ? 1 : -1), dark = [], cut = changes(f, n.start, n.end, 10 * MIN);
      cut.forEach((q, i) => { if (q.up) dark.push([q.t, cut[i + 1] ? cut[i + 1].t : n.end]); });
      return { pts, dark, times: moonTimes(n.start, n.end, p.lat, p.lon), peak: Math.max(...pts.map((q) => q.moon)) };
    }
    _monthData(now, p) {
      const q = parts(now, p.tz), nights = Array.from({ length: 30 }, (_, i) => { const t = wallTime(q.year, q.month, q.day + i, 21, p.tz), age = moonAge(t); return { t, age, lit: (1 - cos(age)) / 2 }; });
      const a = wallTime(q.year, q.month, q.day, 0, p.tz);
      const main = this._config.month_style === "phases" ? ["new", "first_quarter", "full", "last_quarter"].flatMap((id, k) => phases(a, a + 92 * DAY, k * 90).map((t) => ({ id, t, age: k * 90, lit: [0, 0.5, 1, 0.5][k], day: dayNumber(t, p.tz) - dayNumber(now, p.tz) }))).sort((x, y) => x.t - y.t) : null;
      return { nights, phases: main, fresh: phases(a, a + 31 * DAY, 0)[0], full: phases(a, a + 31 * DAY, 180)[0], q };
    }
    _monthText(view, p) {
      const { dates, strip, reel, prev, mid, next } = this._$, d = view.month, style = this._config.month_style, main = d.phases, list = main || d.nights, pos = this._night = Math.min(this._night, list.length - 1), at = list[pos];
      /* Dates never break in the middle */
      const long = (t) => this._day(t, p.tz, { weekday: "short", month: "short", day: "numeric" }).replace(/ /g, "\u00a0"), today = dayNumber(d.nights[0].t, p.tz);
      const dayOf = (i) => (main ? main[i].day : i), events = (i) => view.marks.filter((q) => q.i === dayOf(i)), names = (i) => events(i).map((q) => this._title(this._enrich(q.e, p), this._vars(q.e, p)));
      /* The exact day of new and full moon, even when the evening is already a bit past it */
      const phase = (q) => { const exact = [["moon_new", d.fresh], ["moon_full", d.full]].find(([, t]) => t && dayNumber(t, p.tz) === dayNumber(q.t, p.tz)); return this._raw(main ? `moon_${q.id}` : exact ? exact[0] : moonPhase(q.age)); };
      const read = (i) => [...names(i), `${phase(list[i])}, ${Math.round(list[i].lit * 100)}%`].join(", ");
      view.night = dayOf(pos);

      dates.hidden = !!main;
      put(dates, [["month_new", d.fresh], ["month_full", d.full]].filter((q) => q[1]).sort((a, b) => a[1] - b[1]).map(([k, t]) => { const i = dayNumber(t, p.tz) - today; return `<button type="button" data-i="${i}"${i === pos ? ' class="on"' : ""}>${esc(this._tr(k, { date: long(t) }))}</button>`; }).join(""));
      if (main) put(mid, `<b>${esc([...names(pos), phase(at)].join(", "))}</b><span>${esc(`${long(at.t)}, ${this._time(at.t, p.tz)}, ${this._inDays(at.day)}`)}</span>`);
      else put(mid, `<b>${esc(pos ? long(at.t) : this._raw("month_tonight"))}</b><span>${esc(read(pos))}</span>`);
      prev.disabled = pos === 0; next.disabled = pos === list.length - 1;
      const [back, on] = this._lang() === "it" ? ["Indietro", "Avanti"] : ["Back", "Forward"];
      prev.setAttribute("aria-label", back); next.setAttribute("aria-label", on);

      const label = `${this._raw("month_new").replace(/\s*\{.*/, "")}, ${this._raw("month_full").replace(/\s*\{.*/, "")}`;
      strip.hidden = style !== "strip"; reel.hidden = style === "strip";
      if (style === "strip") {
        strip.setAttribute("aria-valuemin", 1); strip.setAttribute("aria-valuemax", 30); strip.setAttribute("aria-valuenow", pos + 1); strip.setAttribute("aria-valuetext", `${long(at.t)}, ${read(pos)}`);
        strip.setAttribute("aria-label", label);
        return;
      }

      /* The row of big moons is drawn once a day, after that only the marked one changes */
      const room = this._width - 12, size = main ? 52 : 34, many = main ? clamp(Math.floor(room / 78), 3, 6) : clamp(Math.floor(room / 46), 5, 11);
      reel.className = main ? "reel big" : "reel"; reel.style.setProperty("--cell", `${room / many}px`); reel.style.setProperty("--size", `${size}px`); reel.setAttribute("aria-label", label);
      const html = list.map((q, i) => {
        const num = parts(q.t, p.tz).day, first = i === 0 || num === 1, short = this._day(q.t, p.tz);
        return `<button type="button" data-i="${i}" aria-label="${esc(`${long(q.t)}, ${read(i)}`)}"><span>${esc(main ? phase(q) : this._day(q.t, p.tz, { weekday: "short" }))}</span><canvas width="${size * 2}" height="${size * 2}"></canvas><b>${esc(main || first ? short : num)}</b><i>${events(i).slice(0, 3).map((k) => `<u style="background:${DOT(k.e.id)}"></u>`).join("")}</i></button>`;
      }).join("");
      if (reel._html !== html) {
        put(reel, html); this._reeled = null;
        const south = p.lat < 0;
        reel.querySelectorAll("canvas").forEach((c, i) => { const g = c.getContext("2d"), q = list[i]; g.scale(2, 2); paintMoon(g, size / 2, size / 2, size / 2, { lit: q.lit, tilt: q.age > 180 !== south ? 180 : 0, dark: "#30365f" }); });
      }
      if (this._reeled === pos) return;
      const jump = this._reeled === null; this._reeled = pos;
      reel.querySelectorAll("button").forEach((b, i) => {
        b.setAttribute("aria-current", i === pos); b.tabIndex = i === pos ? 0 : -1;
        if (i === pos) reel.scrollTo({ left: b.offsetLeft - (reel.clientWidth - b.offsetWidth) / 2, behavior: jump || (this._still && this._still.matches) ? "auto" : "smooth" });
      });
    }

    /* ---- Drawing ---- */
    _height(title = this._view.p.title) { return Math.round(clamp(this._width * 0.665, 212, 252)) - (title ? 0 : 20); }
    _fit(c, w, h) {
      const d = Math.min(2, window.devicePixelRatio || 1), a = Math.round(w * d), b = Math.round(h * d);
      if (c.width !== a || c.height !== b) { c.width = a; c.height = b; c.style.height = `${h}px`; }
      const g = c.getContext("2d");
      g.setTransform(d, 0, 0, d, 0, 0);
      return g;
    }

    /* The parts of the horizon that only change once a minute, on two layers: sky below, path and moon above */
    _bake(v) {
      const w = this._width, h = this._height();
      FONT = getComputedStyle(this).fontFamily || "sans-serif"; SMALL = 11;
      if (v.horizon) {
        this._under = this._under || document.createElement("canvas"); this._over = this._over || document.createElement("canvas");
        const g = this._fit(this._under, w, h), o = this._fit(this._over, w, h), { pts, dark, times, peak } = v.sky, n = v.n, base = h - 60, { m, now, p } = v;
        const X = (t) => ((t - n.start) / DAY) * w, slope = Math.min(base - (p.title ? 88 : 68), 66 + Math.max(0, peak) * 0.5) / Math.max(peak, 20), drop = 22, Y = (e) => (e >= 0 ? base - e * slope : base + drop * (1 - Math.exp((e * slope) / drop)));
        const at = (x) => { const f = clamp((x / w) * 144, 0, 143.999), i = Math.floor(f); return { sun: lerp(pts[i].sun, pts[i + 1].sun, f - i), moon: lerp(pts[i].moon, pts[i + 1].moon, f - i) }; };
        v.geo = { at, base };
        /* The sky from noon to noon: each column has the color of its own hour */
        g.clearRect(0, 0, w, h);
        const hour = w / 24, soft = (x, k) => {
          /* Averaged over a couple of hours, so that dusk and dawn melt into the night */
          const sum = [0, 0, 0]; let all = 0;
          for (let i = -4; i <= 4; i++) { const u = Math.exp(-i * i / 7); hex(skyColors(at(clamp(x + i * hour * 0.36, 0, w)).sun)[k]).forEach((c, j) => (sum[j] += c * u)); all += u; }
          return `#${sum.map((c) => Math.round(c / all).toString(16).padStart(2, "0")).join("")}`;
        };
        for (let x = 0; x < w; x += 2) {
          const top = soft(x + 1, "top"), low = soft(x + 1, "low"), q = g.createLinearGradient(0, 0, 0, base);
          q.addColorStop(0, top); q.addColorStop(0.45, mix(top, low, 0.1)); q.addColorStop(0.8, mix(top, low, 0.55)); q.addColorStop(1, low); g.fillStyle = q;
          /* Wider than the step, so that no seam shows on screens with 125% or 150% scaling */
          g.fillRect(x, 0, 3.5, base);
        }
        g.save(); g.beginPath(); g.rect(0, 0, w, base); g.clip();
        for (const t of [n.set, n.rise]) if (t !== null) { g.save(); g.translate(X(t), base); g.scale(1.5, 1); glow(g, 0, 0, hour * 3.4 + 20, "#ffb067", 0.6); g.restore(); }
        g.restore();
        /* The light of this moment over the whole night: pale by day, warm at dusk, dark at night */
        const mood = skyColors(m.sun), tone = g.createLinearGradient(0, 0, 0, base);
        tone.addColorStop(0, rgba(mood.top, 0.5)); tone.addColorStop(0.5, rgba(mix(mood.top, mood.low, 0.2), 0.46)); tone.addColorStop(1, rgba(mood.low, 0.4)); g.fillStyle = tone; g.fillRect(0, 0, w, base);
        g.fillStyle = GROUND; g.fillRect(0, base, w, h - base);

        o.clearRect(0, 0, w, h);
        const x = X(now), y = Y(m.el), path = pts.map((q) => [X(q.t), Y(q.moon)]), isUp = m.el > HORIZON, night = clamp((-m.sun - 2) / 10);
        const area = (a, b, alpha) => {
          o.save(); o.beginPath(); o.rect(a, 0, b - a, base); o.clip(); trace(o, path); o.lineTo(w, h); o.lineTo(0, h);
          const q = o.createLinearGradient(0, Y(peak), 0, base); q.addColorStop(0, rgba("#f6ecca", alpha)); q.addColorStop(1, rgba("#f6ecca", alpha * 0.45)); o.fillStyle = q; o.fill(); o.restore();
        };
        area(x, w, 0.1 + 0.1 * m.lit); area(0, x, 0.28 + 0.42 * m.lit);
        o.save(); o.beginPath(); o.rect(0, base, x, h - base); o.clip(); trace(o, path); o.lineTo(w, base); o.lineTo(0, base); o.fillStyle = "rgba(120,130,200,.28)"; o.fill(); o.restore();
        line(o, path, "rgba(255,255,255,.62)", 1.5);
        o.save(); o.beginPath(); o.rect(0, 0, x, h); o.clip(); line(o, path, "#f6ecca", 2); o.restore();
        o.fillStyle = "rgba(255,255,255,.5)"; o.fillRect(0, base - 0.5, w, 1);
        for (const [a, b] of dark) { o.fillStyle = "#8f9bff"; box(o, X(a), base - 1.5, Math.max(3, X(b) - X(a)), 3, 1.5); }
        /* Moonrise and moonset where the path crosses the horizon, sunset and sunrise below */
        const time = (t) => this._time(t, p.tz), r = times.find((q) => q.up), s = times.find((q) => !q.up);
        const ra = r && `↑ ${time(r.t)}`, sa = s && `↓ ${time(s.t)}`, rw = r ? wide(o, ra, 12, 500) : 0, sw = s ? wide(o, sa, 12, 500) : 0;
        let rx = r ? clamp(X(r.t), 8, w - rw - 8) : 0, sx = s ? clamp(X(s.t) - sw, 8, w - sw - 8) : 0;
        if (r && s && rx < sx + sw + 8 && sx < rx + rw + 8) { const c = (rx + rw + sx) / 2, right = X(s.t) > X(r.t); rx = right ? c - rw - 5 : c + 5; sx = right ? c + 5 : c - sw - 5; }
        /* Step aside for the moon when it sits on a label */
        const mx = clamp(x, 18, w - 18), near = y > base - 14;
        if (r && near && rx < mx + 14 && rx + rw > mx - 14) rx = mx + 16 + rw < w ? mx + 16 : mx - 16 - rw;
        if (s && near && sx < mx + 14 && sx + sw > mx - 14) sx = mx - 16 - sw > 0 ? mx - 16 - sw : mx + 16;
        if (r) txt(o, ra, rx, base + 17, 12, { w: 500 });
        if (s) txt(o, sa, sx, base + 17, 12, { w: 500 });
        for (const t of [n.set, n.rise]) {
          if (t === null) continue;
          const q = time(t), tw = wide(o, q, 12), k = clamp(X(t) - (tw + 15) / 2, 14, w - tw - 29), ly = h - 11;
          o.fillStyle = "#ffd45e"; o.beginPath(); o.arc(k + 5, ly - 1, 4.5, PI, TAU); o.fill(); o.fillRect(k - 1, ly, 12, 1.4);
          txt(o, q, k + 15, ly + 1, 12, { c: "rgba(255,255,255,.82)" });
        }
        if (isUp) {
          line(o, [[mx, base], [mx, Math.min(base, y + 16)]], "rgba(255,255,255,.7)", 1.2, [2, 3]);
          o.save(); o.beginPath(); o.rect(0, 0, w, base); o.clip(); glow(o, mx, y, 34 + 34 * m.lit, "#f6eccb", (0.25 + 0.4 * m.lit) * (0.35 + 0.65 * night)); o.restore();
        }
        o.globalAlpha = isUp ? 1 : 0.55;
        paintMoon(o, mx, y, isUp ? 16 : 11, { lit: m.lit, tilt: m.tilt, face: m.face, dark: night > 0.3 ? "#2b3150" : isUp ? "rgba(70,100,150,.45)" : "#2b3150" }); o.globalAlpha = 1;
        v.geo.moon = [mx, y];
      }
      if (v.month && this._config.month_style === "strip") this._drawMonth(v);
    }

    _drawMonth(v) {
      const c = this._$.strip, w = this._width, h = 100, g = this._fit(c, w, h), d = v.month, gap = this._gap(), cy = 41, amp = 19, r = Math.min(gap * 0.46, 7.5), pick = this._night, south = v.p.lat < 0;
      g.clearRect(0, 0, w, h);
      const Y = (age) => cy + amp * cos(age), wave = [];
      for (let i = 0; i <= 29; i += 0.25) { const a = d.nights[Math.floor(i)], b = d.nights[Math.min(29, Math.floor(i) + 1)]; wave.push([16 + i * gap, Y(a.age + mod(b.age - a.age) * (i % 1))]); }
      line(g, wave, "rgba(255,255,255,.2)", 1.2);
      const spot = (q, i) => {
        const x = 16 + i * gap, y = Y(q.age), on = i === pick, s = on ? Math.max(9.5, r * 1.35) : r;
        if (on) { disc(g, x, y, s + 3.5, GROUND); glow(g, x, y, s * 2.6, "#f6eccb", 0.3); ring(g, x, y, s + 3, "#ffd86b", 1.6); }
        paintMoon(g, x, y, s, { lit: q.lit, tilt: q.age > 180 !== south ? 180 : 0, dark: "#30365f" });
      };
      d.nights.forEach((q, i) => i !== pick && spot(q, i)); spot(d.nights[pick], pick);
      const seen = {};
      for (const { e, i } of v.marks) { const k = seen[i] = (seen[i] || 0) + 1; disc(g, 16 + i * gap, 73 + (k - 1) * 5.5, 2.2, DOT(e.id)); }
      /* Dates on Mondays */
      let last = null;
      d.nights.forEach((q, i) => {
        const dow = new Date(q.t + tzOffset(q.t, v.p.tz)).getUTCDay(), mon = parts(q.t, v.p.tz).month;
        if (dow !== 1 || i > 28) return;
        const label = mon !== last ? this._day(q.t, v.p.tz) : this._day(q.t, v.p.tz, { day: "numeric" });
        last = mon;
        const tw = wide(g, label, 11.5), x = clamp(16 + i * gap, tw / 2 + 12, w - tw / 2 - 12);
        txt(g, label, x, 93, 11.5, { al: "center", c: "rgba(255,255,255,.74)" });
      });
    }

    _paint(v) {
      if (v.horizon) this._paintHorizon(v);
      if (v.open) this._paintEvent(v);
    }

    _paintHorizon(v) {
      const w = this._width, h = this._height(), g = this._fit(this._$.hz.querySelector("canvas"), w, h), t = this._sky || 3, { at, base, moon: spot } = v.geo, n = Math.round((w * base) / 780);
      g.drawImage(this._under, 0, 0, w, h);
      /* Stars where it is dark, fading where the moon is up and bright */
      for (let i = 0; i < n; i++) {
        const x = rnd(i) * w, q = at(x), a = clamp((-q.sun - 6) / 10) * (0.35 + 0.65 * clamp((-v.m.sun - 3) / 9)) * (1 - 0.84 * v.m.lit * clamp(sin(q.moon) * 1.8 + 0.2)) * (0.3 + 0.7 * rnd(i + 9)) * (0.75 + 0.25 * Math.sin(t * (0.6 + rnd(i + 5) * 1.6) + i));
        if (a < 0.02) continue;
        g.globalAlpha = a; disc(g, x, rnd(i + 3) ** 1.15 * (base - 6), rnd(i + 7) > 0.9 ? 1.4 : 0.8, "#fff");
      }
      g.globalAlpha = 1;
      if (this._config.clouds && this._config.weather_entity) {
        g.save(); g.beginPath(); g.rect(0, 0, w, base); g.clip();
        const k = Math.round(w / 26);
        for (let i = 0; i <= k; i++) {
          const x = (i / k) * w, c = this._cloudAt(v.n.start + (i / k) * DAY);
          if (c !== null && c > 20) cloud(g, x + Math.sin(t * 0.12 + i * 2) * 7, 26 + rnd(i + 20) * (base - 62), 84 + rnd(i + 30) * 66, ((c - 20) / 80) * 0.72);
        }
        g.restore();
      }
      g.drawImage(this._over, 0, 0, w, h);
      return spot;
    }

    _paintEvent(v) {
      const w = this._width, h = Math.max(212, this._height()), node = this._$.ev, g = this._fit(node.querySelector("canvas"), w, h), e = v.e, p = v.p, k = Math.min(h / H, w / W), now = this._now;
      /* From card pixels to the 340 x 226 drawing space, centered and aligned to the bottom */
      const x0 = (w - W * k) / 2, y0 = h - H * k;
      L = -x0 / k; R = W + x0 / k; T = -y0 / k; SMALL = 11 / k; FONT = getComputedStyle(this).fontFamily || "sans-serif";
      g.save(); g.translate(x0, y0); g.scale(k, k);
      const live = v.phase === "now" && now >= e.start && now <= e.end;
      const s = {
        e, now, live, lat: p.lat, cloud: v.cloud, month: e.month, points: this._points(),
        v: (key, swap) => this._tr(key, swap, v.vars), time: (t) => this._time(t, p.tz), day: (t, o) => this._day(t, p.tz, o), km: (x) => this._km(x), num: (x, d) => this._number(x, d), dir: (a) => this._dir(a),
        minutes: (t) => { const q = parts(t, p.tz); return q.hour * 60 + q.minute; },
        hour: (t) => { const q = parts(t, p.tz).hour; return this._ampm() ? `${q % 12 || 12}${q < 12 ? "a" : "p"}` : String(q).padStart(2, "0"); },
        moon: (t) => moon(t, p.lat, p.lon), shadow: (t) => shadow(t, p.lat, p.lon), bite: (t) => bite(t, p.lat, p.lon),
      };
      const said = [].concat(SCENES[e.id][v.side](g, this._clock, s));
      if (e.id !== "iss") veil(g, this._clock, v.cloud);
      g.restore();
      put(node.querySelector(".big"), esc(said[1] || v.title)); put(node.querySelector(".hd .sub"), esc(said[0]));
      const label = `${said[1] || v.title}, ${said[0]}`;
      if (node.getAttribute("aria-label") !== label && !(this._spoken > Date.now() - 5000)) { node.setAttribute("aria-label", label); this._spoken = Date.now(); }
    }

    /* Moves only while the card is on screen. Calm: full speed for 20 seconds, then slow and with fewer frames. */
    _run() {
      const still = this._config && (this._config.motion === "still" || (this._still && this._still.matches));
      if (still) { if (this._view && this._view.open) { const t = this._view.e.id === "iss" && this._view.side === "effect" ? 13 : 5; if (this._clock !== t) { this._clock = t; this._paint(this._view); } } return; }
      if (this._raf || !this._seen || !this.isConnected || !this._view) return;
      let last = 0;
      const step = (ts) => {
        if (!this._seen || !this.isConnected || (this._still && this._still.matches) || this._config.motion === "still") { this._raf = 0; return; }
        this._raf = requestAnimationFrame(step);
        const v = this._view;
        if (!v.open && !v.horizon) return;
        const slow = this._config.motion === "calm" && this._opened > 20, wait = v.open ? (slow ? 78 : 31) : slow ? 240 : 110;
        if (!last) last = ts - wait;
        if (ts - last < wait) return;
        const dt = Math.min(0.3, (ts - last) / 1000);
        last = ts;
        this._opened = (this._opened || 0) + dt; this._clock += dt * (slow ? 0.4 : 1); this._sky = (this._sky || 3) + dt * (slow ? 0.5 : 1);
        this._paint(v);
      };
      this._raf = requestAnimationFrame(step);
    }
  }

  /* ------------------------------------------------------------------ */
  /* Visual editor, built on Home Assistant's own form                   */
  /* ------------------------------------------------------------------ */
  const EVENT_DEFAULTS = Object.fromEntries(EVENTS.map((id) => [id, "both"]));
  function editorSchema(E, X) {
    const toggle = (name) => ({ name, selector: { boolean: {} } }), days = (name, max) => ({ name, selector: { number: { min: 0, max, step: 1, mode: "box" } } });
    const entity = (name, domain) => ({ name, selector: { entity: { filter: [{ domain }] } } });
    const choice = (name, list, own) => ({ name, selector: { select: { mode: "dropdown", custom_value: !!own, options: list.map((value) => ({ value, label: name === "language" && value !== "auto" ? { en: "English", it: "Italiano" }[value] : E[value] })) } } });
    const texts = (group, icon) => ({ type: "expandable", name: "texts", title: E[`_t_${group}`], icon, schema: TEXT_GROUPS[group].map((name) => ({ name, selector: { text: {} } })) });
    return [
      { name: "name", selector: { text: {} } },
      toggle("show_header"),
      { type: "grid", name: "", schema: [choice("language", OPTIONS.language), choice("motion", OPTIONS.motion)] },
      { type: "expandable", title: E._moon, icon: "mdi:moon-waning-crescent", schema: [
        toggle("horizon"), toggle("month"), choice("month_style", OPTIONS.month_style),
        { name: "fields", selector: { select: { multiple: true, mode: "dropdown", options: FIELDS.map((value) => ({ value, label: X[`field_${value}`] })) } } },
        toggle("field_icons"),
      ] },
      { type: "expandable", title: E._ev, icon: "mdi:creation", schema: [
        toggle("event_bar"), toggle("wiki"),
        { type: "grid", name: "", schema: [days("event_days", 60), days("diagram_days", 60), choice("event_view", OPTIONS.event_view), choice("event_color", ["event"], true)] },
        choice("preview_event", ["none", ...EVENTS]),
      ] },
      { type: "expandable", name: "events", title: E._pick, icon: "mdi:star-shooting", schema: [{ type: "grid", name: "", schema: EVENTS.map((id) => choice(id, MODES)) }] },
      { type: "expandable", name: "icons", title: E._icons, icon: "mdi:shape-outline", schema: [{ type: "grid", name: "", schema: [...EVENTS, ...FIELDS, "wiki"].map((name) => ({ name, label: name === "wiki" ? "Wikipedia" : name in EVENT_DEFAULTS ? E[name] : X[`field_${name}`], selector: { icon: { placeholder: ICONS[name] } } })) }] },
      { type: "expandable", title: E._live, icon: "mdi:satellite-variant", schema: [entity("weather_entity", "weather"), toggle("clouds"), entity("iss_entity", "sensor"), entity("aurora_entity", "sensor"), days("aurora_from", 100)] },
      texts("moon", "mdi:moon-full"), texts("events", "mdi:calendar-star"), texts("scenes", "mdi:movie-open-star-outline"), texts("words", "mdi:format-letter-case"),
      { type: "expandable", title: E._loc, icon: "mdi:map-marker-outline", schema: [
        { type: "grid", name: "", schema: [
          { name: "latitude", selector: { number: { min: -90, max: 90, step: "any", mode: "box" } } },
          { name: "longitude", selector: { number: { min: -180, max: 180, step: "any", mode: "box" } } },
        ] },
        { name: "time_zone", selector: { text: {} } },
      ] },
    ];
  }

  /* Keep the YAML short: drop empty fields and defaults */
  function tidy(value) {
    const keep = (o) => Object.fromEntries(Object.entries(o || {}).filter(([, v]) => v !== "" && v !== null && v !== undefined));
    const config = keep({ ...value, texts: keep(value.texts), icons: keep(value.icons), events: Object.fromEntries(Object.entries(keep(value.events)).filter(([, v]) => v !== "both")) });
    for (const k of ["texts", "icons", "events"]) if (!Object.keys(config[k]).length) delete config[k];
    for (const [k, v] of Object.entries(DEFAULTS)) if (JSON.stringify(config[k]) === JSON.stringify(v)) delete config[k];
    const { type, ...rest } = config;
    return type ? { type, ...rest } : rest;
  }

  class MaiHaLunarCardEditor extends HTMLElement {
    setConfig(config) { this._config = config; this._render(); }
    set hass(hass) { this._hass = hass; this._render(); }

    _render() {
      if (!this._config || !this._hass) return;
      const lang = (this._hass.language || "en").startsWith("it") ? "it" : "en";
      if (!this._form) {
        this._form = document.createElement("ha-form");
        this._form.addEventListener("value-changed", (e) => {
          e.stopPropagation();
          this._config = tidy(e.detail.value);
          this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
          this._render();
        });
        this.append(this._form);
      }
      if (lang !== this._lang) {
        const E = EDITOR[lang], X = TEXTS[lang];
        this._lang = lang;
        this._form.schema = editorSchema(E, X);
        this._form.computeLabel = (s) => s.label || E[s.name] || (X[s.name] ? s.name.replace(/_/g, " ") : s.title || s.name);
        this._form.computeHelper = (s) => (X[s.name] ? `${E._default}: ${X[s.name]}` : undefined);
      }
      this._form.hass = this._hass;
      const data = { ...DEFAULTS, ...this._config };
      this._form.data = { ...data, texts: data.texts || {}, icons: data.icons || {}, events: { ...EVENT_DEFAULTS, ...data.events } };
    }
  }

  /* Home Assistant 2026.6 and newer offer cards for the entity you pick: this one for the moon phase, northern lights and station sensors */
  function suggestion(hass, id) {
    const s = hass.states[id], from = ((hass.entities || {})[id] || {}).platform;
    if (!s || !id.startsWith("sensor.")) return null;
    const own = Array.isArray(s.attributes.passes) ? { iss_entity: id } : from === "aurora" ? { aurora_entity: id } : from === "moon" ? {} : null;
    return own && { config: { type: `custom:${TAG}`, ...MaiHaLunarCard.getStubConfig(hass), ...own } };
  }

  MaiHaLunarCard.lib = {
    suggestion, VERSION, TEXTS, TEXT_GROUPS, EDITOR, OPTIONS, MODES, FIELDS, DEFAULTS, EVENTS, COLORS, ICONS, WIKI, wikiPage, SCENES, moonGeo, sunGeo, planetGeo, centuries, moon, moonEl, sunEl, moonPhase, phases, night, darkSky, moonTimes,
    lunarEclipse, solarEclipse, bite, cover, findEvents, phaseOf, pickEvent, nextPass, kpNeeded, clearSky, wallTime, dayNumber, parts, inkOn, editorSchema, tidy,
  };

  if (!customElements.get(TAG)) {
    customElements.define(TAG, MaiHaLunarCard);
    customElements.define(`${TAG}-editor`, MaiHaLunarCardEditor);
    window.customCards = window.customCards || [];
    window.customCards.push({
      type: TAG, name: "mAI HA Lunar Card", preview: true,
      description: "Moon horizon, month of moons and rare sky events, based on your Home Assistant location.",
      documentationURL: "https://github.com/LeonardoGandini/mAI-ha-lunar-card",
      getEntitySuggestion: suggestion,
    });
    console.info(`%c mAI HA Lunar Card %c ${VERSION} `, "background:#f3e4ba;color:#14162b", "background:#14162b;color:#fff");
  }
}

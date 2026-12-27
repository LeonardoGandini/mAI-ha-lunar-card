import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

// The card is a plain browser script. These stand-ins let the whole card run and draw without a browser.
const paint = () => new Proxy({}, {
  get: (o, k) => (k in o ? o[k] : k === 'measureText' ? (s) => ({ width: String(s).length * 6.3 }) : /Gradient$/.test(String(k)) ? () => ({ addColorStop(at, c) { assert.ok(at >= 0 && at <= 1 && !/NaN|undefined/.test(c), `gradient ${at} ${c}`); } })
    : (...a) => { for (const v of a) assert.ok(typeof v !== 'number' || Number.isFinite(v), `${String(k)}(${a})`); }),
  set: (o, k, v) => { o[k] = v; return true; },
});
class Node {
  constructor() { this.style = { setProperty(k, v) { assert.ok(!/NaN|undefined/.test(v), `${k} ${v}`); } }; this.kids = {}; this.attributes = {}; this.innerHTML = ''; this.ctx = paint(); }
  addEventListener() {}
  setAttribute(k, v) { this.attributes[k] = v; }
  getAttribute(k) { return this.attributes[k]; }
  getContext() { return this.ctx; }
  querySelector(q) { return (this.kids[q] ??= new Node()); }
  querySelectorAll() { return []; }
  getElementById(q) { return this.querySelector(q); }
}
const registry = new Map();
const context = {
  HTMLElement: class extends Node { get isConnected() { return true; } attachShadow() { return (this.shadowRoot = new Node()); } },
  CustomEvent: class {}, window: { devicePixelRatio: 1 }, console: { info() {}, warn() {} }, document: { createElement: () => new Node() },
  getComputedStyle: () => ({ fontFamily: 'sans-serif' }), requestAnimationFrame: () => 1, cancelAnimationFrame() {}, setTimeout: () => 0, clearTimeout() {}, Intl, Date, Math,
  customElements: { get: (k) => registry.get(k), define: (k, v) => registry.set(k, v) },
};
vm.runInNewContext(readFileSync(new URL('../dist/mai-ha-lunar-card.js', import.meta.url), 'utf8'), context);
const Card = registry.get('mai-ha-lunar-card');
const { TEXTS, TEXT_GROUPS, EDITOR, OPTIONS, EVENTS, FIELDS, DEFAULTS, MODES, ICONS, COLORS, WIKI, wikiPage, editorSchema, moon, moonPhase, moonTimes, phases, night, darkSky, lunarEclipse, findEvents, phaseOf, pickEvent, nextPass, kpNeeded, bite, tidy } = Card.lib;

const MILANO = [45.4642, 9.19, 'Europe/Rome'], EDINBURGH = [55.9533, -3.1883, 'Europe/London'];
const DAY = 864e5, HOUR = 36e5, MIN = 6e4;
const at = (text) => Date.parse(`${text}Z`.replace(' ', 'T'));
const near = (ms, text, minutes = 1) => assert.ok(Math.abs(ms - at(text)) <= minutes * MIN, `expected ${text}, got ${new Date(ms).toISOString()}`);
const hass = (place, states = {}, language = 'en') => ({
  language, locale: { number_format: 'language', time_format: '24' }, states,
  config: { latitude: place[0], longitude: place[1], time_zone: place[2], location_name: 'Home', unit_system: { length: 'km' } },
});
function card(config, h, now, width = 420) {
  const c = new Card();
  c.previewNow = now; c._width = width;
  c.setConfig(config);
  c.hass = h;
  return c;
}

test('moonrise and moonset, checked with the ephem library', () => {
  const reference = [
    [MILANO, '2026-12-27 12:00', '2026-12-27 20:15:07', '2026-12-28 09:58:54'],
    [MILANO, '2027-03-03 12:00', '2027-03-04 04:14:35', '2027-03-03 12:07:20'],
    [MILANO, '2027-06-19 12:00', '2027-06-19 20:04:52', '2027-06-20 04:24:08'],
    [MILANO, '2027-10-09 12:00', '2027-10-09 14:14:38', '2027-10-10 00:04:07'],
    [EDINBURGH, '2026-12-27 12:00', '2026-12-27 20:44:52', '2026-12-28 11:03:05'],
    [EDINBURGH, '2027-03-03 12:00', '2027-03-04 05:58:55', '2027-03-04 13:13:07'],
    [EDINBURGH, '2027-06-19 12:00', '2027-06-19 22:04:14', '2027-06-20 04:08:36'],
    [EDINBURGH, '2027-10-09 12:00', '2027-10-09 15:43:05', '2027-10-10 00:20:50'],
  ];
  for (const [place, from, rise, set] of reference) {
    const list = moonTimes(at(from), at(from) + 30 * HOUR, place[0], place[1]);
    near(list.find((q) => q.up).t, rise, 0.5);
    near(list.find((q) => !q.up).t, set, 0.5);
  }
});

test('new and full moons', () => {
  const a = at('2027-01-01 00:00'), [fresh] = phases(a, a + 20 * DAY, 0), [full] = phases(a, a + 30 * DAY, 180);
  near(fresh, '2027-01-07 20:24:30', 0.7);
  near(full, '2027-01-22 12:17');
  assert.deepEqual([0, 180].map((k) => phases(a, a + 365 * DAY, k).length), [13, 12]);
});

test('phase names: new, full and quarters only around the exact moment', () => {
  assert.deepEqual([0, 6, 20, 90, 100, 175, 180, 200, 270, 300, 355].map(moonPhase), ['moon_new', 'moon_new', 'moon_waxing_crescent', 'moon_first_quarter', 'moon_waxing_gibbous',
    'moon_full', 'moon_full', 'moon_waning_gibbous', 'moon_last_quarter', 'moon_waning_crescent', 'moon_new']);
});

test('the night runs from solar noon to solar noon', () => {
  const n = night(at('2026-12-27 14:30'), ...MILANO);
  near(n.set, '2026-12-27 15:46', 1);
  near(n.rise, '2026-12-28 07:02', 1);
  assert.equal(n.end - n.start, DAY);
  assert.equal(night(at('2026-12-21 12:00'), 78.2, 15.6).set, null);
});

test('dark sky: no sun, no twilight, no moon', () => {
  const d = darkSky(at('2026-12-27 14:30'), ...MILANO);
  near(d.start, '2026-12-27 17:34', 1);
  near(d.end, '2026-12-27 20:15', 1);
  assert.equal(darkSky(at('2027-06-21 12:00'), ...EDINBURGH), null);
});

test('total lunar eclipse of December 31, 2028', () => {
  const e = lunarEclipse(phases(at('2028-12-25 00:00'), at('2029-01-05 00:00'), 180)[0]);
  assert.ok(e.mag > 1.24 && e.mag < 1.26);
  near(e.u1, '2028-12-31 15:07'); near(e.u2, '2028-12-31 16:16'); near(e.max, '2028-12-31 16:52'); near(e.u3, '2028-12-31 17:28', 1.5); near(e.u4, '2028-12-31 18:36', 1.5);
});

test('solar eclipse of August 2, 2027 in both cities', () => {
  const find = (p) => findEvents(at('2027-07-30 00:00'), at('2027-08-05 00:00'), ...p, ['solar'])[0], m = find(MILANO), e = find(EDINBURGH);
  near(m.start, '2027-08-02 08:02', 0.2); near(m.max, '2027-08-02 09:08', 0.5); near(m.end, '2027-08-02 10:17:30', 0.2);
  assert.equal(Math.round(m.covered * 100), 62);
  assert.equal(Math.round(e.covered * 100), 27);
  /* The moon comes in from the right and covers the lower part */
  const start = bite(m.start + 5 * MIN, ...MILANO), mid = bite(m.max, ...MILANO);
  assert.ok(start.x > 0 && mid.y < 0);
});

test('two years of events in Milano', () => {
  const day = (ms) => new Intl.DateTimeFormat('sv', { timeZone: MILANO[2], dateStyle: 'short' }).format(ms);
  const all = [...findEvents(at('2026-12-27 00:00'), at('2029-01-05 00:00'), ...MILANO)], season = all.filter((e) => e.id === 'season');
  assert.equal(season.length, 8);
  near(season[0].t, '2027-03-20 20:25', 3);
  assert.ok(all.filter((e) => e.shower === 'geminids').length === 2);
  const list = all.filter((e) => !['shine', 'meteor', 'season'].includes(e.id)).map((e) => `${e.id} ${day(e.start)}`);
  assert.deepEqual(list, ['super 2027-01-22', 'solar 2027-08-02', 'black 2027-08-31', 'harvest 2027-09-15', 'pair 2027-11-24', 'lunar 2028-01-12', 'solar 2028-01-26',
    'super 2028-02-10', 'super 2028-03-10', 'occ 2028-05-25', 'lunar 2028-07-06', 'harvest 2028-10-03', 'pair 2028-11-10', 'blue 2028-12-31', 'lunar 2028-12-31']);
});

test('the best hours for the Quadrantids', () => {
  const [e] = findEvents(at('2027-01-01 00:00'), at('2027-01-10 00:00'), ...MILANO, ['meteor']);
  assert.equal(e.shower, 'quadrantids');
  near(e.max, '2027-01-04 03:30', 45);
  assert.ok(e.start < e.max && e.max < e.end && e.lit < 0.15 && !e.up);
  /* 80 an hour in the IMO calendar for 2027, with the radiant straight up. Here it is 46 degrees high */
  assert.equal(Math.round(e.rate(e.max)), 58);
});

test('eclipses, against published times', () => {
  /* orbitalradar.com and absoluteeclipse.eu */
  const [solar] = findEvents(at('2027-08-01 00:00'), at('2027-08-03 00:00'), ...MILANO, ['solar']);
  near(solar.start, '2027-08-02 08:02'); near(solar.max, '2027-08-02 09:08'); near(solar.end, '2027-08-02 10:17');
  assert.equal(solar.covered.toFixed(3), '0.621');
  /* timeanddate.com for the start and end, Espenak for the middle */
  const e = lunarEclipse(phases(at('2028-12-30 00:00'), at('2029-01-01 00:00'), 180)[0]);
  near(e.u1, '2028-12-31 15:07:43', 0.5); near(e.max, '2028-12-31 16:52:02', 0.5); near(e.u4, '2028-12-31 18:36:30', 0.5);
});

test('places near the poles and in the south work too', () => {
  const north = findEvents(at('2026-12-27 00:00'), at('2027-12-31 00:00'), 78.2, 15.6, 'Arctic/Longyearbyen'), south = findEvents(at('2027-01-01 00:00'), at('2027-12-31 00:00'), -33.87, 151.2, 'Australia/Sydney', ['harvest']);
  assert.ok(north.length > 3);
  assert.equal(new Date(south[0].t).getUTCMonth(), 2);
});

test('when an event is announced, explained and shown', () => {
  const e = { id: 'super', start: 100 * DAY, end: 100.5 * DAY }, c = { ...DEFAULTS, events: {} }, p = (days, q = c, ev = e) => phaseOf(ev, days * DAY, q);
  assert.deepEqual([80, 91, 97.5, 99.6, 100.2, 101].map((d) => p(d)), [null, 'soon', 'near', 'night', 'now', null]);
  assert.equal(p(91, { ...c, event_days: 5 }), null);
  /* Frequent events are only announced shortly before */
  assert.equal(p(98.9, c, { ...e, id: 'shine' }), null);
  assert.equal(p(99.6, c, { ...e, id: 'iss' }), 'soon');
  const list = [{ id: 'blue', start: 100 * DAY, end: 101 * DAY }, { id: 'lunar', start: 100.1 * DAY, end: 100.2 * DAY }];
  assert.equal(pickEvent(list, 99 * DAY, c).e.id, 'lunar');
  assert.equal(pickEvent(list, 100.5 * DAY, c).e.id, 'blue');
  assert.equal(pickEvent(list, 99 * DAY, { ...c, events: { lunar: 'off' } }).e.id, 'blue');
});

test('space station passes from an N2YO list', () => {
  const pass = (start) => ({ startAz: 255.1, startEl: 10, startUTC: start, maxAz: 340, maxEl: 62.4, maxUTC: start + 170, endAz: 74, endEl: 11, endUTC: start + 330 });
  const e = nextPass([pass(3000), pass(1000), pass(2000)], 1400e3);
  assert.equal(e.start, 2000e3);
  assert.equal(e.top[1], 62.4);
  for (const none of [undefined, null, []]) assert.equal(nextPass(none, 0), null);
  assert.equal(nextPass([{ startUTC: 5 }], 0), null);
});

test('offered in the card picker for the sensors it can use', () => {
  const states = { 'sensor.moon_phase': {}, 'sensor.aurora_visibility_visibility': {}, 'binary_sensor.aurora_visibility_visibility_alert': {}, 'sensor.passes': { passes: [] }, 'sensor.kitchen': {}, 'weather.home': {} };
  const h = { states: Object.fromEntries(Object.entries(states).map(([entity_id, attributes]) => [entity_id, { entity_id, state: '1', attributes }])),
    entities: { 'sensor.moon_phase': { platform: 'moon' }, 'sensor.aurora_visibility_visibility': { platform: 'aurora' }, 'binary_sensor.aurora_visibility_visibility_alert': { platform: 'aurora' } } };
  const { getEntitySuggestion } = context.window.customCards[0], all = { type: 'custom:mai-ha-lunar-card', weather_entity: 'weather.home', aurora_entity: 'sensor.aurora_visibility_visibility', iss_entity: 'sensor.passes' };
  for (const id of ['sensor.moon_phase', 'sensor.aurora_visibility_visibility', 'sensor.passes']) assert.deepEqual({ ...getEntitySuggestion(h, id).config }, all, id);
  for (const id of ['sensor.kitchen', 'weather.home', 'binary_sensor.aurora_visibility_visibility_alert', 'sensor.gone']) assert.equal(getEntitySuggestion(h, id), null, id);
});

test('dates stay in one piece on a narrow card', () => {
  assert.match(card({}, hass(MILANO), at('2026-12-27 14:30'))._$.dates.innerHTML, /New moon Thu,\u00a0Jan\u00a07</);
});

test('moon phases: three styles, in both languages', () => {
  const now = at('2026-12-27 20:30'), text = (c) => c._$.mid.innerHTML.replace(/<\/b>/, ' | ').replace(/<[^>]+>/g, '').replace(/\u00a0/g, ' ');
  const read = (config, i, lang = 'en') => { const c = card(config, hass(MILANO, {}, lang), now); c._pickNight(i); return text(c); };
  assert.equal(read({}, 0), 'Tonight | Waning gibbous, 80%');
  assert.equal(read({ month_style: 'week' }, 11), 'Thu, Jan 7 | New moon, 0%');
  assert.equal(read({ month_style: 'week' }, 0, 'it'), 'Stasera | Gibbosa calante, 80%');
  assert.equal(read({ month_style: 'phases' }, 0), 'Last quarter | Wed, Dec 30, 19:59, in 3 days');
  assert.equal(read({ month_style: 'phases' }, 3), 'Supermoon, Full moon | Fri, Jan 22, 13:17, in 26 days');
  assert.equal(read({ month_style: 'phases' }, 1, 'it'), 'Luna nuova | gio 7 gen, 21:24, tra 11 giorni');
  for (const month_style of OPTIONS.month_style) for (const lang of ['en', 'it']) for (const width of [280, 360, 620]) {
    const c = card({ month_style }, hass(MILANO, {}, lang), now, width), last = month_style === 'phases' ? c._view.month.phases.length - 1 : 29, big = month_style !== 'strip';
    assert.equal(c._$.strip.hidden, big); assert.equal(c._$.reel.hidden, !big);
    assert.equal((c._$.reel.innerHTML.match(/<button/g) || []).length, big ? last + 1 : 0);
    assert.ok(!/[{}]|undefined|NaN/.test(c._$.reel.innerHTML + c._$.dates.innerHTML + text(c)));
    /* The arrows stop at both ends */
    c._pickNight(-1); assert.equal(c._night, 0); assert.ok(c._$.prev.disabled && !c._$.next.disabled);
    c._pickNight(999); assert.equal(c._night, last); assert.ok(!c._$.prev.disabled && c._$.next.disabled);
  }
  const { phases: main } = card({ month_style: 'phases' }, hass(MILANO), now)._view.month;
  assert.deepEqual([...main].slice(0, 5).map((q) => q.id), ['last_quarter', 'new', 'first_quarter', 'full', 'last_quarter']);
  assert.throws(() => card({ month_style: 'big' }, hass(MILANO), now), /month_style/);
});

test('an empty title takes its line away and makes the card shorter', () => {
  const now = at('2026-12-27 20:30'), make = (config) => card(config, hass(MILANO), now), head = (c) => c._$.hz.querySelector('.hd').innerHTML;
  const full = make({ name: 'Milano' });
  assert.match(head(full), />Milano<.*>21:30</);
  for (const config of [{}, { name: '' }, { name: '  ' }, { name: 'Milano', show_header: false }]) {
    const c = make(config);
    assert.ok(!/Milano|Home|21:30/.test(head(c)), JSON.stringify(config));
    assert.equal(full._height() - c._height(), 20);
  }
  /* New cards start with the name of the place, ready to be cleared */
  assert.equal(Card.getStubConfig(hass(MILANO)).name, 'Home');
});

test('activity needed for northern lights', () => {
  assert.equal(kpNeeded(...EDINBURGH), 5);
  assert.equal(kpNeeded(...MILANO), 9);
});

test('English and Italian have the same texts, values and editor labels', () => {
  const values = (s) => (s.match(/\{\w+\}/g) || []).sort().join();
  assert.equal(Object.keys(TEXTS.en).join(), Object.keys(TEXTS.it).join());
  for (const k of Object.keys(TEXTS.en)) assert.equal(values(TEXTS.en[k]), values(TEXTS.it[k]), k);
  assert.equal(Object.keys(EDITOR.en).join(), Object.keys(EDITOR.it).join());
  assert.equal(Object.values(TEXT_GROUPS).flatMap((g) => [...g]).sort().join(), Object.keys(TEXTS.en).sort().join());
});

test('no unfinished text and no long dashes on any card', () => {
  assert.ok(!/\u2014/.test(JSON.stringify([TEXTS, EDITOR])));
});

test('every event draws its diagram and its effect, in both languages', () => {
  for (const [place, language, width] of [[MILANO, 'it', 300], [EDINBURGH, 'en', 900]]) for (const id of EVENTS) {
    const c = card({ preview_event: id }, hass(place, {}, language), at('2026-12-27 14:30'), width), ev = c._$.ev;
    assert.equal(c._view.e.id, id);
    for (const side of ['diagram', 'effect']) {
      c._choose({ open: true, side });
      for (const t of [0.7, 6.5, 13, 21]) {
        c._clock = t; c._paint(c._view);
        const said = ev.querySelector('.hd .sub').innerHTML + ev.querySelector('.big').innerHTML;
        assert.ok(said.length > 5 && !/[{}]|undefined|NaN/.test(said), `${id} ${side} ${language}: ${said}`);
      }
    }
  }
});

test('the card through a whole eclipse day', () => {
  const seen = new Set(), c = card({}, hass(MILANO), at('2028-12-28 12:00'));
  for (let t = at('2028-12-28 12:00'); t < at('2029-01-01 12:00'); t += 47 * MIN) {
    c.previewNow = t; c._update();
    const v = c._view;
    seen.add(`${v.e ? v.e.id : '-'} ${v.phase || '-'} ${v.open ? v.side : 'horizon'}`);
    assert.ok(!/[{}]|undefined|NaN/.test(c._$.bar.innerHTML + c._$.fields.innerHTML + c._$.dates.innerHTML + c._$.mid.innerHTML + c._$.hz.querySelector('.hd').innerHTML));
  }
  for (const s of ['lunar near diagram', 'lunar night effect', 'lunar now effect', 'blue now effect']) assert.ok(seen.has(s), `${s} missing in ${[...seen]}`);
});

test('the countdown in words', () => {
  const bar = (when, language, config = {}) => card(config, hass(MILANO, {}, language), at(when))._$.bar.innerHTML.replace(/<svg.*/, '').replace(/<[^>]*>/g, ' ').trim().replace(/\s+/g, ' ');
  assert.equal(bar('2026-12-27 14:30', 'en'), 'Quadrantids In 8 days, Jan 4, 03:45');
  assert.equal(bar('2027-01-02 23:30', 'en'), 'Quadrantids Tomorrow, Jan 4, 03:45');
  assert.equal(bar('2027-01-03 20:00', 'it'), 'Quadrantidi Stanotte alle 03:45');
  assert.equal(bar('2027-01-04 02:20', 'en'), 'Quadrantids In 25 min');
  assert.equal(bar('2027-01-04 03:20', 'it'), 'Quadrantidi Adesso, fino alle 06:30');
  assert.equal(bar('2027-01-22 13:00', 'en'), 'Supermoon Today at 17:18');
  assert.equal(bar('2027-09-15 11:00', 'it'), 'Luna del raccolto Stasera alle 19:07');
  assert.match(bar('2027-03-20 09:00', 'en'), /^Spring equinox Today, 21:2[3-7]$/);
  assert.equal(bar('2026-12-27 14:30', 'en', { preview_event: 'iss' }), 'Space station Preview');
});

test('hours and dates are written like in the rest of Home Assistant', () => {
  const say = (language, time_format, config = {}) => {
    const h = { ...hass(MILANO, {}, language), locale: { language, number_format: 'language', time_format } }, c = card(config, h, at('2026-12-27 14:30'));
    return c._$.bar.innerHTML.replace(/<svg.*/, '').replace(/<[^>]*>/g, ' ').trim().replace(/\s+/g, ' ');
  };
  assert.equal(say('en-GB', 'language'), 'Quadrantids In 8 days, 4 Jan, 03:45');
  assert.equal(say('en', 'language'), 'Quadrantids In 8 days, Jan 4, 3:45 AM');
  assert.equal(say('en', '24'), 'Quadrantids In 8 days, Jan 4, 03:45');
  assert.match(say('en-GB', '12'), /^Quadrantids In 8 days, 4 Jan, 3:45 am$/i);
  assert.equal(say('it', 'language'), 'Quadrantidi Tra 8 giorni, 4 gen, 03:45');
  // The card in another language keeps the 24 hours of Home Assistant, and Italian always has them
  assert.equal(say('it', 'language', { language: 'en' }), 'Quadrantids In 8 days, Jan 4, 03:45');
  assert.equal(say('en', 'language', { language: 'it' }), 'Quadrantidi Tra 8 giorni, 4 gen, 03:45');
});

test('every value under the horizon has an answer', () => {
  const c = card({ fields: [...Card.lib.FIELDS], weather_entity: 'weather.home' }, hass(MILANO, { 'weather.home': { state: 'cloudy', attributes: {} } }), at('2026-12-27 14:30'));
  assert.ok(!/>-</.test(c._$.fields.innerHTML) && /90%/.test(c._$.fields.innerHTML));
});

test('icons: a default for everything, your own from any set, or none', () => {
  for (const k of [...EVENTS, ...FIELDS]) assert.match(ICONS[k], /^mdi:[a-z0-9-]+$/, k);
  for (const k of EVENTS) assert.match(COLORS[k], /^#[0-9a-f]{6}$/, k);
  const bar = (icons) => card({ preview_event: 'iss', icons }, hass(MILANO), at('2026-12-27 14:30'))._$.bar.innerHTML;
  assert.match(bar({}), /icon="mdi:space-station"/);
  assert.match(bar({ iss: 'fas:satellite' }), /icon="fas:satellite"/);
  assert.ok(!bar({ iss: 'none' }).includes('ha-icon'));
  assert.ok(!bar({ iss: '"><img src=x>' }).includes('<img'));
  const fields = (c) => card(c, hass(MILANO), at('2026-12-27 14:30'))._$.fields.innerHTML.split('ha-icon icon').length - 1;
  assert.deepEqual([{}, { icons: { dark: 'fas:eye' } }, { field_icons: true }].map(fields), [0, 1, 3]);
});

test('every event has a Wikipedia page with a short address', () => {
  for (const [k, page] of Object.entries(WIKI)) for (const [lang, [title, code]] of Object.entries(page)) assert.ok(['en', 'it'].includes(lang) && title.length > 3 && /^[A-Za-z0-9$]{3,6}$/.test(code), k);
  const codes = Object.values(WIKI).map((p) => p.en[1]);
  assert.equal(new Set(codes).size, codes.length);
  const all = [...findEvents(at('2026-12-27 00:00'), at('2029-01-05 00:00'), ...MILANO), { id: 'iss' }, { id: 'aurora' }];
  for (const e of all) for (const lang of ['en', 'it']) assert.ok(wikiPage(e, lang), `${e.id} ${lang}`);
  /* Eclipses have a page for their date, other pages are shared */
  const one = (id, from) => all.find((e) => e.id === id && e.start > at(from));
  assert.equal(wikiPage(one('solar', '2027-08-01 00:00'), 'en').page, 'Solar eclipse of August 2, 2027');
  assert.equal(wikiPage(one('solar', '2027-08-01 00:00'), 'it').page, 'Eclissi solare del 2 agosto 2027');
  assert.equal(wikiPage(one('lunar', '2028-12-01 00:00'), 'en').page, 'December 2028 lunar eclipse');
  assert.equal(wikiPage(one('lunar', '2028-12-01 00:00'), 'it').page, 'Eclissi lunare');
  assert.equal(wikiPage({ id: 'lunar', max: at('2050-01-01 00:00') }, 'en').page, 'Lunar eclipse');
  /* No Italian page on the harvest moon */
  assert.match(wikiPage(one('harvest', '2027-01-01 00:00'), 'it').page, / \(EN\)$/);
});

test('the Wikipedia link follows the bar, or the night you tap', () => {
  const now = at('2026-12-27 14:30'), wiki = (c) => (c._$.wiki.hidden ? '' : c._$.wiki.innerHTML);
  const c = card({}, hass(MILANO), now);
  assert.match(wiki(c), /href="https:\/\/w\.wiki\/\w+" target="_blank" rel="noopener noreferrer".*Quadrantids/);
  c._pickNight(26);
  assert.match(wiki(c), /Supermoon/);
  /* A night without events keeps the link of the bar, so the card does not jump while you step through the month */
  c._pickNight(1);
  assert.match(wiki(c), /Quadrantids/);
  assert.equal(wiki(card({ wiki: false }, hass(MILANO), now)), '');
  assert.equal(wiki(card({ event_bar: false }, hass(MILANO), now)), '');
});

test('every field of the visual editor has a label, in both languages', () => {
  for (const lang of ['en', 'it']) {
    const E = EDITOR[lang], X = TEXTS[lang], walk = (list) => list.flatMap((s) => (s.schema ? walk(s.schema) : [s]));
    const all = walk([...editorSchema(E, X)]);
    assert.ok(all.length > 150);
    for (const s of all) {
      assert.ok(s.label || E[s.name] || X[s.name], s.name);
      for (const o of (s.selector.select || {}).options || []) assert.ok(o.label, `${s.name}: ${o.value}`);
    }
  }
});

test('configuration is checked, and saved without defaults', () => {
  assert.throws(() => new Card().setConfig({ motion: 'fast' }), /motion/);
  assert.throws(() => new Card().setConfig({ events: { comet: 'both' } }), /events/);
  assert.throws(() => new Card().setConfig({ events: { lunar: 'maybe' } }), /events\.lunar/);
  assert.throws(() => new Card().setConfig({ icons: { rocket: 'mdi:rocket' } }), /icons/);
  /* YAML turns a bare off into false */
  const c = card({ events: { lunar: false } }, hass(MILANO), at('2028-12-31 16:52'));
  assert.equal(c._view.e.id, 'blue');
  const saved = tidy({ ...DEFAULTS, type: 'custom:mai-ha-lunar-card', name: '', texts: {}, icons: {}, events: { lunar: 'both', iss: 'off' } });
  assert.equal(JSON.stringify(saved), '{"type":"custom:mai-ha-lunar-card","events":{"iss":"off"}}');
  assert.deepEqual([...MODES], ['both', 'diagram', 'effect', 'off']);
});

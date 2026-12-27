# mAI HA Lunar Card

> [!WARNING]
> **Testing project, built with AI.** This card is an experiment, written almost entirely by AI. Expect rough edges and breaking changes between versions, and don't rely on it for anything important yet.
>
> Built with Claudio :)

A Home Assistant dashboard card with a moon horizon, a month of moons and a scene for every rare sky event: eclipses, supermoons, meteor showers, planets close together, the space station and more. Everything is calculated in the browser for your Home Assistant location, so it needs no sensor and no internet.

- **Moon horizon:** the moon's real path from noon to noon, on a sky that goes from dusk to dawn. The area under the path fills as the night goes on. Stars show where the sky is dark and fade when a bright moon is up.
- **Dark sky:** the hours with no sun, no twilight and no moon, as a blue line on the horizon and as a value below it.
- **Month of moons:** the next 30 nights with their real phase, the next new and full moon, and a dot on nights with an event. Tap a night to read it.
- **Sky events:** a countdown bar on top, an animated diagram in the days before, and an animated effect on the night. During an eclipse the scene shows the real shadow, minute by minute, as seen from your home.
- **Space station:** a light crosses your sky, then a lens opens on the station in orbit.
- **Clouds:** drawn from your weather forecast, at the hours they are expected.
- **Icons:** Material Design by default, or any icon set you have in Home Assistant, such as Font Awesome.
- **Languages:** English and Italian. Every text can be rewritten.
- Visual editor included. Stops when it is off screen, and respects reduced motion.

![Preview](docs/preview.jpg)

It goes well with [mAI HA Solar Card](https://github.com/LeonardoGandini/mAI-ha-solar-card). To swap one for the other at sunset, put both in the same spot and set their visibility with a condition on `sun.sun`.

## Install

### HACS (custom repository)

1. HACS > three-dot menu > **Custom repositories**.
2. Add `https://github.com/LeonardoGandini/mAI-ha-lunar-card`, type **Dashboard**.
3. Download **mAI HA Lunar Card** and reload the browser.

### Manual

1. Copy `dist/mai-ha-lunar-card.js` to `/config/www/`.
2. Settings > Dashboards > three-dot menu > **Resources** > Add `/local/mai-ha-lunar-card.js` as a **JavaScript module**.
3. Reload the browser.

Written for Home Assistant 2024.11 or newer.

## Examples

The whole card, with your location:

```yaml
type: custom:mai-ha-lunar-card
```

With clouds, northern lights and space station passes:

```yaml
type: custom:mai-ha-lunar-card
weather_entity: weather.home
aurora_entity: sensor.aurora_visibility
iss_entity: sensor.space_station_passes
```

Only the moon, no events:

```yaml
type: custom:mai-ha-lunar-card
event_bar: false
events:
  lunar: "off"
  # ...and the others
```

Events announced a month ahead, some of them your way, in Italian:

```yaml
type: custom:mai-ha-lunar-card
language: it
event_days: 30
events:
  season: "off"
  shine: "off"
  meteor: effect
texts:
  ev_super: "Superluna!"
```

Your own icons, here from Font Awesome:

```yaml
type: custom:mai-ha-lunar-card
field_icons: true
icons:
  iss: fas:satellite
  meteor: fas:meteor
  harvest: fas:wheat-awn
  dark: fas:eye-slash
```

See a scene now, without waiting for the real thing:

```yaml
type: custom:mai-ha-lunar-card
preview_event: iss
```

## Sky events

| `events` key | Event | Diagram | Effect |
| --- | --- | --- | --- |
| `lunar`   | Lunar eclipse, total or partial | Path through the shadow, with the time of each stage | Blood moon |
| `solar`   | Solar eclipse | Your sunlight curve with the bite taken out | The sky dims by the real amount |
| `super`   | Supermoon, closer than 360,000 km | Smallest and largest full moon, to scale | Giant moonrise |
| `blue`    | Blue moon, second full moon in a month | Month with two full moons | Blue halo |
| `black`   | Black moon, second new moon in a month | Orbit from above | Darkest night, with the Milky Way |
| `harvest` | Harvest moon, closest to the start of autumn | Moonrise evening by evening | Golden field |
| `shine`   | Earthshine, on a thin crescent | Path of the light | Ghost moon |
| `meteor`  | Seven meteor showers | Radiant and best hours | Shooting stars |
| `pair`    | Two planets less than 1° apart | Binocular view, day by day | Two lights at dusk or dawn |
| `occ`     | The moon covers a planet | In and out, with times | The wink |
| `aurora`  | Northern lights (needs a sensor) | Activity against the level you need | Curtains |
| `iss`     | Space station pass (needs a sensor) | Sky map with the path | Moving light, then the station up close |
| `season`  | Equinoxes and solstices | Three sun paths for your location | Tilted Earth |

Each one can be `both` (default), `diagram`, `effect` or `off`. With `both`, the diagram opens by itself in the days before and the effect takes over on the night. Tap the bar to open or close the scene, tap the scene to switch between diagram and effect. After five minutes the card goes back to its own choice.

Only events you can see from your location are listed. If two fall on the same night, the rarest wins.

Some are frequent, so they are announced late: earthshine a day before, a space station pass 12 hours before.

## Options

| Option | Values | Default | Description |
| --- | --- | --- | --- |
| `name` | text | location name | Title |
| `show_header` | boolean | `true` | Title and time |
| `horizon` | boolean | `true` | The moon horizon |
| `month` | boolean | `true` | The month of moons |
| `fields` | list, see below | `[moonrise, moonset, dark]` | Values under the horizon. `[]` hides them |
| `field_icons` | boolean | `false` | An icon next to each value |
| `icons` | object | | Your own icons, see below |
| `event_bar` | boolean | `true` | Countdown bar on top |
| `event_days` | number | `10` | Announce events this many days before |
| `diagram_days` | number | `3` | Open the diagram by itself this many days before |
| `event_view` | `replace`, `stack` | `replace` | Scene in place of the horizon, or above it |
| `event_color` | `event`, or any CSS color | `event` | Color of the bar. `event` gives each event its own |
| `events` | object | all `both` | What to show for each event, see above |
| `preview_event` | `none`, or an event key | `none` | Show the next event of this kind as if it were tonight |
| `motion` | `calm`, `full`, `still` | `calm` | `calm` runs at full speed for 20 seconds, then slowly and with fewer frames, for wall tablets |
| `weather_entity` | weather entity | | For the clouds |
| `clouds` | boolean | `true` | Draw the clouds |
| `iss_entity` | sensor | | Space station passes, see below |
| `aurora_entity` | sensor | | Northern lights, see below |
| `aurora_from` | number | `0` | Level that counts as visible. `0` is automatic |
| `language` | `auto`, `en`, `it` | `auto` | `auto` follows Home Assistant |
| `latitude`, `longitude` | number | Home Assistant | Set both to show another place |
| `time_zone` | for example `Europe/Rome` | Home Assistant | Time zone for that place |
| `texts` | object | | See below |

`fields` can hold `moonrise`, `moonset`, `dark`, `highest`, `elevation`, `azimuth`, `distance`, `age`, `new`, `full`, `sunset`, `sunrise` and `clouds`, in any order.

## Icons

The bar shows an icon for each event, and `field_icons` adds one to each value. Under `icons`, use the key of an event (`lunar`, `iss`) or of a value (`moonrise`, `dark`) and any icon name Home Assistant knows. That includes the sets added by a custom icon integration, with the prefix it uses, such as `fas:satellite`. `none` hides an icon. The visual editor has the usual icon picker for all of them.

## Live data

Three things can't be calculated. They are optional. The card was tested in Home Assistant 2026.2 with demo weather and made-up sensor values, **not with the real services yet**.

**Clouds.** Any `weather` entity. The hourly forecast is used when the service has one, with its cloud percentage or, without it, the condition.

**Northern lights.** A sensor in percent, such as the one from the Aurora integration in Home Assistant, or one with the activity index Kp (0 to 9). Automatic levels: 20%, or the Kp needed at your latitude, about 5 in Edinburgh and 9 in Milan.

**Space station.** A sensor with a `passes` attribute in the format of [N2YO](https://www.n2yo.com/api/), which gives out free API keys. In `configuration.yaml`:

```yaml
rest:
  - resource: !secret n2yo_passes
    scan_interval: 21600
    sensor:
      - name: Space station passes
        unique_id: space_station_passes
        device_class: timestamp
        value_template: >-
          {{ as_datetime(value_json.passes[0].startUTC) if value_json.passes is defined else none }}
        json_attributes:
          - passes
```

In `secrets.yaml`, with your latitude, longitude, altitude in meters and key. `5` is the number of days and `120` the shortest pass in seconds:

```yaml
n2yo_passes: "https://api.n2yo.com/rest/v1/satellite/visualpasses/25544/45.4642/9.19/120/5/120/&apiKey=YOUR-KEY"
```

## Texts

Leave a text out to keep the default in the chosen language. The visual editor lists all of them with their default.

| Group | Keys |
| --- | --- |
| Moon | `moon_` plus the phase, such as `moon_full`, `detail_up`, `detail_down`, `lit`, `month_new`, `month_full`, `dark_none`, `age_days`, `cloud_note` |
| Values | `field_` plus the name of a value, such as `field_dark` |
| Bar | `bar_days`, `bar_today`, `bar_tonight`, `bar_all_day`, `bar_soon`, `bar_now`, `bar_preview` |
| Event names | `ev_` plus the event, such as `ev_super`, `ev_lunar_total`, `ev_season_spring` |
| Scenes | The event key, then the moment: `lunar_total`, `solar_during`, `occ_hidden`, `iss_orbit` and so on |
| Words | `planet_`, `shower_`, `dir_` and `label_`, plus `points` for the compass letters |

Values you can use inside a text: `{name}`, `{time}`, `{date}`, `{start}`, `{end}`, `{moonrise}`, `{moonset}`, `{minutes}`, and those already in its default.

## How it works

- **Moon:** main terms of the lunar theory in Meeus, *Astronomical Algorithms*. Every moonrise and moonset of 2027 in Edinburgh and Milan is within 19 seconds of the [ephem](https://rhodesmill.org/pyephem/) library, and new and full moons are within 43 seconds.
- **Eclipses:** calculated from the positions of the sun, the moon and Earth's shadow. Times are good to about a minute.
- **Horizon:** runs from one solar noon to the next, with the middle of the night in the center. Heights are not to exact scale, so that a low moon stays readable.
- **Meteor hours:** an estimate from the usual peak rate, the height of the radiant, the distance from the peak and the moonlight. Real showers can surprise you both ways.
- **Dark sky:** sun more than 18° below the horizon and no moon. In summer Edinburgh has none for weeks.
- **Size of the planets, colors and the blue moon:** for effect. A blue moon is not blue.

Never look at the sun without a certified filter, during an eclipse either.

## Development

No dependencies and no build step. `dist/mai-ha-lunar-card.js` is the source.

- **Playground:** open `dev/index.html` in a browser. It runs the card against a fake Home Assistant, with every option, a time machine and the YAML to copy.
- **Tests:** `node --test` (Node 22 or newer). They also draw every scene in both languages.

### Releasing

1. Bump `VERSION` in `dist/mai-ha-lunar-card.js` and commit.
2. `git tag v0.2.0 && git push origin main v0.2.0`, or on GitHub: **Releases > Draft a new release**.

The release workflow tests the card and attaches it. HACS shows the release as the new version.

## License

MIT

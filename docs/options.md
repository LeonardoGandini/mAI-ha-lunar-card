# Options and YAML examples

You don't need this page to use the card: everything here is also in the visual editor. It's for people who prefer YAML.

[Back to the main page](../README.md)

## Sensors

All three are optional. When you add the card it tries to find them for you.

| Option           | Sensor |
| ---------------- | ------ |
| `weather_entity` | Any weather entity, for the clouds. The hourly forecast is used when there is one |
| `aurora_entity`  | Northern lights: a sensor in percent, such as the one from the Aurora integration, or the activity index Kp (0 to 9) |
| `iss_entity`     | Space station passes, see [below](#space-station-sensor) |

## Examples

The whole card, for your location:

```yaml
type: custom:mai-ha-lunar-card
```

With clouds, northern lights and the space station:

```yaml
type: custom:mai-ha-lunar-card
weather_entity: weather.home
aurora_entity: sensor.aurora_visibility
iss_entity: sensor.space_station_passes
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
  dark: fas:eye-slash
```

More values, and the event scene above the horizon instead of in its place:

```yaml
type: custom:mai-ha-lunar-card
event_view: stack
fields: [moonrise, moonset, dark, highest, distance, age]
```

See a scene now, without waiting for the real thing:

```yaml
type: custom:mai-ha-lunar-card
preview_event: iss
```

Only after sunset, so it can take the place of the solar card. Give the solar card the same condition with `above_horizon`:

```yaml
type: custom:mai-ha-lunar-card
visibility:
  - condition: state
    entity: sun.sun
    state: below_horizon
```

## Options

| Option          | Values                        | Default        | Description |
| --------------- | ----------------------------- | -------------- | ----------- |
| `name`          | text                          | location name  | Title |
| `show_header`   | boolean                       | `true`         | Title and time |
| `horizon`       | boolean                       | `true`         | The moon horizon |
| `month`         | boolean                       | `true`         | The month of moons. Tap a night to read it |
| `fields`        | list, see below               | `[moonrise, moonset, dark]` | Values under the horizon. `[]` hides them |
| `field_icons`   | boolean                       | `false`        | An icon next to each value |
| `icons`         | object                        |                | Your own icons, see below |
| `event_bar`     | boolean                       | `true`         | Countdown bar on top |
| `wiki`          | boolean                       | `true`         | Short Wikipedia link of the event, at the bottom |
| `event_days`    | number                        | `10`           | Announce events this many days before |
| `diagram_days`  | number                        | `3`            | Open the diagram by itself this many days before |
| `event_view`    | `replace`, `stack`            | `replace`      | Scene in place of the horizon, or above it |
| `event_color`   | `event`, or any CSS color     | `event`        | Color of the bar. `event` gives each event its own |
| `events`        | object                        | all `both`     | What to show for each event, see below |
| `preview_event` | `none`, or an event key       | `none`         | Show the next event of this kind as if it were tonight |
| `motion`        | `calm`, `full`, `still`       | `calm`         | `calm` runs at full speed for 20 seconds, then slowly and with fewer frames, for wall tablets |
| `clouds`        | boolean                       | `true`         | Draw the clouds |
| `aurora_from`   | number                        | `0`            | Level that counts as visible. `0` is automatic: 20%, or the Kp needed at your latitude |
| `language`      | `auto`, `en`, `it`            | `auto`         | `auto` follows Home Assistant |
| `latitude`, `longitude` | number                | Home Assistant | Set both to show another place |
| `time_zone`     | for example `Europe/Rome`     | Home Assistant | Time zone for that place |
| `texts`         | object                        |                | See below |

`fields` can hold `moonrise`, `moonset`, `dark`, `highest`, `elevation`, `azimuth`, `distance`, `age`, `new`, `full`, `sunset`, `sunrise` and `clouds`, in any order.

### `events`

The keys are `lunar`, `solar`, `super`, `blue`, `black`, `harvest`, `shine`, `meteor`, `pair`, `occ`, `aurora`, `iss` and `season`. [What they are](events.md).

Each one can be `both`, `diagram`, `effect` or `off`. With `both`, the diagram opens by itself in the days before and the effect takes over on the night.

### `icons`

Use the key of an event, such as `iss`, or of a value, such as `dark`. `wiki` is the icon of the Wikipedia link. Any icon name Home Assistant knows works, also from custom icon sets, with the prefix they use. `none` hides an icon.

### `texts`

Leave a text out to keep the default in the chosen language. The visual editor lists all of them with their default.

| Group       | Keys |
| ----------- | ---- |
| Moon        | `moon_` plus the phase, such as `moon_full`, then `detail_up`, `detail_down`, `lit`, `month_new`, `month_full`, `dark_none`, `age_days`, `cloud_note` |
| Values      | `field_` plus the name of a value, such as `field_dark` |
| Bar         | `bar_days`, `bar_today`, `bar_evening`, `bar_tonight`, `bar_all_day`, `bar_soon`, `bar_now`, `bar_preview`, `wiki_link` |
| Event names | `ev_` plus the event, such as `ev_super`, `ev_lunar_total`, `ev_season_spring` |
| Scenes      | The event key, then the moment: `lunar_total`, `solar_during`, `occ_hidden`, `iss_orbit` and so on |
| Words       | `planet_`, `shower_`, `dir_` and `label_`, plus `points` for the compass letters |

Values you can use inside a text: `{name}`, `{time}`, `{date}`, `{start}`, `{end}`, `{moonrise}`, `{moonset}`, `{minutes}`, and those already in its default.

## Space station sensor

The card reads a sensor with a `passes` attribute in the format of [N2YO](https://www.n2yo.com/api/), which gives out free API keys. In `configuration.yaml`:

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

<img src="https://raw.githubusercontent.com/LeonardoGandini/mAI-ha-lunar-card/main/docs/icon.png" width="96" alt="Lunar card icon">

# mAI HA Lunar Card

> [!WARNING]
> **Testing project, built with AI.** This card is an experiment, written almost entirely by AI. Expect rough edges and breaking changes between versions, and don't rely on it for anything important yet.
>
> Built with Claudio :)

**See the moon, not just its phase.** A Home Assistant card that shows tonight's sky and tells you when something rare is on its way.

![Three versions of the card: a clear night with the moon up, a total lunar eclipse, and the space station passing over](https://raw.githubusercontent.com/LeonardoGandini/mAI-ha-lunar-card/main/docs/preview.png)

- **It follows your night.** The moon moves on its real path for your location, the sky goes from dusk to dawn, and the stars fade when the moon is bright.
- **It tells you when to look up.** A countdown announces eclipses, supermoons, meteor showers, planets close together and more, at the right time for your home.
- **It shows you why.** Each event has a small animated diagram in the days before, and an effect on the night itself.

## From dusk to dawn

![The card at dusk, in the middle of the night and at dawn](https://raw.githubusercontent.com/LeonardoGandini/mAI-ha-lunar-card/main/docs/moments.png)

## Thirteen reasons to look up

![Nine of the event scenes, from the supermoon to the northern lights](https://raw.githubusercontent.com/LeonardoGandini/mAI-ha-lunar-card/main/docs/events.png)

Each event comes with a short link to its Wikipedia page. [Meet them all](docs/events.md).

Choose one of three styles for the moon phases, plus events, values, icons, colors and texts, in the visual editor. **No code needed.** English and Italian included.

## Install

[![Open in the Home Assistant Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=LeonardoGandini&repository=mAI-ha-lunar-card&category=plugin)

1. Click the button and install the card. Home Assistant may ask you to connect your GitHub account first.
2. Reload your browser.
3. Add **mAI HA Lunar Card** to a dashboard. It uses the location of your Home Assistant.

If the button doesn't work, go to **Settings > Marketplace > Add from link** and paste this page's address. Before Home Assistant 2026.11 the Marketplace was called HACS: there, open the three-dot menu, choose **Custom repositories** and add the address as type **Dashboard**.

It works with no sensor at all. Your weather adds the clouds, and two optional sensors add the northern lights and the space station. Written for Home Assistant 2024.11 or newer.

## Want to know more?

- [The events, one by one](docs/events.md)
- [All options and YAML examples](docs/options.md)
- [How it works](docs/how-it-works.md)
- [Development and manual install](docs/development.md)

It makes a pair with [mAI HA Solar Card](https://github.com/LeonardoGandini/mAI-ha-solar-card). MIT license.

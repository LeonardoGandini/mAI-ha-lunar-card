# How it works

[Back to the main page](../README.md)

Everything is calculated in your browser from the location of your Home Assistant, for any date. Only the clouds, the northern lights and the space station need a sensor.

- **Moon:** the main terms of the lunar theory in Meeus, *Astronomical Algorithms*. Every moonrise and moonset of 2027 in Edinburgh and Milano is within 19 seconds of the [ephem](https://rhodesmill.org/pyephem/) library, and new and full moons of 2027 and 2028 are within 22 seconds.
- **Horizon:** runs from one solar noon to the next, with the middle of the night in the center. Each part of the sky has the color of its own hour, and the whole picture takes on the light of the current moment. Heights are not to exact scale, so that a low moon stays readable.
- **Dark sky:** the sun more than 18° below the horizon and no moon. It's the blue line on the horizon. In summer Edinburgh has none for weeks.
- **Eclipses:** calculated from the positions of the sun, the moon and Earth's shadow. The August 2027 solar eclipse in Milano matches the same library within 3 seconds, and the December 2028 lunar eclipse is within 15 seconds of [timeanddate.com](https://www.timeanddate.com/eclipse/lunar/2028-december-31). During an eclipse the card shows the real shadow, as seen from your home.
- **Meteor hours:** an estimate from the peak in the [International Meteor Organization calendar](https://www.imo.net/resources/calendar/), the height of the radiant, the time from the peak and the moonlight. Real showers can surprise you both ways.
- **Supermoon:** a full moon closer than 360,000 km.
- **Northern lights:** with a Kp sensor, the level needed at your home comes from your distance to the magnetic pole. It's a rough guide: compared with SpaceWeatherLive, it's right for [Edinburgh](https://www.spaceweatherlive.com/en/help/the-kp-index.html) (5) and at most one level too high in [15 other cities](https://www.spaceweatherlive.com/en/help/the-low-middle-and-high-latitude.html).
- **Only what you can see:** events below your horizon are left out, and so are planets that show for less than 15 minutes in twilight.
- **For effect only:** colors and the size of the planets. A blue moon is not blue.

Animations stop when the card is off screen, and stay still if your device asks for reduced motion.

Never look at the sun without a certified filter, during an eclipse either.

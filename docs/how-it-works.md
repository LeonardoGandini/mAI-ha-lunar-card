# How it works

[Back to the main page](../README.md)

Everything is calculated in your browser from the location of your Home Assistant, for any date. Only the clouds, the northern lights and the space station need a sensor.

- **Moon:** the main terms of the lunar theory in Meeus, *Astronomical Algorithms*. Every moonrise and moonset of 2027 in Edinburgh and Milano is within 19 seconds of the [ephem](https://rhodesmill.org/pyephem/) library, and new and full moons of 2027 and 2028 are within 22 seconds.
- **Horizon:** runs from one solar noon to the next, with the middle of the night in the center. Each part of the sky has the color of its own hour, and the whole picture takes on the light of the current moment. Heights are not to exact scale, so that a low moon stays readable.
- **Dark sky:** the sun more than 18° below the horizon and no moon. It's the blue line on the horizon. In summer Edinburgh has none for weeks.
- **Eclipses:** calculated from the positions of the sun, the moon and Earth's shadow. The start and end of the August 2027 solar eclipse in Milano match the same library within 3 seconds. During an eclipse the card shows the real shadow, as seen from your home.
- **Meteor hours:** an estimate from the usual peak rate, the height of the radiant, the distance from the peak and the moonlight. Real showers can surprise you both ways.
- **Supermoon:** a full moon closer than 360,000 km.
- **Northern lights:** the level needed at your home comes from your distance to the magnetic pole. It's a rough guide.
- **Only what you can see:** events below your horizon are left out, and so are planets that show for less than 15 minutes in twilight.
- **For effect only:** colors and the size of the planets. A blue moon is not blue.

Animations stop when the card is off screen, and stay still if your device asks for reduced motion.

Never look at the sun without a certified filter, during an eclipse either.

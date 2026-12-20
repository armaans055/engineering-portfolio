[Portfolio](README.md) › The Mazu

# The Mazu

I led the three-person electrical team behind The Mazu, a freediving vest we built at UC Irvine. It tracks depth, motion and heart rate. We verified that the vest inflates automatically and that the prototype is waterproof.

![The two boards inside the vest.](electronics.jpeg)

*The two boards inside the vest.*

To inflate the vest, a small pump adds water to a dry mixture that releases carbon dioxide. My first design used a valve that needed 26 W. A 4.2 W pump let us use a single battery cell for everything.

The pump kept stuttering at startup. I added a 5 V regulator and wrote C++ code to bring the pump up to speed gradually. Flow went from 0.6 to 1.0 L/min, enough to move half a liter in 30 seconds.

![LTspice simulation of the pump driver.](transient.png)

*LTspice simulation of the pump driver.*

I designed ten versions of the circuit in KiCad. In the current version, all three sensors share one I²C bus on the ESP32-S3.

![Revision J of the vest circuit.](schematic.png)

*Revision J of the vest circuit.*

![The chest harness without the inflatable bladder.](harness.jpeg)

*The chest harness without the inflatable bladder.*

Next, we’ll turn the two-board prototype into a custom PCB. We’ll lay it out in KiCad, have it printed, then assemble it and test the sensors and pump again.

[← Portfolio](README.md) · [GridScope →](gridscope.md)

[Portfolio](README.md) › The Mazu

# The Mazu

I led the three-person electrical team for The Mazu, a freediving vest we built at UC Irvine with Theta Tau. We had five weeks to get the sensors and pump working together.

![The two boards we built for the vest.](electronics.jpeg)

*The two boards we built for the vest.*

The vest tracks depth, motion and heart rate. To inflate it, a pump adds water to a dry mixture that releases carbon dioxide.

My first design used a valve that needed 26 W. I switched to a 4.2 W pump so we could run it off one battery cell.

The pump kept stuttering when it started. I added a 5 V regulator and wrote C++ code to ramp up the pump speed. Flow went from 0.6 to 1.0 L/min. On the bench, it pumped half a liter in 30 seconds.

![Simulating the switch in LTspice.](transient.png)

*Simulating the switch in LTspice.*

I drew ten versions of the circuit in KiCad. The final design connects all three sensors to one ESP32-S3 over I²C.

![The final schematic.](schematic.png)

*The final schematic.*

![The chest harness without the inflatable bladder.](harness.jpeg)

*The chest harness without the inflatable bladder.*

We tested the electronics and pump on the bench. We haven’t verified automatic inflation or confirmed how the vest works in water.

[← Portfolio](README.md) · [GridScope →](gridscope.md)

[Portfolio](README.md) › The Mazu

# The Mazu

I led the three-person electrical team on an 11-person Theta Tau project at UC Irvine. In five weeks we built a wearable device that monitors depth, motion and heart rate. The idea was to pump water into a bladder of reactants to produce carbon dioxide for inflation.

![The two-board prototype after soldering and assembly.](electronics.jpeg)

*The two-board prototype after soldering and assembly.*

## Why I dropped the solenoid

The first valve measured 5.5 Ω. At 12 V, the coil alone would draw about 26 W. I switched to a 4.2 W diaphragm pump so we could use a single lithium-polymer cell.

The pump stuttered at startup. I added a 5 V pre-regulator and wrote a PWM soft start in C++. Flow rose from 0.6 to 1.0 L/min. On the bench, 500 mL took about 30 seconds.

![LTspice simulation of the actuator switching transient.](transient.png)

*LTspice simulation of the actuator switching transient.*

## Ten schematic revisions

I drew revisions A through J in KiCad. An ESP32-S3 communicates with the MAX30102, BMI270 and MS5837 sensors over one I²C bus. The power circuit supplies 3.3 V, 5 V and 12 V rails.

![Revision J of the electrical schematic.](schematic.png)

*Revision J of the electrical schematic.*

![Chest harness with the electronics enclosure and no inflation bladder.](harness.jpeg)

*Chest harness with the electronics enclosure and no inflation bladder.*

The team tested the electronics and pump on the bench. Automatic triggering and in-water operation remain unverified.

[← Portfolio](README.md) · [16S battery controller →](module.md)

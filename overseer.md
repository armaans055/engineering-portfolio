[Portfolio](README.md) › OverseerBMS

# OverseerBMS

A slow frequency sweep assumes the cell stays roughly the same throughout the test. I’m working on a small circuit that perturbs current and measures the voltage response at several frequencies at once.

![Simulated impedance compared with the reference circuit from 1 Hz to 1 kHz.](impedance.png)

*Simulated impedance compared with the reference circuit from 1 Hz to 1 kHz.*

## One frequency or ten?

I compared a stepped sine sweep with ten superimposed tones in simulation. Combining tones shortens the acquisition, but the peaks can add together. With a fixed current limit, each frequency gets a smaller share of the signal.

![Stepped sine and multisine estimates under simulated measurement conditions.](comparison.png)

*Stepped sine and multisine estimates under simulated measurement conditions.*

## The measurement circuit

The proposed front end uses a controlled current sink, Kelvin voltage sensing and a shunt. I’m using KiCad and ngspice to check how the analog stages affect phase and gain before testing hardware.

![KiCad schematic of the analog front end.](sheet.png)

*KiCad schematic of the analog front end.*

[Project files on GitHub](https://github.com/armaans055/OverseerBMS)

[← Portfolio](README.md) · [12 V distribution panel →](distribution.md)

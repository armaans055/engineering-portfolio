[Portfolio](README.md) › OverseerBMS

# OverseerBMS

A battery can change while I’m still measuring it. I’m building a circuit that tests several frequencies at once so I can measure impedance faster.

![Simulated impedance from 1 Hz to 1 kHz.](impedance.png)

*Simulated impedance from 1 Hz to 1 kHz.*

The circuit changes the current slightly and measures how the voltage responds. I used ngspice to see how much the circuit itself affects the readings.

In simulation, I tried ten frequencies one at a time and then all ten together. Testing them together saves time, but their peaks can overlap. I have to reduce each signal’s amplitude to stay within the same current limit.

![Testing one frequency at a time versus all ten at once.](comparison.png)

*Testing one frequency at a time versus all ten at once.*

![My measurement circuit in KiCad.](sheet.png)

*My measurement circuit in KiCad.*

Next, I’ll build the circuit and test it with a resistor and capacitor of known values. I’ll time both methods and compare each reading with the calculated impedance.

[View on GitHub](https://github.com/armaans055/OverseerBMS)

[← Portfolio](README.md) · [The Mazu →](mazu.md)

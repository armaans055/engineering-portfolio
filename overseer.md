[Portfolio](README.md) › OverseerBMS

# OverseerBMS

A battery can change while you’re testing it. I’m building a circuit to measure its impedance faster by testing several frequencies at once.

![Simulated impedance from 1 Hz to 1 kHz.](impedance.png)

*Simulated impedance from 1 Hz to 1 kHz.*

I compared ten frequencies applied together with the same ten tested one at a time. Combining them saves time, but their peaks can line up. To stay below the current limit, I have to make each signal smaller.

![One frequency at a time versus all ten together.](comparison.png)

*One frequency at a time versus all ten together.*

The circuit varies the current and measures how the voltage changes. I’m using KiCad and ngspice to check how much the circuit itself changes the signal before I build it.

![The measurement circuit in KiCad.](sheet.png)

*The measurement circuit in KiCad.*

[View on GitHub](https://github.com/armaans055/OverseerBMS)

[← Portfolio](README.md) · [The Mazu →](mazu.md)

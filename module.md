[Portfolio](README.md) › 16S battery controller

# 16S battery controller

A battery pack can run out of usable power when just one cell runs low. I wanted to see how much charge I could recover by moving energy from the fullest cell back into the pack.

![The 16-cell monitor board in KiCad.](monitor.png)

*The 16-cell monitor board in KiCad.*

I designed two boards. One monitors the cells and moves charge. The other measures current, controls the contactors and handles communication.

![Each repeated section serves one cell.](monitor-layout.png)

*Each repeated section serves one cell.*

I built a virtual pack in PyBaMM and ran a 2 A discharge test. After six hours of active balancing, the pack delivered 3.26 Ah. With balancing turned off, it delivered 2.99 Ah.

Passive balancing drains the fuller cells through resistors. I ran both designs until the cells reached the same spread in charge. Passive balancing lost 23.12 Wh and active balancing lost 4.65 Wh. I modeled passive balancing at 100 mA and active balancing at 1 A.

![How the boards and cells fit inside the enclosure.](exploded.png)

*How the boards and cells fit inside the enclosure.*

I also simulated a loose thermal contact. With weak cooling and extra heat at the lid, the board reached 81.2 °C. When one transistor lost both paths to the lid, the temperature reached 98.3 °C.

![Board temperatures with and without a path for heat to reach the lid.](bridge.png)

*Board temperatures with and without a path for heat to reach the lid.*

I wrote the drivers in C and tested a separate control model in 25 scenarios. Both boards passed KiCad’s design checks. I haven’t built the hardware yet.

[View on GitHub](https://github.com/armaans055/module-16s)

[Failure mode analysis](fmea.pdf)

[← Portfolio](README.md) · [OverseerBMS →](overseer.md)

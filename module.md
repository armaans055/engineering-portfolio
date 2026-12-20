[Portfolio](README.md) › 16S battery controller

# 16S battery controller

One weak cell can stop a battery pack from delivering power while the others still have charge. I wanted to see how much of that charge I could recover.

![The cell monitor in KiCad.](monitor.png)

*The cell monitor in KiCad.*

I designed two boards. One measures 16 cells and moves energy from the fullest cell back into the pack. The other measures current, controls the contactors and handles communication.

![Each block on the monitor board serves one cell.](monitor-layout.png)

*Each block on the monitor board serves one cell.*

I built a virtual pack in PyBaMM. After six hours of active balancing, it delivered 3.26 Ah at 2 A, compared with 2.99 Ah without balancing.

I also compared active balancing with passive balancing, which burns off excess charge as heat. To reach the same spread in charge, the active design lost 4.65 Wh and the passive design lost 23.12 Wh. I used 1 A for active balancing and 100 mA for passive balancing.

![The enclosure, boards and cells in FreeCAD.](exploded.png)

*The enclosure, boards and cells in FreeCAD.*

I tested what happens when a thermal contact comes loose. With weak cooling and extra heat at the lid, the board reached 81.2 °C in simulation. Losing both heat paths on one transistor pushed it to 98.3 °C.

![Board temperatures with and without a heat path to the lid.](bridge.png)

*Board temperatures with and without a heat path to the lid.*

I wrote the drivers in C and tested a separate control model in 25 scenarios. Both boards passed KiCad’s checks. I haven’t built the hardware yet.

[View on GitHub](https://github.com/armaans055/module-16s)

[Failure mode analysis](fmea.pdf)

[← Portfolio](README.md) · [OverseerBMS →](overseer.md)

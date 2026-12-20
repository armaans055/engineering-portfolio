[Portfolio](README.md) › 16S battery controller

# 16S battery controller

A weak cell can end a discharge while the rest of the string still has energy. I wanted to know how much capacity I could recover by sending energy from the fullest cell back to the stack.

![KiCad render of the monitor board and its sixteen flyback stages.](monitor.png)

*KiCad render of the monitor board and its sixteen flyback stages.*

## Moving charge between cells

I routed a monitor around the LTC6813-1 and sixteen LT8584 converters. A separate STM32G474 board handles contactors, current sensing, CAN FD and isoSPI. Both boards passed KiCad electrical and layout checks. The hardware has not been built or qualified.

![Outer copper layers of the monitor board. Each repeated block serves one cell.](monitor-layout.png)

*Outer copper layers of the monitor board. Each repeated block serves one cell.*

## Comparing like endpoints

I varied cell capacity and resistance in a PyBaMM pack model and used an extended Kalman filter to estimate charge. After six hours of balancing, a 2 A discharge delivered 3.258 Ah with active balancing and 2.992 Ah with balancing disabled.

At the same final spread in state of charge, simulated balancing losses fell from 23.12 Wh to 4.65 Wh. I modeled 1 A active balancing at 80% return efficiency and 100 mA passive balancing. The current difference matters when comparing convergence times.

![FreeCAD assembly showing the lid, circuit boards, cells and enclosure.](exploded.png)

*FreeCAD assembly showing the lid, circuit boards, cells and enclosure.*

## When a thermal contact lifts

With one detached contact, weak cooling and extra heat at the lid, the worst modeled PCB temperature was 81.2 °C at 25 °C ambient. Losing both paths at Q101 raised it to 98.28 °C. That second failure is why the attachment design matters.

![Simulated board temperature with and without a heat path to the lid.](bridge.png)

*Simulated board temperature with and without a heat path to the lid.*

I wrote the embedded drivers in C and checked a separate supervisor model against 25 scenarios, including welded contacts and precharge timeouts.

[Project files on GitHub](https://github.com/armaans055/module-16s)

[Failure mode analysis](fmea.pdf)

[← Portfolio](README.md) · [OverseerBMS →](overseer.md)

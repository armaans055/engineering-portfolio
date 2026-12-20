[Portfolio](README.md) › GridScope

# GridScope

Can a campus charge 12 electric buses before the morning route without overloading the grid? I tested six schedules in OpenDSS using simulated campus demand and the IEEE 123-node feeder.

![The 12 chargers in PowerWorld.](powerworld.jpeg)

*The 12 chargers in PowerWorld.*

Each bus needed 300 kWh. Instead of charging at 150 kW in the evening, I tried 75 kW from midnight to 4 a.m. Each bus got the same energy.

Peak demand fell from 5.78 to 3.85 MVA. The feeder went from 640 hours above the 5 MVA limit to zero over the simulated year. The same 48 voltage warnings showed up even without the buses.

![Demand and voltage over one day.](demand.png)

*Demand and voltage over one day.*

I also checked what would happen if a supply line went down. In PowerWorld, the transformer was already at 114.1% with both lines working. Losing either line barely changed that. Cutting charger power in half brought it down to 95.8% with both lines in service.

I then tested where to put voltage sensors. With two simulated micro-PMUs at buses 61 and 83, the average error dropped from 1.369% to 0.191% across 200 test cases.

![How sensor placement affects voltage estimates.](placement.png)

*How sensor placement affects voltage estimates.*

[View on GitHub](https://github.com/armaans055/GridScope)

[← Portfolio](README.md) · [16S battery controller →](module.md)

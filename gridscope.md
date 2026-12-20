[Portfolio](README.md) › GridScope

# GridScope

Could a campus charge 12 electric buses overnight without overloading its feeder? I tried six charging schedules in OpenDSS using simulated campus demand and the IEEE 123-node feeder.

![Each arrow along the bottom represents one charger in PowerWorld.](powerworld.jpeg)

*Each arrow along the bottom represents one charger in PowerWorld.*

Each bus needed 300 kWh by morning. I compared two hours at 150 kW in the evening with four hours at 75 kW starting at midnight. Both schedules delivered the same energy.

In a year-long simulation, the evening schedule pushed the feeder above 5 MVA for 640 hours. The midnight schedule stayed below that limit all year. Peak demand fell from 5.78 to 3.85 MVA. The 48 voltage warnings that remained also showed up without the buses.

![How charging time affects demand and voltage over a day.](demand.png)

*How charging time affects demand and voltage over a day.*

What if a supply line went down? In a separate PowerWorld model, the transformer was already at 114.1% of its rating with both lines working. Losing either line nudged it to 114.2%. Halving charger demand with both lines connected brought it down to 95.8%.

Where should the sensors go? Across 200 test cases, adding two simulated micro-PMUs at buses 61 and 83 cut the average voltage estimation error from 1.369% to 0.191%.

![Voltage estimation error as I added sensors.](placement.png)

*Voltage estimation error as I added sensors.*

[View on GitHub](https://github.com/armaans055/GridScope)

[← Portfolio](README.md) · [16S battery controller →](module.md)

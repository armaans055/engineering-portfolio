[Portfolio](README.md) › GridScope

# GridScope

Each bus needs 300 kWh before the morning route. That leaves two decisions. When should the chargers start, and how should they share power? I used synthetic loads on the IEEE 123-node feeder to test six schedules in OpenDSS.

![Each row is one bus. All three schedules deliver 3.6 MWh to the fleet.](schedules.png)

*Each row is one bus. All three schedules deliver 3.6 MWh to the fleet.*

## A four-hour window

At 6 p.m., twelve 150 kW chargers add 1.8 MW just as campus demand is high. I moved the start to midnight and gave each bus 75 kW for four hours. A second option was to charge six buses at full power, then switch groups at 2 a.m.

In the annual model, the overnight schedule cut peak demand from 5.78 to 3.85 MVA. The evening schedule exceeded the 5 MVA limit for 640 hours. The overnight schedule stayed below it all year.

I would start with overnight charging. All 48 remaining voltage flags also occurred without depot charging. Before using that schedule at a real depot, I would check vehicle return times, charger losses and feeder ratings.

![Simulated feeder demand and minimum voltage over one day.](demand.png)

*Simulated feeder demand and minimum voltage over one day.*

## What happens if a line opens?

![PowerWorld model with a separate load for each charger.](powerworld.jpeg)

*PowerWorld model with a separate load for each charger.*

In a separate PowerWorld study, the transformer was already at 114.1% with both supply paths in service. Opening either line raised loading to 114.2%. Halving charger demand at the same campus load brought the intact case down to 95.8%. That comparison helped me isolate the effect of the charging limit.

## Where to measure voltage

I tested sensor locations against 200 held-out feeder states. At 0.226% total vector error, two simulated micro-PMUs at buses 61 and 83 reduced voltage estimation error from 1.369% to 0.191%. Changing the assumed sensor accuracy also changed the best locations.

![Voltage estimation error versus the number of measurement locations.](placement.png)

*Voltage estimation error versus the number of measurement locations.*

[Project files on GitHub](https://github.com/armaans055/GridScope)

[← Portfolio](README.md) · [The Mazu →](mazu.md)

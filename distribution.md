[Portfolio](README.md) › 12 V distribution panel

# 12 V distribution panel

I wanted to see what happens at the supply when I switch on one branch at a time. I built a 12 V DC panel with LED lighting, a fan and a motor, then measured the combined load.

![Functional diagram of the three loads and the measurement path.](panel.svg)

*Functional diagram of the three loads and the measurement path.*

## From simulation to perfboard

I checked the circuit in Multisim and Tinkercad before moving it from a breadboard to soldered protoboard. I used an ESP32 to read the INA219 sensor over I²C and wrote the display code in C++.

The LCD showed voltage, current and power. Switching loads individually let me compare the change in total current with each branch current and check the measurements against Kirchhoff’s current law.

[← Portfolio](README.md) · [GridScope →](gridscope.md)

# Chapter 2 Physical Layer · Concepts

> This file only covers concepts, classifications, comparisons, and concept-question traps. The calculations are in a separate file: [chapter-02-physical-layer-calculations.md](chapter-02-physical-layer-calculations.md).
>

## 0. What the Physical Layer Does

- Position: the bottom layer of the OSI seven layers; faces the transmission medium directly below and provides bit-stream transmission service to the data link layer above.
- Transmission unit: bit.
- Main task: turn 0 and 1 into electrical signals, optical signals, or radio waves; shield the differences between media and devices so that "transmitting bits" appears transparent to the upper layers.
- The physical layer does not care about the meaning of bits, and does not handle frames, packets, or IP addresses.

## 1. The Four Characteristics of Physical-Layer Protocols

| Characteristic | What it governs | Memory aid | Example |
| --- | --- | --- | --- |
| Mechanical characteristics | Interface shape, dimensions, number and arrangement of pins, locking mechanism | What it looks like, how it plugs in | RJ45 connector with 8 pins; USB-C reversible plug |
| Electrical characteristics | Voltage range, impedance, positive/negative logic, transmission rate, transmission distance | How high the voltage, what the line impedance | +10 to +15 V represents 0, -15 to -10 V represents 1 |
| Functional characteristics | Meaning of a certain level on a certain wire, function of interface signal lines | What this wire is for | Functions of TX, RX, GND pins |
| Procedural characteristics (process characteristics) | Control steps of data exchange, transmission order, legal sequence of events | What comes first, what comes next | Sequence of establishing connection, transmitting, releasing connection |

How to decide: voltage, level, impedance, rate, distance → electrical characteristics; shape, pin arrangement → mechanical characteristics; definition of pin functions → functional characteristics; steps, order → procedural characteristics.

## 2. Signals and Encoding

### 1. Basic Concepts

- Data is content (text, images, voice); a signal is the form in which data appears on the medium.
- Analog signal: continuous in time; amplitude, frequency, and phase can vary continuously.
- Digital signal: a signal at discrete points in time, taking only a finite number of states.
- Encoding: turning data into a digital signal suitable for transmission.
- Modulation: loading a baseband signal onto a carrier to move it to a higher frequency band.
- Baseband transmission: transmitting an unmodulated digital signal directly; passband transmission: transmitting a modulated signal.

### 2. Common Encodings

| Encoding | Rule | Self-synchronization | Signal frequency |
| --- | --- | --- | --- |
| Non-Return-to-Zero NRZ | High and low levels represent 1 and 0 respectively; no return to zero within a bit period | No | Relatively low |
| Return-to-Zero RZ | Positive and negative pulses represent 1 and 0; returns to zero level in the middle of each bit | Some synchronization capability | Relatively high |
| Manchester encoding | There is always a transition at the center of the bit period; courseware convention: low-to-high is 0, high-to-low is 1 | Yes | High |
| Differential Manchester encoding | Always a transition at the center of the bit period; a transition at the start of the bit is 0, no transition is 1 | Yes | High |

- Manchester and differential Manchester hide the clock in transitions, so the receiver can recover the clock from the waveform; hence they are called self-synchronizing codes.
- NRZ has no level change across consecutive 1s or 0s, so the receiver cannot extract the clock from the waveform and it has no self-synchronization capability.
- Manchester and differential Manchester have higher signal frequencies than NRZ.

![NRZ, Manchester, and Differential Manchester: 01100111](../figures/ch02-manchester-nrz-differential.svg)


## 3. Modulation

| Modulation scheme | What it changes in the carrier | One sentence |
| --- | --- | --- |
| Amplitude Shift Keying ASK | Amplitude | Use different amplitudes to represent 0 and 1 |
| Frequency Shift Keying FSK | Frequency | Use two carriers of different frequencies to represent 0 and 1 |
| Phase Shift Keying PSK | Phase | Use different phases to represent 0 and 1 |

- Modulation for analog signals: amplitude modulation AM, frequency modulation FM.
- Modulation for digital signals: ASK, FSK, PSK.
- Modern Wi-Fi and 5G use QAM, combining amplitude and phase so that one symbol carries more bits [Extension · not on the exam].

![ASK, FSK, PSK modulation: 10010](../figures/ch02-ask-fsk-psk.svg)


## 4. Digital Communication Modes

| Dimension | Type | Explanation |
| --- | --- | --- |
| Data transmission method | Serial transmission | Transmits bit by bit on one line; low cost, suitable for long distances |
|  | Parallel transmission | Multiple lines transmit multiple bits simultaneously; high rate, high cost, prone to interference, suitable for short distances |
| Synchronization method | Synchronous transmission | Both sides use a unified clock, transmit in data blocks or frames, suitable for high speed |
|  | Asynchronous transmission | No unified clock; both sides agree on the rate in advance, transmit by character, suitable for low speed and intermittent data |
| Communication mode | Simplex | One-way transmission only, e.g. broadcast, television |
|  | Half-duplex | Can be bidirectional, but only one direction at a time, e.g. walkie-talkie |
|  | Full-duplex | Can be bidirectional simultaneously, e.g. telephone, modern switched Ethernet |

- Shared Ethernet using CSMA/CD is half-duplex.
- Modern switched Ethernet ports support full-duplex.
- In the exam, when asked about "Ethernet using the CSMA/CD protocol", answer half-duplex.

## 5. Channel Capacity Limits

- Symbol: a basic waveform unit in a channel that can represent one of several discrete states.
- Baud rate: number of symbols transmitted per second, in Baud.
- Bit rate: number of bits transmitted per second, in bit/s.
- The number of bits a symbol can carry is determined by the number of discrete states.
- Intersymbol interference: when symbols are transmitted too fast or distortion is too severe, the waveform of one symbol spreads into the position of an adjacent symbol, and the receiver cannot distinguish their boundaries.
- Nyquist theorem: for an ideal noiseless channel, the symbol rate has an upper limit; the bit rate also depends on how many states one symbol can represent.
- Shannon formula: for a noisy channel, the bit rate has an upper limit; the larger the bandwidth and the higher the signal-to-noise ratio, the higher the limit rate.
- Nyquist talks about "noiseless, symbol rate upper limit"; Shannon talks about "noisy, bit rate upper limit". A real channel is constrained by both bandwidth and noise.
- The signal-to-noise ratio is expressed in dB, a logarithmic unit; dB and a multiple are not the same thing, and the conversion is explained in the calculations file.

## 6. Multiplexing

| Technology | How it divides | Simultaneous or taking turns | Suitable signal | Everyday analogy | Typical application |
| --- | --- | --- | --- | --- | --- |
| Frequency Division Multiplexing FDM | Frequency | Simultaneous, different frequency bands | Analog | One big road split into several lanes running at the same time | Broadcast, cable TV |
| Time Division Multiplexing TDM | Time | Same frequency band, taking turns in time slots | Digital | Intersections letting traffic through in turn | Digital telephony, satellite communication |
| Statistical TDM STDM | Time, allocated on demand | Same frequency band, whoever has data gets the time slot | Digital | Whoever has a car goes first; no time slot reserved for an empty car | Data networks |
| Wavelength Division Multiplexing WDM | Wavelength | Simultaneous, different wavelengths | Optical | Different colors of light in one fiber | Submarine cables, data-center interconnection |
| Code Division Multiple Access CDMA | Code | Simultaneous, same frequency band, different chip sequences | Digital | People speaking different languages at the same time, each understanding only their own | 2G mobile communication, military communication |

- FDM: occupies different frequency bands at the same time; guard bands are needed between frequency bands.
- TDM: same frequency band; different users take turns occupying time slots; traditional TDM allocates fixed slots, statistical TDM allocates on demand.
- WDM: essentially frequency division multiplexing applied to optical signals.
- CDMA: each user is assigned a unique orthogonal chip sequence; the receiver uses the inner product to extract its own bits.

![Four multiplexing schemes: FDM, TDM, WDM, CDMA](../figures/ch02-multiplexing.svg)


## 7. Transmission Media

### 1. Guided Media

| Medium | Key points | Modern example |
| --- | --- | --- |
| Twisted pair | UTP, STP; Cat5e, Cat6, Cat6A, Cat8; RJ45; differential signal; twisting resists interference | Home network cables, office cabling, 10GBASE-T |
| Coaxial cable | 50Ω baseband, 75Ω broadband; good interference immunity; early Ethernet, cable TV | Cable TV, surveillance |
| Fiber | Single-mode, multi-mode; large bandwidth, low attenuation, immune to electromagnetic interference, secure, small size | FTTH, data centers, submarine cables |

- Twisted pair: two insulated copper wires twisted at a certain lay length, carrying a differential signal; external interference couples onto both wires equally and largely cancels out when subtracted at the receiver; the shorter the lay length, the stronger the interference immunity.
- Coaxial cable: commonly used in early Ethernet; now replaced by fiber for long distances and by twisted pair for short distances; still used for cable TV.
- Fiber: light undergoes total internal reflection at the core-cladding boundary and propagates forward along the fiber.
- Single-mode fiber: thin core (8–10 μm), laser source, 1310/1550 nm, distance of tens to over a hundred km, used for metro networks, FTTH, long haul.
- Multi-mode fiber: thick core (50–62.5 μm), LED source, 850/1300 nm, distance of a few hundred meters, used for campus networks, data centers.
- Advantages of fiber: large communication capacity, long transmission distance, immunity to electromagnetic interference, good security, small size and light weight.
- Limitations of fiber: bending causes attenuation, requires power, high initial cost, high splicing skill requirements.

### 2. Unguided Media

| Medium | Key points |
| --- | --- |
| Radio waves | 2.4, 5, 6 GHz ISM bands; Wi-Fi, Bluetooth |
| Microwave | Line-of-sight propagation; terrestrial microwave relay, satellite communication |
| Infrared | Straight-line propagation, cannot penetrate obstacles, cannot diffract, short distance; remote control |
| Bluetooth | 2.4 GHz, low power, short distance about 10 m; earphones, keyboards, mice |
| Wi-Fi | 2.4/5/6 GHz, high rate, indoor coverage 50–100 m |
| Satellite communication | GEO synchronous satellite propagation delay about 250–300 ms; large capacity, wide coverage, but high delay |

- Microwave communication uses line-of-sight propagation; a pure line-of-sight single hop is usually 30–50 km and can be extended with relay stations.
- Infrared is highly directional, secure, and requires no spectrum license, but it cannot diffract and there must be no obstacle in between.
- Among common transmission media, fiber has the largest bandwidth, the smallest attenuation, the strongest interference immunity, and the lowest bit error rate.

![Twisted pair and total internal reflection in fiber](../figures/ch02-twisted-pair-fiber.svg)


## 8. Physical-Layer Devices and 10Base-T

| Device | Working layer | Function | Key exam point |
| --- | --- | --- | --- |
| Repeater | Physical layer | Amplifies and reshapes digital signals to extend transmission distance; usually 2 ports | Choose it to extend digital signal distance |
| Hub | Physical layer | Multi-port repeater; after receiving data on one port, broadcasts it out all ports except the input port | All ports belong to one collision domain and one broadcast domain |
| Switch | Data link layer | Forwards frames by MAC address | Next chapter |

- A hub does not recognize MAC addresses and only looks at signals; only one port can transmit at a time and all ports share the bandwidth, so the whole hub is one collision domain.
- A hub does not isolate broadcasts; all ports are in the same broadcast domain.
- The number of segments interconnected by repeaters or hubs is limited; they cannot be extended indefinitely.
- 10Base-T: 10 means 10 Mb/s, Base means baseband transmission, T means twisted pair; it uses Manchester encoding.
- Modern 10GBASE-T uses twisted pair: Cat6 reaches only 55 m, Cat6A reaches 100 m.

![Hub broadcast and collision domain](../figures/ch02-hub-broadcast.svg)


## 9. High-Frequency Concept-Question Traps

1. The physical layer transmits a bit stream, not frames, packets, or files.
2. Among common media, fiber has the largest bandwidth, the smallest attenuation, the strongest interference immunity, and the lowest bit error rate.
3. When you see voltage range, level, impedance, or transmission distance, choose electrical characteristics.
4. Manchester and differential Manchester have self-synchronization capability; NRZ does not.
5. Manchester: low-to-high at the bit center is 0, high-to-low is 1; differential Manchester: a transition at the start of the bit is 0, no transition is 1.
6. FSK is the one that needs 2 carriers of different frequencies; 4 phases or 4 amplitudes means one symbol has 4 states.
7. FDM is simultaneous with different frequencies; TDM is same frequency at different times; CDMA is simultaneous, same frequency, different codes; WDM is simultaneous with different wavelengths.
8. Hub: one collision domain, one broadcast domain; switch: each port is a collision domain, and by default still one broadcast domain.
9. 10Base-T is 10 Mb/s, baseband, twisted pair; Base is not bandwidth, it is baseband.
10. Infrared cannot diffract; microwave is line-of-sight; satellite communication has high delay but large capacity and wide coverage.
11. Repeaters and hubs are both at the physical layer and both amplify and reshape signals; the number of interconnected segments is limited.
12. Signal propagation speed affects propagation delay, not the channel's data transmission rate.

## 10. Division of Concept and Calculation Questions in This Chapter

- Concept questions (Practice 2): Q1, Q2, Q3, Q6, Q7, Q8, Q9, Q11, Q12, Q13, Q14, Q15, Q16, Q17, Q18, Q19, Q21, Q23.
- Calculation questions (Practice 2): Q4, Q5, Q10, Q20, Q22, Q24, Q25.
- Concept questions (Assignment 2): Textbook Chapter 2 exercise 2 (four characteristics), exercise 7 (simplex/half-duplex/full-duplex and LANs).
- Calculation questions (Assignment 2): Textbook Chapter 2 exercise 8 (Nyquist), exercise 14 (CDMA), drawing NRZ and Manchester for 01100111, and the 8 kHz/30 dB/50% Shannon question.

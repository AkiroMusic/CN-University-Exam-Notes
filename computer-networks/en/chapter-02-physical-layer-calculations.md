# Chapter 2 Physical Layer · Calculations

> From scratch: units first, then formulas, then worked examples. Every question includes the full problem statement, so you don't need to look things up.
> For the concepts, see [chapter-02-physical-layer-concepts.md](chapter-02-physical-layer-concepts.md).

## 0. Unit Conversion

| Name | Conversion |
| --- | --- |
| 1 byte B | 8 bit |
| 1 kbit/s | 10³ bit/s |
| 1 Mbit/s | 10⁶ bit/s |
| 1 Gbit/s | 10⁹ bit/s |
| 1 KB | 2¹⁰ B = 1024 B |
| 1 MB | If the question states 1M=10⁶, use 10⁶ B; if not stated, use the courseware convention 2²⁰ B |
| 1 ms | 10⁻³ s |
| 1 μs | 10⁻⁶ s |
| 1 ns | 10⁻⁹ s |

- When the number of symbol states N is a power of 2, log₂N is easy: N=2 → 1, N=4 → 2, N=8 → 3, N=16 → 4.
- Rate units use powers of 10; data amount units depend on the question.
- Bandwidth W is in Hz; convert to Hz when calculating, e.g. 200 kHz = 200,000 Hz.

## 1. Symbol, Baud Rate, and Bit Rate

- Symbol: a basic waveform unit in a channel that can represent one of N discrete states.
- Baud rate B: number of symbols transmitted per second, in Baud.
- Bit rate S: number of bits transmitted per second, in bit/s.
- One symbol can carry log₂N bits.

Formulas:

S = B × log₂N

B = S ÷ log₂N

Why: if N=4, one symbol has 4 states, which correspond exactly to 2 binary bits (00, 01, 10, 11); if N=16, one symbol corresponds to 4 bits. In general, N states require log₂N bits to number them.

### Question 1 (Practice 2 Q24)

**Question**: A channel has a baud rate of 1000 Baud. If its data transmission rate is to reach 4 kbps, the number of valid discrete values a signal symbol can take is ____.
A. 2  B. 4  C. 6  D. 16

**Solution**:

- S = 4 kbps = 4000 bit/s.
- B = 1000 Baud.
- log₂N = S ÷ B = 4000 ÷ 1000 = 4.
- N = 2⁴ = 16.

Answer: D.

### Question 2 (Practice 2 Q25)

**Question**: If a communication link has a data transmission rate of 2400 bps and uses 4-phase modulation, the baud rate of the link is ____.
A. 600 Baud  B. 1200 Baud  C. 4800 Baud  D. 9600 Baud

**Solution**:

- 4 phases, N=4, log₂N = log₂4 = 2.
- B = S ÷ log₂N = 2400 ÷ 2 = 1200 Baud.

Answer: B.

## 2. Nyquist Theorem

Applicable condition: ideal low-pass channel, no noise, bandwidth W Hz.

Maximum symbol rate without intersymbol interference = 2W Baud

Maximum bit rate S = 2 × W × log₂N

Why: bandwidth W limits how fast symbols can change; the maximum symbol rate is 2W Baud; each symbol can carry log₂N bits, so the maximum bit rate is multiplied by log₂N.

### Question 3 (Courseware Example 2-1)

**Question**: Under ideal conditions, a communication channel has a bandwidth of 4 kHz. Calculate the maximum data transmission rate of this channel when the number of discrete levels after modulation is 2 and 8, respectively.

**Solution**:

- W = 4 kHz = 4000 Hz.
- Maximum symbol rate = 2 × 4000 = 8000 Baud.
- N=2: S = 2 × 4000 × log₂2 = 8000 × 1 = 8000 bit/s = 8 kbps.
- N=8: S = 2 × 4000 × log₂8 = 8000 × 3 = 24000 bit/s = 24 kbps.

### Question 4 (Assignment 2, Textbook Chapter 2 Exercise 8)

**Question**: An ideal low-pass channel has a bandwidth of 4000 Hz. According to the Nyquist theorem, what is its maximum symbol rate without intersymbol interference? If the symbol amplitude is divided into 16 different levels for transmission, what is the maximum bit rate that can be obtained?

**Solution**:

- Maximum symbol rate = 2W = 2 × 4000 = 8000 Baud.
- N=16, log₂16 = 4.
- Maximum bit rate = 2 × 4000 × 4 = 32000 bit/s = 32 kbps.

Answer: maximum symbol rate 8000 Baud; maximum bit rate 32 kbps.

### Question 5 (Practice 2 Q4)

**Question**: On a noiseless channel with a bandwidth of 200 kHz, if ASK modulation with 4 amplitudes is used, the maximum data transmission rate of this channel is ____. [2022 National Unified Exam]
A. 200 kb/s  B. 400 kb/s  C. 800 kb/s  D. 1600 kb/s

**Solution**:

- W = 200 kHz = 200000 Hz.
- 4 amplitudes, N=4, log₂4 = 2.
- S = 2 × 200000 × 2 = 800000 bit/s = 800 kbps.

Answer: C.

### Note

Nyquist says the maximum symbol rate is 2W Baud; the bit rate still needs to be multiplied by log₂N. Only in the binary case N=2 does the maximum bit rate numerically equal 2W.

## 3. Shannon Formula

Applicable condition: real noisy channel, bandwidth W Hz, signal-to-noise ratio S/N.

C = W × log₂(1 + S/N)

Signal-to-noise ratio conversion:

SNR (dB) = 10 × log₁₀(S/N)

- 10 dB → S/N = 10
- 20 dB → S/N = 100
- 30 dB → S/N = 1000

Why: noise mixes the states of adjacent symbols; the higher the signal-to-noise ratio, the more states can be distinguished; the larger the bandwidth, the more symbols can be transmitted per second. The Shannon formula gives a theoretical limit; real systems cannot reach it, only approach it.

### Question 6 (Courseware Shannon example)

**Question**: Taking a channel with a bandwidth of 3000 Hz and a signal-to-noise ratio of 30 dB as an example, according to the Shannon formula, what is the approximate maximum data transmission rate?

**Solution**:

- 30 dB → S/N = 1000.
- C = 3000 × log₂(1 + 1000) = 3000 × log₂(1001) ≈ 3000 × 9.967 ≈ 29910 bit/s ≈ 30 kbps.

### Question 7 (Practice 2 Q10)

**Question**: An analog channel transmitting a digital signal has a signal power of 0.62 W, a noise power of 0.02 W, and a frequency range of 3.5–3.9 MHz. The maximum data transmission rate of this channel is ____.
A. 1 Mb/s  B. 2 Mbps  C. 4 Mb/s  D. 8 Mbps

**Solution**:

- S/N = 0.62 ÷ 0.02 = 31.
- W = 3.9 MHz − 3.5 MHz = 0.4 MHz = 400000 Hz.
- C = 400000 × log₂(1 + 31) = 400000 × log₂32 = 400000 × 5 = 2000000 bit/s = 2 Mbps.

Answer: B.

### Question 8 (Assignment 2 Question 3)

**Question**: If the link between two routers has a frequency band of 8 kHz and a signal-to-noise ratio of 30 dB, and the link's actual data transmission rate is about 50% of the theoretical maximum data transmission rate, then what is the link's actual data transmission rate approximately?

**Solution**:

- W = 8 kHz = 8000 Hz.
- 30 dB → S/N = 1000.
- C = 8000 × log₂(1 + 1000) = 8000 × log₂(1001) ≈ 8000 × 9.967 ≈ 79736 bit/s ≈ 79.7 kbps.
- Actual rate = 79.7 × 50% ≈ 39.9 kbps ≈ 40 kbps.

Answer: about 40 kbps.

### Question 9 (Practice 2 Q5)

**Question**: Among the following descriptions of channel rate, the incorrect one is ____.
A. The Nyquist criterion describes the relationship between bandwidth and rate in a noiseless state
B. The Nyquist criterion says the maximum transmission rate is numerically twice the channel bandwidth
C. The Shannon formula describes the relationship between bandwidth and rate in the presence of random thermal noise
D. S/N=30 dB means the signal power on the channel is 30 times the noise power

**Solution**:

- D is wrong: 30 dB means S/N = 10³ = 1000 times, not 30 times.
- B's statement holds only when N=2; strictly speaking, Nyquist gives the maximum symbol rate 2W Baud, and the bit rate must still be multiplied by log₂N; the clearly wrong answer in this question is D, so choose D.

Answer: D.

## 4. Number of FDM Channels

Frequency division multiplexing splits the total frequency band into several subchannels, each occupying a segment of bandwidth, with a guard band between adjacent channels.

For n channels, need: n × bandwidth per channel + (n−1) × guard band ≤ total frequency band

### Question 10 (Practice 2 Q22)

**Question**: There is a channel with a frequency band of 100 kHz. Assuming the bandwidth of each signal is 3.3 kHz and the guard band is 0.8 kHz, if frequency division multiplexing is used, the maximum number of channels that can be transmitted is ____.
A. 23  B. 30  C. 24  D. 31

**Solution**:

- n × 3.3 + (n−1) × 0.8 ≤ 100
- 3.3n + 0.8n − 0.8 ≤ 100
- 4.1n ≤ 100.8
- n ≤ 24.58
- n is an integer, so at most 24 channels.

Answer: C.

Why there are n−1 guard bands: n channels have only n−1 gaps between them; no guard band is needed at the two ends. Even if n guard bands are counted, n ≤ 24.39, and the result is still 24.

## 5. CDMA

Each user is assigned a unique chip sequence, and different users' chip sequences are pairwise orthogonal. The received sequence is the superposition of the signals sent by all users.

Decoding method: multiply the received sequence and a user's chip sequence bit by bit, sum the results, and divide by the number of chips m.

- Result +1: this user sent 1.
- Result −1: this user sent 0 (sent the complement of the chip sequence).
- Result 0: this user did not send data.

### Question 11 (Assignment 2, Textbook Chapter 2 Exercise 14)

**Question**: Assume CDMA technology is used and there are four users, whose assigned chip sequences are:
A: (-1 -1 -1 +1 +1 -1 +1 +1)
B: (-1 -1 +1 -1 +1 +1 +1 -1)
C: (-1 +1 -1 +1 +1 +1 -1 -1)
D: (-1 +1 -1 -1 -1 -1 +1 -1)
The received chip sequence is (-4 0 -2 0 +2 0 +2 -2). Which users sent data, and did they send data 1 or data 0?

**Solution**:

Received sequence S = (-4, 0, -2, 0, +2, 0, +2, -2).

Taking A as an example:

A·S = (-1)(-4) + (-1)(0) + (-1)(-2) + (+1)(0) + (+1)(2) + (-1)(0) + (+1)(2) + (+1)(-2)
= 4 + 0 + 2 + 0 + 2 + 0 + 2 − 2
= 8

8 ÷ 8 = +1, so A sent 1.

Compute B, C, D the same way:

| User | Inner product with S | ÷8 | Verdict |
| --- | --- | --- | --- |
| A | 8 | +1 | Sent 1 |
| B | 8 | +1 | Sent 1 |
| C | 8 | +1 | Sent 1 |
| D | 8 | +1 | Sent 1 |

Answer: all four users A, B, C, D sent data, and all sent 1.

Why they can be separated: the four users' chip sequences are pairwise orthogonal, with normalized inner product 0. Multiplying the received sequence by one's own chip sequence cancels out the other users' signals, leaving only one's own bit.

## 6. Waveforms: NRZ, Manchester, and Differential Manchester

### Question 12 (Assignment 2 Question 2)

**Question**: Draw the Manchester encoding and NRZ encoding of the data string 01100111.

**Solution**:

NRZ: draw 0 as low level, 1 as high level.

| Bit | 0 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| NRZ level | Low | High | High | Low | Low | High | High | High |

Manchester: draw a transition at the center of each bit period; courseware convention: low-to-high is 0, high-to-low is 1.

| Bit | 0 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Center transition | Low→High | High→Low | High→Low | Low→High | Low→High | High→Low | High→Low | High→Low |
| Left half / right half | Low/High | High/Low | High/Low | Low/High | Low/High | High/Low | High/Low | High/Low |

How to draw: first draw the left half and right half according to the transition direction at the center of each bit period; between adjacent bits, if the right half of the previous bit and the left half of the next bit have different levels, add a transition at the bit boundary; if they are the same, add none.

![NRZ, Manchester, and Differential Manchester: 01100111](../figures/ch02-manchester-nrz-differential.svg)

## 7. Practice Question Q20: Manchester Waveform Decoding

**Question**: The signal waveform received by a 10Base-T NIC is shown below. The bit string received by the NIC is ____. [2013]
A. 0011 0110  B. 1010 1101  C. 0101 0010  D. 1100 0101

Waveform: 10Base-T uses Manchester encoding; at the center of each bit period, low-to-high is 0 and high-to-low is 1. Reading the original waveform by bit period:

| Bit | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Center transition | Low→High | Low→High | High→Low | High→Low | Low→High | High→Low | High→Low | Low→High |
| Bit | 0 | 0 | 1 | 1 | 0 | 1 | 1 | 0 |

Answer: A, 0011 0110.

![10Base-T Manchester waveform: 0011 0110](../figures/ch02-10base-t-waveform.svg)

## 8. Formula Cheat Sheet and Common Mistakes

| Scenario | Formula |
| --- | --- |
| Bit rate and baud rate | S = B × log₂N; B = S ÷ log₂N |
| Nyquist (noiseless) | Maximum symbol rate 2W Baud; maximum bit rate S = 2W log₂N |
| Shannon (noisy) | C = W × log₂(1 + S/N) |
| dB to multiple | S/N = 10 to the power of (dB/10); 30 dB → S/N = 10³ = 1000 |
| Number of FDM channels | n×bandwidth per channel + (n−1)×guard band ≤ total frequency band |
| CDMA | Inner product ÷ m; +1 sent 1, −1 sent 0, 0 not sent |

Common mistakes:

- 30 dB is 1000 times, not 30 times.
- Don't forget to multiply by log₂N; Nyquist's 2W is the symbol rate, not the bit rate.
- N=4 corresponds to log₂N=2; N=16 corresponds to 4.
- The S/N in the Shannon formula is a linear ratio, not dB; if the question gives dB, convert first.
- FDM has n−1 guard bands.
- CDMA must be divided by the number of chips m, not read directly from the inner product.
- Manchester looks at the direction of the transition at the bit center: low-to-high is 0, high-to-low is 1.

## 9. Question List

| Question | Type | Key method |
| --- | --- | --- |
| Practice 2 Q24 | Baud rate/bit rate | log₂N = S ÷ B |
| Practice 2 Q25 | Baud rate/bit rate | B = S ÷ log₂N |
| Courseware Example 2-1 | Nyquist | S = 2W log₂N |
| Assignment 2 Q8 | Nyquist | Symbol rate 2W; bit rate 2W log₂16 |
| Practice 2 Q4 | Nyquist | N=4, S = 2×200k×2 |
| Courseware Shannon example | Shannon | 30 dB → 1000 |
| Practice 2 Q10 | Shannon | S/N=31, W=0.4 MHz |
| Assignment 2 Question 3 | Shannon + 50% | 8 kHz, 30 dB |
| Practice 2 Q5 | dB trap | 30 dB = 1000 times |
| Practice 2 Q22 | Number of FDM channels | n×3.3 + (n−1)×0.8 ≤ 100 |
| Assignment 2 Q14 | CDMA | Inner product ÷ 8 |
| Assignment 2 Question 2 | Draw waveform | NRZ high/low levels; Manchester center transition |
| Practice 2 Q20 | Read waveform | Low→High 0, High→Low 1 |

## 10. Combined Nyquist + Shannon Calculation

This is the most confusing part of Chapter 2, so it is pulled out separately.

### What Each Formula Handles

| Theorem | Conditions | What it gives | When to use it |
| --- | --- | --- | --- |
| Nyquist theorem | Noiseless, bandwidth W, number of symbol states N | Maximum symbol rate 2W Baud; maximum bit rate 2W log₂N | The question gives W and N |
| Shannon formula | Noisy, bandwidth W, signal-to-noise ratio S/N | Limit bit rate C = W log₂(1 + S/N) | The question gives W and the signal-to-noise ratio |

A real channel is limited by both bandwidth and noise:

- Bandwidth limits the symbol rate, at most 2W Baud.
- Noise limits the number of states one symbol can reliably distinguish.
- Actual maximum bit rate = min(2W log₂N, C).

If the question asks for the "actual maximum data transmission rate", compute both formulas and take the smaller one.

### Steps for Combined Questions

1. Convert W to Hz.
2. Convert dB to the multiple S/N: S/N = 10 to the power of (dB ÷ 10).
3. Compute the Shannon limit C.
4. Compute the Nyquist maximum bit rate 2W log₂N.
5. Take the smaller of the two as the actual maximum bit rate.
6. Maximum symbol rate = 2W Baud.
7. If asked "how many states are needed at least to reach the Shannon limit", solve 2W log₂N ≥ C to get log₂N ≥ C ÷ (2W), then round up to a power of 2.

### Combined Question 1

**Question**: A communication channel has a bandwidth of 4 kHz, a signal-to-noise ratio of 30 dB, and uses 16 discrete states for modulation. Find:
(1) the limit data transmission rate given by the Shannon formula;
(2) the maximum data transmission rate given by the Nyquist theorem;
(3) the actual maximum data transmission rate achievable by this channel;
(4) the maximum symbol rate;
(5) how many discrete states are needed at least to reach the Shannon limit.

**Solution**:

- W = 4 kHz = 4000 Hz.
- 30 dB → S/N = 10³ = 1000.
- Shannon limit: C = 4000 × log₂(1 + 1000) = 4000 × log₂(1001) ≈ 4000 × 9.967 ≈ 39868 bit/s ≈ 39.9 kbps.
- Nyquist maximum bit rate: N=16, log₂16=4, S = 2 × 4000 × 4 = 32000 bit/s = 32 kbps.
- Actual maximum bit rate = min(32, 39.9) = 32 kbps.
- Maximum symbol rate = 2W = 8000 Baud.
- To reach the Shannon limit: 8000 × log₂N ≥ 39868 → log₂N ≥ 4.9835 → N ≥ 2^4.9835 ≈ 31.64 → take a power of 2, N = 32.

Answer: Shannon 39.9 kbps; Nyquist 32 kbps; actual 32 kbps; maximum symbol rate 8000 Baud; at least 32 states.

### Combined Question 2

**Question**: A channel has a bandwidth of 3 kHz and a signal-to-noise ratio of 20 dB. If 4-state modulation is used, find the maximum symbol rate, the Nyquist maximum bit rate, the Shannon limit bit rate, and the actual maximum bit rate. How many states are needed at least to reach the Shannon limit?

**Solution**:

- W = 3 kHz = 3000 Hz.
- 20 dB → S/N = 10² = 100.
- Shannon limit: C = 3000 × log₂(1 + 100) = 3000 × log₂(101) ≈ 3000 × 6.658 ≈ 19975 bit/s ≈ 20 kbps.
- Nyquist maximum bit rate: N=4, log₂4=2, S = 2 × 3000 × 2 = 12000 bit/s = 12 kbps.
- Actual maximum bit rate = min(12, 20) = 12 kbps.
- Maximum symbol rate = 2W = 6000 Baud.
- To reach the Shannon limit: 6000 × log₂N ≥ 19975 → log₂N ≥ 3.329 → N ≥ 2^3.329 ≈ 10.05 → take a power of 2, N = 16.

Answer: maximum symbol rate 6000 Baud; Nyquist 12 kbps; Shannon 20 kbps; actual 12 kbps; at least 16 states.

### A Pattern

To reach the Shannon limit, the required number of states mainly depends on the signal-to-noise ratio:

| Signal-to-noise ratio | S/N | Minimum states needed (at 2W symbol rate) |
| --- | --- | --- |
| 20 dB | 100 | N ≈ 10.05, take 16 |
| 30 dB | 1000 | N ≈ 31.64, take 32 |

So at 30 dB, to approach the Shannon limit, more than 32 states are needed; at 20 dB, more than 16 states are needed.

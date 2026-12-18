# Computer Networks Homework Collection

Summary of course homework questions, 6 assignments in total (questions only). Assignments 5 and 6 span multiple chapters and are split by chapter; question numbers follow the original assignments. Images are in the `../figures/` folder.

---

## Chapter 1 Overview

### Assignment 1

1. Textbook Chapter 1 end-of-chapter exercises 10, 20, and 28 (question text is in the textbook; not provided on the platform)
2. A point-to-point link has a length of 100 km. If the propagation rate of data on the link is 10⁸ m/s, the link bandwidth is 20 Mbps, and the transmission delay of an already sent packet equals its propagation delay, then how large is this packet?
3. In the packet-switched network shown in the figure below, hosts H1 and H2 are interconnected through a router. The bandwidth of both link segments is 100 Mb/s, and the delay-bandwidth product (one-way propagation delay × bandwidth) of each is 1000 b. If H1 sends a file of size 1 MB to H2 and the packet length is 1000 B, then from the moment H1 starts sending to the moment H2 receives all the data of the file, what is the minimum time required? (Note: 1M = 10⁶.) [2023 National Unified Exam question]

   ![Assignment 1 Question 3](../figures/homework-1-q3.png)

4. A network topology and the bandwidth of each link are shown in the figure below. When the network runs in circuit-switching mode, host H1 establishes a circuit with H2 with a bandwidth of 10 Mb/s, and the circuit establishment time is 32 μs. When the network runs in packet-switching mode, the packet length is 400 B, and packet header overhead is ignored. Now H1 sends a 2 MB (1M = 10⁶) file to H2. When circuit switching, message switching, and packet switching are used, respectively, H2 needs at least T1, T2, and T3 time to receive the entire file contents. Please calculate the values of T1, T2, and T3. [2025 National Unified Exam question, originally a multiple-choice question, changed to a calculation question]

   ![Assignment 1 Question 4](../figures/homework-1-q4.png)

---

## Chapter 2 Physical Layer

### Assignment 2

1. Textbook Chapter 2 end-of-chapter exercises 2, 7, 8, and 14 (question text is in the textbook; not provided on the platform)
2. Draw the Manchester encoding and NRZ encoding of the data string 01100111.
3. If the link between two routers has a frequency band of 8 kHz and a signal-to-noise ratio of 30 dB, and the link's actual data transmission rate is about 50% of the theoretical maximum data transmission rate, then what is the link's actual data transmission rate approximately?

---

## Chapter 3 Data Link Layer

### Assignment 3

1. Textbook Chapter 3 end-of-chapter exercises 2, 3, 9, and 10 (question text is in the textbook; not provided on the platform)
2. In a network using the CSMA/CD protocol, the transmission medium is a single complete cable, the transmission rate is 1 Gbps, and the signal propagation rate in the cable is 200000 km/s. If the minimum data frame length is reduced by 800 bits, should the distance between the two farthest stations be increased or decreased? What is the minimum specific amount of increase or decrease?
3. An Ethernet is shown in the figure below. The switching tables of the two switches are initially empty. The hosts communicate in the following order: A->B, H->A, E->X, X->E. What are the final switching tables of the two switches (ignoring the aging time)? (Write the MAC address of host X as X_mac and its IP address as X_ip)

   ![Assignment 3 Question 3](../figures/homework-3-q3.png)

---

## Chapter 4 Network Layer and IP Protocol

### Assignment 4 (Practice Questions)

1. Test and view the network configuration information such as IP and MAC, ARP cache information, and routing table information on your own computer. Take screenshots of the viewed information, annotate the screenshots to explain the information (such as which part is the IP, which is the MAC address, which is the default route, etc.), and upload them.
2. Test the ping and traceroute commands on your own computer, take screenshots of the test results (with appropriate annotations on the screenshots), and upload them.

### Assignment 5 · Chapter 4 Part

1. Textbook Chapter 4 end-of-chapter exercises: questions 11, 12, 14, and sub-questions (1), (3), and (4) of question 16 (question text is in the textbook; not provided on the platform)
3. Write the question shown in the figure below in your homework notebook, with full work shown. There is more than one way to divide it; please do not make your work overly similar to others'.

   ![Assignment 5 Question 3](../figures/homework-5-q3.png)

### Assignment 5 · After-Class Practice

Note: This is an optional after-class practice question. Point-to-point links between routers usually use /31 address blocks for address allocation.

![Assignment 5 After-Class Practice](../figures/homework-5-exercises.png)

---

## Chapter 5 Routing Protocols

### Assignment 5 · Chapter 5 Part

2. Textbook Chapter 5 end-of-chapter exercises: questions 8 and 9. When doing question 8, you need to explain the reason for the update; likewise, for question 9 you cannot just write the answer, but must give the calculated cost value and the reason (question text is in the textbook; not provided on the platform)

---

## Chapter 6 Transport Layer and TCP Protocol

### Assignment 6 · Chapter 6 Part

1. Textbook Chapter 6 end-of-chapter exercises: questions 12 and 22 (question text is in the textbook; not provided on the platform)

### Assignment 6 · Figure Questions

Figure Question 1 (corresponding to original figure question number 5-23)

![Assignment 6 Figure Question 1](../figures/homework-6-fig1.png)

Figure Question 3 (corresponding to original figure question number 5-49)

![Assignment 6 Figure Question 3](../figures/homework-6-fig3.png)

---

## Chapter 7 Flow Control and Congestion Control

### Assignment 6 · Chapter 7 Part

2. Textbook Chapter 7 end-of-chapter exercises: question 15 (question text is in the textbook; not provided on the platform)

### Assignment 6 · Figure Questions

Figure Question 2 (corresponding to original figure question number 5-38)

![Assignment 6 Figure Question 2](../figures/homework-6-fig2.png)

---

## Chapter 8 Application Layer

No homework assigned yet.

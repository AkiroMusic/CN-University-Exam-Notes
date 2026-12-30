# Computer Networks Test Question Collection

7 sets of course exercises, 180 questions in total after deduplication (5 duplicate questions merged), all with reference answers and explanations. Images are in `../figures/`.

> Merged duplicate questions: Practice 4 Q8 = Practice 5 Q2; Practice 4 Q15 = Practice 6 Q19; Practice 4 Q24 = Practice 7 Q28; Practice 5 Q11 = Practice 7 Q27; Practice 7 Q4 = Practice 7 Q21. The question numbers in each section have been renumbered in the order after merging.

---

## Chapter 1 Overview

### Practice 1 (25 questions)
1. (Single choice) Which of the following does NOT belong to the functions of computer networks? ____\
   A. Improve system reliability\
   B. Improve work efficiency\
   C. Comprehensive processing of distributed data\
   D. Make each computer relatively independent\

2. (Single choice) The Internet is essentially a ____ network.\
   A. Circuit switching\
   B. Message switching\
   C. Packet switching\
   D. Virtual circuit\

3. (Single choice) The world's first packet-switched network put into operation was ( ).\
   A. Telegraph network\
   B. Ethernet\
   C. ARPANET\
   D. Internet\

4. (Single choice) The typical working mode of a client-server network is ____\
   A. Synchronization and mutual exclusion\
   B. Sending and receiving\
   C. Request-response\
   D. Client-Server\

5. (Fill in the blank) The distance from the Moon to the Earth is about 3.8×10^5 km. A 200 kbps point-to-point link is set up between them, and the signal propagation rate is the speed of light. The time required to transmit a photograph from the Moon back to the Earth is 501.3 s, so the size of this photograph is ____ MB. (Fill in only the number, not the unit)\

6. (Single choice) In the ____ mode, processes such as connection establishment, data transmission, and connection release are required\
   A. Datagram\
   B. Circuit switching\
   C. Packet switching\
   D. Message switching\

7. (True/False) The communication modes between end systems at the network edge can usually be divided into two categories: C/S mode and PPP mode.\

8. (Single choice) If a user wants to connect a computer to the Internet through the telephone network, the device he must use is ( ).\
   A. Modem\
   B. Hub\
   C. Switch\
   D. Repeater\

9. (Single choice) Among the following options, which is NOT described in a network architecture is ( ).\
   A. The layers of the network\
   B. The protocol used by each layer\
   C. The internal implementation details of the protocols\
   D. The functions that each layer must complete\

10. (Single choice) Which of the following is NOT a computer network classified by coverage range? ( ).\
   A. Wide area network\
   B. Metropolitan area network\
   C. Local area network\
   D. Access network\

11. (Multiple choice) The differences between a LAN and a WAN are ( ).\
   A. Different coverage ranges\
   B. Different protocols used\
   C. Different transmission media used\
   D. Different hosts used\

12. (Single choice) Among the following descriptions of the three elements of network protocols, the correct one is ( ).\
   A. Data format, encoding, signal level\
   B. Data format, control information, speed matching\
   C. Syntax, semantics, synchronization\
   D. Encoding, control information, synchronization\

13. (Single choice) In the OSI reference model, the relationship between layer n and layer n+1 is ( ).\
   A. Layer n provides services to layer n+1\
   B. Layer n+1 adds a header to the message received from layer n\
   C. Layer n uses the services provided by layer n+1\
   D. Layer n uses the protocol provided by layer n+1\

14. (Single choice) For 200 MB of application layer data, a 20 B TCP header is added at the transport layer, a 20 B packet header is added at the network layer, and an 18 B Ethernet frame header and trailer are added at the data link layer. The efficiency of transmitting this data over the network is ( ).\
   A. 75%\
   B. 76.5%\
   C. 77.5%\
   D. 78%\

15. (Fill in the blank) The unit of data exchanged between layers in the OSI reference model is called the service data unit, whose English abbreviation is ( ). [Write capital letters]\

16. (Single choice) Which of the following is NOT a characteristic of packet switching technology? ( ) ____ .\
   A. The communication link is occupied segment by segment during packet transmission\
   B. It cannot guarantee the end-to-end bandwidth required for communication\
   C. Each packet independently selects the most appropriate route\
   D. The complete data is used as the transmission unit, and a connection is established in advance\

17. (True/False) For high-speed links, the data propagation rate is increased and the propagation delay is shortened.\

18. (Single choice) Among the following descriptions of different delay characteristics, the wrong one is ( ).\
   A. The processing delay of a router node depends on the computing power in the router and the type of communication protocol\
   B. The queuing delay of a router node depends on the queue length and the port sending rate\
   C. The sending delay of a port depends on the port sending rate\
   D. The propagation delay depends on the length of the transmission medium\

19. (Single choice) In the TCP/IP model, the layer that can provide both connectionless service and connection-oriented service is ( )\
   A. Physical layer\
   B. Data link layer\
   C. Network layer\
   D. Transport layer\

20. (Single choice) When data is transmitted from host A to host B, the layer that does NOT participate in data encapsulation is ( )\
   A. Physical layer\
   B. Data link layer\
   C. Network layer\
   D. Transport layer\

21. (Single choice) Among the following descriptions of the data transmission process in the OSI environment, the wrong one is ( )\
   A. The application layer adds a header to the data to form an application layer protocol data unit\
   B. The transport layer protocol data unit is called a datagram or packet\
   C. The data link layer protocol data unit is called a frame\
   D. The physical layer transmits bits\

22. (Single choice) In the OSI reference model, the highest functional layers implemented by a router, a switch, and a hub are respectively ( ). [2016 National Unified Exam question]\
   A. 2, 2, 1\
   B. 2, 2, 2\
   C. 3, 2, 1\
   D. 3, 2, 2\

23. (Single choice) The protocol elements described in the figure below are ( ). [2020 National Unified Exam question]\
I—Syntax, II—Semantics, III—Timing
![Figure](../figures/test-1-q23-1.jpg)
   A. Only I\
   B. Only II\
   C. Only III\
   D. I, II, III\

24. (Single choice) In the TCP/IP reference model, the main function implemented by the layer immediately below the transport layer is ( ).\
   A. Dialogue management\
   B. Routing\
   C. End-to-end segment transmission\
   D. Node-to-node flow control\

25. (Single choice) A packet-switched network and the bandwidth of each link segment are shown in the figure. The maximum throughput from H1 to H2 is approximately ____ . [2024 National Unified Exam question]\
![Figure](../figures/test-1-q25-1.png)
   A. 1Mbps\
   B. 10Mbps\
   C. 100Mbps\
   D. 1000Mbps\

---

## Chapter 2 Physical Layer

### Practice 2 (25 questions)
1. (Single choice) The physical layer transmits ____ .\
   A. Bit stream\
   B. Data frame\
   C. Packet\
   D. File\

2. (Single choice) Among commonly used transmission media, the one with the largest bandwidth, the smallest signal attenuation, and the strongest anti-interference capability is ____ .\
   A. Coaxial cable\
   B. Optical fiber\
   C. Twisted pair\
   D. Wireless electromagnetic wave\

3. (Single choice) The most essential activity of computer networks is ____ between hosts distributed at different geographical locations.\
   A. Data exchange\
   B. Network connection\
   C. Process communication\
   D. Network service\

4. (Single choice) On a noiseless channel with a bandwidth of 200 kHz, if ASK modulation with 4 amplitudes is used, the maximum data transmission rate of this channel is ___________.[2022 National Unified Exam]\
   A. 200kb/s\
   B. 400kb/s\
   C. 800kb/s\
   D. 1600kb/s\

5. (Single choice) Among the following descriptions of channel rate, the wrong one is ___________ .\
   A. Nyquist's criterion describes the relationship between bandwidth and rate in a noiseless state\
   B. Nyquist's criterion indicates that the maximum transmission rate is numerically twice the channel bandwidth\
   C. Shannon's formula describes the relationship between bandwidth and rate under random thermal noise\
   D. S/N=30dB means the signal power on the channel is 30 times the noise power\

6. (Single choice) The wrong description related to encoding is ___________ .\
   A. Baseband transmission is a method of directly transmitting digital signals basically without changing the digital signal frequency band\
   B. Non-return-to-zero code needs another channel to transmit the synchronization signal at the same time\
   C. Manchester encoding has self-synchronization capability\
   D. The clock signal frequency of differential Manchester encoding equals the transmission frequency\

7. (Single choice) 11. When a port of a hub receives data, the operation it performs is ___________ .\
   A. Broadcast to all ports\
   B. Broadcast to all ports except the input port\
   C. Forward from a specific port according to the destination address\
   D. Randomly select one port to forward to\

8. (Single choice) Under the following multiplexing technologies, the one in which each signal occupies different bandwidth resources at the same time is ___________ .\
   A. Time division multiplexing\
   B. Frequency division multiplexing\
   C. Wavelength division multiplexing\
   D. Code division multiplexing\

9. (Single choice) Which of the following does NOT affect the channel data transmission rate is ___________ .[2014]\
   A. Signal-to-noise ratio\
   B. Modulation rate\
   C. Frequency bandwidth\
   D. Signal propagation speed\

10. (Single choice) An analog channel transmitting digital signals has a signal power of 0.62 W, a noise power of 0.02 W, and a frequency range of 3.5～3.9 MHz. The maximum data transmission rate of this channel is ___________ .\
   A. 1Mb/s\
   B. 2Mbps\
   C. 4Mb/s\
   D. 8Mbps\

11. (Single choice) Which of the following statements is correct? ___________ .\
   A. A channel is similar to a communication circuit; a communicable circuit often contains one channel.\
   B. Modulation refers to the process of converting analog data into digital signals\
   C. Information transmission rate refers to the number of symbols transmitted per second on a communication channel\
   D. Numerically, the baud rate (symbol transmission rate) equals the ratio of the bit rate to the number of bits contained in each symbol\

12. (Single choice) Which of the following statements about repeaters and hubs is incorrect? ( )\
   A. Both work at the physical layer of the OSI reference model\
   B. Both can amplify and reshape signals\
   C. The number of network segments interconnected through repeaters or hubs is unlimited\
   D. A repeater usually has only 2 ports, while a hub usually has 4 or more ports\

13. (Single choice) A network specifies at the physical layer that signal levels of +10～+15V represent binary 0, -15V～-10V represent binary 1, and the cable length is limited to within 15 cm. This reflects which characteristic of the physical layer interface ( ____ )\
   A. Mechanical characteristics\
   B. Electrical characteristics\
   C. Functional characteristics\
   D. Procedural characteristics\

14. (Single choice) To make digital signals travel farther, the device that can be used is ___________ .\
   A. Repeater\
   B. Amplifier\
   C. Bridge\
   D. Router\

15. (Single choice) 10Base-T refers to ( ____ )\
   A. 10M baud rate, using digital signals, using twisted pair\
   B. 10M baud rate, using analog signals, using twisted pair\
   C. 10Mb/s, using digital signals, using twisted pair\
   D. 10Mb/s, using analog signals, using twisted pair\

16. (Single choice) Among the following descriptions of wireless communication concepts, the wrong one is ( ____ )\
   A. Wireless communication mainly includes microwave communication, infrared communication, etc.\
   B. Microwave communication is a communication means of line-of-sight signal transmission\
   C. Infrared communication can realize diffractive propagation of signals\
   D. Satellite communication has large channel capacity and long transmission distance, but large transmission delay\

17. (Single choice) Among the following statements about switching technology, the correct one is ( ____ )\
   A. Circuit switching requires establishing an actual physical path between the two communicating parties, but during communication, this path can be shared with other communication methods\
   B. Existing public data networks all use message switching technology\
   C. Message switching can meet real-time or interactive communication requirements\
   D. Packet switching divides a large message into packets and performs store-and-forward in units of packets, and at the receiving end reassembles the packets into a complete message\

18. (Single choice) Which of the following digital data encoding methods is a self-clocking code?\
   A. Binary encoding\
   B. Non-return-to-zero code\
   C. Manchester encoding\
   D. Pulse code\

19. (Single choice) The transmission medium with the lowest bit error rate is ( ____ ).\
   A. Twisted pair\
   B. Optical fiber\
   C. Coaxial cable\
   D. Radio wave\

20. (Single choice) The signal waveform received by a 10Base-T network card is shown below. The bit string received by the network card is ( ____ ). [2013]\
![Figure](../figures/test-2-q20-1.png)
   A. 0011 0110\
   B. 1010 1101\
   C. 0101 0010\
   D. 1100 0101\

21. (Single choice) The set of workstations connected by a hub ____ .\
   A. Belongs to the same collision domain and the same broadcast domain\
   B. Belongs to the same collision domain but different broadcast domains\
   C. Belongs to different collision domains but the same broadcast domain\
   D. Belongs to different collision domains and different broadcast domains\

22. (Single choice) There is a channel with a frequency band of 100 kHz. Suppose the bandwidth of each signal is 3.3 kHz and the guard band is 0.8 kHz. If frequency division multiplexing is used, the maximum number of channels that can be transmitted is ___________ .\
   A. 23\
   B. 30\
   C. 24\
   D. 31\

23. (Single choice) Among the following binary digital modulation methods, the one that requires 2 carriers of different frequencies is ____ . [2024]\
   A. ASK\
   B. PSK\
   C. FSK\
   D. DPSK\

24. (Single choice) A channel has a baud rate of 1000 Baud. If its data transmission rate is to reach 4 kbps, the number of valid discrete values taken by one signal symbol is ____ .\
   A. 2\
   B. 4\
   C. 6\
   D. 16\

25. (Single choice) If a communication link has a data transmission rate of 2400 bps and uses 4-phase modulation, the baud rate of this link is ____ .\
   A. 600Baud\
   B. 1200Baud\
   C. 4800Baud\
   D. 9600Baud\

---

## Chapter 3 Data Link Layer

### Practice 3 (25 questions)
1. (Single choice) The physical address of an Ethernet network card is represented by ( ) hexadecimal digits?\
   A. 12\
   B. 24\
   C. 32\
   D. 48\

2. (Single choice) In a bus-type LAN, because the bus is shared by multiple nodes as a common transmission medium, the problem that needs to be solved during operation is ( ).\
   A. Congestion\
   B. Collision\
   C. Switching\
   D. Interconnection\

3. (Fill in the blank) The data part of a PPP frame (written in hexadecimal) is 7D5EFE277D5D7D5D657D5E. What is the actual data? (Write it in hexadecimal.)\

4. (Fill in the blank) There are only two stations on an Ethernet, and they transmit data at the same time, causing a collision. They then retransmit using the truncated binary exponential backoff algorithm. The retransmission number is denoted i, i=1, 2, 3, ..... Calculate the probability of failure of the 3rd retransmission.\

5. (Fill in the blank) For an image of 1024×768 pixels, each pixel requires 3 bytes. Assuming the image is not compressed and the extra overhead added during transmission is not considered, transmitting it with a 56 kbps modem takes ____ seconds? Transmitting it with a 100 Mbps\
Ethernet takes ____ milliseconds? (Write each answer on a separate line, 2 questions in total)

6. (Single choice) The maximum length of an Ethernet data frame is ( ).\
   A. 1518B\
   B. 1500B\
   C. 1024B\
   D. 1000B\

7. (Single choice) An Ethernet using the CSMA/CD protocol adopts the communication mode ( ) .\
   A. Half-duplex communication\
   B. Full-duplex communication\
   C. Half-simplex communication\
   D. Simplex communication\

8. (Single choice) For a 16-port Ethernet switch, the numbers of collision domains and broadcast domains are respectively ( ).\
   A. 1, 1\
   B. 16, 16\
   C. 1, 16\
   D. 16, 1\

9. (Single choice) Which of the following descriptions about VLAN is correct? ( ).\
   A. VLANs can only be divided based on switch ports\
   B. VLAN is a new type of local area network\
   C. One VLAN is one broadcast domain\
   D. One VLAN cannot span multiple switches\

10. (Single choice) Among the following descriptions of the PPP frame format, the wrong one is ( ____ )\
   A. The information field length is variable and is used to transmit data from the network layer\
   B. A protocol field value of 0021H indicates that the network layer uses the IP protocol\
   C. The address field value is the IP address of the destination node\
   D. The FCS field belongs to the trailer part of the PPP frame\

11. (Single choice) According to the IEEE 802.3 standard, which of the following ( ) does NOT describe an invalid MAC frame?\
   A. The frame length is not an integer number of bytes.\
   B. An error is detected with the received frame check sequence FCS.\
   C. The length of the frame's data field is not between 46-1500 bytes.\
   D. The destination address of the frame cannot be found in the current switch's switching table.\

12. (Single choice) Suppose a 100 Mbps LAN using the CSMA/CD protocol has a minimum frame length of 128 B. The maximum one-way propagation delay between two stations in one collision domain is ( ).\
   A. 2.56 microseconds\
   B. 5.12 microseconds\
   C. 10.24 microseconds\
   D. 20.48 microseconds\

13. (Single choice) PPP uses synchronous transmission to transmit the bit string 01011111001. After zero-bit stuffing, the bit string is ( )\
   A. 010011111001\
   B. 010111101001\
   C. 010111110001\
   D. 010111110010\

14. (Single choice) In Ethernet, the reason why a large amount of broadcast information degrades the performance of the entire network is ( ____ )\
   A. Every computer in the network must send an acknowledgment for each broadcast message\
   B. Every computer in the network must process each broadcast message\
   C. Broadcast messages are automatically routed by routers to every network segment\
   D. Broadcast messages cannot be directly and automatically transmitted to the destination computer\

15. (Single choice) It is known that the contention period time slot of a 10Base-T Ethernet is 51.2 microseconds. If a network card experiences 4 consecutive collisions when sending a frame, the maximum time to wait before trying to retransmit the frame again, determined based on the binary exponential backoff algorithm, is ____ . [2023]\
   A. 51.2 microseconds\
   B. 204.8 microseconds\
   C. 768 microseconds\
   D. 819.2 microseconds\

16. (Single choice) Which of the following descriptions about the CSMA/CD protocol is wrong? ( ____ )\
   A. It is the medium access control method adopted by bus-type Ethernet\
   B. The first step of the data transmission process can be summarized as listen before talk\
   C. The collision window length specified by CSMA/CD is 51.2ms\
   D. It is a random contention-type medium access control method\

17. (Single choice) A 16-port switch, each port supporting 10/100M full-duplex auto-negotiation, has a bus bandwidth of ( )\
   A. 10M\
   B. 100M\
   C. 1.6G\
   D. 3.2G\

18. (Single choice) A switch receives a frame, but the destination address of the frame cannot be found in its MAC address table. The switch will ( ).\
   A. Discard it\
   B. Return it\
   C. Flood it\
   D. Forward it to the gateway\

19. (Single choice) When traditional Ethernet is connected using a hub, it is physically ( ____ ) and logically ( ____ ).\
   A. Star network, bus network\
   B. Star network, star network\
   C. Bus network, star network\
   D. Bus network, bus network\

20. (Single choice) CRC checking can detect ( ____ ) during frame transmission\
   A. Loss errors\
   B. Bit errors\
   C. Duplication errors\
   D. Out-of-order errors\

21. (Single choice) In the collision domain of a 10Base-T Ethernet, if host A experiences 11 consecutive collisions when sending a data frame to host B, the maximum interval time for A to try to send the data frame again is ____ . [2025]\
   A. 0.512ms\
   B. 0.5632ms\
   C. 52.3776ms\
   D. 104.8064ms\

22. (Single choice) If A uses CRC checking when sending data to B, and the divisor G generated by the generator polynomial is 10011, then when the bit string received by B is ____ , it can be concluded that no error occurred during transmission. [2023]\
   A. 10111 0000\
   B. 10111 0100\
   C. 10111 1000\
   D. 10111 1100\

23. (Single choice) Which of the following does NOT belong to the functions of the data link layer is ____ .\
   A. Frame delimiting\
   B. Circuit management\
   C. Error control\
   D. Flow control\

24. (Single choice) The guided transmission medium used by 100Base-T Fast Ethernet is ____ . [2019]\
   A. Twisted pair\
   B. Single-mode optical fiber\
   C. Multi-mode optical fiber\
   D. Coaxial cable\

25. (Single choice) There are 10 stations (labeled A1, A2, A3 ... A10) connected to an Ethernet. If all 10 stations are connected to a 10 Mbps Ethernet hub, what bandwidth can station A3 obtain?\
   A. 1Mbps\
   B. 3Mbps\
   C. 10Mbps\
   D. 100Mbps\

---
## Chapter 4 Network Layer and IP Protocol

### Practice 4 (25 questions)
1. (Single choice) When a router forwards a data packet between two network segments, it reads the ( ) address in it to determine the next-hop forwarding path.\
   A. Destination IP\
   B. MAC\
   C. Source IP\
   D. ARP\

2. (Single choice) Based on classful IP addresses, among the following four options, the legal Internet host IP address is ( ).\
   A. 228.132.809.33\
   B. 201.32.17.255\
   C. 211.202.59.13\
   D. 127.0.0.1\

3. (Single choice) An ARP request needs to be initiated in which of the following cases ( ).\
   A. The host needs to receive information, but the ARP table has no mapping between the source IP address and MAC address\
   B. The host needs to receive information, but the ARP table only has the mapping between the source IP address and MAC address\
   C. The host needs to send information, but the ARP table has no mapping between the destination IP address and MAC address\
   D. The host needs to send information, but the ARP table only has the mapping between the destination IP address and MAC address\

4. (Single choice) The reassembly of IP datagram fragments usually occurs on ( ).\
   A. The source host\
   B. The destination host\
   C. The routers passed by the IP datagram\
   D. The destination host or router\

5. (Single choice) Given the IP address 184.231.138.239/10, the mask corresponding to this address is ( ).\
   A. 255.255.192.0\
   B. 255.255.224.0\
   C. 255.255.255.224\
   D. 255.255.255.192\

6. (Single choice) Among the following statements about ICMP messages, the wrong one is ( ).\
   A. ICMP messages are encapsulated in data link layer frames for transmission\
   B. ICMP messages can be used to report IP datagram transmission errors\
   C. ICMP messages are encapsulated in IP datagrams for transmission\
   D. No ICMP error message is generated for a packet that already carries an ICMP error message\

7. (Fill in the blank) According to the given IP address and subnet mask, fill in the table below, where the content of (4) is ____ . [When filling in, note that dots must be in English and no extra spaces]\
![Figure](../figures/test-4-q7-1.png)

8. (Single choice) The port used by a switch to connect to twisted pair is ( ).\
   A. RJ-45\
   B. RJ-11\
   C. USB\
   D. COM\

9. (Single choice) The function of ARP is ().\
   A. Look up MAC address from IP address\
   B. Look up IP address from MAC address\
   C. Look up IP address from domain name\
   D. Look up domain name from IP address\

10. (Single choice) The routing table established by a router is shown in the table below. It now receives 1 packet whose destination IP address is 128.96.39.143. Please calculate its next hop. (Fill in the content of the "Next hop" column)\
![Figure](../figures/test-4-q10-1.png)
   A. Interface 0\
   B. Interface 1\
   C. R2\
   D. R4\

11. (Single choice) Regarding NAT technology, the wrong statement is ().\
   A. Through port multiplexing, it alleviates the shortage of address space\
   B. It protects internal network information from being easily known by external networks\
   C. It changes the IP address information of data packets\
   D. It maintains the integrity of end-to-end information on the Internet\

12. (Single choice) The function of CIDR technology is ( ).\
   A. Aggregate small networks into a large supernet\
   B. Allow multiple hosts to share the same network address\
   C. Divide a large network into small subnets\
   D. Convert local IP addresses into global IP addresses\

13. (Single choice) Which of the following statements about VLAN is correct? ()\
   A. One VLAN forms one broadcast domain\
   B. One VLAN is one collision domain\
   C. VLAN is a new type of local area network\
   D. Which hosts belong to the same VLAN depends on their physical location\

14. (Single choice) If an IP datagram is fragmented, the field in the IP datagram header that is unrelated to fragmentation and reassembly is ().\
   A. Time to live\
   B. Identification\
   C. Flags\
   D. Fragment offset\

15. (Single choice) The ping command uses the ( ) protocol to test network connectivity.\
   A. TCP\
   B. ICMP\
   C. ARP\
   D. IP\

16. (Single choice) If the network 21.3.0.0/16 is divided into 128 subnets of the same size, the maximum number of assignable IP addresses in each subnet is (). [2017]\
   A. 254\
   B. 256\
   C. 510\
   D. 512\

17. (Single choice) If a router forwards an IP datagram with a total length of 1580 B (header length 20 B) to a link with MTU=800 B and fragments it, with each fragment as large as possible, then the values of the total length field and MF flag of the 2nd fragment are respectively (). [2021]\
   A. 796, 0\
   B. 796, 1\
   C. 800, 0\
   D. 800, 1\

18. (Single choice) In the figure, the numbers of collision domains and broadcast domains are respectively (). [2020]\
![Figure](../figures/test-4-q18-1.png)
   A. 2, 2\
   B. 2, 4\
   C. 4, 2\
   D. 4, 4\

19. (Single choice) In the structure of multiple LANs interconnected by routers, each LAN is required to ( ).\
   A. Use the same physical layer protocol, while the data link layer and higher layer protocols must be the same\
   B. Use possibly different physical layer and data link layer protocols, while protocols above the data link layer must be the same\
   C. Use possibly different physical layer, data link layer, and network layer protocols, while protocols above the network layer must be the same\
   D. Use possibly different physical layer, data link layer, network layer, and higher layer protocols\

20. (Single choice) Among the following statements about IPv4 and IPv6, the correct one is ( ). [2023 National Unified Exam question]\
I. The IPv6 address space is 96 times the IPv4 address space
II. The lengths of both the IPv4 header and the IPv6 basic header are variable
III. The transition from IPv4 to IPv6 can use dual-stack and tunneling technologies
IV. The Hop Limit field of the IPv6 header is equivalent to the TTL field of the IPv4 header
   A. Only I, II\
   B. Only I, IV\
   C. Only II, III\
   D. Only III, IV\

21. (Single choice) On the same switch, two different VLANs are configured: vlan10 and vlan20. vlan10 contains host PC1, and vlan20 contains host PC2. Which of the following statements is correct? ( ).\
   A. PC1 and PC2 can communicate directly through frame forwarding by the switch\
   B. Communication between PC1 and PC2 must go through a device with layer-3 forwarding capability (such as a router or layer-3 switch)\
   C. PC1 can communicate with PC2 by sending a broadcast frame\
   D. PC1 and PC2 can communicate as long as their IP addresses belong to the same physical network segment\

22. (Single choice) Based on IPv4, which of the following IP addresses is a private (reusable) address? ( ).\
   A. 172.15.1.1\
   B. 192.168.100.200\
   C. 11.0.0.1\
   D. 224.0.0.5\

23. (Single choice) If a host's IP address is 183.80.72.48 and its subnet mask is 255.255.192.0, the network address of the network where the host resides is ( ). [2022 National Unified Exam]\
   A. 183.80.0.0\
   B. 183.80.64.0\
   C. 183.80.72.0\
   D. 183.80.192.0\

24. (Single choice) A network topology is shown in the figure below, where router R2 implements NAT. If host H sends 1 IP packet to the Internet, after being forwarded by R2, the source IP address of this IP packet is ( ). [2023 National Unified Exam]\
![Figure](../figures/test-4-q24-1.png)
   A. 195.123.0.33\
   B. 195.123.0.35\
   C. 192.168.0.1\
   D. 192.168.0.3\

25. (Single choice) The minimum assignable IP address and maximum assignable IP address of the subnet where host 168.16.84.24/20 resides are respectively ( ). [2023 National Unified Exam]\
   A. 168.16.80.1, 168.16.84.254\
   B. 168.16.80.1, 168.16.95.254\
   C. 168.16.84.1, 168.16.84.254\
   D. 168.16.84.1, 168.16.95.254\

---

## Chapter 5 Routing Protocols

### Practice 5 (24 questions)
1. (True/False) Judge true or false: The default route is the route selected when no explicit destination network is found in the routing table.\

2. (Single choice) Regarding OSPF and RIP, which of the following statements is correct? ( ).\
   A. Both OSPF and RIP are static routing\
   B. OSPF is a distance-vector routing protocol, and RIP is a link-state routing protocol\
   C. OSPF is suitable for small, dynamic internets, while RIP is suitable for large, dynamic internets\
   D. OSPF is suitable for large, dynamic internets, while RIP is suitable for small, dynamic internets\

3. (Single choice) In the RIP protocol, the criterion for the best path is ( ).\
   A. Delay\
   B. Reliability\
   C. Bandwidth\
   D. Routing hops\

4. (Single choice) Which of the following statements about the OSPF routing selection algorithm is wrong? ().\
   A. The full name of OSPF is Open Shortest Path First\
   B. Unlike RIP, OSPF can only be used in small-scale networks\
   C. OSPF is a dynamic routing selection algorithm\
   D. The most important feature of OSPF is the use of the link-state protocol\

5. (Single choice) The protocols that directly encapsulate RIP, OSPF, and BGP messages are respectively (). [2017]\
   A. TCP, UDP, IP\
   B. UDP, TCP, IP\
   C. TCP, IP, UDP\
   D. UDP, IP, TCP\

6. (Single choice) In RIP, the distance value to a certain network is 16, which means ().\
   A. That network is unreachable\
   B. A routing loop exists\
   C. That network is a directly connected network\
   D. Reaching that network requires 15 forwardings\

7. (Single choice) What the network layer of the TCP/IP model provides is (). [National Unified Exam]\
   A. Connectionless, unreliable datagram service\
   B. Connectionless, reliable datagram service\
   C. Connection-oriented, unreliable virtual circuit service\
   D. Connection-oriented, reliable virtual circuit service\

8. (Single choice) Among the statements about virtual circuit networks, the wrong one is (). [2020 National Unified Exam]\
   A. Data packet transmission order can be guaranteed\
   B. Bandwidth needs to be pre-allocated for each virtual circuit\
   C. Routing selection is required when establishing a virtual circuit\
   D. Data packets are forwarded according to the virtual circuit identifier (VCID)\

9. (Single choice) If 101.200.16.0/20 is divided into 5 subnets, the number of assignable IP addresses in the smallest possible subnet is ( ). [2019 National Unified Exam question]\
   A. 126\
   B. 254\
   C. 510\
   D. 1022\

10. (Single choice) The subnet mask and default gateway of host H in the network shown below are respectively ( ). [2022 National Unified Exam question]\
![Figure](../figures/test-5-q10-1.png)
   A. 255.255.255.192, 192.168.1.1\
   B. 255.255.255.192, 192.168.1.62\
   C. 255.255.255.224, 192.168.1.1\
   D. 255.255.255.224, 192.168.1.62\

11. (Single choice) The IP address space of a network is 192.168.5.0/24, using fixed-length subnetting with subnet mask 255.255.255.248. The maximum number of subnets in this network and the maximum number of assignable addresses in each subnet are respectively ( ). [2010 National Unified Exam]\
   A. 32, 8\
   B. 32, 6\
   C. 8, 32\
   D. 8, 30\

12. (Single choice) Given an address block 178.20.31.32/27, which of the following IP addresses does NOT belong to this address block?\
   A. 178.20.31.33\
   B. 178.20.31.41\
   C. 178.20.31.60\
   D. 178.20.31.70\

13. (Single choice) In the link-state algorithm, after each router obtains the complete topology of the network, it uses the ( ) algorithm to find the path length from itself to other routers.\
   A. Prim minimum spanning tree algorithm\
   B. Dijkstra shortest path algorithm\
   C. Kruskal minimum spanning tree algorithm\
   D. Topological sorting\

14. (Single choice) The protocol used for inter-domain routing is ( ).\
   A. RIP\
   B. BGP\
   C. OSPF\
   D. ARP\

15. (Single choice) 21. From the perspective of data encapsulation, which of the following ( ) protocols belong to the application layer of the TCP/IP model?\
I. OSPF
II. RIP
III. BGP
IV. ICMP
   A. I, II\
   B. II, III\
   C. I, IV\
   D. I, II, III, IV\

16. (Single choice) An autonomous system uses RIP. If router R1 in this autonomous system receives the distance vector from its neighbor router R2, and the distance vector contains the information <Net1, 16>, then the conclusion that can be drawn is ( ). [2010 National Unified Exam]\
   A. R2 can reach Net1 through R1, with 17 hops\
   B. R2 can reach Net1, with 16 hops\
   C. R1 can reach Net1 through R2, with 17 hops\
   D. R1 cannot reach Net1 through R2\

17. (Single choice) The OSPF protocol uses ( ) packets to maintain connections with its neighbors.\
   A. Hello\
   B. Keepalive\
   C. SPF (Shortest Path First)\
   D. LSU (Link State Update)\

18. (Single choice) In RIP, suppose router X and router K are two adjacent routers. X tells K "my distance to destination network Y is N". Then K, upon receiving this information, knows "if X is chosen as the next router to network Y, my distance to network Y is ( )". (Assume N is less than 15)\
   A. N\
   B. N-1\
   C. 1\
   D. N+1\

19. (Single choice) All routers in a network run the RIP protocol. The current routing table of router R1 is as follows:\
![Figure](../figures/test-5-q19-1.png)
Now, R1 has received a routing update message sent by adjacent router R2, with the following content:
![Figure](../figures/test-5-q19-2.png)
Assuming no network failure occurs at this time, according to the RIP protocol, in the updated routing table of router R1, the distance to NetB and the next hop are respectively ( ).\
   A. 2, R3\
   B. 4, R2\
   C. 5, R2\
   D. 3, R3\

20. (Single choice) In the OSPF protocol, the main purpose of dividing areas is ( ).\
   A. Reduce the size of the routing table\
   B. Reduce the traffic of flooding-based exchange\
   C. Increase the flexibility of routing selection\
   D. Increase network security\

21. (Single choice) The routing selection processes of RIP, OSPF, and BGP use ( ) respectively.\
   A. Path vector protocol, link-state protocol, distance-vector protocol\
   B. Distance-vector protocol, path vector protocol, link-state protocol\
   C. Path vector protocol, distance-vector protocol, link-state protocol\
   D. Distance-vector protocol, link-state protocol, path vector protocol\

22. (Single choice) If a default route is set in the routing table, its destination address and subnet mask should be respectively ().\
   A. 192.168.1.1, 255.255.255.0\
   B. 127.0.0.0, 255.0.0.0\
   C. 0.0.0.0, 0.0.0.0\
   D. 0.0.0.0, 255.255.255.255\

23. (Single choice) Aggregate the following 4 /24 address blocks as much as possible. The aggregated address block is ( ).\
212.56.132.0/24
212.56.133.0/24
212.56.134.0/24
212.56.135.0/24
   A. 212.56.132.0/22\
   B. 212.56.132.0/23\
   C. 212.56.130.0/24\
   D. 212.56.134.0/23\

24. (Single choice) If a router receives an IP datagram with a TTL value of 1, the router's operation is ( ).\
   A. Forward the IP datagram\
   B. Only discard the IP datagram\
   C. Discard the IP datagram and send an ICMP error report message of type destination unreachable to the source host\
   D. Discard the IP datagram and send an ICMP error report message of type time exceeded to the source host\

---
## Chapters 6–7 Transport Layer, Flow Control, and Congestion Control

### Practice 6 (29 questions)

> This set covers Chapters 6 and 7; at the end there are a few comprehensive questions from Chapter 4 (NAT) and Chapter 8 (FTP).
1. (Single choice) In the layers of the TCP/IP protocol suite, ensuring end-to-end information transmission is completed by ( ).\
   A. Network interface layer\
   B. Internet layer\
   C. Transport layer\
   D. Application layer\

2. (Single choice) The purpose of using port numbers at the transport layer is ____ .\
   A. Identify different hosts\
   B. Identify different networks\
   C. Identify different software programs\
   D. Identify different application processes on the same host\

3. (Single choice) Host A sends host B a TCP segment (SYN=1, seq=11220) expecting to establish a TCP connection with host B. If host B receives and accepts this connection request, the correct TCP segment that host B may send to host A is ( ). [2011 National Unified Exam question]\
   A. (SYN=0, ACK=0, seq=11221, ack=11221)\
   B. (SYN=1, ACK=1, seq=11220, ack=11220)\
   C. (SYN=1, ACK=1, seq=11221, ack=11221)\
   D. (SYN=0, ACK=0, seq=11220, ack=11220)\

4. (Single choice) The following that can uniquely represent a TCP connection is ( ____ ).\
   A. (Source IP address: destination IP address)\
   B. (Source port number: destination port number)\
   C. (IP address: port number)\
   D. {(IP address: port number),(IP address: port)}\

5. (Single choice) Suppose the initial slow-start threshold of TCP's congestion window is 8 (in segments). When the congestion window size rises to 12, the network times out, and TCP starts slow start and congestion avoidance. Then the congestion window size at the 12th transmission is ( ____ )\
   A. 4\
   B. 6\
   C. 7\
   D. 8\

6. (Single choice) In the TCP segment header, the field used for flow control is ( ____ )\
   A. Sequence number\
   B. Window\
   C. Acknowledgment number\
   D. Data offset\

7. (Single choice) TCP flow control uses ( )\
   A. Fixed-size sliding window protocol\
   B. Go-back-N ARQ protocol\
   C. Variable-size sliding window protocol\
   D. Selective repeat ARQ protocol\

8. (Single choice) Compared with a UDP datagram, which of the following ( ) fields is unique to the TCP header?\
   A. Port number\
   B. Acknowledgment number\
   C. Checksum\
   D. IP address\

9. (Single choice) Among the following descriptions of the UDP header checksum field, the correct one is ( ____ ).\
   A. The checksum in the UDP header is used to determine the sending process when the datagram has an error\
   B. UDP checksum only checks the header of the UDP user datagram\
   C. A pseudo-header needs to be added when computing the checksum, and this pseudo-header is finally transmitted together with the UDP datagram\
   D. UDP checksum checks the header and the data part\

10. (Single choice) Compared with IP datagrams, UDP datagrams additionally provide ( ____ )\
    A. Flow control\
    B. Congestion control\
    C. Port function\
    D. Routing and forwarding\

11. (Single choice) The data field of a UDP datagram is 8192 B. If Ethernet (frame MTU=1500 B) is used for transmission at the link layer, then it should be divided into ( ____ ) IP datagram fragments, and the fragment offset value of the 2nd fragment message is ( ____ )\
    A. 3, 188\
    B. 4, 188\
    C. 5, 185\
    D. 6, 185\

12. (Single choice) In the simple stop-and-wait protocol, when a frame is lost, the sender waits forever. The way to solve this deadlock is ( ____ )\
    A. Error checking\
    B. Frame sequence number\
    C. ACK mechanism\
    D. Timeout mechanism\

13. (Single choice) Among the following descriptions of TCP and UDP protocol characteristics, the wrong one is ( ____ )\
    A. TCP is connection-oriented, UDP is connectionless\
    B. TCP is based on byte streams, UDP is based on messages\
    C. TCP transmission rate is higher than UDP\
    D. TCP provides reliable transmission service, UDP provides "best effort" transmission service\

14. (Single choice) A socket in the transport layer is ( ____ )\
    A. IP address plus port number\
    B. An API that makes the transport layer independent\
    C. An API that allows multiple applications to share a network connection\
    D. Makes remote procedure functions work as if they were local\

15. (Single choice) Among the following descriptions of TCP flow control, the wrong one is ( ____ )\
    A. TCP implements flow control through the sliding window protocol\
    B. The goal of flow control is to control the sending rate of the sender\
    C. The receive window is also called the advertised window\
    D. The retransmission timer is used to prevent deadlock caused by the loss of a zero-window notification\

16. (Single choice) Among the following descriptions of TCP reliable transmission, the wrong one is ( ____ )\
    A. TCP must go through the process of transport connection establishment, maintenance, and release before transmitting user data\
    B. During TCP transport connection establishment, communication parameters of both parties need to be negotiated\
    C. Communication parameters mainly refer to bandwidth, delay, and delay jitter, etc.\
    D. The client process and server process must go through a "three-way handshake" process to establish a connection\

17. (Single choice) In the data transmission phase of a TCP connection, if the sender's send window value changes from 2000 to 3000, it means the sender can ( ____ )\
    A. Send 3000 TCP segments before receiving an acknowledgment\
    B. Send 1000 B before receiving an acknowledgment\
    C. Send 3000 B before receiving an acknowledgment\
    D. Send 2000 TCP segments before receiving an acknowledgment\

18. (Single choice) In TCP connection establishment, the "three-way handshake" means three segments are sent during the establishment process. The flag bit(s) set to 1 in the second segment is (are) ( )\
    A. ACK\
    B. ACK and RST\
    C. SYN and ACK\
    D. SYN\

19. (Single choice) Which of the following well-known port numbers corresponds correctly to the application layer protocol or service? ( )\
    A. SSH: 21\
    B. DHCP: 63\
    C. HHTPS: 25\
    D. TELNET: 23\

20. (Single choice) Which of the following descriptions about NAT is wrong? ( )\
    A. The basic idea of NAT is IP address reuse to alleviate the shortage of IP addresses\
    B. A NAT router is a router with NAT software installed, and it has at least one valid external global IP address\
    C. Communication through a NAT router must be initiated by a host on the external Internet\
    D. When a NAT router has n global IP addresses, at most n hosts in the private network can access the Internet at the same time\

21. (Single choice) If host A sends a SYN segment with sequence number 1000 when establishing a TCP connection with host B, and when disconnecting, the FIN segment sent by A to B has sequence number 5001, then in the absence of any retransmission, the number of bytes of application layer data that A has sent to B is ( ____ )\
    A. 4002\
    B. 4001\
    C. 4000\
    D. 3999\

22. (Single choice) In the continuous ARQ protocol, the send window size is 4 and the sequence number range is [1,15]. Suppose the receiver acknowledges that it expects to receive packet 6 next. At this time, after the sender receives the acknowledgment, the sequence number combination in the updated send window may be ( ____ ).\
    A. [2,3,4,5]\
    B. [6,7,8,9]\
    C. [7,8,9,10]\
    D. [1,2,3,4]\

23. (Single choice) When FTP commands are transferred between an FTP client and server, the connection used is ____ . [2009 National Unified Exam question]\
    A. A control connection established over UDP\
    B. A data connection established over UDP\
    C. A control connection established over TCP\
    D. A data connection established over TCP\

24. (Single choice) Suppose client A connects to FTP server B to upload data. The initial sequence number chosen by A when establishing the data connection is 100, each message is 1000 B, the send window size is fixed at 3000 B each time, and the file to be transferred is 8000 B. Then when the connection is established and file transmission starts, the sequence number of the first byte of this file is ( ____ ); when the file transfer is complete and A actively disconnects, the acknowledgment number in the 2nd message of the disconnection is ( ____ ).\
    A. 0, 8002\
    B. 100, 8001\
    C. 101, 8100\
    D. 101, 8102\

25. (Single choice) Suppose a router implements NAT, and host H in the internal network has IP address 192.168.1.5/24. If H runs an application and sends a UDP segment to the Internet, then in the process of the router forwarding the IP datagram encapsulating this UDP segment, the header fields of the UDP segment that will be modified are ( ). [2025 National Unified Exam question]\
Ⅰ. Source port number　　Ⅱ. Destination port number　　Ⅲ. Total length　　Ⅳ. Checksum
    A. Only I, III\
    B. Only I, IV\
    C. Only II, III\
    D. Only II, IV\

26. (Single choice) Among the following descriptions of UDP checking, the wrong one is ( ____ )\
    A. The UDP checksum field is optional; if the source host does not want to compute the checksum, it should set it to all 0s\
    B. In the process of computing the checksum, a pseudo-header needs to be generated, and the source host needs to send this pseudo-header to the destination host.\
    C. When a UDP datagram error is detected, it can be discarded or delivered to the upper layer\
    D. UDP checksum can also check the source IP address and destination IP address of the IP datagram\

27. (Single choice) In TCP, the sender's window size depends on ( ____ )\
    A. Only the window allowed by the receiver\
    B. The window allowed by the receiver and the window allowed by the sender\
    C. The window allowed by the receiver and the congestion window\
    D. The window allowed by the sender and the congestion window\

28. (Single choice) Part of the process in which host A sends data to host B via TCP is shown in the figure below, where seq is the sequence number, ack_seq is the acknowledgment sequence number, and rcvwnd is the receive window. At time t₀, A's congestion window and send window are both 2000 B, the congestion control threshold is 8000 B, MSS = 1000 B, and A always sends TCP segments with MSS. If A receives the acknowledgment segment shown in the figure at time t₁, then before receiving a new acknowledgment segment, the number of TCP segments A can still send to B is ( ). [2025 National Unified Exam question]\
![Figure](../figures/test-6-q28-1.png)
    A. 2\
    B. 3\
    C. 4\
    D. 5\

29. (Single choice) Suppose host H sends a message of length 3000 B to a server via TCP, the round-trip time RTT = 10 ms, the maximum segment lifetime MSL = 30 s, the maximum segment size MSS = 1000 B, and the transmission delay of TCP segments is ignored. After message transmission ends, H first requests to disconnect. Then, from the moment H requests to establish a TCP connection to the moment H enters the CLOSED state, the minimum time required is ( ). [2024 National Unified Exam question]\
    A. 30.03s\
    B. 30.04s\
    C. 60.03s\
    D. 60.04s\

---

## Chapter 8 Application Layer

### Practice 7 (27 questions)

> This set focuses on Chapter 8 and includes a few comprehensive questions on Chapter 4 subnets/NAT.
1. (Single choice) When obtaining a WWW document from a known URL, if the IP address of the WWW server is not known at the beginning, the application layer protocols that need to be used are ( ).\
   A. FTP and HTTP\
   B. DNS and FTP\
   C. DNS and HTTP\
   D. TELNET and HTTP\

2. (Single choice) If the local domain name server has no cache, when recursively resolving the domain name of a host in another network, the numbers of domain name requests sent by the user host and the local domain name server are respectively ( ____ ). [2010 National Unified Exam question, similar to the 2016 National Unified Exam question]\
   A. 1, 1\
   B. 1, multiple\
   C. multiple, 1\
   D. multiple, multiple\

3. (Single choice) A domain name corresponds one-to-one with a ( ____ ) address\
   A. IP address\
   B. MAC address\
   C. Host name\
   D. None of the above\

4. (Single choice) SMTP is a ( ____ ) protocol based on the transport layer, and POP3 is a ( ____ ) protocol based on the transport layer.\
   A. TCP, TCP\
   B. TCP, UDP\
   C. UDP, UDP\
   D. UDP, TCP\

5. (Single choice) During the operation of the World Wide Web, the server process of a WWW site continuously listens on the default TCP port ( ) to determine whether a browser is sending it a connection establishment request.\
   A. 81\
   B. 80\
   C. 25\
   D. 8080\

6. (Single choice) The default port number of the TELNET service is ( ____ ).\
   A. 53\
   B. 23\
   C. 80\
   D. 20\

7. (Single choice) A user applied for an email account on a mail server with domain name 126.com, and the mailbox name is leedy168. The user's email address is ( ).\
   A. 126.com@leedy168\
   B. leedy1686.com\
   C. 126.com%leedy168\
   D. leedy168@126.com\

8. (Single choice) Among the following descriptions of the FTP working model, the wrong one is ( ____ ). [2017 National Unified Exam question, modified]\
   A. FTP uses a control connection and a data connection to complete file transfer\
   B. The TCP connection used for the control connection uses well-known port number 21 on the server side\
   C. The data connection remains open throughout the entire session\
   D. The server side consists of two parts: a control process and a data process\

9. (Single choice) The main function of the DNS system is ( ____ )\
   A. Obtain the mapping from domain name to IP address through queries\
   B. Query the MAC address of a host\
   C. Query the computer name of a host\
   D. Reasonably allocate the use of IP addresses\

10. (Single choice) The HTTP protocol defines communication between ( ____ ).\
    A. Mail servers\
    B. Mail clients and mail servers\
    C. Web clients and Web servers\
    D. Web servers\

11. (Single choice) Among the following TCP/IP application layer protocols, the one that can use the connectionless transport layer service is ( ____ ). [2018 National Unified Exam]\
    A. FTP\
    B. DNS\
    C. SMTP\
    D. HTTP\

12. (Single choice) Every page on the Web has an identifier; this kind of identifier is collectively called ( ).\
    A. IP address\
    B. URL\
    C. Domain name\
    D. Web address\

13. (Fill in the blank) Under the following conditions, the time required to request a Web page using the non-persistent method is ____ ms. The time required to request a Web page using the persistent method is ____ ms.\
1) The average RTT of the test is 150 ms, and the average transmission delay of a gif object is 35 ms.
2) A Web page contains 10 gif images; the sizes of the basic HTML file of the Web page, HTTP request messages, and TCP handshake messages are ignored.
3) The third step of the TCP three-way handshake piggybacks an HTTP request.
4) The non-pipelined method is used.

14. (Single choice) Which of the following statements about DHCP is correct? ( ____ )\
    A. The full name of DHCP is Hypertext Markup Language\
    B. DHCP provides a mechanism that allows a computer to join a new network and obtain an IP address without manual participation.\
    C. DHCP adopts the P2P working mode.\
    D. DHCP works based on TCP, and the default port numbers of the involved client and server are 68 and 67 respectively.\

15. (Single choice) When a TCP client process establishes a connection with a TCP server process, the ( ) field in the TCP segment header is set to 1.\
    A. URG\
    B. ACK\
    C. SYN\
    D. FIN\

16. (Single choice) In the host domain name http://www.zj.edu.cn, ( ____ ) represents the host name\
    A. www\
    B. zj\
    C. edu\
    D. cn\

17. (Single choice) Which of the following statements about FTP is correct? ( ____ )\
    A. FTP performs file transfer based on peer-to-peer mode\
    B. FTP transmission is based on UDP to provide services to users\
    C. The data connection remains open throughout the FTP service session\
    D. The FTP service uses a data connection for transferring files\

18. (Single choice) Among the following domain names, the one that conforms to Internet domain name specifications is ( ).\
    A. www-ahuie-edu-cn\
    B. www%ahuie_edu.cn\
    C. www.ahuie.edu.cn\
    D. www.ahui-edu%cn\

19. (Single choice) Which of the following statements about network application models is wrong? ( )\
    A. In the P2P model, nodes have a peer relationship\
    B. In the client/server (C/S) model, clients can communicate directly with each other\
    C. In the C/S model, the client actively initiates communication, while the server passively communicates\
    D. When distributing a file to multiple users, the P2P model usually takes less time than the C/S model\

20. (Single choice) When using a browser to visit the homepage of a university's Web site, the protocol that CANNOT be used is ( ____ ) [2014 National Unified Exam]\
    A. PPP\
    B. ARP\
    C. UDP\
    D. SMTP\

21. (Single choice) If the process of sending and receiving email between user 1 and user 2 is shown in the figure below, then the application layer protocols used in stages ①, ②, and ③ in the figure may be ( ). [2012 National Unified Exam question]\
![Figure](../figures/test-7-q21-1.png)
    A. SMTP, SMTP, SMTP\
    B. POP3, SMTP, POP3\
    C. POP3, SMTP, SMTP\
    D. SMTP, SMTP, POP3\

22. (Single choice) In the Web-based email sending and receiving process, the user's browser and the mail server send and receive email based on HTTP; the sender's mail server sends email information to the receiver's mail server based on ( ____ )\
    A. SMTP\
    B. HTTP\
    C. IMAP\
    D. POP3\

23. (Fill in the blank) A network topology is shown in the figure below. After host H logs in to the FTP server, it uploads a file F of size 18000 B to the server. Suppose that when H establishes the data connection for transferring F, the initial sequence number chosen is 100, MSS = 1000 B, the initial congestion control threshold is 4 MSS, RTT = 10 ms, and the transmission delay of TCP segments is ignored; during the transfer of F, H sends data to the server in MSS segments, and no error, packet loss, or out-of-order occurs. [2023 National Unified Exam question, originally a comprehensive question, changed to fill-in-the-blank here]\
![Figure](../figures/test-7-q23-1.png)
    Please answer the following questions:
    1) Is the control connection of FTP persistent or non-persistent? [1] . Is the data connection of FTP persistent or non-persistent? [2] . When H logs in to the FTP server, is the established TCP connection a control connection or a data connection? [3] . [Fill in the blanks: for persistent fill in A, for non-persistent fill in B, for control connection fill in C, for data connection fill in D; do not add or omit characters, case-sensitive]
    2) When H sends F through the data connection, what is the sequence number of the first byte of F? [4] . During the data connection disconnection process, what is the acknowledgment number of the second-wave ACK segment sent by the FTP server? [5] .
    3) During the process in which H sends F through the data connection, when H receives an acknowledgment segment with acknowledgment number 2101, what is H's congestion window adjusted to? [6] MSS. When receiving an acknowledgment segment with acknowledgment number 7101, what is H's congestion window adjusted to? [7] MSS.
    4) From H requesting to establish the data connection until confirming that F has been completely received by the server, what is the minimum time required? [8] ms. During this period, what is the average transmission rate of application layer data? [9] Mb/s.

24. (Single choice) Suppose that the local domain name server in the network shown below only provides recursive query service, and all other domain name servers only provide iterative query service; the round-trip time (RTT) for hosts in the LAN to access servers on the Internet is 10 ms, and various other delays are ignored. If host H requests to browse the plain-text Web page index.html via the hyperlink http://www.abc.com/index.html, then from clicking the hyperlink to the browser receiving the index.html page, the minimum time and maximum time required are respectively ( ). [2020 National Unified Exam question]\
![Figure](../figures/test-7-q24-1.png)
    A. 10ms, 40ms\
    B. 10ms, 50ms\
    C. 20ms, 40ms\
    D. 20ms, 50ms\

25. (Single choice) The protocols that directly encapsulate FTP, DNS, and DHCP messages are respectively ( ____ )\
    A. TCP, UDP, UDP\
    B. UDP, TCP, TCP\
    C. TCP, UDP, IP\
    D. UDP, UDP, UDP\

26. (Single choice) When obtaining a WWW document from a known URL, if the IP address of the WWW server is not known at the beginning, the transport layer protocols that may be used are ( ).\
    A. IP, ICMP, ARP\
    B. UDP, DNS\
    C. TCP, UDP\
    D. FTP, HTTP\

27. (Single choice) HTTP is a stateless protocol, but Web sites often want to identify users. In this case, ( ____ ) needs to be used.\
    A. Web cache\
    B. Cookie\
    C. Conditional Get\
    D. Persistent connection\

---
## Reference Answers

> Each question gives the answer and explanation; those marked "—" had no explanation in the original paper, and answers are listed in the question order of this section.

### Practice 1

#### Quick Answer Check

1.D; 2.C; 3.C; 4.C; 5.11.9; 6.B; 7.False; 8.A; 9.C; 10.D; 11.A, B; 12.C; 13.A; 14.C; 15.SDU; 16.D; 17.False; 18.C; 19.D; 20.A; 21.B; 22.C; 23.C; 24.B; 25.B

#### Answers and Explanations Question by Question

1. **D**
   - Explanation: —

2. **C**
   - Explanation: —

3. **C**
   - Explanation: The Internet developed and evolved from the US ARPANET, and ARPANET was the world's first packet-switched network

4. **C**
   - Explanation: —

5. **11.9**
   - Explanation: —

6. **B**
   - Explanation: —

7. **False**
   - Explanation: —

8. **A**
   - Explanation: —

9. **C**
   - Explanation: —

10. **D**
    - Explanation: —

11. **A, B**
    - Explanation: —

12. **C**
    - Explanation: —

13. **A**
    - Explanation: —

14. **C**
    - Explanation: —

15. **SDU**
    - Explanation: —

16. **D**
    - Explanation: —

17. **False**
    - Explanation: —

18. **C**
    - Explanation: When the packet length is unchanged, the size of the transmission delay depends on the port sending rate.

19. **D**
    - Explanation: —

20. **A**
    - Explanation: —

21. **B**
    - Explanation: —

22. **C**
    - Explanation: A hub is a multi-port repeater working at the physical layer. An Ethernet switch is a multi-port bridge working at the data link layer. A router is a network layer device that implements the lower three layers of the network model: physical layer, data link layer, and network layer.

23. **C**
    - Explanation: —

24. **B**
    - Explanation: —

25. **B**
    - Explanation: —

### Practice 2

#### Quick Answer Check

1.A; 2.B; 3.C; 4.C; 5.D; 6.D; 7.B; 8.B; 9.D; 10.B; 11.D; 12.C; 13.B; 14.A; 15.C; 16.C; 17.D; 18.C; 19.B; 20.A; 21.A; 22.C; 23.C; 24.D; 25.B

#### Answers and Explanations Question by Question

1. **A**
   - Explanation: —

2. **B**
   - Explanation: —

3. **C**
   - Explanation: —

4. **C**
   - Explanation: —

5. **D**
   - Explanation: —

6. **D**
   - Explanation: —

7. **B**
   - Explanation: —

8. **B**
   - Explanation: —

9. **D**
   - Explanation: —

10. **B**
    - Explanation: S/N = 31, the channel bandwidth is 3.9-3.5=0.4 MHz, then substitute into Shannon's formula for calculation

11. **D**
    - Explanation: A channel is not equal to a communication circuit; a circuit capable of bidirectional communication often contains two channels: one sending channel and one receiving channel. Modulation is turning data into analog signals. Information transmission rate refers to the number of binary symbols (bit rate) transmitted by a digital communication system per unit time. The relationship between baud rate and bit rate is given in answer D

12. **C**
    - Explanation: Both work at the physical layer. A hub is essentially a multi-port repeater, and both can amplify and reshape signals. A repeater transmits not only useful signals but also noise and collision signals, so the number of interconnected devices can only be within the specified range; otherwise the network becomes unusable.

13. **B**
    - Explanation: Think: the characteristic specified at the physical layer for connecting a 15-pin connector to a COM port is ( )

14. **A**
    - Explanation: Amplifiers are usually used for long-distance transmission of analog signals; they also amplify noise and cause distortion.
     Repeaters are used for transmission of digital signals; their principle is to regenerate attenuated signals rather than amplify them, and network segments connected by repeaters still belong to the same LAN.
     Bridges are used to connect two network segments to extend the coverage of a physical network.

15. **C**
    - Explanation: Base means baseband transmission is used, so it is a digital signal.
     2019 National Unified Exam question: The guided transmission medium used by 10Base-T Fast Ethernet is ( ).

16. **C**
    - Explanation: Infrared communication is also a type of wireless communication; like microwave, it is line-of-sight transmission, propagates along a straight line, and cannot diffract.
     Satellite communication uses satellites as relay stations to forward microwave signals. It has large channel capacity and long transmission distance, but large transmission delay, and is widely used in wide area networks.

17. **D**
    - Explanation: —

18. **C**
    - Explanation: —

19. **B**
    - Explanation: —

20. **A**
    - Explanation: —

21. **A**
    - Explanation: —

22. **C**
    - Explanation: —

23. **C**
    - Explanation: FSK uses two carriers of different frequencies to represent 0 and 1 respectively.
     DPSK (Differential Phase Shift Keying)
     Except for FSK, all others use a single-frequency carrier

24. **D**
    - Explanation: —

25. **B**
    - Explanation: —

### Practice 3

#### Quick Answer Check

1.A; 2.B; 3.7EFE277D7D657E; 4.0.125; 5.337 189; 6.A; 7.A; 8.D; 9.C; 10.C; 11.D; 12.B; 13.C; 14.B; 15.C; 16.C; 17.D; 18.C; 19.A; 20.B; 21.C; 22.D; 23.B; 24.A; 25.A

#### Answers and Explanations Question by Question

1. **A**
   - Explanation: A MAC address is 48 bits in binary form and can be represented by 48/4=12 hexadecimal digits

2. **B**
   - Explanation: The bus is shared by multiple nodes, so if all nodes want to send information, a collision will inevitably occur. Think about what problem CSMA/CD solves.

3. **7EFE277D7D657E**
   - Explanation: —

4. **0.125**
   - Explanation: —

5. **337 189**
   - Explanation: —

6. **A**
   - Explanation: The data part is 1500 B, preceded by a header (source address 6 B, destination address 6 B, type 2 B) and followed by a trailer (FCS 4 B), totaling 1518 B. See PPT

7. **A**
   - Explanation: —

8. **D**
   - Explanation: —

9. **C**
   - Explanation: —

10. **C**
    - Explanation: —

11. **D**
    - Explanation: —

12. **B**
    - Explanation: This is finding time from the minimum frame length, or the reverse: in a 1 km long CSMA/CD network with a data rate of 1 Gbps, suppose the signal propagation rate on the network is 200000 km/s, then the minimum frame length that can use the CSMA/CD protocol is ( ).

13. **C**
    - Explanation: —

14. **B**
    - Explanation: —

15. **C**
    - Explanation: —

16. **C**
    - Explanation: —

17. **D**
    - Explanation: The ports of a hub share bandwidth, while a switch gives each port dedicated bandwidth

18. **C**
    - Explanation: The switch's handling method
     Known handling rule: For a unicast frame, if the MAC address table does not contain the destination address, the switch forwards the frame to all ports other than the receiving port (i.e., flooding).
     The purpose is to ensure that even if the switch does not know the location of the destination device, the frame can still reach it (assuming the destination device is in the same VLAN).

19. **A**
    - Explanation: —

20. **B**
    - Explanation: —

21. **C**
    - Explanation: —

22. **D**
    - Explanation: —

23. **B**
    - Explanation: The data link layer has the function of controlling the frame transmission rate on the link so that the receiver has enough buffer to receive each frame (flow control); we mainly emphasized frame delimiting and error control in class. In addition, the data link layer also has reliable transmission-related functions. But the data link layer does not involve congestion control, which is a function of the network layer and transport layer.

24. **A**
    - Explanation: —

25. **A**
    - Explanation: —

### Practice 4

#### Quick Answer Check

1.A; 2.C; 3.C; 4.B; 5.A; 6.A; 7.153.50.6.0; 8.A; 9.A; 10.B; 11.D; 12.A; 13.A; 14.A; 15.B; 16.C; 17.B; 18.C; 19.C; 20.D; 21.B; 22.B; 23.B; 24.A; 25.B

#### Answers and Explanations Question by Question

1. **A**
   - Explanation: —

2. **C**
    - Explanation: In dotted decimal notation of IP addresses, each value does not exceed 255, so 228.132.809.33 is wrong. For Class A, B, and C IP addresses, IP addresses whose host number part is all 0s or all 1s are not assigned to hosts on the Internet; the former represents the network number of a network, and the latter is the broadcast address. So 201.32.17.255 is wrong. 127.0.0.1 is a loopback address identifying the local machine and will not be configured for any host communicating on the Internet.

3. **C**
    - Explanation: —

4. **B**
   - Explanation: —

5. **A**
    - Explanation: /18 means the first 18 bits are the network prefix; the mask has the first 18 binary bits as 1 and the rest as 0: 11111111.11111111.11000000.00000000 = 255.255.192.0.

6. **A**
    - Explanation: ICMP is a network layer protocol, but ICMP messages are encapsulated in IP datagrams for transmission. Be sure to remember that ICMP is not a higher-layer protocol.

7. **153.50.6.0**
    - Explanation: —

8. **A**
    - Explanation: —

9. **A**
    - Explanation: —

10. **B**
    - Explanation: By ANDing the IP address with the subnet mask, the destination network address can be obtained, and then the next hop can be found from the routing table. 128.96.39.143∧255.255.255.128 = 128.96.39.128, so the next hop is Interface 1.

11. **D**
    - Explanation: Maintaining the integrity of end-to-end messages on the Internet → this is wrong, because NAT modifies IP addresses, breaking the transparency of end-to-end communication, and some protocols (such as IPsec) are affected, so it does not maintain the integrity of end-to-end messages (here "integrity" may refer to the end-to-end transparency of communication content, not data integrity checking).

12. **A**
    - Explanation: —

13. **A**
    - Explanation: VLAN logically divides one physical LAN into multiple broadcast domains; one VLAN is one broadcast domain. B is wrong: collision domains are isolated by switch ports, while VLAN divides broadcast domains; C is wrong: VLAN is a technology for dividing LANs, not a new type of LAN; D is wrong: VLAN membership division is unrelated to physical location, which is exactly the point of VLAN.

14. **A**
    - Explanation: —

15. **B**
    - Explanation: —

16. **C**
    - Explanation: —

17. **B**
    - Explanation: The total length of a fragmented datagram must be less than 800 B, i.e., the data part must be less than 780 B, and must be an integer multiple of 8 bytes, so take 776 B. Thus the total length of the fragmented packet is 776+20=796, and the total number of fragments is 1560/776=2.01... rounded up to 3 fragments; the MF value of the 2nd fragment is 1

18. **C**
    - Explanation: Network layer devices can isolate broadcast domains and collision domains. Ordinary switches, which are data link layer devices, can only isolate collision domains. Physical layer devices such as hubs and repeaters can isolate neither. Therefore, the left and right sides of the router are each one broadcast domain, and each switch has two collision domains below it.

19. **C**
    - Explanation: A router is a layer-3 device that hides the specific implementation of lower layers from the transport layer and above, so the physical layer, data link layer, and network layer protocols can be different. Protocol data above the network layer cannot be processed by the router, so higher-layer protocols above the network layer must be the same. This question easily leads to the wrong choice "the physical layer and data link layer protocols can be different, while protocols above the data link layer must be the same". The main reason is that the TCP/IP suite is widely used in today's Internet and IPv4 is mostly used at the network layer, so it is mistakenly thought that network layer protocols must be the same. In fact, using a specific router to connect IPv4 and IPv6 networks is a typical example of interconnecting different network layer protocols.
     The "must be the same" above can be imagined as a router receiving a letter (IP datagram): the router only looks at the envelope (header) to determine where to forward it, and does not read the content written on the letter paper inside; but the sender and receiver of the letter must be able to understand each other. The prerequisite for them to understand is that everyone speaks the same language (higher-layer protocols are the same). Imagine a student A who only knows Chinese (transport layer protocol) writing a letter to a student B who only knows English (another transport layer protocol): how could B understand what A wrote in Chinese?

20. **D**
    - Explanation: An IPv4 address occupies 32 bits, with an address space of 2^32; an IPv6 address occupies 128 bits, with an address space of 2^128. The IPv6 address space is 2^96 times the IPv4 address space, so statement I is wrong.
     The IPv4 header length is a multiple of 4 B and is variable; the IPv6 basic header length is 40 B and is not variable, so statement II is wrong.
     The transition from IPv4 to IPv6 can use dual-stack (devices support both IPv4 and IPv6) and tunneling technology (IPv6 datagrams encapsulate the data part of IPv4), so statement III is correct.
     The Hop Limit field of the IPv6 header and the TTL field of the IPv4 header are both used to limit the number of routers a datagram passes through in the network, so statement IV is correct.

21. **B**
    - Explanation: vlan10 and vlan20 belong to different broadcast domains, that is, different subnets. To communicate across subnets (across broadcast domains), it is necessary to rely on the routing function of the network layer (layer 3). Therefore, it must be realized through a router or a layer-3 switch supporting layer-3 forwarding (with built-in routing function).
     This question tests communication between hosts in different VLANs on the same switch. Please think further: communication between hosts in different VLANs on different switches, communication between hosts in the same VLAN on different switches, and communication between hosts in the same VLAN on the same switch?

22. **B**
    - Explanation: According to the RFC 1918 standard, the private (dedicated) address ranges of IPv4 are only the following three network segments:
     10.0.0.0 ~ 10.255.255.255 (10.0.0.0/8)
     172.16.0.0 ~ 172.31.255.255 (172.16.0.0/12)
     192.168.0.0 ~ 192.168.255.255 (192.168.0.0/16)

23. **B**
    - Explanation: The network address of the network where the host resides can be obtained by bitwise ANDing the host's IP address and subnet mask. The subnet mask 255.255.192.0 has the first 18 binary bits as 1 and the last 14 bits as 0; setting the last 14 bits of the host IP address to 0 gives 183.80.64.0, which is the network address of the network where the host resides.

24. **A**
    - Explanation: H sends an IP packet to the Internet, with an initial source IP address of 192.168.0.3. After being forwarded by the NAT router, the source IP address is changed from a private IP address to a global IP address (the IP address of R2's external interface). Because R2's external interface and 195.123.0.34/30 are in the same subnet, and the assignable IP address range of this subnet is 195.123.0.33～195.123.0.34, the IP address of R2's external interface is 195.123.0.33, which is the source IP address after forwarding by R2.

25. **B**
    - Explanation: Calculate it yourself

### Practice 5

#### Quick Answer Check

1.True; 2.D; 3.D; 4.B; 5.D; 6.A; 7.A; 8.B; 9.B; 10.D; 11.B; 12.D; 13.B; 14.B; 15.B; 16.D; 17.A; 18.D; 19.A; 20.B; 21.D; 22.C; 23.A; 24.D

#### Answers and Explanations Question by Question

1. **True**
   - Explanation: —

2. **D**
   - Explanation: —

3. **D**
   - Explanation: —

4. **B**
   - Explanation: —

5. **D**
   - Explanation: RIP exchanges routing information through UDP; OSPF exchanges a large amount of information, and messages should be as short as possible, so it uses IP. BGP is an inter-domain routing protocol that requires reliable transmission, so it uses TCP.

6. **A**
   - Explanation: —

7. **A**
   - Explanation: The network layer of TCP/IP provides only a simple, flexible, connectionless, best-effort datagram service to the upper layer. Examine the IP header: if it were connection-oriented, there should be a field for establishing a connection, but there is none in the header; if it provided reliable service, there should be at least two fields, sequence number and checksum, but there are none in the IP packet header either (the IP header only has a header checksum). Usually, connected and reliable applications are implemented by TCP at the transport layer.

8. **B**
   - Explanation: During the virtual circuit establishment phase, packets need to carry the complete destination address for routing selection. After that, each packet only needs to carry a short virtual circuit number; packets belonging to the same virtual circuit are forwarded along the same route, and the order in which packets arrive at the destination is the same as the sending order, ensuring in-order transmission. A virtual circuit is only a logical connection, not a physical connection, so there is no need to pre-allocate bandwidth for each virtual circuit.

9. **B**
    - Explanation: The network prefix is 20 bits. To divide 101.200.16.0/20 into 5 subnets, to make the number of assignable IP addresses in some subnet as small as possible, the number of assignable IP addresses in the other subnets must be as large as possible, so equal division cannot be used; variable-length subnetting must be used, that is, the largest subnet uses 1 subnet bit, the second largest uses 2 subnet bits, and so on.
     Subnet 1: 101.200.00010000.00000001～101.200.00010111.11111110; address range 101.200.16.1/21～101.200.23.254/21; number of assignable IP addresses is 2046.
     Subnet 2: 101.200.00011000.00000001～101.200.00011011.11111110; address range 101.200.24.1/22～101.200.27.254/22; number of assignable IP addresses is 1022.
     Subnet 3: 101.200.00011100.00000001～101.200.00011101.11111110; address range 101.200.28.1/23～101.200.29.254/23; number of assignable IP addresses is 510.
     Subnet 4: 101.200.00011110.00000001～101.200.00011110.11111110; address range 101.200.30.1/24～101.200.30.254/24; number of assignable IP addresses is 254.
     Subnet 5: 101.200.00011111.00000001～101.200.00011111.11111110; address range 101.200.31.1/24～101.200.31.254/24; number of assignable IP addresses is 254.
     In summary, the number of assignable IP addresses in the smallest possible subnet is 254.

10. **D**
    - Explanation: The default gateway can be understood as the port address of the router closest to the current host, so it is 192.168.1.62, and the subnet mask of this host is the same as that of the gateway; /27 is 255.255.255.224.

11. **B**
    - Explanation: Because the network's IP address is 192.168.5.0/24, the network number is the first 24 bits, and the last 8 bits are subnet number + host number. The subnet mask is 255.255.255.248; the 4th byte 248 converted to binary is 11111000. Thus among the last 8 bits, the first 5 bits are used for the subnet number, which can represent 2^5=32 subnets in CIDR; the last 3 bits are used for the host number, which excluding all 0s and all 1s can represent 2^3-2=6 host addresses.

12. **D**
    - Explanation: For the address block 178.20.31.32/27, its minimum address and maximum address are respectively:
     Minimum address (network address): 178.20.31.32
     Maximum address (broadcast address): 178.20.31.63

13. **B**
    - Explanation: —

14. **B**
    - Explanation: —

15. **B**
    - Explanation: —

16. **D**
    - Explanation: —

17. **A**
    - Explanation: —

18. **D**
    - Explanation: —

19. **A**
    - Explanation: —

20. **B**
    - Explanation: —

21. **D**
    - Explanation: —

22. **C**
    - Explanation: —

23. **A**
    - Explanation: Performing CIDR (Classless Inter-Domain Routing) address aggregation, the core is to find the common binary prefix among these IP addresses.
     (1) The first two segments 212.56 are completely identical; no conversion is needed. Convert the third segment to binary for comparison:
     132 = 10000100
     133 = 10000101
     134 = 10000110
     135 = 10000111
     Observing these four binary numbers, the first 6 bits are completely identical 100001, and only the last 2 bits vary (00, 01, 10, 11).
     This exactly covers all possibilities of 2-bit combinations. Set the differing last 2 bits to 0 and keep the identical part:
     Common binary prefix: 10000100 (i.e., decimal 132)
     (2) Calculate the aggregated subnet mask:
     Originally each of the four network segments had a 24-bit network prefix. In the third segment, 2 bits changed (became host bits), so the prefix decreases by 2 bits. New prefix length = 24 - 2 = 22.
     Therefore, the merged address block is 212.56.132.0/22 (containing the four consecutive network segments 132~135).

24. **D**
    - Explanation: Each time an IP datagram passes through a router, the TTL value decreases by 1. When a router receives a datagram with TTL=1, after subtracting 1 it becomes 0, and the router discards the packet to prevent it from looping infinitely in the network. At the same time, the router sends an ICMP Time Exceeded error message to the source host, informing it that the packet has died. This is also the principle by which the traceroute / tracert tool detects network paths.

### Practice 6

#### Quick Answer Check

1.C; 2.D; 3.C; 4.D; 5.B; 6.B; 7.C; 8.B; 9.D; 10.C; 11.D; 12.D; 13.C; 14.A; 15.D; 16.C; 17.C; 18.C; 19.D; 20.C; 21.C; 22.B; 23.C; 24.D; 25.B; 26.B; 27.C; 28.A; 29.D

#### Answers and Explanations Question by Question

1. **C**
   - Explanation: —

2. **D**
   - Explanation: —

3. **C**
   - Explanation: The response segment agreeing to establish the connection has ACK=1, and the corresponding ack should be the seq+1 value of the received request segment, while the seq value of the response segment is set according to the current response segment. In addition, both establishing a connection and agreeing to establish a connection have SYN=1. You can refer to the last part of the PPT about TCP establishment and release.

4. **D**
   - Explanation: (IP address: port number) is a socket. A TCP connection is point-to-point, and each endpoint is represented by a socket, so a TCP connection is a 4-tuple: {(IP address: port number),(IP address: port)}

5. **B**
   - Explanation: Window change sequence: 1, 2, 4, 8, 9, 10, 11, 12, 1, 2, 4, 6, 7, 8……. The 12th round occurs in the 4th round after entering slow start after the timeout; at this time the threshold value is half of the threshold at the time of the timeout, 12/2, so the window cannot double from 4 to 8 and can only reach 6. Therefore, the congestion window size at the 12th transmission round is 6.

6. **B**
   - Explanation: —

7. **C**
   - Explanation: —

8. **B**
   - Explanation: —

9. **D**
   - Explanation: —

10. **C**
    - Explanation: Both UDP and IP are datagram protocols, but there are differences between them. The biggest difference is that from an IP datagram one can only find the destination host, not the destination process. UDP provides the port function as well as multiplexing and demultiplexing functions, which can deliver datagrams to the corresponding processes.

11. **D**
    - Explanation: The maximum data payload of an Ethernet frame is 1500 B, and the IP header length is 20 B, so the data field length of each fragment is 1480 B. Note that the entire UDP message length must be calculated first: UDP data field 8192 B + UDP header 8 B = 8200 B; this 8200 B is the data part of the IP datagram, (8192+8)/1480 = 5.54…, rounded up = 6, so 6 fragments are needed to transmit this datagram. Further consider the value of the fragment offset field: the 1st fragment is 0, the 2nd is 1480/8=185, the 3rd is 1480*2/8=370…… (calculate it yourself; what if it asks the length of each fragment?)

12. **D**
    - Explanation: —

13. **C**
    - Explanation: —

14. **A**
    - Explanation: —

15. **D**
    - Explanation: —

16. **C**
    - Explanation: The communication parameters negotiated by both parties include: maximum segment size, maximum window size, quality of service, etc.

17. **C**
    - Explanation: In TCP, the unit of window size is bytes. A send window size of N means the sender can continuously send N bytes without receiving an acknowledgment.

18. **C**
    - Explanation: —

19. **D**
    - Explanation: Common protocol port numbers should be memorized: FTP 21/20, Telnet 23, SMTP 25, DNS 53, TFTP 69, HTTP 80, HTTPS 443, DHCP 67/68.
     Note: (1) For FTP, port 21 is for the control connection, and port 20 is for data transmission in active mode of the data connection.
     (2) For DHCP, 68 is the client port number and 67 is the server port number

20. **C**
    - Explanation: —

21. **C**
    - Explanation: —

22. **B**
    - Explanation: Note that this is the updated window: since the other party wants 6, it means 6 has not been sent yet, while all previous ones have been received by the other party, so the window slides accordingly; the value after sliding is [6,7,8,9]

23. **C**
    - Explanation: The control connection is used to transfer commands, and the data connection is used to transfer data; the former is persistent, while the latter is closed after data transfer is complete.

24. **D**
    - Explanation: (1) First, know that FTP is based on TCP. The message size and window size in the question are distractors, because no matter how large each message and window are, a complete file is eventually transferred, and each byte is numbered sequentially during transmission.
     (2) Therefore, A sends 3 messages when establishing the connection. "The initial sequence number chosen by A when establishing the data connection is 100" is the sequence number field value in the 1st message. One sequence number is consumed here, so data transmission starts from the 3rd message (the file is data, transmitted in multiple segments), and the number of the first byte in the data should be 101.
     (3) According to (2), the first byte sequence number of the file is 101, so the last byte sequence number of the file should be (101+8000-1=8100)
     (4) When A disconnects, that is, releases the TCP connection, there are 4 messages in total. The 2nd message is the acknowledgment of the 1st message; the sequence number in the 1st message should be the last byte sequence number of the file + 1 = 8101, and this message's sequence number is also consumed, so the acknowledgment number of the 2nd message is 8102

25. **B**
    - Explanation: This question chooses the source port number and checksum fields.
     The question mentions NAT translation, but what is more commonly used in practice is NAPT. If it is NAT, the source IP address must change; if it is NAPT, besides the source IP address, the source port number must also change.
     Combined with the 4 possibly involved objects given in the question, this should refer to NAPT, so the source port number must change. The UDP header has a checksum field, and the calculation of this field value involves the UDP message and the pseudo-header; whether the port number changes or the IP address changes, it must be recalculated. [Note: the total length of the message does not change.]
     [You can refer to the figure below to see the calculation scope of the checksum]

26. **B**
    - Explanation: (1) The pseudo-header is fake—it is not transmitted on the network; it is only temporarily assembled by the sender and receiver when computing the checksum. The receiver can get the source and destination IP from the IP header and does not need the sender to send it separately. So "the source host needs to send the pseudo-header to the destination host" is wrong.
     (2) The UDP checksum is optional. If the source host does not want to compute it, it sets it to all 0s. Add a frequently tested detail: if the computed checksum happens to be 0, fill in all 1s (0xFFFF)—this way the receiver will not confuse "computed as 0" with "not computed (all 0s)".
     (3): After UDP detects an error, the handling is relatively "lenient": it can be discarded, or delivered to the upper layer with an error notification, and the application layer decides. This is exactly the embodiment of UDP being connectionless and unreliable—it does not force retransmission or forcing discard. (By contrast: many protocols must discard on error; UDP gives the upper layer the choice.)
     (4): Because the pseudo-header contains the source IP address and destination IP address, the UDP checksum actually also verifies whether these two IP addresses have errors.
     ==================================
     [Comparison of UDP errors and TCP errors] Specific differences in three dimensions
     ① Whether the checksum is mandatory
     UDP: optional; if not computed, fill in all 0s (this is a concession for efficiency; for example, real-time audio/video would rather have a bad packet than retransmit);
     TCP: mandatory; every segment must compute it, which is the bottom line of reliability.
     ② Error handling (most likely to be tested)
     UDP: can discard, or deliver to the upper layer with an error notification—that is what option C of the previous question said;
     TCP: silently discard—no error report, no delivery to the upper layer, and no ICMP reply. Note the word "silently": the receiver neither acknowledges nor actively notifies the sender "I received a bad one", but relies on "not acknowledging" to let the sender time out by itself.
     ③ Recovery mechanism
     UDP: no retransmission; if lost, it is lost, and reliability is left to the application;
     TCP: relies on ARQ—timeout retransmission + fast retransmission to ensure every byte is eventually delivered correctly.

27. **C**
    - Explanation: The actual send window should be the smaller of the advertised window and the congestion window. The advertised window is the window allowed by the receiver, and it is also the size of the window field in the segment returned by the receiver to the sender

28. **A**
    - Explanation: First read the figure to clarify what happened at t₀
     At time t₀, A sent two segments according to MSS:
     seq=2001, data 2001~3000 (1000 B)
     seq=3001, data 3001~4000 (1000 B)
     A total of 2000 B was sent, exactly using up the 2000 B send window at t₀.
     The acknowledgment segment received at t₁: ack_seq=3001, rcvwnd=4000 B.
     Three-step derivation
     ① Update cwnd (slow start, not doubling)
     At t₀, cwnd=2000 B < ssthresh=8000 B, so it is in slow start. The slow start rule is "each time an acknowledgment for a new segment is received, cwnd increases by 1 MSS", not "double every round".
     ack_seq=3001 only newly acknowledges the segment 2001~3000 (1 MSS), so: cwnd=2000+1000=3000 B
     Doubling only holds in effect when all segments sent within one RTT are acknowledged. This question only returned 1 ACK, so only 1 MSS can be added. [In class we generally assume all segments in the current round are acknowledged, so it doubles]
     ② Find the new send window: swnd=min(cwnd, rcvwnd)=min(3000, 4000)=3000 B
     ③ Subtract "sent but unacknowledged" to get the amount that can still be sent
     ack_seq=3001 means "expecting to receive 3001", that is, the segment 3001~4000 has not been acknowledged yet. So:
     Sent but unacknowledged=2000−1000=1000 B, still sendable=swnd−sent but unacknowledged=3000−1000=2000 B=2 segments
     The sequence numbers of these 2 segments are seq=4001 and seq=5001 (A's next byte sequence number continues after 4000).
     ===========================
     Or look directly at the figure below to understand:

29. **D**
    - Explanation: The trap in this question: the given MSS=1000 B and message 3000 B seem redundant (because "transmission delay is ignored" has been stated), but actually hide a slow-start test point—the initial congestion window is only 1 MSS, so 3000 B will not be sent within one round and must take two rounds.
     ==========================================
     Premise: Establishing a connection sends 3 messages. To calculate the "minimum" time, data is piggybacked on the 3rd message. Releasing the connection takes 4 messages; after the 3rd message, the sender enters the 2MSL wait period (TIME-WAIT) [be sure to note this].
     ① Connection establishment (send the 1st and 2nd messages): t1= 1RTT
     ② Data transmission (starts from the 3rd message, which piggybacks data):
     Slow start starts; according to the window, in the 1st round (1 RTT) first send 1 MSS and get the acknowledgment; in the 2nd round (another 1 RTT), the window becomes 2 MSS and 2 MSS can be sent, then get the acknowledgment. By this point the two rounds (2RTT) have sent 3 MSS in total, and data transmission is complete. The time for the entire data transmission period is t2 = 2RTT
     ③ Connection release: the 1st and 2nd messages need 1 RTT. Because the server has no data, it directly sends the 3rd message of connection release to host H; actually this message is almost simultaneous with the 2nd message ("transmission delay ignored") / or directly merged (ACK+FIN). After that host H enters the 2MSL wait period, so t3=1RTT=1RTT
     ④ Wait period (TIME-WAIT): t4=2MSL = 60s
     After that H enters the CLOSED state.
     The total elapsed time at this point =t1+t2+t3+t4=(1+2+1)RTT+2MSL=4RTT+2MSL=60.04s

### Practice 7

#### Quick Answer Check

1.C; 2.A; 3.D; 4.A; 5.B; 6.B; 7.D; 8.C; 9.A; 10.C; 11.B; 12.B; 13.3650 ms; 14.B; 15.C; 16.A; 17.D; 18.C; 19.B; 20.D; 21.D; 22.A; 23.A, B, C, 101, 18102, 3, 5, 60, 2.4; 24.D; 25.A; 26.C; 27.B

#### Answers and Explanations Question by Question

1. **C**
   - Explanation: Because the IP address of the WWW server is unknown, DNS is needed; to obtain the WWW document, the HTTP protocol is needed

2. **A**
   - Explanation: Because the "recursive method" is used for resolution, when the local domain name server has no cache, it visits the root domain name server, and then the root domain name server continues to send requests, continuing this way until a result is obtained and then returning level by level, until the local domain name server obtains the resolution result. In this process, both the user host and the local domain name server send only 1 request.
     If this question is changed so that the user host uses recursive queries to the local domain name server and the local domain name server uses iterative queries to access other domain name servers, then in this process the user host and the local domain name server send 1 request and multiple requests respectively.

3. **D**
   - Explanation: If a host is connected to two networks through two network cards (such as a server with dual-line access), it has two IP addresses, and each network card corresponds to one MAC address. Obviously, these two IP addresses can map to the same domain name. In addition, multiple hosts can map to the same domain name (such as load balancing), and one host can map to multiple domain names (such as virtual hosts). Therefore the answer is "none of the above"

4. **A**
   - Explanation: —

5. **B**
   - Explanation: —

6. **B**
   - Explanation: Common service port numbers must be memorized!

7. **D**
   - Explanation: —

8. **C**
   - Explanation: —

9. **A**
   - Explanation: —

10. **C**
    - Explanation: —

11. **B**
    - Explanation: DNS uses UDP for transmission, and UDP is connectionless. The other three use TCP for transmission and are connection-oriented.

12. **B**
    - Explanation: —

13. **3650 ms; 2150 ms** (non-persistent method; persistent method)
    - Explanation: Each time the TCP three-way handshake is performed, the first two handshakes consume 1RTT = 150 ms, and the message of the 3rd handshake piggybacks the client's request for the HTML file, so requesting and receiving the basic HTML file takes 1RTT = 150 ms (when its size is ignored, the transmission delay is 0 ms).
     In the non-persistent connection method:
     The time required to establish a TCP connection and transmit the html file for the first time is t_html = 150 + 150 = 300 ms;
     The time required to establish a TCP connection and transmit one gif file each time is t_gif = 150 + 150 + 35 = 335 ms;
     So the total time t_total = t_html + t_gif×10 = 300 + 335×10 = 3650 ms.
     In the persistent connection method (non-pipelined):
     Only one TCP connection needs to be established, and then the html file and 10 gif files are transmitted serially in the order "request one, wait for the response to return, then request the next".
     Total time t_total = t_establishTCP + t_html + t_gif×10 = 150 + 150 + (150+35)×10 = 2150 ms.
     Formula premise: In the non-pipelined persistent method, each object requires "1 RTT request/response round trip + the transmission delay of that object", and objects cannot be parallelized. If changed to the pipelined method, 10 gifs can be sent consecutively, and the formula becomes 2RTT + html transmission delay + 10×gif transmission delay (RTT counted only once), and the result will be much smaller. The sentence "the non-pipelined method is used" in the question is the switch for choosing the formula; missing it will directly lead to a wrong calculation.

14. **B**
    - Explanation: —

15. **C**
    - Explanation: —

16. **A**
    - Explanation: —

17. **D**
    - Explanation: —

18. **C**
    - Explanation: —

19. **B**
    - Explanation: —

20. **D**
    - Explanation: When simply visiting the homepage, the impossible one is SMTP; all others are possible. For example, PPP may be used for network access, ARP is used when the MAC address of a host is unknown, and if the DNS cache has no IP address for the corresponding domain name, domain name resolution is needed, and DNS is based on UDP.

21. **D**
    - Explanation: Sending mail uses SMTP, receiving mail uses POP3/IMAP

22. **A**
    - Explanation: —

23. **A B C 101 18102 3 5 60 2.4** (corresponding to [1]~[9] in order)
    - Explanation: Solution:
     1) During the FTP session, the control connection remains open and is persistent. Each time a file needs to be transferred, a temporary data connection is established between the FTP client and server for transferring file data, which is non-persistent. The control connection is used to transfer commands and control information; the login operation involves identity authentication, sending commands, and other control information, so the TCP connection established when H logs in to the FTP server is a control connection.
     2) When establishing the connection, the first handshake SYN segment sent by the FTP client consumes one sequence number; the chosen initial sequence number is 100, so when sending file F, the sequence number of the first byte is 101. File F has 18000 bytes in total and occupies 18000 sequence numbers; when releasing the connection, the first FIN segment sent by the FTP client also consumes one sequence number, so the sequence number of this FIN segment is 18101; therefore the acknowledgment number of the second-wave ACK segment sent by the TCP server is 18102.
     3) The change of the congestion window after each transmission round is shown in the table below. In the first two transmission rounds, the congestion window is less than the threshold and grows exponentially; after the 2nd transmission round ends, the congestion window grows to 4MSS, and thereafter increases by 1MSS after each transmission round. When H receives an acknowledgment segment with acknowledgment number 2101, it indicates that the server has received 2000 B of data, i.e., 2 segments; at this time it is still in the 2nd transmission round (slow start phase), the congestion window has not reached the threshold, and the sender adds 1 to the congestion window for each acknowledgment received, so the congestion window at this time is 2+1=3MSS. When H receives an acknowledgment segment with acknowledgment number 7101, it indicates that the server has received 7 segments; after the 3rd round of transmission ends, the sender has sent 1+2+4=7MSS of data in total, so the congestion window size is 5MSS.
     4) The amount of data transmitted in each transmission round is shown in the table below. File F's size is 18000 B = 18MSS, so sending F requires 5RTT, plus 1 additional RTT to establish the TCP connection. Therefore, from H requesting to establish the data connection to confirming that F has been completely received by the server, the minimum time required is 6RTT = 6×10ms = 60ms; the average transmission rate of application layer data during this period is 18000 B ÷ 60 ms = 300×10³ B/s = 0.3 MB/s = 2.4 Mb/s.

24. **D**
    - Explanation: Understand the meaning of the question.
     RTT in the question refers to the round-trip time for a host or local domain name server in the LAN to access servers on the Internet; the communication delay between H and the local domain name server is ignored.
     Minimum time: If H has a local domain name cache, no DNS query is needed; it directly establishes a TCP connection with www.abc.com and requests the resource. The TCP three-way handshake takes 1.5RTT, the third handshake can piggyback the HTTP request, and the server returns the page in 0.5RTT, for a total of 2RTT = 20ms. Maximum time: H initiates a recursive query to the local domain name server (delay ignored), and the local domain name server iteratively queries the root domain name server, the top-level domain name server (.com), and the domain name server (abc.com) in turn, for 3RTT in total; then H establishes a TCP connection and obtains the page, which takes 2RTT, for a total of 5RTT=50ms.

25. **A**
    - Explanation: —

26. **C**
    - Explanation: —

27. **B**
    - Explanation: —


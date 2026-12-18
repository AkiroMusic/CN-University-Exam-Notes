# Computer Networks Test Question Collection

Information comes from 7 sets of course exercises; after deduplication there are 180 questions in total (5 duplicate questions merged). Images are in the `../figures/` folder.

> Merged duplicate questions: Practice 4 Q8 = Practice 5 Q2; Practice 4 Q15 = Practice 6 Q19; Practice 4 Q24 = Practice 7 Q28; Practice 5 Q11 = Practice 7 Q27; Practice 7 Q4 = Practice 7 Q21. Question numbers in each section have been renumbered in the order retained.

---

## Chapter 1 Overview

### Practice 1 (25 questions)
1. (Single choice) Which of the following is NOT a function of computer networks? ____\
   A. Improve system reliability\
   B. Improve work efficiency\
   C. Comprehensive processing of distributed data\
   D. Make each computer relatively independent\

2. (Single choice) The Internet, in essence, belongs to a ____ network.\
   A. Circuit-switched\
   B. Message-switched\
   C. Packet-switched\
   D. Virtual-circuit\

3. (Single choice) The world's first operational packet-switched network was ( ).\
   A. Telephone network\
   B. Ethernet\
   C. ARPANET\
   D. Internet\

4. (Single choice) The typical working mode of a client-server network is ____\
   A. Synchronization and mutual exclusion\
   B. Sending and receiving\
   C. Request-response\
   D. Client-Server\

5. (Fill in the blank) The distance from the Moon to the Earth is about 3.8×10^5 km. A 200 kbps point-to-point link is set up between them, with a signal propagation speed equal to the speed of light. It takes 501.3 s to transmit a photograph from the Moon back to the Earth. The size of this photograph is ____ MB. (Enter only the number, without units)\

6. (Single choice) In the ____ mode, processes such as connection establishment, data transfer, and connection release must be carried out.\
   A. Datagram\
   B. Circuit switching\
   C. Packet switching\
   D. Message switching\

7. (True/False) The communication modes between end systems at the network edge can generally be divided into two categories: C/S mode and PPP mode.\

8. (Single choice) If a user wants to connect a computer to the Internet through the telephone network, the device that he/she must use is ( ).\
   A. Modem\
   B. Hub\
   C. Switch\
   D. Repeater\

9. (Single choice) Which of the following is NOT described in a network architecture? ( ).\
   A. The layers of the network\
   B. The protocols used by each layer\
   C. The internal implementation details of the protocols\
   D. The functions that each layer must complete\

10. (Single choice) Which of the following is NOT a type of computer network classified by coverage range? ( ).\
   A. Wide area network\
   B. Metropolitan area network\
   C. Local area network\
   D. Access network\

11. (Multiple choice) The differences between a LAN and a WAN are ( ).\
   A. They cover different ranges\
   B. They use different protocols\
   C. They use different transmission media\
   D. They use different hosts\

12. (Single choice) Which of the following descriptions of the three elements of network protocols is correct? ( )\
   A. Data format, encoding, signal level\
   B. Data format, control information, speed matching\
   C. Syntax, semantics, synchronization\
   D. Encoding, control information, synchronization\

13. (Single choice) In the OSI reference model, the relationship between layer n and layer n+1 is ( ).\
   A. Layer n provides services to layer n+1\
   B. Layer n+1 adds a header to the message received from layer n\
   C. Layer n uses the services provided by layer n+1\
   D. Layer n uses the protocols provided by layer n+1\

14. (Single choice) For 200 MB of application-layer data, the transport layer adds a 20 B TCP header, the network layer adds a 20 B packet header, and the data link layer adds an 18 B Ethernet frame header and trailer. The efficiency of transmitting this data over the network is ( ).\
   A. 75%\
   B. 76.5%\
   C. 77.5%\
   D. 78%\

15. (Fill in the blank) The OSI reference model calls the unit of data exchanged between adjacent layers a service data unit. Its English abbreviation is ( ). [Write uppercase letters]\

16. (Single choice) Which of the following is NOT a characteristic of packet switching technology? ____\
   A. During packet transmission, the communication link is occupied segment by segment\
   B. It cannot guarantee the end-to-end bandwidth required for communication\
   C. Each packet independently selects the most appropriate route\
   D. It uses complete data as the transmission unit and establishes a connection in advance\

17. (True/False) For a high-speed link, the data propagation rate is increased, and the propagation delay is shortened.\

18. (Single choice) Which of the following descriptions of different types of delay is incorrect? ( )\
   A. The processing delay of a router node depends on the computing capability of the router and the type of communication protocol\
   B. The queuing delay of a router node depends on the queue length and the port sending rate\
   C. The transmission delay of a port depends on the port sending rate\
   D. The propagation delay depends on the length of the transmission medium\

19. (Single choice) In the TCP/IP model, the layer that can provide both connectionless and connection-oriented services is ( )\
   A. Physical layer\
   B. Data link layer\
   C. Network layer\
   D. Transport layer\

20. (Single choice) When data is transmitted from host A to host B, the layer that does NOT participate in data encapsulation is ( )\
   A. Physical layer\
   B. Data link layer\
   C. Network layer\
   D. Transport layer\

21. (Single choice) Which of the following descriptions of the data transmission process in the OSI environment is incorrect? ( )\
   A. The application layer adds a header to the data to form an application-layer protocol data unit\
   B. A transport-layer protocol data unit is called a datagram or packet\
   C. A data link layer protocol data unit is called a frame\
   D. The physical layer transmits bits\

22. (Single choice) In the OSI reference model, the highest functional layers implemented by a router, a switch, and a hub are, respectively ( ). [2016 National Unified Exam question]\
   A. 2, 2, 1\
   B. 2, 2, 2\
   C. 3, 2, 1\
   D. 3, 2, 2\

23. (Single choice) The protocol elements described in the figure below are ( ). [2020 National Unified Exam question]\
   I - Syntax, II - Semantics, III - Timing
   ![Figure](../figures/test-1-q23-1.jpg)
   A. I only\
   B. II only\
   C. III only\
   D. I, II, III\

24. (Single choice) In the TCP/IP reference model, the main function implemented by the next layer adjacent to the transport layer is ( ).\
   A. Dialogue management\
   B. Routing\
   C. End-to-end segment transmission\
   D. Node-to-node flow control\

25. (Single choice) In the packet-switched network shown in the figure, where the bandwidth of each link segment is given, the maximum throughput from H1 to H2 is approximately ____ . [2024 National Unified Exam question]\
   ![Figure](../figures/test-1-q25-1.png)
   A. 1Mbps\
   B. 10Mbps\
   C. 100Mbps\
   D. 1000Mbps\

---

## Chapter 2 Physical Layer

### Practice 2 (25 questions)
1. (Single choice) The physical layer transmits ____ .\
   A. Bit streams\
   B. Data frames\
   C. Packets\
   D. Files\

2. (Single choice) Among commonly used transmission media, the one with the greatest bandwidth, the least signal attenuation, and the strongest anti-interference capability is ____ .\
   A. Coaxial cable\
   B. Optical fiber\
   C. Twisted pair\
   D. Wireless electromagnetic waves\

3. (Single choice) The most essential activity of computer networks is ____ between hosts distributed in different geographic locations.\
   A. Data exchange\
   B. Network connection\
   C. Process communication\
   D. Network service\

4. (Single choice) On a noiseless channel with a bandwidth of 200 kHz, if 4-level ASK modulation is used, the maximum data transmission rate of the channel is ___________ . [2022 National Unified Exam]\
   A. 200 kb/s\
   B. 400 kb/s\
   C. 800 kb/s\
   D. 1600 kb/s\

5. (Single choice) Which of the following descriptions of channel rate is incorrect? ___________\
   A. The Nyquist criterion describes the relationship between bandwidth and rate in a noiseless state\
   B. The Nyquist criterion states that the maximum transmission rate is numerically twice the channel bandwidth\
   C. The Shannon formula describes the relationship between bandwidth and rate in the presence of random thermal noise\
   D. S/N = 30 dB means that the signal power on the channel is 30 times the noise power\

6. (Single choice) Which of the following descriptions related to encoding is incorrect? ___________\
   A. Baseband transmission is a method of transmitting digital signals directly with basically no change to the digital signal frequency band\
   B. NRZ code requires another channel to transmit the synchronization signal simultaneously\
   C. Manchester encoding has self-synchronization capability\
   D. In differential Manchester encoding, the clock signal frequency equals the transmission frequency\

7. (Single choice) 11. When a port on a hub receives data, the operation it performs is ___________ .\
   A. Broadcast it to all ports\
   B. Broadcast it to all ports except the input port\
   C. Forward it from a specific port according to the destination address\
   D. Randomly select a port and forward it\

8. (Single choice) Among the following multiplexing techniques, the one in which each signal occupies different bandwidth resources at the same time is ___________ .\
   A. Time-division multiplexing\
   B. Frequency-division multiplexing\
   C. Wavelength-division multiplexing\
   D. Code-division multiplexing\

9. (Single choice) Which of the following does NOT affect the data transmission rate of a channel? ___________ [2014]\
   A. Signal-to-noise ratio\
   B. Modulation rate\
   C. Frequency bandwidth\
   D. Signal propagation speed\

10. (Single choice) An analog channel transmitting digital signals has a signal power of 0.62 W, a noise power of 0.02 W, and a frequency range of 3.5-3.9 MHz. The maximum data transmission rate of this channel is ___________ .\
   A. 1 Mb/s\
   B. 2 Mbps\
   C. 4 Mb/s\
   D. 8 Mbps\

11. (Single choice) Which of the following statements is correct? ___________\
   A. A channel is similar to a communication circuit; a communication circuit often contains one channel.\
   B. Modulation refers to the process of converting analog data into digital signals\
   C. Information transmission rate refers to the number of symbols transmitted per second on a communication channel\
   D. Numerically, the baud rate (symbol transmission rate) equals the ratio of the bit rate to the number of bits contained in each symbol\

12. (Single choice) Which of the following statements about repeaters and hubs is incorrect? ( )\
   A. Both work at the physical layer of the OSI reference model\
   B. Both can amplify and reshape signals\
   C. The number of network segments interconnected by a repeater or a hub is unlimited\
   D. A repeater usually has 2 ports, while a hub usually has 4 or more ports\

13. (Single choice) A network specifies at the physical layer that signal levels from +10 to +15 V represent binary 0, and -15 V to -10 V represent binary 1, with the wire length limited to within 15 cm. This reflects the ( ____ ) of the physical layer interface.\
   A. Mechanical characteristics\
   B. Electrical characteristics\
   C. Functional characteristics\
   D. Procedural characteristics\

14. (Single choice) To transmit digital signals over a longer distance, the device that can be used is ___________ .\
   A. Repeater\
   B. Amplifier\
   C. Bridge\
   D. Router\

15. (Single choice) 10Base-T refers to ( ____ )\
   A. 10 Mbaud, using digital signals, using twisted pair\
   B. 10 Mbaud, using analog signals, using twisted pair\
   C. 10 Mb/s, using digital signals, using twisted pair\
   D. 10 Mb/s, using analog signals, using twisted pair\

16. (Single choice) Which of the following descriptions of wireless communication concepts is incorrect? ( ____ )\
   A. Wireless communication mainly includes microwave communication, infrared communication, etc.\
   B. Microwave communication is a communication means using line-of-sight signal transmission\
   C. Infrared communication can realize diffraction propagation of signals\
   D. Satellite communication has large channel capacity and long transmission distance, but large transmission delay\

17. (Single choice) Which of the following statements about switching technologies is correct? ( ____ )\
   A. Circuit switching requires establishing an actual physical path between the two communicating parties, but during communication this path can be shared with other communication methods\
   B. Existing public data networks all use message switching technology\
   C. Message switching can satisfy real-time or interactive communication requirements\
   D. Packet switching divides a large message into packets and performs store-and-forward with the packet as the unit, and at the receiving end reassembles the packets into a complete message\

18. (Single choice) Which of the following digital data encoding methods is a self-clocking code?\
   A. Binary encoding\
   B. Non-return-to-zero code\
   C. Manchester encoding\
   D. Pulse code\

19. (Single choice) The transmission medium with the lowest bit error rate is ( ____ ).\
   A. Twisted pair\
   B. Optical fiber\
   C. Coaxial cable\
   D. Radio waves\

20. (Single choice) The signal waveform received by a 10Base-T network adapter is shown below. The bit string received by the adapter is ( ____ ). [2013]\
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

22. (Single choice) A channel has a frequency band of 100 kHz. Suppose each signal occupies a bandwidth of 3.3 kHz and the guard band is 0.8 kHz. If frequency-division multiplexing is used, the maximum number of channels that can be transmitted is ___________ .\
   A. 23\
   B. 30\
   C. 24\
   D. 31\

23. (Single choice) Among the following binary digital modulation methods, the one that requires 2 different carrier frequencies is ____ . [2024]\
   A. ASK\
   B. PSK\
   C. FSK\
   D. DPSK\

24. (Single choice) A channel has a baud rate of 1000 Baud. To make its data transmission rate reach 4 kbps, the number of valid discrete values that each signal symbol can take is ____ .\
   A. 2\
   B. 4\
   C. 6\
   D. 16\

25. (Single choice) If a communication link has a data transmission rate of 2400 bps and uses 4-phase modulation, the baud rate of the link is ____ .\
   A. 600 Baud\
   B. 1200 Baud\
   C. 4800 Baud\
   D. 9600 Baud\

---

## Chapter 3 Data Link Layer

### Practice 3 (25 questions)
1. (Single choice) The physical address of an Ethernet network adapter is represented by ( ) hexadecimal digits?\
   A. 12\
   B. 24\
   C. 32\
   D. 48\

2. (Single choice) In a bus LAN, because the bus is shared as a common transmission medium by multiple nodes, the problem that needs to be solved during operation is ( ).\
   A. Congestion\
   B. Collision\
   C. Switching\
   D. Interconnection\

3. (Fill in the blank) The data part (written in hexadecimal) of a PPP frame is 7D5EFE277D5D7D5D657D5E. What is the actual data? (Write it in hexadecimal.)\

4. (Fill in the blank) There are only two stations on an Ethernet, and they transmit data at the same time, causing a collision. They then retransmit according to the truncated binary exponential backoff algorithm. Let the number of retransmissions be i, i = 1, 2, 3, .... Calculate the probability of failure on the 3rd retransmission.\

5. (Fill in the blank) For an image of 1024×768 pixels, each pixel requires 3 bytes. Assuming the image is not compressed and the additional overhead added during transmission is not considered, transmitting it with a 56 kbps modem takes ____ seconds? Transmitting it over a 100 Mbps\
   Ethernet takes ____ milliseconds? (Write the answer to each question on a separate line, 2 questions in total)

6. (Single choice) The maximum length of an Ethernet data frame is ( ).\
   A. 1518B\
   B. 1500B\
   C. 1024B\
   D. 1000B\

7. (Single choice) Ethernet using the CSMA/CD protocol adopts the communication mode of ( ).\
   A. Half-duplex communication\
   B. Full-duplex communication\
   C. Half-simplex communication\
   D. Simplex communication\

8. (Single choice) For a 16-port Ethernet switch, the numbers of collision domains and broadcast domains are, respectively, ( ).\
   A. 1, 1\
   B. 16, 16\
   C. 1, 16\
   D. 16, 1\

9. (Single choice) Which of the following descriptions of VLAN is correct? ( ).\
   A. VLANs can only be divided based on switch ports\
   B. A VLAN is a new type of LAN\
   C. One VLAN is one broadcast domain\
   D. One VLAN cannot span multiple switches\

10. (Single choice) Which of the following descriptions of the PPP frame format is incorrect? ( ____ )\
   A. The information field has a variable length and is used to carry data from the network layer\
   B. A protocol field value of 0021H indicates that the network layer uses the IP protocol\
   C. The address field value is the IP address of the destination node\
   D. The FCS field belongs to the trailer part of the PPP frame\

11. (Single choice) According to the IEEE 802.3 standard, which of the following ( ) does NOT describe an invalid MAC frame?\
   A. The frame length is not an integer number of bytes.\
   B. An error is detected using the received frame check sequence FCS.\
   C. The length of the frame's data field is not between 46 and 1500 bytes.\
   D. The destination address of the frame cannot be found in the current switch's switching table.\

12. (Single choice) Suppose a 100 Mbps LAN uses the CSMA/CD protocol and the minimum frame length is 128 B. The maximum one-way propagation delay between two stations within one collision domain is ( ).\
   A. 2.56 microseconds\
   B. 5.12 microseconds\
   C. 10.24 microseconds\
   D. 20.48 microseconds\

13. (Single choice) PPP uses synchronous transmission to send the bit string 01011111001. After zero-bit stuffing, the bit string is ( ).\
   A. 010011111001\
   B. 010111101001\
   C. 010111110001\
   D. 010111110010\

14. (Single choice) In Ethernet, the reason why a large amount of broadcast information degrades overall network performance is ( ____ )\
   A. Every computer in the network must send an acknowledgment for each broadcast message\
   B. Every computer in the network must process each broadcast message\
   C. Broadcast messages are automatically routed by routers to every network segment\
   D. Broadcast messages cannot be automatically delivered directly to the destination computer\

15. (Single choice) It is known that the contention period time slot of a 10Base-T Ethernet is 51.2 microseconds. If a network adapter experiences 4 consecutive collisions while sending a frame, the maximum waiting time before trying to retransmit the frame again, determined by the binary exponential backoff algorithm, is ____ . [2023]\
   A. 51.2 microseconds\
   B. 204.8 microseconds\
   C. 768 microseconds\
   D. 819.2 microseconds\

16. (Single choice) Which of the following descriptions of the CSMA/CD protocol is incorrect? ( ____ )\
   A. It is the medium access control method used by bus Ethernet\
   B. The first step of the data sending process can be summarized as listen before talk\
   C. The collision window length specified by CSMA/CD is 51.2 ms\
   D. It is a random contention-type medium access control method\

17. (Single choice) A switch has 16 ports, each port supporting 10/100M full-duplex auto-negotiation. The bus bandwidth of the switch is ( )\
   A. 10M\
   B. 100M\
   C. 1.6G\
   D. 3.2G\

18. (Single choice) A switch receives a frame, but the frame's destination address has no corresponding entry in its MAC address table. The switch will ( ).\
   A. Discard it\
   B. Return it\
   C. Flood it\
   D. Forward it to the gateway\

19. (Single choice) When traditional Ethernet uses a hub for connection, it is physically a ( ____ ) and logically a ( ____ ).\
   A. Star network, bus network\
   B. Star network, star network\
   C. Bus network, star network\
   D. Bus network, bus network\

20. (Single choice) CRC checking can detect ( ____ ) during frame transmission.\
   A. Loss errors\
   B. Bit errors\
   C. Duplicate errors\
   D. Out-of-order errors\

21. (Single choice) In a collision domain of a 10Base-T Ethernet, if host A experiences 11 consecutive collisions while sending a data frame, the maximum interval before A tries to send the data frame again is ____ . [2025]\
   A. 0.512ms\
   B. 0.5632ms\
   C. 52.3776ms\
   D. 104.8064ms\

22. (Single choice) If A uses CRC checking when sending data to B, and the divisor generated by the generator polynomial is G = 10011, then B can conclude that no error occurred during transmission when the bit string received by B is ____ . [2023]\
   A. 10111 0000\
   B. 10111 0100\
   C. 10111 1000\
   D. 10111 1100\

23. (Single choice) Which of the following is NOT a function of the data link layer? ____\
   A. Frame delimiting\
   B. Circuit management\
   C. Error control\
   D. Flow control\

24. (Single choice) The guided transmission medium used by 100Base-T Fast Ethernet is ____ . [2019]\
   A. Twisted pair\
   B. Single-mode optical fiber\
   C. Multimode optical fiber\
   D. Coaxial cable\

25. (Single choice) Ten stations (labeled A1, A2, A3, ..., A10) are connected to an Ethernet. If all 10 stations are connected to a 10 Mbps Ethernet hub, how much bandwidth can station A3 obtain?\
   A. 1Mbps\
   B. 3Mbps\
   C. 10Mbps\
   D. 100Mbps\

---

## Chapter 4 Network Layer and IP Protocol

### Practice 4 (25 questions)
1. (Single choice) When a router forwards packets between two network segments, it reads the ( ) address in the packet to determine the next-hop forwarding path.\
   A. Destination IP\
   B. MAC\
   C. Source IP\
   D. ARP\

2. (Single choice) Based on classful IP addresses, which of the following four options is a valid Internet host IP address? ( ).\
   A. 228.132.809.33\
   B. 201.32.17.255\
   C. 211.202.59.13\
   D. 127.0.0.1\

3. (Single choice) An ARP request needs to be initiated in which of the following situations? ( )\
   A. The host needs to receive information, but the ARP table has no mapping between the source IP address and the MAC address\
   B. The host needs to receive information, but the ARP table only has the mapping between the source IP address and the MAC address\
   C. The host needs to send information, but the ARP table has no mapping between the destination IP address and the MAC address\
   D. The host needs to send information, but the ARP table only has the mapping between the destination IP address and the MAC address\

4. (Single choice) Reassembly of fragmented IP datagrams usually occurs on ( ).\
   A. The source host\
   B. The destination host\
   C. Routers through which the IP datagram passes\
   D. The destination host or a router\

5. (Single choice) For the IP address 184.231.138.239/10, the corresponding mask is ( ).\
   A. 255.255.192.0\
   B. 255.255.224.0\
   C. 255.255.255.224\
   D. 255.255.255.192\

6. (Single choice) Which of the following statements about ICMP messages is incorrect? ( ).\
   A. ICMP messages are encapsulated in data link layer frames for transmission\
   B. ICMP messages can be used to report errors in sending IP datagrams\
   C. ICMP messages are encapsulated in IP datagrams for transmission\
   D. No ICMP error message is generated for a packet that already carries an ICMP error message\

7. (Fill in the blank) According to the given IP address and subnet mask, fill in the table below. The content of (4) is ____ . [When filling in, note that dots should be ASCII periods; do not write extra spaces]\
   ![Figure](../figures/test-4-q7-1.png)

8. (Single choice) The port used by a switch to connect to twisted pair is ( ).\
   A. RJ-45\
   B. RJ-11\
   C. USB\
   D. COM\

9. (Single choice) The function of ARP is ( ).\
   A. Look up a MAC address from an IP address\
   B. Look up an IP address from a MAC address\
   C. Look up an IP address from a domain name\
   D. Look up a domain name from an IP address\

10. (Single choice) The routing table established by a router is shown in the table below. It now receives a packet whose destination IP address is 128.96.39.143. Calculate its next hop. (Fill in the content in the "Next hop" column)\
   ![Figure](../figures/test-4-q10-1.png)
   A. Interface 0\
   B. Interface 1\
   C. R2\
   D. R4\

11. (Single choice) Regarding NAT technology, the incorrect statement is ( ).\
   A. Through port multiplexing, it alleviates the shortage of address space\
   B. It protects internal network information, making it hard for external networks to learn it\
   C. It changes the IP address information of packets\
   D. It maintains the integrity of end-to-end information on the Internet\

12. (Single choice) The role of CIDR technology is ( ).\
   A. Aggregate small networks into a large supernet\
   B. Allow multiple hosts to share the same network address\
   C. Divide a large network into small subnets\
   D. Translate local IP addresses into global IP addresses\

13. (Single choice) Which of the following statements about VLAN is correct? ( )\
   A. One VLAN forms one broadcast domain\
   B. One VLAN is one collision domain\
   C. VLAN is a new type of LAN\
   D. Which hosts belong to the same VLAN depends on their physical location\

14. (Single choice) If an IP datagram is fragmented, the field in the IP datagram header that is unrelated to fragmentation and reassembly is ( ).\
   A. Time To Live\
   B. Identification\
   C. Flags\
   D. Fragment offset\

15. (Single choice) The ping command uses the ( ) protocol to test network connectivity.\
   A. TCP\
   B. ICMP\
   C. ARP\
   D. IP\

16. (Single choice) If the network 21.3.0.0/16 is divided into 128 subnets of the same size, the maximum number of assignable IP addresses in each subnet is ( ). [2017]\
   A. 254\
   B. 256\
   C. 510\
   D. 512\

17. (Single choice) If a router forwards an IP datagram with a total length of 1580 B (header length 20 B) to a link with MTU = 800 B and performs fragmentation, with each fragment as large as possible, then the values of the total length field and the MF flag of the second fragment are ( ). [2021]\
   A. 796, 0\
   B. 796, 1\
   C. 800, 0\
   D. 800, 1\

18. (Single choice) In the figure, the numbers of collision domains and broadcast domains are, respectively, ( ). [2020]\
   ![Figure](../figures/test-4-q18-1.png)
   A. 2, 2\
   B. 2, 4\
   C. 4, 2\
   D. 4, 4\

19. (Single choice) In a structure of multiple LANs interconnected by routers, each LAN is required to ( ).\
   A. May use different physical layer protocols, while the data link layer and higher-layer protocols must be the same\
   B. May use different physical layer and data link layer protocols, while protocols above the data link layer must be the same\
   C. May use different physical layer, data link layer, and network layer protocols, while protocols above the network layer must be the same\
   D. May use different physical layer, data link layer, network layer, and higher-layer protocols\

20. (Single choice) Which of the following statements about IPv4 and IPv6 is correct? ( ). [2023 National Unified Exam question]\
   I. The IPv6 address space is 96 times the IPv4 address space
   II. Both the IPv4 header and the IPv6 basic header have variable lengths
   III. The transition from IPv4 to IPv6 can adopt dual-stack and tunneling technologies
   IV. The Hop Limit field in the IPv6 header is equivalent to the TTL field in the IPv4 header
   A. I and II only\
   B. I and IV only\
   C. II and III only\
   D. III and IV only\

21. (Single choice) On the same switch, two different VLANs are configured: vlan10 and vlan20. vlan10 contains host PC1, and vlan20 contains host PC2. Which of the following statements is correct? ( ).\
   A. PC1 and PC2 can communicate directly through frame forwarding by the switch\
   B. Communication between PC1 and PC2 must go through a device with layer-3 forwarding capability (such as a router or a layer-3 switch)\
   C. PC1 can communicate with PC2 by sending a broadcast frame\
   D. PC1 and PC2 can communicate if their IP addresses belong to the same physical network segment\

22. (Single choice) Based on IPv4, which of the following IP addresses is a private address (reusable address)? ( ).\
   A. 172.15.1.1\
   B. 192.168.100.200\
   C. 11.0.0.1\
   D. 224.0.0.5\

23. (Single choice) If a host has the IP address 183.80.72.48 and the subnet mask 255.255.192.0, the network address of the network where the host resides is ( ). [2022 National Unified Exam question]\
   A. 183.80.0.0\
   B. 183.80.64.0\
   C. 183.80.72.0\
   D. 183.80.192.0\

24. (Single choice) The network topology is shown in the figure below, where router R2 implements the NAT function. If host H sends one IP packet to the Internet, then after being forwarded by R2, the source IP address of this IP packet is ( ). [2023 National Unified Exam question]\
   ![Figure](../figures/test-4-q24-1.png)
   A. 195.123.0.33\
   B. 195.123.0.35\
   C. 192.168.0.1\
   D. 192.168.0.3\

25. (Single choice) The minimum and maximum assignable IP addresses in the subnet where host 168.16.84.24/20 resides are, respectively ( ). [2023 National Unified Exam question]\
   A. 168.16.80.1, 168.16.84.254\
   B. 168.16.80.1, 168.16.95.254\
   C. 168.16.84.1, 168.16.84.254\
   D. 168.16.84.1, 168.16.95.254\

---

## Chapter 5 Routing Protocols

### Practice 5 (24 questions)
1. (True/False) True or false: A default route is the route selected when no explicit destination network is found in the routing table.\

2. (Single choice) Regarding OSPF and RIP, which of the following statements is correct? ( ).\
   A. Both OSPF and RIP are static routing\
   B. OSPF is a distance-vector routing protocol, and RIP is a link-state routing protocol\
   C. OSPF is suitable for small, dynamic internets, while RIP is suitable for large, dynamic internets\
   D. OSPF is suitable for large, dynamic internets, while RIP is suitable for small, dynamic internets\

3. (Single choice) In the RIP protocol, the metric for the best path is ( ).\
   A. Delay\
   B. Reliability\
   C. Bandwidth\
   D. Hop count\

4. (Single choice) Which of the following statements about the OSPF routing algorithm is incorrect? ( ).\
   A. The full name of OSPF is Open Shortest Path First\
   B. Unlike RIP, OSPF can only be used in small-scale networks\
   C. OSPF is a dynamic routing algorithm\
   D. The main feature of OSPF is that it uses a link-state protocol\

5. (Single choice) The protocols that directly encapsulate RIP, OSPF, and BGP messages are, respectively ( ). [2017]\
   A. TCP, UDP, IP\
   B. UDP, TCP, IP\
   C. TCP, IP, UDP\
   D. UDP, IP, TCP\

6. (Single choice) In RIP, a distance value of 16 to a certain network means ( ).\
   A. The network is unreachable\
   B. A routing loop exists\
   C. The network is a directly connected network\
   D. Reaching the network requires 15 forwardings\

7. (Single choice) The network layer of the TCP/IP model provides ( ). [Past exam question]\
   A. Connectionless, unreliable datagram service\
   B. Connectionless, reliable datagram service\
   C. Connection-oriented, unreliable virtual circuit service\
   D. Connection-oriented, reliable virtual circuit service\

8. (Single choice) Which of the following statements about virtual circuit networks is incorrect? ( ). [2020 Past exam question]\
   A. It can ensure the transmission order of data packets\
   B. It needs to pre-allocate bandwidth for each virtual circuit\
   C. Routing is required when establishing a virtual circuit\
   D. Data packets are forwarded according to the virtual circuit number (VCID)\

9. (Single choice) If 101.200.16.0/20 is divided into 5 subnets, the number of assignable IP addresses in the smallest possible subnet is ( ). [2019 National Unified Exam question]\
   A. 126\
   B. 254\
   C. 510\
   D. 1022\

10. (Single choice) The subnet mask and default gateway of host H in the network shown below are, respectively ( ). [2022 National Unified Exam question]\
   ![Figure](../figures/test-5-q10-1.png)
   A. 255.255.255.192, 192.168.1.1\
   B. 255.255.255.192, 192.168.1.62\
   C. 255.255.255.224, 192.168.1.1\
   D. 255.255.255.224, 192.168.1.62\

11. (Single choice) A network has the IP address space 192.168.5.0/24 and uses fixed-length subnetting with the subnet mask 255.255.255.248. The maximum number of subnets in this network and the maximum number of assignable addresses in each subnet are, respectively ( ). [2010 Past exam question]\
   A. 32, 8\
   B. 32, 6\
   C. 8, 32\
   D. 8, 30\

12. (Single choice) Given the address block 178.20.31.32/27, which of the following IP addresses does NOT belong to this address block?\
   A. 178.20.31.33\
   B. 178.20.31.41\
   C. 178.20.31.60\
   D. 178.20.31.70\

13. (Single choice) In a link-state algorithm, after each router obtains the complete topology of the network, it uses the ( ) algorithm to find the path length from itself to other routers.\
   A. Prim minimum spanning tree algorithm\
   B. Dijkstra shortest path algorithm\
   C. Kruskal minimum spanning tree algorithm\
   D. Topological sort\

14. (Single choice) The protocol used for inter-domain routing is ( ).\
   A. RIP\
   B. BGP\
   C. OSPF\
   D. ARP\

15. (Single choice) 21. From the perspective of data encapsulation, which of the following ( ) protocols belongs to the application layer of the TCP/IP model?\
   I. OSPF
   II. RIP
   III. BGP
   IV. ICMP
   A. I, II\
   B. II, III\
   C. I, IV\
   D. I, II, III, IV\

16. (Single choice) RIP is used within an autonomous system. If router R1 in this autonomous system receives a distance vector from its neighboring router R2, and the distance vector contains the information <Net1, 16>, the conclusion that can be drawn is ( ). [2010 Past exam question]\
   A. R2 can reach Net1 through R1, with a hop count of 17\
   B. R2 can reach Net1, with a hop count of 16\
   C. R1 can reach Net1 through R2, with a hop count of 17\
   D. R1 cannot reach Net1 through R2\

17. (Single choice) The OSPF protocol uses ( ) packets to maintain connectivity with its neighbors.\
   A. Hello\
   B. Keepalive\
   C. SPF (Shortest Path First)\
   D. LSU (Link State Update)\

18. (Single choice) In RIP, suppose router X and router K are two adjacent routers. X tells K, "My distance to destination network Y is N." Upon receiving this information, K knows that "If the next router to network Y is chosen as X, then my distance to network Y is ( )." (Assume N is less than 15)\
   A. N\
   B. N-1\
   C. 1\
   D. N+1\

19. (Single choice) All routers in a network run the RIP protocol. The current routing table of router R1 is as follows:\
   ![Figure](../figures/test-5-q19-1.png)
   Now, R1 receives a routing update message from the neighboring router R2, with the following contents:
   ![Figure](../figures/test-5-q19-2.png)
   Assuming no network failure occurs at this time, according to the RIP protocol, in the updated routing table of router R1, the distance to NetB and the next hop are, respectively ( ).
   A. 2, R3\
   B. 4, R2\
   C. 5, R2\
   D. 3, R3\

20. (Single choice) In the OSPF protocol, the main purpose of partitioning areas is ( ).\
   A. Reduce the size of the routing table\
   B. Reduce the traffic of flooding exchanges\
   C. Increase the flexibility of routing\
   D. Increase network security\

21. (Single choice) The routing processes of RIP, OSPF, and BGP use, respectively ( ).\
   A. Path-vector protocol, link-state protocol, distance-vector protocol\
   B. Distance-vector protocol, path-vector protocol, link-state protocol\
   C. Path-vector protocol, distance-vector protocol, link-state protocol\
   D. Distance-vector protocol, link-state protocol, path-vector protocol\

22. (Single choice) If a default route is set in the routing table, its destination address and subnet mask should be, respectively ( ).\
   A. 192.168.1.1, 255.255.255.0\
   B. 127.0.0.0, 255.0.0.0\
   C. 0.0.0.0, 0.0.0.0\
   D. 0.0.0.0, 255.255.255.255\

23. (Single choice) Perform the maximum possible aggregation on the following 4 /24 address blocks. The aggregated address block is ( ).\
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
   C. Discard the IP datagram and send an ICMP error reporting message of type Destination Unreachable to the source host\
   D. Discard the IP datagram and send an ICMP error reporting message of type Time Exceeded to the source host\

---

## Chapters 6-7 Transport Layer, Flow Control, and Congestion Control

### Practice 6 (29 questions)

> This set covers Chapters 6 and 7; it includes a few comprehensive questions on Chapter 4 NAT and Chapter 8 FTP at the end.
1. (Single choice) In the layers of the TCP/IP protocol suite, end-to-end information transmission is guaranteed by ( ).\
   A. Network interface layer\
   B. Internet layer\
   C. Transport layer\
   D. Application layer\

2. (Single choice) The purpose of using port numbers at the transport layer is ____ .\
   A. Identify different hosts\
   B. Identify different networks\
   C. Identify different software programs\
   D. Identify different application processes on the same host\

3. (Single choice) Host A sends a TCP segment (SYN=1, seq=11220) to host B, expecting to establish a TCP connection with host B. If host B receives and accepts this connection request, the correct TCP segment that host B may send to host A is ( ). [2011 Past exam question]\
   A. (SYN=0, ACK=0, seq=11221, ack=11221)\
   B. (SYN=1, ACK=1, seq=11220, ack=11220)\
   C. (SYN=1, ACK=1, seq=11221, ack=11221)\
   D. (SYN=0, ACK=0, seq=11220, ack=11220)\

4. (Single choice) Which of the following can uniquely identify a TCP connection? ( ____ )\
   A. (Source IP address: destination IP address)\
   B. (Source port number: destination port number)\
   C. (IP address: port number)\
   D. {(IP address: port number), (IP address: port number)}\

5. (Single choice) Assume that the initial slow-start threshold of the TCP congestion window is 8 (in units of segments). When the congestion window size rises to 12, the network times out, and TCP starts slow start and congestion avoidance. Then the congestion window size at the 12th transmission is ( ____ )\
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
   A. A fixed-size sliding window protocol\
   B. The Go-back-N ARQ protocol\
   C. A variable-size sliding window protocol\
   D. The selective repeat ARQ protocol\

8. (Single choice) Compared with a UDP datagram, which of the following ( ) fields is unique to the TCP header?\
   A. Port number\
   B. Acknowledgment number\
   C. Checksum\
   D. IP address\

9. (Single choice) Which of the following descriptions of the UDP header checksum field is correct? ( ____ )\
   A. The checksum in the UDP header is used to determine the sending process when a datagram has an error\
   B. The UDP checksum checks only the header of the UDP user datagram\
   C. When calculating the checksum, a pseudo-header needs to be added, and this pseudo-header is ultimately transmitted together with the UDP datagram\
   D. The UDP checksum checks the header and data parts\

10. (Single choice) Compared with IP datagrams, UDP datagrams additionally provide ( ____ )\
   A. Flow control\
   B. Congestion control\
   C. Port functionality\
   D. Routing and forwarding\

11. (Single choice) The data field of a UDP datagram is 8192 B. If it is to be transmitted over Ethernet at the data link layer (frame MTU = 1500 B), it should be divided into ( ____ ) IP datagram fragments, and the fragment offset value of the second fragment is ( ____ )\
   A. 3, 188\
   B. 4, 188\
   C. 5, 185\
   D. 6, 185\

12. (Single choice) In the simple stop-and-wait protocol, when a frame is lost, the sender waits forever. The method to solve this deadlock phenomenon is ( ____ )\
   A. Error detection\
   B. Frame sequence numbers\
   C. ACK mechanism\
   D. Timeout mechanism\

13. (Single choice) Which of the following descriptions of the characteristics of TCP and UDP is incorrect? ( ____ )\
   A. TCP is connection-oriented, and UDP is connectionless\
   B. TCP is byte-stream oriented, and UDP is message oriented\
   C. The transmission rate of TCP is higher than that of UDP\
   D. TCP provides reliable transmission service, while UDP provides "best-effort" transmission service\

14. (Single choice) The socket at the transport layer is ( ____ )\
   A. IP address plus port number\
   B. An API that makes the transport layer independent\
   C. An API that allows multiple applications to share network connections\
   D. A function that makes remote procedures work as if they were local\

15. (Single choice) Which of the following descriptions of TCP flow control is incorrect? ( ____ )\
   A. TCP implements flow control through a sliding window protocol\
   B. The goal of flow control is to control the sender's sending rate\
   C. The receive window is also called the advertised window\
   D. The retransmission timer is used to prevent deadlock caused by the loss of a non-zero window notification\

16. (Single choice) Which of the following descriptions of TCP reliable transmission is incorrect? ( ____ )\
   A. Before transmitting user data, TCP must go through the process of transport connection establishment, maintenance, and release\
   B. During TCP transport connection establishment, the communication parameters of both parties need to be negotiated\
   C. Communication parameters mainly refer to bandwidth, delay, delay jitter, etc.\
   D. The client process and the server process need to go through a "three-way handshake" process to establish a connection\

17. (Single choice) During the data transfer phase of a TCP connection, if the sender's sending window value changes from 2000 to 3000, it means that the sender can ( ____ )\
   A. Send 3000 TCP segments before receiving an acknowledgment\
   B. Send 1000 B before receiving an acknowledgment\
   C. Send 3000 B before receiving an acknowledgment\
   D. Send 2000 TCP segments before receiving an acknowledgment\

18. (Single choice) In TCP's "three-way handshake" for connection establishment, three segments are sent during the establishment process. The flag bit(s) set to 1 in the second segment are ( )\
   A. ACK\
   B. ACK and RST\
   C. SYN and ACK\
   D. SYN\

19. (Single choice) Which of the following correspondences between well-known port numbers and application layer protocols or services is correct? ( )\
   A. SSH: 21\
   B. DHCP: 63\
   C. HHTPS: 25\
   D. TELNET: 23\

20. (Single choice) Which of the following descriptions of NAT is incorrect? ( )\
   A. The basic idea of NAT is IP address reuse to alleviate the IP address shortage\
   B. A NAT router is a router with NAT software installed, and it has at least one valid external global IP address\
   C. Communication through a NAT router must be initiated by a host on the external Internet\
   D. When a NAT router has n global IP addresses, at most n hosts in the private network can simultaneously access the Internet\

21. (Single choice) If host A sends a SYN segment with sequence number 1000 when establishing a TCP connection with host B, and when closing the connection, the FIN segment sent by A to B has sequence number 5001, then, without any retransmission, the number of bytes of application-layer data that A has sent to B is ( ____ )\
   A. 4002\
   B. 4001\
   C. 4000\
   D. 3999\

22. (Single choice) In the continuous ARQ protocol, the sending window size is 4 and the sequence number range is [1, 15]. Suppose the receiver acknowledges that the next expected data is number 6. At this time, after the sender receives the acknowledgment, the possible combination of sequence numbers in the updated sending window is ( ____ ).\
   A. [2,3,4,5]\
   B. [6,7,8,9]\
   C. [7,8,9,10]\
   D. [1,2,3,4]\

23. (Single choice) When an FTP client and server exchange FTP commands, the connection used is ____ . [2009 Past exam question]\
   A. A control connection established over UDP\
   B. A data connection established over UDP\
   C. A control connection established over TCP\
   D. A data connection established over TCP\

24. (Single choice) Suppose client A connects to FTP server B to upload data. The initial sequence number selected by A when establishing the data connection is 100, the size of each message is 1000 B, the sending window size is fixed at 3000 B each time, and the file to be transferred is 8000 B in size. Then, after the connection is established and file transmission starts, the sequence number of the first byte of the file is ( ____ ); when file transmission ends and A actively closes the connection, the acknowledgment number in the second message of the connection termination is ( ____ ).\
   A. 0, 8002\
   B. 100, 8001\
   C. 101, 8100\
   D. 101, 8102\

25. (Single choice) Suppose a router implements the NAT function, and host H in the private network has the IP address 192.168.1.5/24. If H runs an application and sends a UDP segment to the Internet, then in the process of forwarding the IP datagram encapsulating this UDP segment, the header field(s) of the UDP segment that will be modified by the router is/are ( ). [2025 National Unified Exam question]\
   I. Source port number   II. Destination port number   III. Total length   IV. Checksum
   A. I and III only\
   B. I and IV only\
   C. II and III only\
   D. II and IV only\

26. (Single choice) Which of the following descriptions of UDP checksum is incorrect? ( ____ )\
   A. The UDP checksum field is optional; if the source host does not want to calculate the checksum, it should set it to all 0s\
   B. In the process of calculating the checksum, a pseudo-header needs to be generated, and the source host needs to send this pseudo-header to the destination host.\
   C. When the UDP datagram is detected to have an error, it can be discarded or delivered to the upper layer\
   D. The UDP checksum can also check the source IP address and destination IP address of the IP datagram\

27. (Single choice) In TCP, the sender's window size depends on ( ____ )\
   A. Only the window allowed by the receiver\
   B. The window allowed by the receiver and the window allowed by the sender\
   C. The window allowed by the receiver and the congestion window\
   D. The window allowed by the sender and the congestion window\

28. (Single choice) Part of the process in which host A sends data to host B over TCP is shown in the figure below, where seq is the sequence number, ack_seq is the acknowledgment sequence number, and rcvwnd is the receive window. At time t₀, A's congestion window and sending window are both 2000 B, the congestion control threshold is 8000 B, and MSS = 1000 B. A always sends TCP segments with MSS. If A receives the acknowledgment segment shown in the figure at time t₁, then before receiving any new acknowledgment segment, the number of TCP segments that A can continue to send to B is ( ). [2025 National Unified Exam question]\
   ![Figure](../figures/test-6-q28-1.png)
   A. 2\
   B. 3\
   C. 4\
   D. 5\

29. (Single choice) Suppose host H sends a 3000 B message to a server over TCP, with a round-trip time RTT = 10 ms, maximum segment lifetime MSL = 30 s, and maximum segment size MSS = 1000 B. Ignore the transmission delay of TCP segments. After message transmission ends, H first requests connection termination. From the moment H requests to establish the TCP connection until H enters the CLOSED state, the minimum time required is ( ). [2024 National Unified Exam question]\
   A. 30.03s\
   B. 30.04s\
   C. 60.03s\
   D. 60.04s\

---

## Chapter 8 Application Layer

### Practice 7 (27 questions)

> This set focuses on Chapter 8 and includes a few comprehensive questions on Chapter 4 subnetting/NAT.
1. (Single choice) When obtaining a World Wide Web document from a known URL, if the IP address of the WWW server is initially unknown, the application layer protocols that need to be used are ( ).\
   A. FTP and HTTP\
   B. DNS and FTP\
   C. DNS and HTTP\
   D. TELNET and HTTP\

2. (Single choice) If the local DNS server has no cache, when a host's domain name in another network is resolved using the recursive method, the numbers of domain name requests sent by the user host and the local DNS server are, respectively ( ____ ). [2010 Past exam question, similar to the 2016 Past exam question]\
   A. 1, 1\
   B. 1, multiple\
   C. multiple, 1\
   D. multiple, multiple\

3. (Single choice) A domain name has a one-to-one correspondence with a ( ____ ) address.\
   A. IP address\
   B. MAC address\
   C. Host name\
   D. None of the above\

4. (Single choice) SMTP is based on the transport layer ( ____ ) protocol, and POP3 is based on the transport layer ( ____ ) protocol.\
   A. TCP, TCP\
   B. TCP, UDP\
   C. UDP, UDP\
   D. UDP, TCP\

5. (Single choice) During the operation of the World Wide Web, the server process of a WWW site continuously listens on TCP's default port ( ) to determine whether a browser has sent it a connection establishment request.\
   A. 81\
   B. 80\
   C. 25\
   D. 8080\

6. (Single choice) The default port number of the TELNET service is ( ____ ).\
   A. 53\
   B. 23\
   C. 80\
   D. 20\

7. (Single choice) A user applies for an email mailbox named leedy168 on a mail server with the domain name 126.com. The user's email address is ( ).\
   A. 126.com@leedy168\
   B. leedy1686.com\
   C. 126.com%leedy168\
   D. leedy168@126.com\

8. (Single choice) Which of the following descriptions of the FTP working model is incorrect? ( ____ ). [Adapted from 2017 Past exam question]\
   A. FTP uses a control connection and a data connection to accomplish file transfer\
   B. The TCP connection used for the control connection uses well-known port number 21 on the server side\
   C. The data connection remains open throughout the entire session\
   D. The server side consists of two parts: a control process and a data process\

9. (Single choice) The main function of the DNS system is ( ____ )\
   A. Obtain the mapping from domain names to IP addresses through queries\
   B. Query the MAC address of a host\
   C. Query the computer name of a host\
   D. Reasonably allocate the use of IP addresses\

10. (Single choice) The HTTP protocol defines communication between ( ____ ).\
   A. Mail servers\
   B. Mail clients and mail servers\
   C. Web clients and Web servers\
   D. Web servers\

11. (Single choice) Among the following TCP/IP application layer protocols, the one that can use the connectionless service of the transport layer is ( ____ ). [2018 Past exam question]\
   A. FTP\
   B. DNS\
   C. SMTP\
   D. HTTP\

12. (Single choice) Every page on the Web has an identifier; such identifiers are collectively called ( ).\
   A. IP address\
   B. URL\
   C. Domain name\
   D. Web address\

13. (Fill in the blank) Under the following conditions, the time required to request a Web page using the non-persistent mode is ____ ms. The time required to request a Web page using the persistent mode is ____ ms.\
   1) The average measured RTT is 150 ms, and the average transmission delay of one GIF object is 35 ms.
   2) A Web page contains 10 GIF images. The sizes of the basic HTML file of the Web page, the HTTP request message, and the TCP handshake messages are negligible.
   3) The third step of the TCP three-way handshake piggybacks an HTTP request.
   4) The non-pipelined mode is used.

14. (Single choice) Which of the following statements about DHCP is correct? ( ____ )\
   A. The full name of DHCP is HyperText Markup Language\
   B. DHCP provides a mechanism that allows a computer to join a new network and obtain an IP address without manual intervention.\
   C. DHCP adopts the P2P working mode.\
   D. DHCP works over TCP; the default port numbers of the client and server involved are 68 and 67, respectively.\

15. (Single choice) When a TCP client process establishes a connection with a TCP server process, the ( ) field in the TCP segment header is set to 1.\
   A. URG\
   B. ACK\
   C. SYN\
   D. FIN\

16. (Single choice) In the host domain name http://www.zj.edu.cn, ( ____ ) represents the host name.\
   A. www\
   B. zj\
   C. edu\
   D. cn\

17. (Single choice) Which of the following statements about FTP is correct? ( ____ )\
   A. FTP performs file transfer based on the peer-to-peer mode\
   B. FTP provides services to users based on UDP transmission\
   C. The data connection remains open throughout the FTP service session\
   D. The data connection is used by the FTP service to transfer files\

18. (Single choice) Among the following domain names, the one that conforms to Internet domain name specifications is ( ).\
   A. www-ahuie-edu-cn\
   B. www%ahuie_edu.cn\
   C. www.ahuie.edu.cn\
   D. www.ahui-edu%cn\

19. (Single choice) Which of the following statements about network application models is incorrect? ( )\
   A. In the P2P model, nodes have a peer relationship\
   B. In the client/server (C/S) model, clients can communicate directly with clients\
   C. In the C/S model, the client actively initiates communication, and the server passively communicates\
   D. When distributing a file to multiple users, the P2P model usually takes less time than the C/S model\

20. (Single choice) When using a browser to visit the homepage of a university's Web site, the protocol that is NOT likely to be used is ( ____ ) [2014 Past exam question]\
   A. PPP\
   B. ARP\
   C. UDP\
   D. SMTP\

21. (Single choice) If user 1 and user 2 send and receive email as shown in the figure below, the application layer protocols that can be used in stages (1), (2), and (3) in the figure are, respectively ( ). [2012 National Unified Exam question]\
   ![Figure](../figures/test-7-q21-1.png)
   A. SMTP, SMTP, SMTP\
   B. POP3, SMTP, POP3\
   C. POP3, SMTP, SMTP\
   D. SMTP, SMTP, POP3\

22. (Single choice) In the Web-based email sending and receiving process, the user's browser and the mail server exchange email via HTTP. The sender mail server sends email information to the receiver mail server based on ( ____ )\
   A. SMTP\
   B. HTTP\
   C. IMAP\
   D. POP3\

23. (Fill in the blank) The network topology is shown in the figure below. Host H logs in to the FTP server and then uploads a file F of size 18000 B to the server. Suppose the initial sequence number selected by H when establishing the data connection for transmitting F is 100, MSS = 1000 B, the initial congestion control threshold is 4 MSS, RTT = 10 ms, and the transmission delay of TCP segments is ignored. During the transmission of F, H always sends data in MSS segments, and no errors, packet loss, or out-of-order events occur. [2023 National Unified Exam question, originally a comprehensive question, changed to fill-in-the-blank here]\
   ![Figure](../figures/test-7-q23-1.png)
   Please answer the following questions:
   1) Is the FTP control connection persistent or non-persistent? [1] . Is the FTP data connection persistent or non-persistent? [2] . When H logs in to the FTP server, is the established TCP connection a control connection or a data connection? [3] . [Fill in the blanks: use A for persistent, B for non-persistent, C for control connection, D for data connection; do not add or omit characters; case-sensitive]
   2) When H sends F through the data connection, what is the sequence number of the first byte of F? [4] . During the data connection termination process, what is the acknowledgment number of the second ACK segment sent by the FTP server? [5] .
   3) During the process in which H sends F through the data connection, when H receives an ACK segment with acknowledgment number 2101, to what is H's congestion window adjusted? [6] MSS. When receiving an ACK segment with acknowledgment number 7101, to what is H's congestion window adjusted? [7] MSS.
   4) From the time H requests to establish the data connection until it is confirmed that F has been fully received by the server, at least how long is required? [8] ms. During this period, what is the average application-layer data sending rate? [9] Mb/s.

24. (Single choice) Suppose the local DNS server in the network shown in the figure below provides only recursive query service, and all other DNS servers provide only iterative query service. The round-trip time (RTT) for hosts in the LAN to access each server on the Internet is 10 ms, and all other delays are ignored. If host H requests to browse the plain text Web page index.html through the hyperlink http://www.abc.com/index.html, then from clicking the hyperlink to the browser receiving the index.html page, the minimum time and maximum time required are, respectively ( ). [2020 National Unified Exam question]\
   ![Figure](../figures/test-7-q24-1.png)
   A. 10ms, 40ms\
   B. 10ms, 50ms\
   C. 20ms, 40ms\
   D. 20ms, 50ms\

25. (Single choice) The protocols that directly encapsulate FTP, DNS, and DHCP messages are, respectively ( ____ )\
   A. TCP, UDP, UDP\
   B. UDP, TCP, TCP\
   C. TCP, UDP, IP\
   D. UDP, UDP, UDP\

26. (Single choice) When obtaining a World Wide Web document from a known URL, if the IP address of the WWW server is initially unknown, the transport layer protocols that may be used are ( ).\
   A. IP, ICMP, ARP\
   B. UDP, DNS\
   C. TCP, UDP\
   D. FTP, HTTP\

27. (Single choice) HTTP is a stateless protocol, but Web sites often want to be able to identify users. In this case, ( ____ ) is needed.\
   A. Web cache\
   B. Cookie\
   C. Conditional GET\
   D. Persistent connection\

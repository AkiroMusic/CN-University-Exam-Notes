# Chapter 8 Application Layer · Concepts

> This file only covers concepts, protocol flows, ports, and common mistakes. For calculations, see [chapter-08-application-layer-calculations.md](chapter-08-application-layer-calculations.md).

## 0. Application Layer and Network Application Models

Application-layer protocol ≠ network application. An application-layer protocol specifies the communication rules between multiple application processes on different hosts, including message types, syntax, field semantics, and timing of sending.

Two common models:

| Model | Characteristics | Examples |
| --- | --- | --- |
| Client/Server C/S | Client actively requests, server passively waits; server has a fixed IP/port; scalability limited by server capability | Web, email, FTP |
| Peer-to-peer P2P | Peers are equal; each node is both client and server; good scalability | BitTorrent, etc. |

Note: in the C/S model, clients generally do not communicate directly with each other; they go through the server; Test Q19 option B saying "clients can communicate directly with each other" is wrong.

## 1. Domain Name System DNS

### 1.1 What DNS Is

- DNS (Domain Name System): the naming system used by the Internet, converting user-readable domain names into machine-readable IP addresses.
- DNS is an online distributed database system, using the C/S mode.
- Domain name to IP resolution is performed jointly by domain name servers distributed around the world.
- Domain names and IPs are not one-to-one: one host can have multiple IPs, and one IP can correspond to multiple domain names (virtual hosting, load balancing, etc.). Test Q3 chooses D "none of the above".

### 1.2 Hierarchical Domain Name Space

Domain names use a hierarchical tree structure, composed of a sequence of labels separated by dots:

```text
www.ntu.edu.cn
fourth-level domain.third-level domain.second-level domain.top-level domain
```

Rules:

- Each label is at most 63 characters.
- Case-insensitive.
- No punctuation other than hyphens.
- Total length of a full domain name is at most 255 characters.
- A domain name is only a logical concept; it does not represent the host's physical location, nor is it equivalent to an IP subnet.

Top-level domain TLD classification:

| Type | Description |
| --- | --- |
| Country-code TLD nTLD / ccTLD | Such as .cn, .us, assigned according to ISO 3166 |
| Generic TLD gTLD | Such as .com, .net, .org, .edu, .gov |
| Infrastructure domain | Only .arpa, used for reverse DNS resolution |
| New gTLD | Organizations apply to ICANN |

The scope governed by one server is called a **zone**; all nodes in a zone must be connected. Each zone has an authoritative name server that stores the mappings from host domain names in that zone to IPs.

### 1.3 Four Types of Name Servers

| Type | Role |
| --- | --- |
| Root name server | Highest level; knows the domain names and IPs of all top-level domain servers; does not directly give the final IP, only tells you which top-level domain server to ask next |
| Top-level domain server | Manages the second-level domains registered under that top-level domain |
| Authoritative name server | Responsible for one zone; gives the final answer or the next authoritative server |
| Local name server | The DNS server a host asks by default; has a cache; often called the default name server |

There are 13 sets of root name server installations (13 domain names with different IPs), not 13 machines; anycast is used so users find the nearest root server. Primary/secondary name servers provide redundancy; changes are made only on the primary server.

### 1.4 Recursive Queries and Iterative Queries

| Method | Who performs subsequent queries | Typical scenario |
| --- | --- | --- |
| Recursive query | The queried party continues querying on your behalf until it gets the result | Host → local name server |
| Iterative query | The queried party only tells you who to ask next; you continue asking | Local name server → root/top-level/authoritative server |

![DNS recursive and iterative queries](../figures/ch08-dns-resolution.svg)

Typical flow:

1. The host checks its local cache; if missing, sends a recursive query to the local name server.
2. The local DNS checks its cache; if missing, sends an iterative query to the root server, which returns the .com server's address.
3. The local DNS asks the .com top-level server and gets the abc.com authoritative server's address.
4. The local DNS asks the abc.com authoritative server and gets the target IP.
5. The local DNS caches the result and returns it to the host; the host also caches it, deleting it when TTL expires.

Test Q2: if the entire resolution process uses the recursive method, the user host sends 1 request and the local name server also sends only 1 request, answer A. If the problem is changed to "host recursive, local DNS iterative", the host sends 1 request and the local DNS sends multiple.

### 1.5 DNS Cache

- Stores recently used domain names and mapping records.
- Reduces the load on root servers and the number of DNS query messages.
- Each entry has a timer (TTL, time to live) and is deleted on expiration.
- Large TTL: reduces network overhead; small TTL: improves the accuracy of domain name translation.

## 2. World Wide Web and HTTP

### 2.1 Basic Concepts of the World Wide Web

The World Wide Web WWW is a large-scale, online information repository, centered on hypertext technology, using the C/S mode:

- Client program: browser.
- Server program: web server.
- Page: a web document displayed in the browser window.
- Hypertext: documents are connected via links.
- Hypermedia: hypertext + images, sound, animation, video, etc.

Four core questions:

| Question | Technology that solves it |
| --- | --- |
| How to identify documents distributed across the whole network | URL |
| What protocol implements the links | HTTP |
| How to display different documents on various hosts | HTML |
| How to easily find information | Search engines |

### 2.2 URL

General format:

```text
<protocol>://<host>:<port>/<path>
```

HTTP URL:

```text
http://<host>:<port>/<path>
```

- HTTP default port 80 can be omitted.
- Omitting the path usually means the home page.
- URLs are case-insensitive (the host part is usually case-insensitive).
- The protocol can be http, https, ftp, etc.

Test Q12: the Web page identifier is URL; Q5: a Web server listens on TCP 80 by default.

### 2.3 HTTP Characteristics

- Transaction-oriented, request-response mode.
- Uses TCP connections for reliable transmission; HTTP itself does not maintain connection state and is a stateless protocol.
- Statelessness simplifies server design and makes it easy to support a large number of concurrent requests.
- HTTP transmits not only hypertext, but also text, sound, images, etc.
- HTTP messages are text-oriented; field values are ASCII strings.

Test Q10: HTTP defines the communication between a Web client and a Web server.

### 2.4 Non-Persistent and Persistent Connections

| Method | Characteristics | Time overhead |
| --- | --- | --- |
| Non-persistent connection HTTP/1.0 | Establish a TCP connection per object, release after transfer | About 2 RTT + transmission time per object |
| Persistent connection HTTP/1.1 | Keep the connection after the server sends a response; subsequent objects reuse it | Handshake once; non-pipelined still needs 1 RTT request/response per object |
| Persistent connection pipelined | Client can send multiple requests consecutively before receiving responses | Request/response can be pipelined, more efficient |

![HTTP connection methods and RTT](../figures/ch08-http-connections.svg)

Problems with non-persistent connections:

- Each document request incurs twice the RTT overhead.
- Each new TCP connection requires allocating buffers and variables, a heavy burden on the server.

Two modes of HTTP/1.1 persistent connections:

- Non-pipelined: the next request can only be sent after the previous response is received; the connection may be idle.
- Pipelined: subsequent requests can be sent consecutively before responses are received; multiple responses come back consecutively.

PPT page 47 mentions HTTP/2: binary frames, header compression, multiplexing, backward compatibility; according to the course exam convention, calculations focus on HTTP/1.0 and HTTP/1.1 persistent connections.

### 2.5 Proxy Server / Web Cache

- A proxy server (also called Web cache) issues HTTP requests on behalf of the browser.
- The browser first establishes a TCP connection with the campus network cache and sends a request.
- If the cache has the object: return it directly; if not: the proxy requests it from the origin server on behalf of the browser, caches it, then returns it.
- Role: reduce latency to the origin server and reduce egress link traffic.

### 2.6 HTTP Message Structure

Request message:

```text
Request line: method URL version
Header lines: header field name: value
Blank line
Entity body (usually unused)
```

Response message:

```text
Status line: version status code phrase
Header lines
Blank line
Entity body
```

Common methods:

| Method | Role |
| --- | --- |
| GET | Request to read the information identified by the URL |
| HEAD | Request to read only the header |
| POST | Add information to the server |
| PUT | Store a document under the specified URL |
| DELETE | Delete the specified resource |
| OPTIONS | Request option information |
| TRACE | Loopback test |
| CONNECT | Used for proxy servers |

Five status code classes:

| Class | Meaning | Example |
| --- | --- | --- |
| 1xx | Informational | 100 Continue |
| 2xx | Success | 200 OK, 202 Accepted |
| 3xx | Redirection | 301 Moved Permanently, 302 Found |
| 4xx | Client error | 400 Bad Request, 404 Not Found |
| 5xx | Server error | 500 Internal Server Error |

### 2.7 Cookie and HTTPS

HTTP is stateless, but websites need to identify users, so Cookie is used:

- The server sends `Set-Cookie` in the response, and the browser saves it.
- Subsequent requests carry the `Cookie` field, and the server identifies the user based on it.
- The underlying protocol is stateless; upper-layer applications manage state through Cookie/Session.
- Test Q30 chooses B, Cookie.

Differences between HTTP and HTTPS (PPT convention):

| Comparison | HTTP | HTTPS |
| --- | --- | --- |
| Security | Plaintext transmission, may be eavesdropped/tampered with | SSL/TLS + HTTP, encrypted transmission, identity authentication |
| Certificate | Not required | Requires a certificate from a CA |
| Port | 80 | 443 |
| Layer | Runs on top of TCP | SSL/TLS runs on top of TCP, HTTP runs on top of SSL/TLS |

## 3. Email

### 3.1 System Components

Three main components:

1. User Agent UA: compose, display, and process email, e.g., Outlook, Foxmail, webmail.
2. Mail server: send and receive email, report delivery status; can act as both client and server.
3. Mail protocols: SMTP (sending), POP3 / IMAP (reading).

Two communication modes:

- SMTP is "push": the sender's server actively pushes mail to the receiver's server.
- POP3/IMAP is "pull": the recipient's client actively pulls mail from the mail server.

Email address:

```text
mailbox name@domain name of the host hosting the mailbox
for example abc123@ntu.edu.cn
```

### 3.2 SMTP

- Simple Mail Transfer Protocol, uses TCP, port 25.
- C/S mode, text-based (ASCII), command-response interaction.
- Three phases: connection establishment, mail transfer, connection release.
- Common commands: HELO/EHLO, MAIL FROM, RCPT TO, DATA, QUIT.
- DATA ends with a single line `.`.
- Responses: three-digit status code + text, such as 220, 250, 354, 550, 421.

![Email protocols](../figures/ch08-email-protocols.svg)

### 3.3 POP3 and IMAP

| Protocol | Direction | Port | Characteristics |
| --- | --- | ---: | --- |
| POP3 | Pull | TCP 110 | Download to local; server state not retained; multiple devices out of sync |
| IMAP | Pull + manage | TCP (commonly 143) | Online protocol, server-side folder management, multi-device sync, can download only part of the content |

Common POP3 commands: USER, PASS, STAT, LIST, RETR, DELE, QUIT.

### 3.4 MIME

SMTP can only transmit 7-bit ASCII; it cannot directly transmit binary or non-ASCII content, and may limit mail length. MIME (Multipurpose Internet Mail Extensions) does not replace SMTP, but extends the existing mail format:

- Adds 5 mail header fields: MIME-Version, Content-Description, Content-Id, Content-Transfer-Encoding, Content-Type.
- Defines content transfer encodings: 7bit, 8bit, binary, base64, quoted-printable.
- Defines content types: text, image, audio, video, model, application, message, multipart.

Common Content-Types: `text/plain`, `text/html`, `image/jpeg`, `application/octet-stream`, `multipart/mixed`.

### 3.5 Web-Based Email

- HTTP is used between the browser and the mail server.
- Sending mail uses HTTP POST submission; reading uses HTTP GET download.
- SMTP is still used between the two mail servers.

Test Q22: sender → sender's server (SMTP) → receiver's server (SMTP) → recipient (POP3), choose D.
Test Q23: sender's server to receiver's server uses SMTP, choose A.

## 4. FTP and TFTP

### 4.1 FTP Characteristics

- File Transfer Protocol FTP, uses TCP, C/S mode.
- Shields the details of different operating systems; suitable for file transfer across heterogeneous networks.
- The server master process continuously listens on port 21 and creates a slave process to handle requests.
- Dual-connection mechanism: control connection + data connection.

![FTP dual connections](../figures/ch08-ftp-dual-connections.svg)

| Connection | Port | Lifetime | Role |
| --- | ---: | --- | --- |
| Control connection | TCP 21 | Maintained for the entire session (persistent) | Transfers commands and responses |
| Data connection | Active mode server 20; passive mode server ephemeral port | Established on demand, closed after transfer (non-persistent) | Transfers file data |

Two modes:

- Active mode PORT: the client first connects to 21 and sends PORT to tell its own data port; the server actively connects to the client from port 20.
- Passive mode PASV: the client first connects to 21 and sends PASV; the server opens an ephemeral port and tells the client, and the client actively connects to that port; suitable when the client is behind a firewall/NAT.

Test Q8: saying "the data connection remains open throughout the entire session" is wrong, choose C; Test Q17: the FTP connection used to transfer files is the data connection, choose D.

### 4.2 TFTP

- Trivial File Transfer Protocol, uses UDP, port 69.
- Only supports file transfer; does not support interaction, directory listing, or user authentication.
- Works similarly to stop-and-wait; each data message is 512 bytes, and the last may be less than 512.
- If the file length is exactly a multiple of 512, a final message with only a header and no data must be sent as an end marker.
- Commonly used for embedded devices and network device configuration backups.

## 5. DHCP

### 5.1 Role and Ports

DHCP (Dynamic Host Configuration Protocol) automatically assigns IP addresses, subnet masks, default gateways, DNS, and other parameters, avoiding manual configuration errors and IP conflicts.

- C/S mode, based on UDP.
- DHCP server port 67, DHCP client port 68.
- Request/response mode.

### 5.2 The Four DORA Steps

![DHCP DORA](../figures/ch08-dhcp-dora.svg)

| Phase | Direction | Key points |
| --- | --- | --- |
| Discover | Client → broadcast | Source IP 0.0.0.0, destination 255.255.255.255, looking for a server |
| Offer | Server → client | Provides IP, mask, gateway, DNS (the course slide figure shows unicast) |
| Request | Client → broadcast | Selects the first arriving Offer and broadcasts to inform the chosen server |
| ACK | Server → client | Confirms the lease; the client starts using the IP |

### 5.3 Relay and Lease

- Not every network needs a DHCP server; a DHCP relay agent can forward broadcast Discover as unicast to a DHCP server on another network segment.
- Lease period T: the IP is temporarily assigned.
- T1 = 0.5T: request renewal; T2 = 0.875T: request again.
- If DHCPNACK is received, immediately stop using the original IP and apply again.
- The client can send DHCPRELEASE at any time to release the lease early.

Test Q14: DHCP allows a computer to join the network and obtain an IP without manual participation, choose B.

## 6. Application-Layer Protocols and Ports Quick Reference

| Protocol | Transport layer | Default port | Role |
| --- | --- | ---: | --- |
| DNS | UDP (TCP for zone transfer) | 53 | Domain name resolution |
| HTTP | TCP | 80 | World Wide Web |
| HTTPS | TCP | 443 | HTTP over TLS |
| SMTP | TCP | 25 | Send email |
| POP3 | TCP | 110 | Read email |
| IMAP | TCP | 143 (commonly) | Read/manage email |
| FTP | TCP | 21 control / 20 data (active) | File transfer |
| TFTP | UDP | 69 | Trivial file transfer |
| DHCP | UDP | 67 server / 68 client | Dynamic configuration |
| Telnet | TCP | 23 | Remote terminal |
| SNMP | UDP | 161 / 162 | Network management |

## 7. High-Frequency Traps

| Trap | Correct statement |
| --- | --- |
| Domain names and IPs are one-to-one | No; can be many-to-many |
| DNS can only use UDP | Usually UDP 53; zone transfers use TCP 53 |
| Recursive and iterative queries are the same thing | Recursive queries all the way for you; iterative only gives the next address |
| HTTP is stateless, so it cannot use TCP | HTTP itself is stateless, but the underlying layer uses TCP |
| HTTP non-persistent connections take 1 RTT per object | 2 RTT + transmission time per object |
| HTTP persistent connections are always pipelined | Persistent connections are divided into non-pipelined and pipelined |
| SMTP can transmit arbitrary binary | SMTP only supports 7-bit ASCII; MIME extension is needed |
| POP3 and IMAP are both pull and have the same functionality | POP3 downloads to local; IMAP manages on the server, multi-device sync |
| FTP data connection stays open all the time | Control connection is persistent, data connection is temporary |
| DHCP is based on TCP | DHCP is based on UDP, 67/68 |
| DHCP Offer is always broadcast | The course slide figure shows unicast; follow the problem convention |
| Root name server directly returns the final IP | The root only tells you which top-level domain server to ask next |

## 8. One-Page Summary

```text
DNS: hierarchical domain names, four server types, recursive/iterative, cache TTL
HTTP: TCP 80, request-response, stateless, Cookie; non-persistent 2 RTT/object, persistent reusable
HTTPS: TCP 443, SSL/TLS + HTTP
SMTP: TCP 25, push; POP3: TCP 110, pull; IMAP: server-side management, multi-device sync
MIME: does not change SMTP, adds 5 headers, Base64 etc. encodings
FTP: TCP 21 control (persistent) + 20/ephemeral port data (temporary); active PORT / passive PASV
TFTP: UDP 69, 512B, stop-and-wait
DHCP: UDP 67/68, Discover → Offer → Request → ACK, T1=0.5T, T2=0.875T
```

# Computer Networks — Notes and Question Collections

Review material for a Chinese university Computer Networks course: chapter-by-chapter concept and calculation notes, a 7-set practice question bank with reference answers and explanations, 6 assignments with worked solutions, 73 figures, and two companion study web apps.

## Contents

| Path | Description |
| :--- | :--- |
| `计算机网络 第01章 概述 概念版.md` / `.pdf` … `计算机网络 第08章 应用层 概念版.md` / `.pdf` | Chinese concept notes, one per chapter: definitions, classifications, comparisons, common traps, and concept self-checks |
| `计算机网络 第01章 概述 计算版.md` / `.pdf` … `计算机网络 第08章 应用层 计算版.md` / `.pdf` | Chinese calculation notes, one per chapter: units, formulas, fully worked example problems with complete problem statements |
| `计算机网络 测试题目整理.md` / `.pdf` | Chinese practice bank: 7 sets, 180 questions after removing 5 duplicates (single choice, multiple choice, true/false, fill-in-the-blank), each with an answer and explanation |
| `计算机网络 作业题目整理.md` / `.pdf` | Chinese homework collection: 6 assignments, 17 questions including textbook exercises, split by chapter, with reference answers and explanations |
| `figures/` | 73 figures: 51 diagrams referenced by the chapter notes and 22 question figures |
| `web-apps/cn-quiz/` | React + Vite quiz app source: answer sheet for the 7 practice sets and 6 assignments, per-question grading and explanations, progress stored locally in the browser |
| `web-apps/cn-exam-summary/` | React + Vite exam-summary app source: nine-chapter points, abbreviations, protocol diagrams, interactive calculators, quiz |
| `en/` | Complete English editions of all 18 Chinese Markdown documents (16 chapter notes + 2 question collections), Markdown + PDF |
| `LICENSE` | MIT license copy |

## Coverage

| Chapter | Topics |
| :--- | :--- |
| 1. Overview | Network functions, switching modes, delay types, OSI and TCP/IP models, encapsulation |
| 2. Physical layer | Nyquist/Shannon limits, modulation, encoding, transmission media |
| 3. Data link layer | Framing, error detection (CRC), CSMA/CD, Ethernet, switches, VLANs, PPP |
| 4. Network layer and IP | IPv4 addressing, subnetting, NAT, ARP, ICMP, IP fragmentation, routing tables |
| 5. Routing protocols | RIP, OSPF, BGP, autonomous systems |
| 6–7. Transport layer and congestion control | UDP, TCP connection management, sliding window, flow control, congestion control |
| 8. Application layer | DNS, HTTP, FTP, SMTP/POP3/IMAP, e-mail, web caching |

## Web apps

The two apps under `web-apps/` are self-contained Vite + React + TypeScript projects. Dependencies are not checked in; install and run with pnpm or npm:

```bash
cd web-apps/cn-quiz && pnpm install && pnpm dev
cd web-apps/cn-exam-summary && pnpm install && pnpm dev
```

Answers are stored in `localStorage` in the browser; no server or account is needed.

## Source and cleanup notes

- Five duplicate questions that appeared in more than one practice set were merged; within each set the remaining questions were renumbered in order. The merged pairs are listed at the top of the Chinese test bank.
- Figures are shared between the Chinese and English editions and have ASCII file names (`figures/ch02-manchester-nrz-differential.svg`, `figures/test-1-q23-1.jpg`, etc.); labels inside figures remain in Chinese and the surrounding text explains each figure.
- Source metadata (platform name, time limits, year tags in section titles) was removed; a few obvious typos were fixed.
- Embedded base64 diagrams in the notes were extracted into `figures/` and replaced with relative links.
- All 18 Markdown documents are mirrored 1:1 in English under `en/` (Markdown + PDF).

## License

[MIT License](LICENSE) © 2026 Akiro

---

# 计算机网络 — 笔记与题目整理

中国高校《计算机网络》课程复习资料：分章概念版与计算版笔记、7 套练习题库（含参考答案与解析）、6 次作业（含参考答案与解析）、73 张配图，以及两个配套学习 Web 应用。

## 内容

| 路径 | 说明 |
| :--- | :--- |
| `计算机网络 第01章 概述 概念版.md` / `.pdf` … `计算机网络 第08章 应用层 概念版.md` / `.pdf` | 中文概念版笔记，每章一份：定义、分类、对比、易错点与概念自测 |
| `计算机网络 第01章 概述 计算版.md` / `.pdf` … `计算机网络 第08章 应用层 计算版.md` / `.pdf` | 中文计算版笔记，每章一份：单位、公式与逐步推导的完整例题 |
| `计算机网络 测试题目整理.md` / `.pdf` | 中文练习题库：7 套练习，去重 5 题后共 180 题（单选、多选、判断、填空），每题附答案与解析 |
| `计算机网络 作业题目整理.md` / `.pdf` | 中文作业题：6 次作业共 17 题（含教材书后习题），按章拆分，附参考答案与解析 |
| `figures/` | 73 张配图：笔记引用的 51 张概念图、拓扑图与 E-R 图，以及 22 张题目配图 |
| `web-apps/cn-quiz/` | React + Vite 答题卡应用源码：7 套练习与 6 次作业在线作答、逐题判分与解析，进度保存在浏览器本地 |
| `web-apps/cn-exam-summary/` | React + Vite 期末考点应用源码：九章考点、缩写全拼、协议图解、可交互演算与题库 |
| `en/` | 上述 18 份中文 Markdown 文档的完整英文版（16 份分章笔记 + 2 份题目整理），Markdown + PDF |
| `LICENSE` | MIT 许可副本 |

## 覆盖范围

| 章节 | 内容 |
| :--- | :--- |
| 第 1 章 概述 | 网络功能、交换方式、各类时延、OSI 与 TCP/IP 模型、封装 |
| 第 2 章 物理层 | 奈奎斯特/香农极限、调制、编码、传输介质 |
| 第 3 章 数据链路层 | 成帧、差错检测（CRC）、CSMA/CD、以太网、交换机、VLAN、PPP |
| 第 4 章 网络层与 IP | IPv4 编址、子网划分、NAT、ARP、ICMP、IP 分片、路由表 |
| 第 5 章 路由协议 | RIP、OSPF、BGP、自治系统 |
| 第 6–7 章 传输层与拥塞控制 | UDP、TCP 连接管理、滑动窗口、流量控制、拥塞控制 |
| 第 8 章 应用层 | DNS、HTTP、FTP、SMTP/POP3/IMAP、电子邮件、Web 缓存 |

## Web 应用

`web-apps/` 下的两个应用都是独立的 Vite + React + TypeScript 项目，依赖未入库，用 pnpm 或 npm 安装后运行：

```bash
cd web-apps/cn-quiz && pnpm install && pnpm dev
cd web-apps/cn-exam-summary && pnpm install && pnpm dev
```

作答记录保存在浏览器 `localStorage`，不需要服务器或账号。

## 来源与整理说明

- 合并了在多套练习中重复出现的 5 道题，各节剩余题号按出现顺序重排；合并明细列在中文题库开头。
- 配图由中英文版本共用，文件名统一为 ASCII（`figures/ch02-manchester-nrz-differential.svg`、`figures/test-1-q23-1.jpg` 等）；图内标注保留中文，正文对每张图都有解释。
- 已去除来源元信息（平台名、限时、章节标题中的年份标记），并修正若干明显笔误。
- 笔记中内嵌的 base64 图已全部抽取到 `figures/`，改为相对路径引用。
- 18 份 Markdown 文档全部在 `en/` 下有 1:1 英文版（Markdown + PDF）。

## 许可

[MIT License](LICENSE) © 2026 Akiro

# Homework 4 Reference Answers

## Problem 1: Maximum File Size with Multi-Level Inode Indexing

### Problem Review
The inode contains 12 direct address entries and one each of single-, double-, and triple-indirect address entries. Disk block 512B; each disk block can hold 128 disk block addresses. Find the maximum file size the system supports.

### Background
- **Direct addressing**: the inode directly records the block numbers of data blocks.
- **Single indirect**: first read an "index block", which holds nothing but data block numbers (128 of them).
- **Double indirect**: the index block holds index block numbers, requiring two levels of addressing: 128 x 128 data blocks.
- **Triple indirect**: three levels of index blocks: 128 x 128 x 128 data blocks.
- The data is self-consistent: 512B / 128 addresses = 4B per address, exactly the size of one block number.

### Approach
Add the number of data blocks covered by each index type, then multiply by the block size.

### Detailed Steps
- Direct: 12 blocks
- Single indirect: 128 blocks
- Double indirect: 128^2 = 16384 blocks
- Triple indirect: 128^3 = 2097152 blocks

Total data blocks = 12 + 128 + 16384 + 2097152 = **2113676 blocks**.

Maximum file size = 2113676 x 512B = **1082202112B**.
Convert: = 1056838KB approx. 1032.07MB approx. **1.008GB**, i.e., about **1GB**.

### Final Answer
Maximum file size = (12 + 128 + 128^2 + 128^3) x 512B = 2113676 x 512B = 1082202112B approx. **1GB**.

### Common Pitfalls
1. Missing the 12 direct blocks.
2. Mismatching indirect levels with powers of 128 (double indirect is 128^2, not 128x128-128 or similar).
3. Reporting only the approximate value 2^21 x 512 = 1GB -- triple indirect alone is already 1GB, but the problem wants the total, so give the exact byte count then approximate.

---

## Problem 2: Bit Map Disk Space Management

### Problem Review
Disk: 100 cylinders x 8 tracks per cylinder x 4 sectors per surface (i.e., 8 heads x 4 sectors), logical records are the same length as sectors, managed with a bit map, **all numbering starts from 0**. Find: (1) how many words the bit map needs when the word length is 16 bits; (2) the cylinder, head, and sector of the block corresponding to word 15, bit 7 of the bit map (0 = free, to be allocated); (3) when reclaiming cylinder 56, track 6, sector 3, which word and which bit of the bit map should be cleared to 0.

### Background
- Bit map: each binary bit corresponds to one physical block; 1 means allocated, 0 means free (some textbooks use the opposite; from "bit 7 is 0 and about to be allocated" we know 0 = free here).
- Conversion between block number and bit map position: block number = word number x 16 + bit number (both counted from 0).
- Conversion between block number and physical address (blocks per cylinder = 8 heads x 4 sectors = 32):
  cylinder = block number div 32; head = remainder div 4; sector = remainder mod 4.
- Physical block number (expanded cylinder-first) = cylinder x 32 + head x 4 + sector.

### Approach
First compute the total number of blocks to get the number of words; then convert in both directions among "block number <-> bit map position <-> physical address".

### Detailed Steps

**(1) Number of words**

Total blocks = 100 x 8 x 4 = 3200 blocks; 16 bits per word -> 3200 / 16 = **200 words**.

**(2) Physical address of word 15, bit 7**

Block number = 15 x 16 + 7 = **247**.
Cylinder = 247 div 32 = **7**, remainder 23;
Head = 23 div 4 = **5**, remainder 3;
Sector = **3**.
So the block is at **cylinder 7, head 5 (track), sector 3**.

**(3) Reclamation (cylinder 56, track 6, sector 3)**

Block number = 56 x 32 + 6 x 4 + 3 = 1792 + 24 + 3 = **1819**.
Word number = 1819 div 16 = **113**, bit number = 1819 mod 16 = **11**.
Clear **word 113, bit 11** to 0.

### Final Answer
- (1) 200 words.
- (2) Cylinder 7, head 5, sector 3.
- (3) Word 113, bit 11.

### Common Pitfalls
1. Counting "word 15" and "bit 7" from 1 -- the problem states all numbering starts from 0.
2. Computing blocks per cylinder wrongly (it is 8x4 = 32, not 100x8x4).
3. When reclaiming, forgetting to multiply by blocks per cylinder or sectors per track; or reversing the order of head and sector conversion.

---

## Problem 3: Linked Allocation and FAT

### Problem Review
Cluster size 4KB; a directory entry = file name + first cluster number; the remaining cluster numbers are stored in the FAT. Directory tree: root directory -> dir -> dir1 -> {file1, file2} (both file1 and file2 are under dir1). Clusters occupied: dir->1, dir1->48, file1->100, 106, 108, file2->200, 201, 202. Find: (1) the contents of all directory files; (2) when a FAT entry is 2B, the maximum FAT length and maximum file size; (3) which FAT entry stores 106 and 108 of file1; (4) with only the FAT and the dir directory file loaded in memory, which clusters must be accessed to read byte 5000 of file1.

### Background
- A directory file is itself a file stored in several clusters; its content is a list of directory entries "file name -> first cluster number".
- **FAT** (File Allocation Table): one table for the whole disk; entry i records the next cluster number of cluster i; a file's first cluster number is in its directory entry, and following the FAT chain traverses the whole file.
- Reading a byte of a file: byte offset / cluster size = logical cluster index (from 0), remainder = offset within cluster; then follow the chain to find the corresponding physical cluster.

### Approach
(1) Write directory entries layer by layer following the directory tree. (2) Cluster number field 2B -> cluster number range 0~65535 -> 65536 FAT entries. (3) The link relationship is the FAT entry content. (4) Distinguish "what information is already in memory" -- the FAT being in memory means walking the chain costs no data-cluster reads.

### Detailed Steps

**(1) Directory file contents**

| Directory file | Cluster | Content (file name -> first cluster number) |
|---|---|---|
| Root directory | (system area) | dir -> 1 |
| dir's directory file | 1 | dir1 -> 48 |
| dir1's directory file | 48 | file1 -> 100; file2 -> 200 |

file1's full cluster chain (100 -> 106 -> 108) and file2's chain (200 -> 201 -> 202) are both recorded in the FAT and do not occupy directory entries.

**(2) Maximum FAT length and maximum file size**

FAT entries store cluster numbers and take 2B each -> cluster number range 0~65535, 65536 FAT entries in total:
- Maximum FAT length = 65536 x 2B = **131072B = 128KB**.
- A maximum file can occupy all 65536 clusters: 65536 x 4KB = **256MB**.
  (Strictly speaking, clusters 0 and 1 are often reserved by the system and the FAT itself occupies clusters, so the actual usable size is slightly smaller; the textbook standard answer takes 256MB.)

**(3) FAT entries storing 106 and 108**

file1's chain: the directory entry gives first cluster 100, FAT[100] = 106, FAT[106] = 108, FAT[108] = end-of-file marker.
That is: **106 is stored in FAT entry 100; 108 is stored in FAT entry 106** (entry 108 holds the end marker).

**(4) Reading byte 5000 of file1**

Known to be in memory: the FAT, the dir directory file (its content gives dir1 -> 48).
1. From the in-memory dir directory file we get dir1's first cluster 48 -> **read cluster 48** (dir1's directory file), giving file1 -> 100.
2. Walk the chain in the in-memory FAT: FAT[100] = 106 -> the 2nd cluster is 106; no need to read cluster 100.
3. 5000 / 4096 = 1 remainder 904 -> byte 5000 is in file1's **2nd cluster** (logical cluster index 1, offset within cluster 904) -> **read cluster 106**.

Total: access **2 clusters: cluster 48 (directory file) and cluster 106 (file data)**.

### Final Answer
- (1) See the table above (contents of the root directory, dir, and dir1 directory files).
- (2) Maximum FAT length 128KB; maximum file size 256MB.
- (3) 106 is in FAT entry 100, 108 is in FAT entry 106.
- (4) Access cluster 48 and cluster 106, 2 disk accesses in total.

### Common Pitfalls
1. Also reading file1's first cluster 100 -- the FAT is already in memory, so walking the chain costs no disk access and 106 can be located directly.
2. Getting the directory tree hierarchy wrong (file1 and file2 are both under dir1, not under dir), causing wrong directory file contents.
3. Taking the integer part of 5000 / 4096 as 2 (it should be 1, zero-based), or forgetting the offset 904 within the cluster.
4. Writing the FAT length as 65536B -- each entry is 2B, so it should be 131072B.

---

## Problem 4: File Control Block Decomposition Method

### Problem Review
The directory file is on disk, disk block 512B. FCB 64B (file name takes 8B). It is split into two parts: part one 10B (file name + internal number), part two 56B (internal number + other descriptive information). (1) The directory file contains 254 FCBs; find the average number of disk accesses to look up one FCB before and after decomposition; (2) in general, before decomposition the directory occupies n blocks and after decomposition the name part occupies m blocks; give the condition for the number of disk accesses to decrease.

### Background
- Looking up a directory = reading disk blocks sequentially until the target is found: on average half the blocks are read, i.e., (blocks+1)/2 accesses.
- **Decomposition method**: split the directory into a small "name part" directory and a large "description part" file. First look up the internal number by name in the small directory (average (m+1)/2 accesses), then read the description part once by internal number (+1 access).
- A smaller name part -> more entries per block -> the block count m shrinks greatly; but there is one extra disk access for the description part.

### Approach
Compute "entries per block -> blocks occupied -> average accesses" for both cases, then compare.

### Detailed Steps

**(1) 254 FCBs**

Before decomposition: 512/64 = 8 FCBs per block -> 254/8 = 31.75 -> **32 blocks** -> average disk accesses (32+1)/2 = **16.5**.

After decomposition: name part 512/10 = 51.2 -> **51 entries** per block (entries cannot span blocks) -> 254/51 = 4.98 -> **5 blocks**:
- Looking up the name part averages (5+1)/2 = 3 accesses;
- Then reading the description part once adds +1 access;
- Total average **4 accesses**.

16.5 -> 4, a search speedup of about 4x.

**(2) Condition for a decrease**

Before decomposition average (n+1)/2 accesses; after decomposition average (m+1)/2 + 1 accesses. Require:

```
(m+1)/2 + 1 < (n+1)/2
<=> m + 3 < n + 1
<=> m + 2 < n (i.e., n > m + 2)
```

### Final Answer
- (1) Average 16.5 accesses before decomposition, average 4 accesses after.
- (2) The condition is m + 2 < n.

### Common Pitfalls
1. Forgetting the +1 after decomposition (the access to read the description part), wrongly answering 3.
2. Rounding 51.2 entries per block up to 52 -- entries cannot span blocks, so it must be rounded down to 51.
3. Remembering the average access formula as n/2 -- the boundary case "target is in the last block" must be counted, so it is (n+1)/2.

---

## Problem 5: Grouped Linking Method

### Problem Review
Disk block 4KB; the free block number stack holds at most 6 free block numbers, and the bottom of the stack holds the count of currently available free blocks. Current stack contents: count 3, from bottom to top 10, 19, 11; block 10 (group block) contents: count 6, 23, 22, 29, 32, 26, 28; block 23 (group block) contents: count 5, 0, 41, 45, 47, 49, 43 (the leading 0 is the end-of-chain marker). Find: (1) the current number of free blocks; (2) the change after allocating space for a new file A of 43KB; (3) the change after reclaiming file B (blocks 51~55). (Draw diagrams as required.)

### Background
- **Grouped linking**: free block numbers are stored in groups; the first block of each group (group block) holds the block numbers and count of the next group; the system stack keeps only the block numbers of the current group.
- **Allocation**: take numbers from the top of the stack. When only 1 block number remains in the stack, that block is a group block -- first copy its contents (the next group's count and block numbers) into the stack, then allocate the block itself. In particular, if that block number is 0, it means free blocks are exhausted (0 is the end-of-chain marker, not a real block number).
- **Reclamation**: push each block number onto the stack; if the stack becomes full (all 6 slots occupied), write all block numbers in the stack and the count into the newly reclaimed disk block, making that block the new group block, and leave only its number in the stack (count 1).
- The count only counts **real free blocks**; the 0 marker is not counted.

### Approach
(1) Add the counts of the three groups. (2) 43KB = 10.75 -> 11 blocks needed; simulate the allocation (triggering two "copy group block into stack" events). (3) Simulate reclamation (when the stack is full, rewrite the new group block).

### Detailed Steps

**(1) Current number of free blocks**

3 (in stack) + 6 (block 10 group) + 5 (block 23 group) = **14**.

**(2) Allocating for file A (43KB = 11 blocks)**

| Step | Action | Notes |
|---|---|---|
| 1 | Allocate 11 | popped from stack top |
| 2 | Allocate 19 | popped from stack top |
| 3 | Copy block 10 into stack (count 6: 23,22,29,32,26,28), **allocate block 10** | only 1 block number left in stack; 10 is a group block |
| 4 | Allocate 28 | popped from stack top |
| 5 | Allocate 26 | |
| 6 | Allocate 32 | |
| 7 | Allocate 29 | |
| 8 | Allocate 22 | |
| 9 | Copy block 23 into stack (count 5: 0,41,45,47,49,43), **allocate block 23** | 23 is again a group block (the last group, containing the end marker 0) |
| 10 | Allocate 43 | |
| 11 | Allocate 49 | |

The blocks occupied by file A in order are: **11, 19, 10, 28, 26, 32, 29, 22, 23, 43, 49**.
The free block number stack after allocation: count 3, from bottom to top **0 (end marker), 41, 45, 47**. 3 free blocks remain (41, 45, 47). Blocks 10 and 23 have been given to A as data blocks and are no longer group blocks.

**(3) Reclaiming file B (51, 52, 53, 54, 55 reclaimed in order)**

- Reclaim 51: push -> count 4 (0,41,45,47,51).
- Reclaim 52: push -> count 5 (0,41,45,47,51,52) -- all 6 slots occupied.
- Reclaim 53: stack full -> write the stack contents **count 5, block numbers 0,41,45,47,51,52 into disk block 53** (it becomes the new group block, same format as the old block 23), and the stack becomes only block 53, count 1.
- Reclaim 54: push -> count 2 (53,54).
- Reclaim 55: push -> count 3 (53,54,55).

Final state: the free block number stack is **count 3, from bottom to top 53, 54, 55**; **block 53's contents are count 5, from bottom to top 0, 41, 45, 47, 51, 52**; free blocks total 3 + 5 = 8.

### Final Answer
- (1) 14 free blocks.
- (2) A gets 11, 19, 10, 28, 26, 32, 29, 22, 23, 43, 49 (11 blocks); afterwards the stack is [3 | 0, 41, 45, 47].
- (3) After reclamation the stack is [3 | 53, 54, 55], block 53 is [5 | 0, 41, 45, 47, 51, 52]; 8 free blocks in total.

### Common Pitfalls
1. Treating group blocks (10, 23) as ordinary blocks and popping them directly -- their contents must be copied into the stack before allocation, otherwise the next group's information is lost.
2. Treating the 0 in block 23 as a free block number -- it is the end marker, not counted, and cannot be allocated.
3. When reclaiming 53, not realizing the stack is full and not writing the old stack contents into block 53 -- this loses the free chain.
4. Writing the count as 6 when writing block 53 -- the count counts real free blocks (41,45,47,51,52 = 5), and the 0 marker is not counted.

---

## Problem 6: Implicit Linked Allocation

### Problem Review
Implicit linked allocation: the tail of each disk block stores the block number of the next disk block. Hard disk 16GB, disk block 1KB. Find: (1) the minimum number of bytes per disk block needed to store the next block number; (2) the maximum size of a single file the system supports; (3) file A's first 4 blocks are 67, 32, 90, 100; find the physical disk block number and offset within the block for byte offset 2000.

### Background
- The block number must be able to represent all blocks on the disk: block count = disk capacity / block size.
- Cost of implicit linking: each block sacrifices a few bytes for the link pointer; actual data space = block size - pointer bytes.
- Reading byte X: logical block number = X div block size, offset within block = X mod block size; then follow the chain to the physical block corresponding to that logical block.

### Approach
(1) Compute the total block count to determine the pointer width. (2) Use "block count x (1024 - pointer bytes)" for the maximum file. (3) Division decomposition + chain lookup.

### Detailed Steps

**(1) Pointer width**

Total blocks = 16GB / 1KB = 16M = 2^24 blocks, block numbers 0 ~ 2^24-1.
2 bytes can represent only 2^16 = 65536 blocks, not enough; 24 bits covers it exactly -> at least **3 bytes**.

**(2) Maximum file size**

Data space left per block = 1024 - 3 = **1021B** (including the end-marker field of the last block).
A file can use all 2^24 blocks at most:
Maximum file size = 2^24 x 1021B = 16777216 x 1021 = **17129537536B approx. 15.95GB** (about 16GB).

**(3) Locating offset 2000**

Logical block number = 2000 div 1024 = **1** (the file's 2nd block), offset within block = 2000 mod 1024 = **976**.
File A's block chain: 67 -> 32 -> 90 -> 100. The 2nd block is **disk block 32**.
So the physical disk block number is **32**, offset within block **976**.

### Final Answer
- (1) At least 3 bytes.
- (2) 2^24 x 1021B = 17129537536B approx. 15.95GB.
- (3) Physical disk block number 32, offset within block 976.

### Common Pitfalls
1. Using 2 bytes to make the answer fit -- 2^16 = 65536 is far less than 16M, cannot address the whole disk.
2. Forgetting that the block-tail pointer takes 3B and computing data per block as 1024B (that gives a wrong upper limit of 16GB).
3. Logical block numbers count from 0: offset 2000 falls in the 2nd block (logical block 1); taking the first block number 67 from the chain is wrong.

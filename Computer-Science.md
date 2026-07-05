# 🧠 Computer Science Course Guide (Taglish)

> **Isang structured learning path mula sa fundamentals hanggang advanced topics ng Computer Science.**
> Lahat ng aralin ay Taglish — pinaghalong Tagalog at English para mas madaling maintindihan ng mga Pinoy na gustong pumasok sa mundo ng CS.

---

## 📦 COURSE OVERVIEW

| Phase | Focus Area | Total Lessons |
|-------|------------|---------------|
| Phase 0 | Introduction to CS & Programming Basics | 6 |
| Phase 1 | Data Structures | 8 |
| Phase 2 | Algorithms Design & Analysis | 8 |
| Phase 3 | Computer Architecture & Organization | 6 |
| Phase 4 | Operating Systems | 7 |
| Phase 5 | Database Systems | 6 |
| Phase 6 | Computer Networks | 6 |
| Phase 7 | Software Engineering | 7 |
| Phase 8 | Theory of Computation | 5 |
| Phase 9 | AI, Machine Learning & Capstone | 5 |

---

## 🔰 PHASE 0: INTRODUCTION TO CS & PROGRAMMING BASICS
*Ang simula ng lahat — ano ba talaga ang Computer Science at paano magsulat ng unang code.*

### Lesson 0.1 – Ano ang Computer Science?
- Hindi lang programming; ito ay ang pag-aaral ng computation, algorithms, information, at automation
- Pagkakaiba ng CS sa IT, Software Engineering, at ICT
- Branches ng CS: theory, systems, applications
- **Taglish:** "CS ang pundasyon kung bakit may apps, websites, AI, at kung paano gumagana ang computer sa pinakamalalim na level."

### Lesson 0.2 – Computational Thinking
- Decomposition, pattern recognition, abstraction, algorithm design
- Paano mag-isip tulad ng isang computer scientist
- Real-world examples: pagsosolve ng puzzle, pagpaplano ng byahe

### Lesson 0.3 – Setting Up Your Programming Environment
- Pag-install ng Python (main language natin for CS concepts) at VS Code
- First "Hello, World!" script
- Basic terminal commands (`cd`, `ls`, `python filename.py`)
- **Taglish:** "Python ang gagamitin natin kasi simple ang syntax at napakaraming libraries — perfect para matuto ng CS."

### Lesson 0.4 – Variables, Data Types & Operators
- Primitive data types: int, float, string, bool
- Type conversion at dynamic typing
- Arithmetic, comparison, at logical operators
- Input/output gamit ang `input()` at `print()`

### Lesson 0.5 – Control Flow: Conditionals & Loops
- `if`, `elif`, `else` — pagdedesisyon sa code
- Loops: `for`, `while`, `break`, `continue`
- Nested structures
- **Taglish:** "Ang loop ay paulit-ulit na gawain hangga't may kondisyon — gamit na gamit sa pagproseso ng maraming data."

### Lesson 0.6 – Functions and Modular Programming
- Pagde-define ng functions na may parameters at return values
- Scope at lifetime ng variables
- Recursion (basic) — function na tumatawag sa sarili
- **Taglish:** "Functions para hindi paulit-ulit ang code — isang tawag lang, tapos reuse."

---

## 🌳 PHASE 1: DATA STRUCTURES
*Dito mo matututunan kung paano i-organize at i-store ang data efficiently.*

### Lesson 1.1 – Introduction to Data Structures & Big O Notation (Preview)
- Bakit kailangan ng data structures?
- Abstract Data Type (ADT) vs implementation
- Time at space complexity (simpleng intro, mas deep sa algorithms phase)
- **Taglish:** "Ang data structure ay paraan ng pag-aayos ng data sa memory — ang pili mo ay may epekto sa bilis ng programa."

### Lesson 1.2 – Arrays & Lists
- Static arrays (concept) at dynamic arrays (Python lists)
- Accessing, inserting, deleting elements
- Slice, concatenate, at common list methods
- Multi-dimensional arrays (matrices)

### Lesson 1.3 – Linked Lists
- Singly linked list, doubly linked list
- Node structure (data + pointer)
- Operations: insertion (head, tail, middle), deletion, traversal
- Implementing from scratch sa Python
- **Taglish:** "Sa linked list, hindi magkakatabi sa memory ang elements — may pointer na nagdudugtong. Flexible sa insert/delete pero mabagal maghanap."

### Lesson 1.4 – Stacks & Queues
- Stack (LIFO): push, pop, peek; applications (undo, function call stack)
- Queue (FIFO): enqueue, dequeue; applications (printer queue, BFS)
- Implementing with lists o linked lists
- Deque (double-ended queue) overview

### Lesson 1.5 – Hash Tables
- Key-value storage, hash function
- Collision handling: chaining, open addressing
- Python dictionaries — built-in hash tables
- Use cases: caching, frequency counting
- **Taglish:** "Dictionary sa Python ay hash table — sobrang bilis ng search, insert, at delete, average O(1)."

### Lesson 1.6 – Trees (Binary Trees & BST)
- Tree terminology: root, parent, child, leaf, height
- Binary tree traversal: inorder, preorder, postorder (recursion)
- Binary Search Tree (BST) — property (left < root < right)
- Insert, search, delete sa BST
- **Taglish:** "Ang BST ay parang nakaayos na family tree — dahil sa pagka-sort, mabilis maghanap (O(log n) kung balanced)."

### Lesson 1.7 – Heaps & Priority Queues
- Min-heap at max-heap properties
- Array representation ng heap
- Heap operations: insert (bubble up), extract-min (bubble down)
- Heap sort (preview)
- Application: priority queue, Dijkstra's algorithm

### Lesson 1.8 – Graphs
- Graph representations: adjacency matrix, adjacency list
- Directed vs undirected, weighted vs unweighted
- Simple graph traversal (BFS at DFS overview — sa algorithms ang deep dive)
- Real-world applications: social networks, maps, web crawling

---

## ⚡ PHASE 2: ALGORITHMS DESIGN & ANALYSIS
*Ang puso ng CS — paano lumutas ng problema nang mabilis at tama.*

### Lesson 2.1 – Big O Notation at Asymptotic Analysis
- Time complexity (worst-case, average, best)
- O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ)
- Space complexity
- Pagsusukat ng algorithm efficiency
- **Taglish:** "Ang Big O ang tawag sa 'order of growth' — kapag sinabi nating O(n²), ibig sabihin doble ng input, quadruple ang oras."

### Lesson 2.2 – Searching Algorithms
- Linear search
- Binary search (sa sorted array)
- Jump search, interpolation search (intro)
- Analyzing complexity

### Lesson 2.3 – Sorting Algorithms (Part 1: Basic)
- Bubble sort, selection sort, insertion sort
- Visualization at step-by-step simulation
- Complexity comparison
- **Taglish:** "Ang bubble sort simple pero mabagal sa malalaking data — O(n²). Pang-educational purposes lang madalas."

### Lesson 2.4 – Sorting Algorithms (Part 2: Efficient)
- Merge sort (divide and conquer) — O(n log n)
- Quick sort — partitioning, pivot selection, O(n log n) average
- Heap sort
- Stability ng sorting algorithms

### Lesson 2.5 – Recursion & Backtracking
- Recursion deep dive: base case, recursive case, call stack
- Examples: factorial, Fibonacci, Tower of Hanoi
- Backtracking: N-Queens, Sudoku solver, maze generation
- **Taglish:** "Sa recursion, hahatiin mo ang problema sa mas maliit na version ng sarili hanggang sa sobrang simple na — parang Russian doll."

### Lesson 2.6 – Divide and Conquer & Dynamic Programming
- Divide and Conquer pattern (merge sort, quick sort, binary search)
- Dynamic Programming (DP) — memoization at tabulation
- Classic DP problems: Fibonacci (optimized), knapsack, coin change
- **Taglish:** "DP ay pag-store ng results ng subproblems para hindi ulit-ulit kalkulahin — time-saver sa optimization problems."

### Lesson 2.7 – Graph Algorithms
- Depth-First Search (DFS) – recursion at stack approach
- Breadth-First Search (BFS) – queue, shortest path sa unweighted graph
- Dijkstra's algorithm (shortest path weighted, non-negative)
- Topological sorting, cycle detection
- **Taglish:** "DFS parang spelunker — pasok nang malalim bago umatras; BFS parang ripples sa tubig — paikot muna bago lumayo."

### Lesson 2.8 – Greedy Algorithms & Intractability
- Greedy approach: activity selection, Huffman coding
- Concept ng P vs NP, NP-complete, at NP-hard
- Bakit may mga problemang mahirap i-solve nang mabilis
- Heuristics at approximation algorithms (intro)

---

## 🖥️ PHASE 3: COMPUTER ARCHITECTURE & ORGANIZATION
*Paano gumagana ang hardware mula sa loob — ang katawan ng computer.*

### Lesson 3.1 – Number Systems & Data Representation
- Binary, octal, decimal, hexadecimal conversion
- Representing integers (signed/unsigned, two's complement)
- Floating point (IEEE 754 basics)
- Characters (ASCII, Unicode UTF-8)
- **Taglish:** "Lahat ng data — numbers, text, images — ay 0s at 1s lang sa hardware."

### Lesson 3.2 – Logic Gates & Boolean Algebra
- AND, OR, NOT, NAND, NOR, XOR, XNOR
- Truth tables at Boolean expressions
- Simplification gamit ang Boolean algebra
- Combinational circuits: adders, multiplexers, decoders

### Lesson 3.3 – Processor (CPU) Architecture
- Von Neumann vs Harvard architecture
- CPU components: ALU, control unit, registers
- Instruction cycle: fetch, decode, execute
- Pipelining (basic concept)
- **Taglish:** "CPU ang utak — kumukuha ng instruction mula sa memory, iniintindi, at ine-execute, bilyong beses kada segundo."

### Lesson 3.4 – Memory Hierarchy
- Registers, cache (L1, L2, L3), RAM, secondary storage
- Locality of reference (temporal at spatial)
- Cache mapping (direct, associative)
- Virtual memory concept (paging, swap)
- **Taglish:** "Ang memory hierarchy ay tradeoff ng bilis at kapasidad — mas mabilis, mas mahal kaya mas maliit."

### Lesson 3.5 – Input/Output & Storage Systems
- I/O interfaces, buses
- Hard disk (HDD) vs Solid State (SSD) — operation, performance
- RAID levels (concept)
- Interrupts at DMA (Direct Memory Access)

### Lesson 3.6 – Assembly Language & Machine Code
- Relasyon ng high-level language sa assembly
- Basic assembly instructions (move, add, sub, jmp, cmp)
- Registries at addressing modes
- Pag-assemble at pag-link
- **Taglish:** "Kahit bihira na magsulat ng assembly, importante maintindihan kasi dito makikita kung paano talaga tumatakbo ang code sa hardware."

---

## ⚙️ PHASE 4: OPERATING SYSTEMS
*Ang tulay sa pagitan ng hardware at software — ang OS ang nagmamanage ng lahat.*

### Lesson 4.1 – Introduction to Operating Systems
- Roles ng OS: resource manager, abstraction, protection
- Types: batch, time-sharing, real-time, mobile
- OS structure (monolithic, microkernel)
- **Taglish:** "Kung hardware ang katawan, OS ang isip at manager — nag-aallocate ng CPU, memory, at I/O sa mga programs."

### Lesson 4.2 – Process Management
- Process vs program, process states (new, ready, running, waiting, terminated)
- Process Control Block (PCB)
- Context switching
- Inter-process communication (IPC) basics

### Lesson 4.3 – Threads & Concurrency
- Threads vs processes, multi-threading benefits
- User-level vs kernel-level threads
- Race conditions, critical section, mutual exclusion
- Semaphores, mutex, at deadlocks (intro)
- **Taglish:** "Ang thread ay mas magaan na unit ng execution — maraming thread sa loob ng isang process, nagbabahagi ng resources, kaya kailangan ng synchronization."

### Lesson 4.4 – CPU Scheduling
- Scheduling criteria: CPU utilization, throughput, turnaround, waiting time
- Algorithms: FCFS, SJF, Priority, Round Robin, Multilevel Queue
- Preemptive vs non-preemptive
- **Taglish:** "Scheduler ang nagde-decide kung sinong process ang gagamit ng CPU — parang traffic enforcer para walang patay na oras."

### Lesson 4.5 – Memory Management
- Logical vs physical address
- Contiguous allocation, fragmentation
- Paging, page table, TLB (Translation Lookaside Buffer)
- Segmentation
- Virtual memory, demand paging, page replacement (FIFO, LRU)
- **Taglish:** "Hindi kailangang nasa RAM lahat ng program — ang virtual memory ay nagpapanggap na mas marami kang memory gamit ang disk."

### Lesson 4.6 – File Systems
- File concepts, attributes, operations
- Directory structures
- Allocation methods: contiguous, linked, indexed
- Free space management
- Journaling at file system examples (NTFS, ext4)

### Lesson 4.7 – Security & Protection
- Protection domains, access matrix
- Authentication (passwords, biometrics)
- Malware at OS-level defense (antivirus, firewall)
- Sandboxing at user/kernel mode
- **Taglish:** "Ang OS din ang gatekeeper — pumipigil sa isang program na pakialaman ang memory ng iba."

---

## 🗄️ PHASE 5: DATABASE SYSTEMS
*Pag-store, pagkuha, at pag-manage ng napakaraming data — puso ng information systems.*

### Lesson 5.1 – Database Fundamentals & Relational Model
- DBMS, data models, relational model
- Tables, tuples, attributes, keys (primary, foreign, candidate)
- Relational algebra basics (selection, projection, join)
- **Taglish:** "Relational database = organized sa tables na may relasyon, parang multiple Excel sheets na linked."

### Lesson 5.2 – SQL (Structured Query Language)
- DDL (CREATE, ALTER, DROP) vs DML (SELECT, INSERT, UPDATE, DELETE)
- Filtering, sorting, aggregations (GROUP BY, HAVING)
- Joins (INNER, LEFT, RIGHT, FULL)
- Subqueries, indexes

### Lesson 5.3 – Database Design & Normalization
- ER diagrams, entities, relationships, cardinality
- Functional dependency, normal forms (1NF, 2NF, 3NF, BCNF)
- Denormalization tradeoffs
- **Taglish:** "Huwag papuntang data duplication — i-normalize ang schema para iwas anomaly."

### Lesson 5.4 – Transaction Management & Concurrency
- ACID properties (Atomicity, Consistency, Isolation, Durability)
- Concurrent execution problems (lost update, dirty read)
- Locking protocols, two-phase locking
- Isolation levels, deadlock handling

### Lesson 5.5 – NoSQL Databases
- Bakit kailangan ng NoSQL? CAP theorem
- Types: document (MongoDB), key-value (Redis), column-family (Cassandra), graph (Neo4j)
- BASE vs ACID
- **Taglish:** "NoSQL for unstructured o napakalaking data na hindi bagay sa rigid na relational tables."

### Lesson 5.6 – Advanced Topics in Databases
- Indexing (B-trees, hash indexes)
- Query optimization (execution plans)
- Data warehousing, OLAP vs OLTP
- Brief intro to Big Data: Hadoop, Spark

---

## 🌐 PHASE 6: COMPUTER NETWORKS
*Paano nagkakausap ang mga computers sa isa't isa — mula LAN hanggang Internet.*

### Lesson 6.1 – Introduction to Networking
- Layered architecture (OSI at TCP/IP models)
- Encapsulation, protocol data units
- Network edge, core, access networks
- **Taglish:** "Ang network ay layered — parang pagpapadala ng package, may envelope (header) sa bawat layer."

### Lesson 6.2 – Application Layer
- HTTP/HTTPS, FTP, SMTP, DNS
- Client-server at P2P architecture
- Sockets programming concept
- **Taglish:** "Application layer ang kausap ng user — browser, email client. Dito nabubuhay ang web."

### Lesson 6.3 – Transport Layer (TCP & UDP)
- Multiplexing/demultiplexing (ports)
- UDP: connectionless, lightweight
- TCP: reliable, flow control, congestion control, 3-way handshake, teardown
- **Taglish:** "Si TCP para kang nagpapadala ng registered mail — may confirmation, si UDP parang text message — padala lang, bahala na."

### Lesson 6.4 – Network Layer (IP Addressing & Routing)
- IPv4 addressing, subnetting, CIDR
- IPv6 basics
- Routing algorithms: link state (Dijkstra), distance vector (Bellman-Ford)
- Routers, forwarding tables
- **Taglish:** "Ang routing parang GPS — hahanapin ang pinakamainam na daan papunta sa destination IP."

### Lesson 6.5 – Link Layer & Local Area Networks
- MAC addresses, ARP
- Ethernet, switches, VLANs
- Error detection at correction (parity, CRC)
- Wi-Fi (802.11) — CSMA/CA
- **Taglish:** "Sa loob ng iisang network, MAC address ang gamit sa pagpapadala — si ARP nagtatanong 'Sino ang may IP na ito?'"

### Lesson 6.6 – Network Security
- Principles of cryptography (symmetric, asymmetric)
- SSL/TLS, HTTPS
- Firewalls, IDS/IPS
- VPN, IPsec
- Wireless security (WPA3)
- **Taglish:** "Ang network security ay multi-layered din — mula encryption hanggang firewall."

---

## 🛠️ PHASE 7: SOFTWARE ENGINEERING
*Ang disiplina sa paggawa ng malalaki at de-kalidad na software — hindi lang puro code.*

### Lesson 7.1 – Software Development Life Cycle (SDLC)
- Phases: planning, analysis, design, implementation, testing, deployment, maintenance
- Waterfall vs Agile
- Scrum, Kanban at DevOps mindset
- **Taglish:** "Sa software engineering, hindi lang basta mag-code — may proseso para ma-deliver sa oras, pasok sa budget, at tama ang features."

### Lesson 7.2 – Requirements Engineering
- Functional at non-functional requirements
- Elicitation techniques: interviews, surveys, observation
- Use cases, user stories, acceptance criteria
- **Taglish:** "Bago gumawa, alamin muna ang totoong kailangan ng client — baka naman maling produkto ang mabuo."

### Lesson 7.3 – System Design & Architecture
- Architectural patterns: layered, client-server, microservices, event-driven
- UML diagrams (class, sequence, activity) overview
- Design principles: SOLID, DRY, KISS
- **Taglish:** "Ang architecture ay blueprint — kung saan nakalatag ang components at kung paano sila nag-uusap."

### Lesson 7.4 – Software Testing
- Levels: unit, integration, system, acceptance
- Black-box vs white-box testing
- Test-driven development (TDD) concept
- Automated testing tools (pytest, JUnit)
- **Taglish:** "Walang software na bug-free — ang testing ang paraan para mahuli ang mali bago pa mahuli ng user."

### Lesson 7.5 – Version Control & Collaboration
- Git: branching, merging, pull requests
- GitHub/GitLab flow
- Code reviews, pair programming
- Issue tracking (Jira, Trello)
- **Taglish:** "Git na ang standard sa team — huwag na huwag mag-email ng code sa kateam."

### Lesson 7.6 – Software Maintenance & Refactoring
- Types of maintenance: corrective, adaptive, perfective
- Refactoring: improving code without changing behavior
- Technical debt, code smells
- Documentation (code comments, README, API docs)

### Lesson 7.7 – Ethics & Professional Practice
- Code of ethics (ACM/IEEE)
- Intellectual property, software licensing (open source vs proprietary)
- Privacy, data protection (GDPR)
- Social implications ng software
- **Taglish:** "May responsibilidad ang software engineer sa lipunan — ang gawa mo ay maaaring makaapekto sa buhay ng tao."

---

## 🧮 PHASE 8: THEORY OF COMPUTATION
*Ang mathematical foundation — dito mo malalaman ang limitasyon ng computers.*

### Lesson 8.1 – Formal Languages & Automata
- Alphabet, string, language
- Finite Automata (DFA, NFA), conversion NFA to DFA
- Regular expressions, regular languages
- **Taglish:** "Ang automata ay abstract machine na tumatanggap o nagre-reject ng strings ayon sa rules — simple pero foundation ng parsing."

### Lesson 8.2 – Context-Free Grammars & Pushdown Automata
- Context-Free Grammar (CFG): productions, derivations, parse trees
- Pushdown Automaton (PDA)
- Relation sa programming language syntax (parsers)
- Ambiguity sa grammars

### Lesson 8.3 – Turing Machines & Computability
- Turing Machine (TM) definition, tape, head, states
- Church-Turing thesis
- Decidability, Halting Problem (undecidable)
- **Taglish:** "Ang Turing Machine ang model ng general-purpose computer — kung hindi kaya ng TM, hindi kaya ng kahit anong computer."

### Lesson 8.4 – Complexity Classes (P, NP, and Beyond)
- Class P (polynomial time), NP (nondeterministic polynomial)
- NP-complete at NP-hard
- Polynomial-time reduction
- P vs NP problem (bakit sikat)
- **Taglish:** "Ang million-dollar question ng CS: P = NP ba? Kung oo, lahat ng NP-complete problems ay magkakaroon ng mabilis na solusyon — pero mukhang hindi."

### Lesson 8.5 – Introduction to Cryptography
- Symmetric encryption (AES), asymmetric (RSA)
- Hash functions (SHA), digital signatures
- Basic cryptographic protocols
- Applications sa blockchain at security

---

## 🤖 PHASE 9: AI, MACHINE LEARNING & CAPSTONE
*Ang future ng CS — matalinong sistema na natututo mula sa data.*

### Lesson 9.1 – Introduction to Artificial Intelligence
- Ano ang AI? Weak vs strong AI
- Intelligent agents, environment types
- Search: uninformed (BFS, DFS) at informed (A*)
- Game playing: minimax, alpha-beta pruning
- **Taglish:** "AI ay hindi lang robot — ito ay algorithm na gumagawa ng matalinong desisyon base sa data o rules."

### Lesson 9.2 – Machine Learning Fundamentals
- Supervised, unsupervised, reinforcement learning
- Training/testing split, overfitting, bias-variance tradeoff
- Linear regression, logistic regression (simpleng math)
- Evaluation metrics (accuracy, precision, recall)
- **Taglish:** "Sa ML, hindi mo eksaktong pinoprogram ang sagot — pinapakain mo ng data at natututo ang modelo ng pattern."

### Lesson 9.3 – Neural Networks & Deep Learning
- Perceptron, activation functions (ReLU, sigmoid)
- Multi-layer perceptron, backpropagation
- Convolutional Neural Networks (CNN) for images
- Recurrent Neural Networks (RNN), Transformers (concept)
- Tools: TensorFlow / PyTorch (basic example)
- **Taglish:** "Ang neural network ay ginagaya ang utak — interconnected neurons na nag-aadjust ng weights habang natututo."

### Lesson 9.4 – Ethics in AI & Future Trends
- Bias at fairness, explainability (XAI)
- AI safety, job displacement
- NLP, computer vision, autonomous systems
- Quantum computing (basic concept)
- **Taglish:** "Malaki ang power ng AI — kaya dapat responsable ang paggamit at may oversight."

### Lesson 9.5 – CS Capstone Project
- Pagsasama-sama ng lahat ng natutunan sa isang proyekto
- Ideas: Library management system (DB + UI + search algorithm), maze solver with visualization (algorithms + UI), simple operating system simulator, machine learning web app, network packet analyzer
- Requirement: documented, tested, at maayos na architecture
- Presentasyon at code review
- **Taglish closing note:** "Binabati kita! Na-survey mo na ang buong landscape ng Computer Science. Tandaan: patuloy lang sa pag-aaral, pagbuo, at pagba-bahagi ng kaalaman. The world needs Filipino computer scientists!"

---

## 📚 RECOMMENDED RESOURCES (Taglish Annotations)

| Resource | Description |
|----------|-------------|
| **CS50 (Harvard, YouTube)** | Libre, sobrang galing na intro to CS. English nga lang pero solid. |
| **Introduction to Algorithms (CLRS Book)** | Bible ng algorithms — reference, pero challenging basahin. |
| **Khan Academy – Computer Science** | May animations, maganda para sa algorithms at theory. |
| **MIT OpenCourseWare** | Libreng university lectures (6.006, 6.004, etc.). |
| **GeeksforGeeks & LeetCode** | Practice problems sa data structures at algorithms — pang-interview prep. |
| **Crash Course Computer Science (YouTube)** | High-level overview ng lahat ng CS topics, engaging. |
| **O’Reilly Online Learning** | May subscription pero andaming technical books at videos. |

---

## ✅ COURSE COMPLETION CHECKLIST

- [ ] Kaya nang magsulat ng programa gamit ang tamang data structures
- [ ] Marunong mag-analyze ng algorithm complexity at pumili ng tamang algorithm
- [ ] Naiintindihan ang basic architecture ng computer — CPU, memory, I/O
- [ ] Alam kung paano nagma-manage ang OS ng processes, memory, at files
- [ ] Kayang mag-disenyo ng relational database at magsulat ng SQL queries
- [ ] Nauunawaan ang layers ng computer networks at core protocols
- [ ] Alam ang software engineering processes, testing, at version control
- [ ] May kaalaman sa formal languages, automata, at limits ng computation
- [ ] May exposure sa AI/ML fundamentals at kaya nang gumawa ng simpleng model
- [ ] Nakatapos ng capstone project na nagpapakita ng multidisciplinary CS skills

---

> **Ang Computer Science ay hindi lang tungkol sa coding — ito ay paraan ng pag-iisip, pagso-solve ng problema, at paglikha ng solusyon na may impact. Sa bawat phase, lumalalim ang iyong pag-unawa. Huwag susuko; ang bawat error ay hakbang palapit sa mastery. Mabuhay ang Filipino computer scientist!** 🇵🇭🧠
// ============================================================
// SINGLE SOURCE OF TRUTH — All lessons in order
//
// Edit this file to add, remove, or reorder lessons.
// The sidebar, prev/next nav, and sequence tracker
// all derive from this list automatically.
//
// Each entry:
//   id     — unique prefix (used as the filename prefix and ID)
//   title  — display name in sidebar / nav
//   file   — filename only (no directory) — resolved by sidebar.js & lesson-nav.js
//   status — "completed" | "in-progress" | "pending"
// ============================================================
window.LESSONS = [
  // ===== Phase 0: Introduction to CS & Programming Basics =====
  { id: '0001', title: 'Ano ang Computer Science?',              file: '0001-ano-ang-computer-science.html',          status: 'in-progress' },
  { id: '0002', title: 'Computational Thinking',                 file: '0002-computational-thinking.html',             status: 'pending' },
  { id: '0003', title: 'Setup + Hello, World',                   file: '0003-setup-hello-world.html',                  status: 'pending' },
  { id: '0004', title: 'Variables, Data Types & Operators',      file: '0004-variables-data-types-operators.html',     status: 'pending' },
  { id: '0005', title: 'Control Flow: Conditionals & Loops',     file: '0005-control-flow-conditionals-loops.html',    status: 'pending' },
  { id: '0006', title: 'Functions & Modular Programming',        file: '0006-functions-modular-programming.html',      status: 'pending' },

  // ===== Phase 1: Data Structures =====
  { id: '0101', title: 'Intro to Data Structures & Big O',      file: '0101-intro-data-structures-big-o.html',       status: 'pending' },
  { id: '0102', title: 'Arrays & Lists',                         file: '0102-arrays-lists.html',                      status: 'pending' },
  { id: '0103', title: 'Linked Lists',                           file: '0103-linked-lists.html',                      status: 'pending' },
  { id: '0104', title: 'Stacks & Queues',                        file: '0104-stacks-queues.html',                     status: 'pending' },
  { id: '0105', title: 'Hash Tables',                            file: '0105-hash-tables.html',                       status: 'pending' },
  { id: '0106', title: 'Trees (Binary Trees & BST)',             file: '0106-trees-binary-trees-bst.html',            status: 'pending' },
  { id: '0107', title: 'Heaps & Priority Queues',                file: '0107-heaps-priority-queues.html',             status: 'pending' },
  { id: '0108', title: 'Graphs',                                 file: '0108-graphs.html',                            status: 'pending' },

  // ===== Phase 2: Algorithms Design & Analysis =====
  { id: '0201', title: 'Big O Notation & Asymptotic Analysis',   file: '0201-big-o-asymptotic-analysis.html',         status: 'pending' },
  { id: '0202', title: 'Searching Algorithms',                   file: '0202-searching-algorithms.html',              status: 'pending' },
  { id: '0203', title: 'Sorting Basics',                         file: '0203-sorting-basics.html',                    status: 'pending' },
  { id: '0204', title: 'Efficient Sorting',                      file: '0204-efficient-sorting.html',                 status: 'pending' },
  { id: '0205', title: 'Recursion & Backtracking',               file: '0205-recursion-backtracking.html',            status: 'pending' },
  { id: '0206', title: 'Divide & Conquer / DP',                  file: '0206-divide-conquer-dp.html',                 status: 'pending' },
  { id: '0207', title: 'Graph Algorithms',                       file: '0207-graph-algorithms.html',                  status: 'pending' },
  { id: '0208', title: 'Greedy Algorithms & Intractability',     file: '0208-greedy-algorithms-intractability.html',  status: 'pending' },

  // ===== Phase 3: Computer Architecture & Organization =====
  { id: '0301', title: 'Number Systems & Data Representation',   file: '0301-number-systems-data-representation.html', status: 'pending' },
  { id: '0302', title: 'Logic Gates & Boolean Algebra',          file: '0302-logic-gates-boolean-algebra.html',       status: 'pending' },
  { id: '0303', title: 'CPU Architecture',                       file: '0303-cpu-architecture.html',                  status: 'pending' },
  { id: '0304', title: 'Memory Hierarchy',                       file: '0304-memory-hierarchy.html',                  status: 'pending' },
  { id: '0305', title: 'I/O & Storage Systems',                  file: '0305-io-storage-systems.html',                status: 'pending' },
  { id: '0306', title: 'Assembly Language & Machine Code',       file: '0306-assembly-language-machine-code.html',    status: 'pending' },

  // ===== Phase 4: Operating Systems =====
  { id: '0401', title: 'Introduction to Operating Systems',      file: '0401-intro-operating-systems.html',           status: 'pending' },
  { id: '0402', title: 'Process Management',                     file: '0402-process-management.html',                status: 'pending' },
  { id: '0403', title: 'Threads & Concurrency',                  file: '0403-threads-concurrency.html',               status: 'pending' },
  { id: '0404', title: 'CPU Scheduling',                         file: '0404-cpu-scheduling.html',                    status: 'pending' },
  { id: '0405', title: 'Memory Management',                      file: '0405-memory-management.html',                 status: 'pending' },
  { id: '0406', title: 'File Systems',                           file: '0406-file-systems.html',                      status: 'pending' },
  { id: '0407', title: 'Security & Protection',                  file: '0407-security-protection.html',               status: 'pending' },

  // ===== Phase 5: Database Systems =====
  { id: '0501', title: 'Database Fundamentals & Relational Model', file: '0501-database-fundamentals-relational-model.html', status: 'pending' },
  { id: '0502', title: 'SQL (Structured Query Language)',        file: '0502-sql.html',                               status: 'pending' },
  { id: '0503', title: 'Database Design & Normalization',        file: '0503-database-design-normalization.html',     status: 'pending' },
  { id: '0504', title: 'Transaction Management & Concurrency',   file: '0504-transaction-management-concurrency.html', status: 'pending' },
  { id: '0505', title: 'NoSQL Databases',                        file: '0505-nosql-databases.html',                   status: 'pending' },
  { id: '0506', title: 'Advanced Topics in Databases',           file: '0506-advanced-topics-databases.html',         status: 'pending' },

  // ===== Phase 6: Computer Networks =====
  { id: '0601', title: 'Introduction to Networking',             file: '0601-intro-networking.html',                  status: 'pending' },
  { id: '0602', title: 'Application Layer',                      file: '0602-application-layer.html',                 status: 'pending' },
  { id: '0603', title: 'Transport Layer (TCP & UDP)',            file: '0603-transport-layer-tcp-udp.html',           status: 'pending' },
  { id: '0604', title: 'Network Layer (IP & Routing)',           file: '0604-network-layer-ip-routing.html',          status: 'pending' },
  { id: '0605', title: 'Link Layer & LANs',                      file: '0605-link-layer-lans.html',                   status: 'pending' },
  { id: '0606', title: 'Network Security',                       file: '0606-network-security.html',                  status: 'pending' },

  // ===== Phase 7: Software Engineering =====
  { id: '0701', title: 'SDLC',                                   file: '0701-sdlc.html',                              status: 'pending' },
  { id: '0702', title: 'Requirements Engineering',               file: '0702-requirements-engineering.html',           status: 'pending' },
  { id: '0703', title: 'System Design & Architecture',           file: '0703-system-design-architecture.html',        status: 'pending' },
  { id: '0704', title: 'Software Testing',                       file: '0704-software-testing.html',                  status: 'pending' },
  { id: '0705', title: 'Version Control & Collaboration',        file: '0705-version-control-collaboration.html',     status: 'pending' },
  { id: '0706', title: 'Maintenance & Refactoring',              file: '0706-maintenance-refactoring.html',           status: 'pending' },
  { id: '0707', title: 'Ethics & Professional Practice',         file: '0707-ethics-professional-practice.html',      status: 'pending' },

  // ===== Phase 8: Theory of Computation =====
  { id: '0801', title: 'Formal Languages & Automata',            file: '0801-formal-languages-automata.html',          status: 'pending' },
  { id: '0802', title: 'Context-Free Grammars & PDA',            file: '0802-context-free-grammars-pda.html',          status: 'pending' },
  { id: '0803', title: 'Turing Machines & Computability',        file: '0803-turing-machines-computability.html',      status: 'pending' },
  { id: '0804', title: 'Complexity Classes (P vs NP)',           file: '0804-complexity-classes-p-np.html',            status: 'pending' },
  { id: '0805', title: 'Introduction to Cryptography',           file: '0805-intro-cryptography.html',                 status: 'pending' },

  // ===== Phase 9: AI, Machine Learning & Capstone =====
  { id: '0901', title: 'Intro to Artificial Intelligence',       file: '0901-intro-artificial-intelligence.html',      status: 'pending' },
  { id: '0902', title: 'Machine Learning Fundamentals',          file: '0902-machine-learning-fundamentals.html',      status: 'pending' },
  { id: '0903', title: 'Neural Networks & Deep Learning',        file: '0903-neural-networks-deep-learning.html',      status: 'pending' },
  { id: '0904', title: 'Ethics in AI & Future Trends',           file: '0904-ethics-ai-future-trends.html',            status: 'pending' },
  { id: '0905', title: 'CS Capstone Project',                    file: '0905-cs-capstone-project.html',                status: 'pending' },
];

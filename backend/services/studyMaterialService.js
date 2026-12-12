/**
 * Study Material Service
 * Provides detailed theory and numerical examples for weak topics.
 * Called after exam submission to generate personalized remediation content.
 */

const studyMaterial = {
  DBMS: {
    Normalization: {
      theory: `## Normalization in DBMS

**Normalization** is the process of organizing data in a database to reduce redundancy and improve data integrity.

### Why Normalize?
- **Eliminate redundant data** — avoid storing the same data in multiple places
- **Ensure data dependencies make sense** — only store related data in a table
- **Prevent anomalies** — avoid insertion, update, and deletion anomalies

### Normal Forms

**1NF (First Normal Form)**
- All columns contain atomic (indivisible) values
- Each column contains values of a single type
- Each row is uniquely identifiable
- No repeating groups

**2NF (Second Normal Form)**
- Must be in 1NF
- No partial dependencies — every non-key attribute must depend on the ENTIRE primary key
- Only relevant when there's a composite primary key

**3NF (Third Normal Form)**
- Must be in 2NF  
- No transitive dependencies — non-key attributes must not depend on other non-key attributes
- Rule: Every non-key attribute must depend on "the key, the whole key, and nothing but the key"

**BCNF (Boyce-Codd Normal Form)**
- Must be in 3NF
- Every determinant must be a candidate key
- Stricter than 3NF — handles anomalies that 3NF misses

### Key Concepts
| Term | Definition |
|------|-----------|
| Functional Dependency | A→B means B is determined by A |
| Partial Dependency | Non-key attribute depends on PART of composite key |
| Transitive Dependency | A→B→C (C depends on A through B) |
| Candidate Key | Minimal set of attributes that uniquely identifies a row |
| Superkey | Any set of attributes that uniquely identifies a row |`,

      numericalExample: `### Worked Example: Normalization

**Problem:** Normalize the following table to 3NF.

| StudentID | StudentName | CourseID | CourseName | InstructorID | InstructorName |
|-----------|-------------|----------|------------|--------------|----------------|
| S1 | Alice | C1 | DBMS | I1 | Dr. Smith |
| S1 | Alice | C2 | OS | I2 | Dr. Jones |
| S2 | Bob | C1 | DBMS | I1 | Dr. Smith |

**Step 1: Identify FDs**
- StudentID → StudentName
- CourseID → CourseName, InstructorID
- InstructorID → InstructorName
- Primary Key: (StudentID, CourseID)

**Step 2: Check 1NF** ✅ All values are atomic.

**Step 3: Check 2NF**
- StudentName depends only on StudentID (partial dependency) ❌
- CourseName depends only on CourseID (partial dependency) ❌

**Decompose to 2NF:**
- Student(StudentID, StudentName)
- Course(CourseID, CourseName, InstructorID, InstructorName)
- Enrollment(StudentID, CourseID)

**Step 4: Check 3NF**
- In Course table: InstructorID → InstructorName (transitive dependency through CourseID) ❌

**Decompose to 3NF:**
- Student(**StudentID**, StudentName)
- Course(**CourseID**, CourseName, InstructorID)
- Instructor(**InstructorID**, InstructorName)
- Enrollment(**StudentID**, **CourseID**)

✅ Now all tables are in 3NF!`
    },

    "SQL Queries": {
      theory: `## SQL (Structured Query Language)

SQL is the standard language for interacting with relational databases.

### Core SQL Commands

**DDL (Data Definition Language)**
\`\`\`sql
CREATE TABLE Students (
    id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    age INT CHECK (age >= 18)
);
ALTER TABLE Students ADD email VARCHAR(255);
DROP TABLE Students;
\`\`\`

**DML (Data Manipulation Language)**
\`\`\`sql
INSERT INTO Students VALUES (1, 'Alice', 20);
UPDATE Students SET age = 21 WHERE id = 1;
DELETE FROM Students WHERE id = 1;
\`\`\`

**DQL (Data Query Language)**
\`\`\`sql
SELECT name, age FROM Students WHERE age > 18 ORDER BY name;
\`\`\`

### Important Concepts

**JOINs:**
- INNER JOIN: Returns only matching rows from both tables
- LEFT JOIN: All rows from left + matching from right (NULLs if no match)
- RIGHT JOIN: All rows from right + matching from left
- FULL OUTER JOIN: All rows from both tables

**Aggregate Functions:**
- COUNT(), SUM(), AVG(), MIN(), MAX()
- Used with GROUP BY to aggregate per group
- HAVING filters groups (unlike WHERE which filters rows)

**Subqueries:**
- Nested SELECT within another query
- Can be in WHERE, FROM, or SELECT clause
- Correlated subqueries reference the outer query`,

      numericalExample: `### Worked Example: SQL Queries

**Given Tables:**
\`\`\`
Employee(EmpID, Name, DeptID, Salary)
Department(DeptID, DeptName, Location)
\`\`\`

**Q1: Find employees earning more than the average salary**
\`\`\`sql
SELECT Name, Salary
FROM Employee
WHERE Salary > (SELECT AVG(Salary) FROM Employee);
\`\`\`

**Q2: Find department names with more than 3 employees**
\`\`\`sql
SELECT d.DeptName, COUNT(*) as EmpCount
FROM Employee e
JOIN Department d ON e.DeptID = d.DeptID
GROUP BY d.DeptName
HAVING COUNT(*) > 3;
\`\`\`

**Q3: Find the second highest salary**
\`\`\`sql
SELECT MAX(Salary) as SecondHighest
FROM Employee
WHERE Salary < (SELECT MAX(Salary) FROM Employee);
\`\`\`

**Q4: Find employees who earn the highest salary in their department**
\`\`\`sql
SELECT e.Name, e.Salary, d.DeptName
FROM Employee e
JOIN Department d ON e.DeptID = d.DeptID
WHERE e.Salary = (
    SELECT MAX(Salary) FROM Employee e2
    WHERE e2.DeptID = e.DeptID
);
\`\`\``
    },

    "ER Model": {
      theory: `## Entity-Relationship (ER) Model

The ER model is a conceptual tool for designing databases before implementation.

### Core Components

**Entity**: A real-world object (e.g., Student, Course)
- **Strong Entity**: Can be uniquely identified by its own attributes
- **Weak Entity**: Depends on another entity for identification

**Attribute**: Property of an entity
- **Simple**: Cannot be divided (e.g., Age)
- **Composite**: Can be divided (e.g., FullName → FirstName, LastName)
- **Derived**: Computed from other attributes (e.g., Age from DOB)
- **Multivalued**: Can have multiple values (e.g., PhoneNumbers)

**Relationship**: Association between entities
- **One-to-One (1:1)**: One entity relates to exactly one other
- **One-to-Many (1:N)**: One entity relates to many others
- **Many-to-Many (M:N)**: Many entities relate to many others

### Participation
- **Total**: Every entity MUST participate (double line)
- **Partial**: Some entities MAY not participate (single line)`,

      numericalExample: `### Worked Example: ER to Relational Schema Conversion

**ER Diagram Description:**
- Entity: Student (RollNo, Name, DOB)
- Entity: Course (CourseID, Title, Credits)
- Relationship: Enrolls (M:N) with attribute Grade
- Entity: Department (DeptID, DeptName) 
- Relationship: Belongs_To (Student to Department, M:1)

**Conversion Rules:**
1. Each strong entity → a table
2. Each M:N relationship → a separate table
3. Each 1:N relationship → add FK to the 'many' side

**Result:**

\`\`\`sql
Student(RollNo PK, Name, DOB, DeptID FK)
Course(CourseID PK, Title, Credits)
Department(DeptID PK, DeptName)
Enrollment(RollNo FK, CourseID FK, Grade)
-- Composite PK: (RollNo, CourseID)
\`\`\``
    },

    Transactions: {
      theory: `## Transactions in DBMS

A **transaction** is a logical unit of work that either completes entirely or not at all.

### ACID Properties
- **Atomicity**: All operations succeed, or none do (all-or-nothing)
- **Consistency**: Database moves from one valid state to another
- **Isolation**: Concurrent transactions don't interfere with each other
- **Durability**: Committed changes survive system failures

### Transaction States
New → Active → Partially Committed → Committed
                    ↓
                  Failed → Aborted

### Concurrency Control
- **Lock-based**: Shared locks (read) and Exclusive locks (write)
- **Two-Phase Locking (2PL)**: Growing phase (acquire locks) + Shrinking phase (release locks)
- **Timestamp-based**: Each transaction gets a unique timestamp; conflicts resolved by timestamps`,

      numericalExample: `### Worked Example: Conflict Serializability

**Given Schedule S:**
T1: R(A), W(A), R(B), W(B)
T2: R(A), W(A), R(B), W(B)

Schedule: R1(A), R2(A), W1(A), W2(A), R1(B), R2(B), W1(B), W2(B)

**Build Precedence Graph:**
1. R1(A) before W2(A) → T1 → T2
2. R2(A) before W1(A) → T2 → T1 (CONFLICT!)
3. This creates cycle: T1 ↔ T2

**Conclusion:** NOT conflict-serializable ❌

**Why?** A cycle in the precedence graph means no serial schedule is equivalent to this one.`
    },

    Indexing: {
      theory: `## Indexing in DBMS

An **index** is a data structure that speeds up data retrieval at the cost of extra storage and slower writes.

### Types of Indexes

**B-Tree Index**
- Balanced tree structure
- Supports equality AND range queries
- Default index type in most RDBMS
- O(log n) search time

**Hash Index**
- Uses hash function to map keys to buckets
- O(1) for exact-match lookups
- Does NOT support range queries
- Used in: hash joins, in-memory databases

**B+ Tree Index**
- All data stored in leaf nodes (linked list)
- Internal nodes only store keys for navigation
- Most commonly used in practice
- Excellent for range scans`,

      numericalExample: `### Worked Example: B+ Tree Indexing

**Problem:** A file has 10,000 records. Each disk block holds 10 records. A B+ tree index of order 50 is built on the primary key.

**Step 1:** Data blocks = 10,000 / 10 = 1,000 blocks

**Step 2:** B+ tree structure (order p = 50)
- Each internal node: up to 50 pointers, 49 keys
- Each leaf node: up to 49 data pointers + 1 next pointer

**Step 3:** Number of leaf nodes = ⌈10,000 / 49⌉ = 205

**Step 4:** Level calculation
- Level 3 (leaves): 205 nodes
- Level 2: ⌈205 / 50⌉ = 5 nodes
- Level 1 (root): 1 node

**Result:** 3 levels → Maximum 3 block accesses to find any record!
(Compare: without index → up to 1,000 block accesses)`
    },
  },

  "Data Structures": {
    Arrays: {
      theory: `## Arrays

An **array** is a linear data structure storing elements of the same type in contiguous memory locations.

### Key Properties
- **Fixed size** (in static arrays)
- **O(1) random access** by index
- **Contiguous memory allocation**
- **Cache-friendly** due to spatial locality

### Time Complexities
| Operation | Time |
|-----------|------|
| Access by index | O(1) |
| Search (unsorted) | O(n) |
| Search (sorted) | O(log n) — binary search |
| Insert at end | O(1) amortized |
| Insert at beginning | O(n) |
| Delete at end | O(1) |
| Delete at beginning | O(n) |

### Types
- **1D Array**: Linear list of elements
- **2D Array**: Matrix/grid (array of arrays)
- **Dynamic Array**: Automatically resizes (e.g., ArrayList, vector)`,

      numericalExample: `### Worked Example: Binary Search

**Problem:** Find element 23 in sorted array [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]

**Step 1:** left=0, right=9, mid=(0+9)/2=4
arr[4] = 16 < 23 → search right half → left=5

**Step 2:** left=5, right=9, mid=(5+9)/2=7
arr[7] = 56 > 23 → search left half → right=6

**Step 3:** left=5, right=6, mid=(5+6)/2=5
arr[5] = 23 = target ✅ Found at index 5!

**Comparisons needed:** 3 (vs 6 for linear search)
**Time Complexity:** O(log₂ 10) ≈ 3.32`
    },

    "Linked Lists": {
      theory: `## Linked Lists

A **linked list** is a linear data structure where elements (nodes) are stored in non-contiguous memory locations, connected via pointers.

### Types
1. **Singly Linked List**: Each node → next node
2. **Doubly Linked List**: Each node → next AND previous
3. **Circular Linked List**: Last node → first node

### Singly Linked List Node
\`\`\`
class Node {
    int data;
    Node next;
}
\`\`\`

### Time Complexities
| Operation | Time |
|-----------|------|
| Access by index | O(n) |
| Insert at beginning | O(1) |
| Insert at end | O(n) or O(1) with tail pointer |
| Delete at beginning | O(1) |
| Search | O(n) |

### Advantages over Arrays
- Dynamic size
- Efficient insertion/deletion at known positions
- No wasted memory from unused slots`,

      numericalExample: `### Worked Example: Reversing a Linked List

**Problem:** Reverse: 1 → 2 → 3 → 4 → NULL

**Algorithm (Iterative):**
\`\`\`
prev = NULL, curr = head (1)

Iteration 1: next=2, 1→NULL, prev=1, curr=2
Iteration 2: next=3, 2→1, prev=2, curr=3
Iteration 3: next=4, 3→2, prev=3, curr=4
Iteration 4: next=NULL, 4→3, prev=4, curr=NULL

head = prev = 4
\`\`\`

**Result:** 4 → 3 → 2 → 1 → NULL ✅
**Time:** O(n), **Space:** O(1)`
    },

    "Stacks and Queues": {
      theory: `## Stacks and Queues

### Stack (LIFO — Last In, First Out)
Think of a stack of plates — you add and remove from the top.

**Operations:**
- push(x): Add element to top — O(1)
- pop(): Remove top element — O(1)
- peek()/top(): View top element — O(1)
- isEmpty(): Check if empty — O(1)

**Applications:**
- Function call stack (recursion)
- Expression evaluation and parsing
- Undo/Redo operations
- Browser back button

### Queue (FIFO — First In, First Out)
Think of a line at a ticket counter.

**Operations:**
- enqueue(x): Add to rear — O(1)
- dequeue(): Remove from front — O(1)
- front(): View front element — O(1)
- isEmpty(): Check if empty — O(1)

**Types:**
- Simple Queue
- Circular Queue: Rear wraps around to front
- Priority Queue: Elements served by priority
- Deque: Insert/delete at both ends`,

      numericalExample: `### Worked Example: Postfix Evaluation

**Problem:** Evaluate 2 3 + 4 * 5 - using a stack

| Token | Action | Stack |
|-------|--------|-------|
| 2 | push | [2] |
| 3 | push | [2, 3] |
| + | pop 3,2 → push 5 | [5] |
| 4 | push | [5, 4] |
| * | pop 4,5 → push 20 | [20] |
| 5 | push | [20, 5] |
| - | pop 5,20 → push 15 | [15] |

**Result:** 15 ✅

**Equivalent Infix:** ((2 + 3) * 4) - 5 = (5 * 4) - 5 = 20 - 5 = 15`
    },

    Trees: {
      theory: `## Trees

A **tree** is a non-linear hierarchical data structure consisting of nodes connected by edges.

### Terminology
- **Root**: Top node (no parent)
- **Leaf**: Node with no children
- **Height**: Length of longest path from root to leaf
- **Depth**: Length of path from root to a node
- **Degree**: Number of children of a node

### Binary Search Tree (BST)
For every node: left child < node < right child

**Operations:**
| Operation | Average | Worst (Skewed) |
|-----------|---------|----------------|
| Search | O(log n) | O(n) |
| Insert | O(log n) | O(n) |
| Delete | O(log n) | O(n) |

### Traversals (DFS)
- **Inorder** (Left, Root, Right): Gives sorted order in BST
- **Preorder** (Root, Left, Right): Used for tree copying
- **Postorder** (Left, Right, Root): Used for tree deletion

### BFS Traversal
- **Level Order**: Visit nodes level by level using a queue`,

      numericalExample: `### Worked Example: BST Operations

**Problem:** Insert 50, 30, 70, 20, 40, 60, 80 into an empty BST

\`\`\`
        50
       /  \\
      30    70
     / \\   / \\
    20  40 60  80
\`\`\`

**Inorder Traversal:** 20, 30, 40, 50, 60, 70, 80 ✅ (Sorted!)

**Delete 30 (node with two children):**
1. Find inorder successor of 30 → 40
2. Replace 30 with 40
3. Delete original 40 node

\`\`\`
        50
       /  \\
      40    70
     /    / \\
    20   60  80
\`\`\``
    },

    Sorting: {
      theory: `## Sorting Algorithms

### Comparison of Sorting Algorithms

| Algorithm | Best | Average | Worst | Space | Stable |
|-----------|------|---------|-------|-------|--------|
| Bubble Sort | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Selection Sort | O(n²) | O(n²) | O(n²) | O(1) | No |
| Insertion Sort | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes |
| Quick Sort | O(n log n) | O(n log n) | O(n²) | O(log n) | No |
| Heap Sort | O(n log n) | O(n log n) | O(n log n) | O(1) | No |

### When to Use What?
- **Small data / nearly sorted**: Insertion Sort
- **Guaranteed O(n log n)**: Merge Sort
- **Best average performance**: Quick Sort
- **Limited memory**: Heap Sort or Quick Sort
- **Stability required**: Merge Sort or Insertion Sort`,

      numericalExample: `### Worked Example: Quick Sort

**Problem:** Sort [10, 80, 30, 90, 40, 50, 70] using Quick Sort

**Step 1:** Pivot = 70 (last element)
Partition: elements ≤ 70 go left, > 70 go right
[10, 30, 40, 50] **70** [80, 90]

**Step 2:** Left subarray [10, 30, 40, 50], Pivot = 50
[10, 30, 40] **50** []

**Step 3:** [10, 30, 40], Pivot = 40
[10, 30] **40** []

**Step 4:** [10, 30], Pivot = 30
[10] **30** []

**Sorted:** [10, 30, 40, 50, 70, 80, 90] ✅

**Partitions made:** 4 (Total comparisons ≈ n log n)`
    },
  },

  "Operating Systems": {
    "Process Management": {
      theory: `## Process Management

A **process** is a program in execution with its own memory space.

### Process States
- **New**: Process is being created
- **Ready**: Waiting for CPU assignment
- **Running**: Instructions being executed
- **Waiting**: Waiting for I/O or event
- **Terminated**: Finished execution

### CPU Scheduling Algorithms
1. **FCFS** (First Come First Served): Non-preemptive, simple but convoy effect
2. **SJF** (Shortest Job First): Optimal avg waiting time, starvation possible
3. **Round Robin**: Preemptive, fair, uses time quantum
4. **Priority Scheduling**: Based on priority values, may cause starvation

### Process vs Thread
| Feature | Process | Thread |
|---------|---------|--------|
| Memory | Own space | Shared with process |
| Creation | Expensive | Lightweight |
| Communication | IPC needed | Direct shared memory |
| Switching | Slow (context switch) | Fast |`,

      numericalExample: `### Worked Example: SJF Scheduling

**Processes:** P1(BT=6), P2(BT=8), P3(BT=7), P4(BT=3)

**SJF Order (Non-preemptive):** P4 → P1 → P3 → P2

| Process | BT | Arrival | Start | Finish | Waiting | Turnaround |
|---------|----|---------|-------|--------|---------|------------|
| P4 | 3 | 0 | 0 | 3 | 0 | 3 |
| P1 | 6 | 0 | 3 | 9 | 3 | 9 |
| P3 | 7 | 0 | 9 | 16 | 9 | 16 |
| P2 | 8 | 0 | 16 | 24 | 16 | 24 |

**Avg Waiting Time** = (0+3+9+16)/4 = **7.0**
**Avg Turnaround Time** = (3+9+16+24)/4 = **13.0**`
    },

    "Memory Management": {
      theory: `## Memory Management

### Virtual Memory
Allows execution of processes not entirely in physical memory by using disk as extension.

### Paging
- Physical memory → fixed-size **frames**
- Logical memory → same-size **pages**
- Page table maps pages to frames
- No external fragmentation
- May have internal fragmentation

### Segmentation
- Divides memory into **logical segments** (code, data, stack)
- Variable-size segments
- May cause external fragmentation

### Page Replacement Algorithms
1. **FIFO**: Replace oldest page (Belady's anomaly possible)
2. **LRU** (Least Recently Used): Replace least recently accessed page
3. **Optimal**: Replace page not used for longest future time (theoretical best)`,

      numericalExample: `### Worked Example: FIFO Page Replacement

**Reference string:** 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2
**Frames:** 3

| Ref | Frame 1 | Frame 2 | Frame 3 | Fault? |
|-----|---------|---------|---------|--------|
| 7 | 7 | - | - | ✅ |
| 0 | 7 | 0 | - | ✅ |
| 1 | 7 | 0 | 1 | ✅ |
| 2 | 2 | 0 | 1 | ✅ (evict 7) |
| 0 | 2 | 0 | 1 | ❌ (hit) |
| 3 | 2 | 3 | 1 | ✅ (evict 0) |
| 0 | 2 | 3 | 0 | ✅ (evict 1) |
| 4 | 4 | 3 | 0 | ✅ (evict 2) |
| 2 | 4 | 2 | 0 | ✅ (evict 3) |
| 3 | 4 | 2 | 3 | ✅ (evict 0) |
| 0 | 0 | 2 | 3 | ✅ (evict 4) |
| 3 | 0 | 2 | 3 | ❌ (hit) |
| 2 | 0 | 2 | 3 | ❌ (hit) |

**Total Page Faults:** 10`
    },

    Deadlocks: {
      theory: `## Deadlocks

A **deadlock** occurs when two or more processes are blocked forever, each waiting for the other.

### Four Necessary Conditions (ALL must hold)
1. **Mutual Exclusion**: Resource can't be shared
2. **Hold and Wait**: Process holds resource while waiting for another
3. **No Preemption**: Resource can't be forcibly taken
4. **Circular Wait**: Circular chain of processes waiting

### Handling Strategies
1. **Prevention**: Eliminate one of the four conditions
2. **Avoidance**: Use algorithms (Banker's Algorithm) to avoid unsafe states
3. **Detection**: Detect deadlocks using wait-for graphs, then recover
4. **Ignorance**: Ostrich algorithm (used by most OS in practice)

### Banker's Algorithm
- Checks if allocating resources leads to a safe state
- Safe state = there exists at least one sequence where all processes can complete`,

      numericalExample: `### Worked Example: Banker's Algorithm

**Given:** 5 processes (P0-P4), 3 resource types (A=10, B=5, C=7)

| Process | Allocation | Max | Need (Max-Alloc) |
|---------|-----------|-----|-------------------|
| P0 | 0,1,0 | 7,5,3 | 7,4,3 |
| P1 | 2,0,0 | 3,2,2 | 1,2,2 |
| P2 | 3,0,2 | 9,0,2 | 6,0,0 |
| P3 | 2,1,1 | 2,2,2 | 0,1,1 |
| P4 | 0,0,2 | 4,3,3 | 4,3,1 |

**Available:** [3,3,2]

**Finding Safe Sequence:**
1. P1: Need[1,2,2] ≤ [3,3,2] ✅ → Available = [5,3,2]
2. P3: Need[0,1,1] ≤ [5,3,2] ✅ → Available = [7,4,3]
3. P0: Need[7,4,3] ≤ [7,4,3] ✅ → Available = [7,5,3]
4. P2: Need[6,0,0] ≤ [7,5,3] ✅ → Available = [10,5,5]
5. P4: Need[4,3,1] ≤ [10,5,5] ✅ → Available = [10,5,7]

**Safe Sequence:** P1 → P3 → P0 → P2 → P4 ✅`
    },
  },

  "Computer Networks": {
    "OSI Model": {
      theory: `## OSI Model

The **OSI (Open Systems Interconnection)** model has 7 layers:

| Layer | Name | Function | Protocol Examples |
|-------|------|----------|-------------------|
| 7 | Application | User interface, network services | HTTP, FTP, SMTP, DNS |
| 6 | Presentation | Data formatting, encryption | SSL/TLS, JPEG, ASCII |
| 5 | Session | Session management | NetBIOS, RPC |
| 4 | Transport | End-to-end delivery, flow control | TCP, UDP |
| 3 | Network | Routing, logical addressing | IP, ICMP, OSPF |
| 2 | Data Link | Framing, MAC addressing | Ethernet, Wi-Fi |
| 1 | Physical | Bit transmission | Cables, hubs |

### TCP vs UDP
| Feature | TCP | UDP |
|---------|-----|-----|
| Connection | Connection-oriented | Connectionless |
| Reliability | Guaranteed delivery | Best-effort |
| Ordering | Ordered | No ordering |
| Speed | Slower | Faster |
| Use cases | HTTP, email, file transfer | DNS, video streaming, gaming |`,

      numericalExample: `### Worked Example: TCP 3-Way Handshake

**Establishing a connection between Client and Server:**

\`\`\`
Client                    Server
  |                         |
  |--- SYN (seq=100) ------>|  Step 1: Client sends SYN
  |                         |
  |<-- SYN-ACK ------------|  Step 2: Server sends SYN-ACK
  |   (seq=300, ack=101)    |
  |                         |
  |--- ACK (ack=301) ------>|  Step 3: Client sends ACK
  |                         |
  |    CONNECTION ESTABLISHED|
\`\`\`

**Key Points:**
- SYN: Synchronize sequence numbers
- ACK: Acknowledge received data
- Each side chooses initial sequence number
- After 3-way handshake, data transfer begins`
    },

    "IP Addressing": {
      theory: `## IP Addressing

### IPv4
- 32-bit address written as 4 octets (e.g., 192.168.1.1)
- Total addresses: 2³² = ~4.3 billion

### Subnetting
- CIDR notation: /n means n bits for network
- Host bits = 32 - n
- Usable hosts = 2^(host bits) - 2

### Private IP Ranges
| Class | Range | CIDR |
|-------|-------|------|
| A | 10.0.0.0 – 10.255.255.255 | 10.0.0.0/8 |
| B | 172.16.0.0 – 172.31.255.255 | 172.16.0.0/12 |
| C | 192.168.0.0 – 192.168.255.255 | 192.168.0.0/16 |`,

      numericalExample: `### Worked Example: Subnetting

**Problem:** Subnet 192.168.10.0/24 into 4 equal subnets.

**Step 1:** Need 4 subnets → borrow 2 bits (2² = 4)
New prefix: /24 + 2 = /26

**Step 2:** Each subnet has 2⁶ = 64 addresses (62 usable)

| Subnet | Network Address | First Usable | Last Usable | Broadcast |
|--------|----------------|--------------|-------------|-----------|
| 1 | 192.168.10.0/26 | 192.168.10.1 | 192.168.10.62 | 192.168.10.63 |
| 2 | 192.168.10.64/26 | 192.168.10.65 | 192.168.10.126 | 192.168.10.127 |
| 3 | 192.168.10.128/26 | 192.168.10.129 | 192.168.10.190 | 192.168.10.191 |
| 4 | 192.168.10.192/26 | 192.168.10.193 | 192.168.10.254 | 192.168.10.255 |

**Subnet Mask:** 255.255.255.192`
    },
  },
};

/**
 * Get study material for an array of weak topics
 * @param {string} subject - The exam subject
 * @param {string[]} weakTopics - Array of weak topic names
 * @returns {Array<{topic, theory, numericalExample}>}
 */
function getStudyMaterial(subject, weakTopics) {
  const subjectMaterial = studyMaterial[subject] || {};
  const materials = [];

  for (const topic of weakTopics) {
    const topicMaterial = subjectMaterial[topic];
    if (topicMaterial) {
      materials.push({
        topic,
        theory: topicMaterial.theory,
        numericalExample: topicMaterial.numericalExample || ''
      });
    } else {
      // Fallback generic content
      materials.push({
        topic,
        theory: `## ${topic}\n\nThis topic is part of **${subject}**. Focus on understanding the core concepts, definitions, and applications. Review your class notes and textbook chapters on this topic.\n\n### Key Areas to Study\n- Core definitions and terminology\n- Underlying principles and theorems\n- Practical applications and problem-solving techniques\n- Common interview and exam questions`,
        numericalExample: `### Practice Problems for ${topic}\n\nWork through the following types of problems:\n1. Definition-based questions (What, Why, When)\n2. Comparison questions (Compare X vs Y)\n3. Application problems (Apply concept to solve)\n4. Analysis questions (Given a scenario, analyze and explain)\n\nRefer to your textbook's exercise section for this topic.`
      });
    }
  }

  return materials;
}

module.exports = { getStudyMaterial, studyMaterial };

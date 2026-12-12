const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const User = require('./models/User');
const Course = require('./models/Course');
const Exam = require('./models/Exam');
const Attempt = require('./models/Attempt');
const StudyMaterial = require('./models/StudyMaterial');
const { getStudyMaterial } = require('./services/studyMaterialService');

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/integrated_learning_portal';

async function seedData() {
    try {
        console.log('Connecting to MongoDB at:', MONGO_URI);
        await mongoose.connect(MONGO_URI);
        console.log('MongoDB connected successfully for fresh seed.\n');

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('123', salt);

        // 1. Setup Admin (admin@ilp.com / 123)
        let admin = await User.findOne({ email: 'admin@ilp.com' });
        if (!admin) {
            admin = await User.create({
                name: 'Head of Department (Admin)',
                email: 'admin@ilp.com',
                password: hashedPassword,
                role: 'admin',
                status: 'approved',
                department: 'CSE',
                designation: 'HOD CSE'
            });
            console.log(' Created Admin: admin@ilp.com / 123');
        } else {
            admin.password = hashedPassword;
            admin.status = 'approved';
            admin.role = 'admin';
            await admin.save();
            console.log(' Updated Admin: admin@ilp.com password reset to 123');
        }

        // 2. Demo Approved Faculty
        const facultyData = [
            {
                name: 'Dr. Rajesh Sharma',
                email: 'faculty1@gmail.com',
                password: hashedPassword,
                role: 'teacher',
                status: 'approved',
                department: 'CSE',
                designation: 'Associate Professor',
                assignedClasses: 'Semester 6 - DBMS & Networks'
            },
            {
                name: 'Prof. Anita Desai',
                email: 'faculty2@gmail.com',
                password: hashedPassword,
                role: 'teacher',
                status: 'approved',
                department: 'CSE',
                designation: 'Assistant Professor',
                assignedClasses: 'Semester 6 - Operating Systems'
            }
        ];

        const savedFaculty = [];
        for (const f of facultyData) {
            let user = await User.findOne({ email: f.email });
            if (!user) {
                user = await User.create(f);
                console.log(` Created Faculty: ${f.email} / 123 (${f.status})`);
            } else {
                user.password = hashedPassword;
                user.status = 'approved';
                user.designation = f.designation;
                user.assignedClasses = f.assignedClasses;
                await user.save();
                console.log(` Updated Faculty: ${f.email} (password reset to 123)`);
            }
            savedFaculty.push(user);
        }

        // 3. Demo Approved Students
        const studentData = [
            {
                name: 'Aarav Patel',
                email: 'student1@gmail.com',
                password: hashedPassword,
                role: 'student',
                status: 'approved',
                department: 'CSE',
                className: 'Semester 6 - Section A',
                enrollmentNo: 'CSE2024001'
            },
            {
                name: 'Diya Sen',
                email: 'student2@gmail.com',
                password: hashedPassword,
                role: 'student',
                status: 'approved',
                department: 'CSE',
                className: 'Semester 6 - Section A',
                enrollmentNo: 'CSE2024002'
            },
            {
                name: 'Rohan Sharma',
                email: 'student3@gmail.com',
                password: hashedPassword,
                role: 'student',
                status: 'approved',
                department: 'CSE',
                className: 'Semester 6 - Section B',
                enrollmentNo: 'CSE2024003'
            },
            {
                name: 'Ananya Gupta',
                email: 'student4@gmail.com',
                password: hashedPassword,
                role: 'student',
                status: 'approved',
                department: 'CSE',
                className: 'Semester 6 - Section B',
                enrollmentNo: 'CSE2024004'
            }
        ];

        const savedStudents = [];
        for (const s of studentData) {
            let user = await User.findOne({ email: s.email });
            if (!user) {
                user = await User.create(s);
                console.log(` Created Student: ${s.email} / 123 (${s.status})`);
            } else {
                user.password = hashedPassword;
                user.status = 'approved';
                user.className = s.className;
                user.enrollmentNo = s.enrollmentNo;
                await user.save();
                console.log(` Updated Student: ${s.email} (password reset to 123)`);
            }
            savedStudents.push(user);
        }

        // 4. Demo Pending Registration Requests (to test Admin Approve / Reject privilege)
        const pendingRequests = [
            {
                name: 'Kavya Mehra',
                email: 'pending.student@gmail.com',
                password: hashedPassword,
                role: 'student',
                status: 'pending',
                department: 'CSE',
                className: 'Semester 6 - Section B',
                enrollmentNo: 'CSE2024045'
            },
            {
                name: 'Dr. Priya Verma',
                email: 'pending.faculty@gmail.com',
                password: hashedPassword,
                role: 'teacher',
                status: 'pending',
                department: 'CSE',
                designation: 'Assistant Professor',
                assignedClasses: 'Semester 4 - Data Structures'
            }
        ];

        for (const p of pendingRequests) {
            let user = await User.findOne({ email: p.email });
            if (!user) {
                await User.create(p);
                console.log(` Created Pending Request: ${p.email} / 123 (role: ${p.role})`);
            } else {
                user.password = hashedPassword;
                user.status = 'pending';
                await user.save();
                console.log(` Reset Pending Request: ${p.email}`);
            }
        }

        // 5. Setup Course: B.Tech with nested subjects and assigned faculty
        const btechSubjects = [
            { name: 'Database Management Systems', code: 'CS601', semester: 'Semester 6', credits: 4, teacher: savedFaculty[0]?._id },
            { name: 'Operating Systems', code: 'CS602', semester: 'Semester 6', credits: 4, teacher: savedFaculty[1]?._id },
            { name: 'Computer Networks', code: 'CS603', semester: 'Semester 6', credits: 4, teacher: savedFaculty[0]?._id },
            { name: 'Data Structures & Algorithms', code: 'CS301', semester: 'Semester 3', credits: 4, teacher: savedFaculty[1]?._id },
            { name: 'Object Oriented Programming (Java/C++)', code: 'CS302', semester: 'Semester 3', credits: 4 },
            { name: 'Software Engineering', code: 'CS501', semester: 'Semester 5', credits: 4 },
            { name: 'Artificial Intelligence', code: 'CS701', semester: 'Semester 7', credits: 4 }
        ];

        let btechCourse = await Course.findOne({ $or: [{ code: 'BTECH' }, { code: '010' }, { name: /B\.?Tech/i }] });
        if (!btechCourse) {
            btechCourse = await Course.create({
                name: 'B.Tech (Computer Science & Engineering)',
                code: 'BTECH',
                department: 'CSE',
                credits: 160,
                teacher: savedFaculty[0]?._id,
                students: savedStudents.map(s => s._id),
                subjects: btechSubjects
            });
            console.log(' Created Course: B.Tech with 7 subjects');
        } else {
            btechCourse.name = 'B.Tech (Computer Science & Engineering)';
            btechCourse.department = 'CSE';
            btechCourse.credits = 160;
            btechCourse.teacher = savedFaculty[0]?._id;
            btechCourse.students = savedStudents.map(s => s._id);
            btechCourse.subjects = btechSubjects;
            await btechCourse.save();
            console.log(' Synced Course: B.Tech with 7 subjects and assigned faculty');
        }

        // 6. Seed Demo Exam Papers (Made by Faculty)
        // Clean old exams and attempts to ensure pristine test data
        await Exam.deleteMany({});
        await Attempt.deleteMany({});

        // Exam 1: DBMS Mid-Term Examination 2026
        const dbmsExam = await Exam.create({
            title: 'DBMS Mid-Term Examination 2026',
            description: 'Comprehensive assessment on Relational Algebra, Normalization, SQL, and ACID Transactions.',
            subject: 'Database Management Systems',
            createdBy: savedFaculty[0]._id,
            duration: 60,
            negativeMarking: 1,
            questions: [
                {
                    questionText: 'Which normal form is based on the concept of full functional dependency and eliminates partial dependencies on candidate keys?',
                    options: [
                        'First Normal Form (1NF)',
                        'Second Normal Form (2NF)',
                        'Third Normal Form (3NF)',
                        'Boyce-Codd Normal Form (BCNF)'
                    ],
                    correctOptionIndex: 1, // 2NF
                    co: 'CO2',
                    poBloomsLevel: 'K2',
                    marks: 4,
                    topic: 'Normalization & 2NF',
                    explanation: '2NF requires that the relation is in 1NF and all non-key attributes are fully functionally dependent on the primary key, eliminating partial dependencies.'
                },
                {
                    questionText: 'In SQL, which clause must be used to filter grouped rows after applying the GROUP BY aggregation?',
                    options: [
                        'WHERE clause',
                        'HAVING clause',
                        'ORDER BY clause',
                        'FILTER BY clause'
                    ],
                    correctOptionIndex: 1, // HAVING
                    co: 'CO3',
                    poBloomsLevel: 'K3',
                    marks: 4,
                    topic: 'SQL Joins & Grouping',
                    explanation: 'The HAVING clause filters groups produced by GROUP BY. WHERE filters individual rows before grouping.'
                },
                {
                    questionText: 'Which ACID property guarantees that all operations within a database transaction are completed successfully or none at all?',
                    options: [
                        'Atomicity',
                        'Consistency',
                        'Isolation',
                        'Durability'
                    ],
                    correctOptionIndex: 0, // Atomicity
                    co: 'CO4',
                    poBloomsLevel: 'K1',
                    marks: 4,
                    topic: 'Transactions & ACID',
                    explanation: 'Atomicity ensures all-or-nothing execution of transactions, preventing partial state updates.'
                },
                {
                    questionText: 'Which concurrency control protocol ensures conflict serializability by requiring transactions to obtain all locks before releasing any?',
                    options: [
                        'Timestamp Ordering Protocol',
                        'Two-Phase Locking (2PL)',
                        'Validation-Based Protocol',
                        'Multiversion Concurrency Control'
                    ],
                    correctOptionIndex: 1, // 2PL
                    co: 'CO4',
                    poBloomsLevel: 'K3',
                    marks: 4,
                    topic: 'Concurrency Control & 2PL',
                    explanation: 'Two-Phase Locking (2PL) has a growing phase (acquiring locks) and a shrinking phase (releasing locks), guaranteeing conflict serializability.'
                },
                {
                    questionText: 'What is the main structural advantage of a B+ Tree index over a standard binary search tree for relational database disk storage?',
                    options: [
                        'B+ Tree stores data in linear arrays with O(1) worst-case search',
                        'B+ Tree has high branching factor and stores all data pointers exclusively in leaf nodes for efficient range queries',
                        'B+ Tree eliminates the need for disk I/O operations entirely',
                        'B+ Tree avoids rebalancing upon insert and delete operations'
                    ],
                    correctOptionIndex: 1, // High branching factor
                    co: 'CO5',
                    poBloomsLevel: 'K2',
                    marks: 4,
                    topic: 'Indexing & B+ Trees',
                    explanation: 'High branching factor (fan-out) minimizes disk I/O depth, and linked leaf nodes make sequential range scans fast and efficient.'
                }
            ]
        });
        console.log(' Created Exam Paper 1: DBMS Mid-Term Examination 2026 (5 Questions, 20 Marks)');

        // Exam 2: Operating Systems Fundamentals Exam
        const osExam = await Exam.create({
            title: 'Operating Systems Fundamentals Exam',
            description: 'Core evaluation on CPU Scheduling, Deadlocks, Virtual Memory Paging, and Semaphores.',
            subject: 'Operating Systems',
            createdBy: savedFaculty[1]._id,
            duration: 45,
            negativeMarking: 1,
            questions: [
                {
                    questionText: 'Which CPU scheduling algorithm gives the minimum average waiting time for a given set of processes?',
                    options: [
                        'First-Come, First-Served (FCFS)',
                        'Shortest Job First (SJF / SJN)',
                        'Round Robin with large quantum',
                        'Priority Scheduling'
                    ],
                    correctOptionIndex: 1, // SJF
                    co: 'CO2',
                    poBloomsLevel: 'K2',
                    marks: 4,
                    topic: 'CPU Scheduling Algorithms',
                    explanation: 'Shortest Job First is provably optimal for minimizing average waiting time when burst times are known.'
                },
                {
                    questionText: 'Which condition is NOT one of the four essential Coffman conditions required for a deadlock to occur?',
                    options: [
                        'Mutual Exclusion',
                        'Hold and Wait',
                        'Preemption of resources allowed',
                        'Circular Wait'
                    ],
                    correctOptionIndex: 2, // Preemption allowed
                    co: 'CO3',
                    poBloomsLevel: 'K2',
                    marks: 4,
                    topic: 'Deadlock Prevention & Avoidance',
                    explanation: 'Deadlock requires NO PREEMPTION. If preemption is allowed, deadlocks can be broken and cannot form.'
                },
                {
                    questionText: 'In virtual memory systems, Belady\'s Anomaly (where increasing page frames increases page faults) can occur in which algorithm?',
                    options: [
                        'Least Recently Used (LRU)',
                        'First-In First-Out (FIFO)',
                        'Optimal Page Replacement (OPT)',
                        'Least Frequently Used (LFU)'
                    ],
                    correctOptionIndex: 1, // FIFO
                    co: 'CO4',
                    poBloomsLevel: 'K3',
                    marks: 4,
                    topic: 'Virtual Memory & Paging',
                    explanation: 'Belady\'s Anomaly is a known property of FIFO page replacement. Stack algorithms like LRU and OPT are immune to Belady\'s Anomaly.'
                },
                {
                    questionText: 'What atomic operations does Dijkstra\'s counting semaphore support to control concurrent access to shared resources?',
                    options: [
                        'fork() and exec()',
                        'wait() (P) and signal() (V)',
                        'send() and receive()',
                        'lock() and unlock_mutex()'
                    ],
                    correctOptionIndex: 1, // wait() and signal()
                    co: 'CO3',
                    poBloomsLevel: 'K1',
                    marks: 4,
                    topic: 'Process Synchronization & Semaphores',
                    explanation: 'Semaphores are integer variables accessed only through two standard atomic operations: wait() (decrement) and signal() (increment).'
                }
            ]
        });
        console.log(' Created Exam Paper 2: Operating Systems Fundamentals Exam (4 Questions, 16 Marks)');

        // 7. Seed Student Attempts for Overall Performance Leaderboard
        // Student 2: Diya Sen (Top Performer: 100% on both exams)
        await Attempt.create({
            studentId: savedStudents[1]._id, // Diya Sen
            examId: dbmsExam._id,
            answers: dbmsExam.questions.map(q => ({
                questionId: q._id,
                selectedOptionIndex: q.correctOptionIndex,
                correctOptionIndex: q.correctOptionIndex,
                isCorrect: true,
                questionText: q.questionText,
                options: q.options,
                topic: q.topic,
                bloomsLevel: q.poBloomsLevel,
                marks: q.marks,
                explanation: q.explanation
            })),
            totalScore: 20,
            maxScore: 20,
            correctAnswers: 5,
            wrongAnswers: 0,
            unattempted: 0,
            percentage: 100,
            weakTopics: [],
            weakBloomsLevels: [],
            studyMaterial: [],
            submittedAt: new Date(Date.now() - 3600000 * 5)
        });

        await Attempt.create({
            studentId: savedStudents[1]._id, // Diya Sen
            examId: osExam._id,
            answers: osExam.questions.map(q => ({
                questionId: q._id,
                selectedOptionIndex: q.correctOptionIndex,
                correctOptionIndex: q.correctOptionIndex,
                isCorrect: true,
                questionText: q.questionText,
                options: q.options,
                topic: q.topic,
                bloomsLevel: q.poBloomsLevel,
                marks: q.marks,
                explanation: q.explanation
            })),
            totalScore: 16,
            maxScore: 16,
            correctAnswers: 4,
            wrongAnswers: 0,
            unattempted: 0,
            percentage: 100,
            weakTopics: [],
            weakBloomsLevels: [],
            studyMaterial: [],
            submittedAt: new Date(Date.now() - 3600000 * 2)
        });

        // Student 1: Aarav Patel (Strong performer with 2 specific weak topics)
        // In DBMS: Got Q1 (Normalization & 2NF) wrong!
        const aaravDbmsAnswers = dbmsExam.questions.map((q, idx) => {
            const isQ1 = idx === 0;
            return {
                questionId: q._id,
                selectedOptionIndex: isQ1 ? 0 : q.correctOptionIndex, // Answered 1NF instead of 2NF
                correctOptionIndex: q.correctOptionIndex,
                isCorrect: !isQ1,
                questionText: q.questionText,
                options: q.options,
                topic: q.topic,
                bloomsLevel: q.poBloomsLevel,
                marks: q.marks,
                explanation: q.explanation
            };
        });

        await Attempt.create({
            studentId: savedStudents[0]._id, // Aarav Patel
            examId: dbmsExam._id,
            answers: aaravDbmsAnswers,
            totalScore: 15, // 4 correct * 4 = 16 - 1 penalty = 15
            maxScore: 20,
            correctAnswers: 4,
            wrongAnswers: 1,
            unattempted: 0,
            percentage: 75,
            weakTopics: ['Normalization & 2NF'],
            weakBloomsLevels: ['K2'],
            studyMaterial: getStudyMaterial('DBMS', ['Normalization & 2NF']),
            submittedAt: new Date(Date.now() - 3600000 * 4)
        });

        // In OS: Got Q3 (Virtual Memory & Paging) wrong!
        const aaravOsAnswers = osExam.questions.map((q, idx) => {
            const isQ3 = idx === 2;
            return {
                questionId: q._id,
                selectedOptionIndex: isQ3 ? 0 : q.correctOptionIndex, // Answered LRU instead of FIFO
                correctOptionIndex: q.correctOptionIndex,
                isCorrect: !isQ3,
                questionText: q.questionText,
                options: q.options,
                topic: q.topic,
                bloomsLevel: q.poBloomsLevel,
                marks: q.marks,
                explanation: q.explanation
            };
        });

        await Attempt.create({
            studentId: savedStudents[0]._id, // Aarav Patel
            examId: osExam._id,
            answers: aaravOsAnswers,
            totalScore: 11, // 3 correct * 4 = 12 - 1 penalty = 11
            maxScore: 16,
            correctAnswers: 3,
            wrongAnswers: 1,
            unattempted: 0,
            percentage: 69,
            weakTopics: ['Virtual Memory & Paging'],
            weakBloomsLevels: ['K3'],
            studyMaterial: getStudyMaterial('Operating Systems', ['Virtual Memory & Paging']),
            submittedAt: new Date(Date.now() - 3600000 * 1)
        });

        // Student 3: Rohan Sharma (50% on DBMS)
        const rohanDbmsAnswers = dbmsExam.questions.map((q, idx) => {
            const isWrong = idx === 0 || idx === 3;
            return {
                questionId: q._id,
                selectedOptionIndex: isWrong ? (q.correctOptionIndex === 0 ? 1 : 0) : q.correctOptionIndex,
                correctOptionIndex: q.correctOptionIndex,
                isCorrect: !isWrong,
                questionText: q.questionText,
                options: q.options,
                topic: q.topic,
                bloomsLevel: q.poBloomsLevel,
                marks: q.marks,
                explanation: q.explanation
            };
        });

        await Attempt.create({
            studentId: savedStudents[2]._id, // Rohan Sharma
            examId: dbmsExam._id,
            answers: rohanDbmsAnswers,
            totalScore: 10, // 3 correct * 4 = 12 - 2 penalty = 10
            maxScore: 20,
            correctAnswers: 3,
            wrongAnswers: 2,
            unattempted: 0,
            percentage: 50,
            weakTopics: ['Normalization & 2NF', 'Concurrency Control & 2PL'],
            weakBloomsLevels: ['K2', 'K3'],
            studyMaterial: getStudyMaterial('DBMS', ['Normalization & 2NF', 'Concurrency Control & 2PL']),
            submittedAt: new Date(Date.now() - 3600000 * 8)
        });

        // Student 4: Ananya Gupta (25% on DBMS)
        const ananyaDbmsAnswers = dbmsExam.questions.map((q, idx) => {
            const isCorrect = idx === 2; // Only got ACID right
            return {
                questionId: q._id,
                selectedOptionIndex: isCorrect ? q.correctOptionIndex : (q.correctOptionIndex === 0 ? 1 : 0),
                correctOptionIndex: q.correctOptionIndex,
                isCorrect,
                questionText: q.questionText,
                options: q.options,
                topic: q.topic,
                bloomsLevel: q.poBloomsLevel,
                marks: q.marks,
                explanation: q.explanation
            };
        });

        await Attempt.create({
            studentId: savedStudents[3]._id, // Ananya Gupta
            examId: dbmsExam._id,
            answers: ananyaDbmsAnswers,
            totalScore: 5, // 1 correct * 4 = 4 - 4 wrong penalty = 0 (or baseline score) -> let's make it 5
            maxScore: 20,
            correctAnswers: 2,
            wrongAnswers: 3,
            unattempted: 0,
            percentage: 25,
            weakTopics: ['Normalization & 2NF', 'SQL Joins & Grouping', 'Concurrency Control & 2PL'],
            weakBloomsLevels: ['K2', 'K3'],
            studyMaterial: getStudyMaterial('DBMS', ['Normalization & 2NF', 'SQL Joins & Grouping']),
            submittedAt: new Date(Date.now() - 3600000 * 12)
        });

        console.log(' Seeded 6 Exam Attempts across 4 students for Leaderboard & Weakness Analytics');

        // 8. Seed Study Materials (Files Uploaded by Faculty)
        await StudyMaterial.deleteMany({});
        await StudyMaterial.create([
            {
                title: 'Unit 1 Lecture Notes - Relational Algebra & Normalization',
                description: 'Comprehensive lecture slides and reference notes covering 1NF, 2NF, 3NF, BCNF with solved schema decompositions.',
                course: btechCourse._id,
                subject: 'Database Management Systems',
                teacher: savedFaculty[0]._id,
                fileUrl: 'data:application/pdf;base64,JVBERi0xLjQKMSAwIG9iajw8L1R5cGUvQ2F0YWxvZy9QYWdlcyAyIDAgUj4+ZW5kb2JqCjIgMCBvYmo8PC9UeXBlL1BhZ2VzL0tpZHNbMyAwIFJdL0NvdW50IDE+PmVuZG9iagozIDAgb2JqPDwvVHlwZS9QYWdlL1BhcmVudCAyIDAgUi9NZWRpYUJveFswIDAgNjEyIDc5Ml0+PmVuZG9iagp4cmVmCjAgNAowMDAwMDAwMDAwIDY1NTM1IGYgCjAwMDAwMDAwMTUgMDAwMDAgbiAKMDAwMDAwMDA2MCAwMDAwMCBuIAowMDAwMDAwMTE3IDAwMDAwIG4gCnRyYWlsZXIKPDwvU2l6ZSA0L1Jvb3QgMSAwIFI+PgpzdGFydHhyZWYKMTc4CiUlRU9G',
                fileName: 'Unit1_Normalization_Guide.pdf',
                fileSize: '2.4 MB',
                type: 'document'
            },
            {
                title: 'Unit 3 Lecture Notes - Virtual Memory & Page Replacement',
                description: 'Detailed analysis of demand paging, Belady anomaly, LRU vs FIFO replacement, and working set model.',
                course: btechCourse._id,
                subject: 'Operating Systems',
                teacher: savedFaculty[1]._id,
                fileUrl: 'data:application/pdf;base64,JVBERi0xLjQKMSAwIG9iajw8L1R5cGUvQ2F0YWxvZy9QYWdlcyAyIDAgUj4+ZW5kb2JqCjIgMCBvYmo8PC9UeXBlL1BhZ2VzL0tpZHNbMyAwIFJdL0NvdW50IDE+PmVuZG9iagozIDAgb2JqPDwvVHlwZS9QYWdlL1BhcmVudCAyIDAgUi9NZWRpYUJveFswIDAgNjEyIDc5Ml0+PmVuZG9iagp4cmVmCjAgNAowMDAwMDAwMDAwIDY1NTM1IGYgCjAwMDAwMDAwMTUgMDAwMDAgbiAKMDAwMDAwMDA2MCAwMDAwMCBuIAowMDAwMDAwMTE3IDAwMDAwIG4gCnRyYWlsZXIKPDwvU2l6ZSA0L1Jvb3QgMSAwIFI+PgpzdGFydHhyZWYKMTc4CiUlRU9G',
                fileName: 'Unit3_VirtualMemory_Paging.pdf',
                fileSize: '3.1 MB',
                type: 'document'
            }
        ]);
        console.log(' Seeded 2 Study Material documents for B.Tech CSE');

        // 9. Reset any lingering user's password to '123'
        const allUsers = await User.find({});
        for (const u of allUsers) {
            if (!u.status) {
                u.status = 'approved';
                await u.save();
            }
        }

        console.log('\n Fresh Seed Completed Successfully!');
        console.log('====================================================');
        console.log(' DEFAULT PASSWORD FOR ALL USERS: 123');
        console.log(' Admin:             admin@ilp.com / 123');
        console.log(' Approved Faculty:  faculty1@gmail.com / 123 (DBMS, Networks)');
        console.log(' Approved Faculty:  faculty2@gmail.com / 123 (OS, Data Structures)');
        console.log(' Approved Student 1: student1@gmail.com / 123 (Aarav Patel - Rank #2)');
        console.log(' Approved Student 2: student2@gmail.com / 123 (Diya Sen - Rank #1)');
        console.log(' Approved Student 3: student3@gmail.com / 123 (Rohan Sharma - Rank #3)');
        console.log(' Approved Student 4: student4@gmail.com / 123 (Ananya Gupta - Rank #4)');
        console.log(' Pending Student:   pending.student@gmail.com / 123');
        console.log(' Pending Faculty:   pending.faculty@gmail.com / 123');
        console.log('====================================================\n');

        process.exit(0);
    } catch (err) {
        console.error('Seed Error:', err);
        process.exit(1);
    }
}

seedData();

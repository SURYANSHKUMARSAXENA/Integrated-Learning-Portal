/**
 * Seed Script — Creates 6 demo users (3 students + 3 faculty)
 * Run with: node seedUsers.js
 * Idempotent — skips users that already exist
 */
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const users = [
    // Students
    { name: 'Student One', email: 'student1@gmail.com', password: 'password', role: 'student', department: 'CSE', enrollmentNo: 'CSE2024001' },
    { name: 'Student Two', email: 'student2@gmail.com', password: 'password', role: 'student', department: 'CSE', enrollmentNo: 'CSE2024002' },
    { name: 'Student Three', email: 'student3@gmail.com', password: 'password', role: 'student', department: 'CSE', enrollmentNo: 'CSE2024003' },
    // Faculty
    { name: 'Faculty One', email: 'faculty1@gmail.com', password: 'password', role: 'teacher', department: 'CSE' },
    { name: 'Faculty Two', email: 'faculty2@gmail.com', password: 'password', role: 'teacher', department: 'CSE' },
    { name: 'Faculty Three', email: 'faculty3@gmail.com', password: 'password', role: 'teacher', department: 'CSE' },
];

const seedUsers = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/integrated_learning_portal');
        console.log('MongoDB connected for seeding...\n');

        for (const userData of users) {
            const exists = await User.findOne({ email: userData.email });
            if (exists) {
                console.log(`⏭️  Skipped (already exists): ${userData.email}`);
                continue;
            }

            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(userData.password, salt);

            await User.create({
                name: userData.name,
                email: userData.email,
                password: hashedPassword,
                role: userData.role,
                department: userData.department,
                enrollmentNo: userData.enrollmentNo || undefined
            });

            console.log(`✅ Created: ${userData.email} (${userData.role}) — password: ${userData.password}`);
        }

        console.log('\n🎉 Seeding complete!');
        console.log('\n📋 Login Credentials:');
        console.log('   Students:');
        console.log('     student1@gmail.com / password');
        console.log('     student2@gmail.com / password');
        console.log('     student3@gmail.com / password');
        console.log('   Faculty:');
        console.log('     faculty1@gmail.com / password');
        console.log('     faculty2@gmail.com / password');
        console.log('     faculty3@gmail.com / password');
        console.log('   Admin:');
        console.log('     admin@ilp.com / admin123');

        process.exit(0);
    } catch (error) {
        console.error('❌ Seeding error:', error);
        process.exit(1);
    }
};

seedUsers();

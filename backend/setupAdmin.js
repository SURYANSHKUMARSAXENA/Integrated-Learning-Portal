const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

const setupAdmin = async () => {
    await mongoose.connect('mongodb://localhost:27017/integrated_learning_portal');
    
    const salt = await bcrypt.genSalt(10);
    const password = await bcrypt.hash('123', salt);

    let admin = await User.findOne({ email: 'admin@ilp.com' });
    if (!admin) {
        await User.create({
            name: 'HOD CSE',
            email: 'admin@ilp.com',
            password,
            role: 'admin',
            status: 'approved',
            department: 'CSE'
        });
        console.log('Admin created: admin@ilp.com / 123');
    } else {
        admin.password = password;
        admin.status = 'approved';
        await admin.save();
        console.log('Admin password updated to 123');
    }
    process.exit();
};

setupAdmin();

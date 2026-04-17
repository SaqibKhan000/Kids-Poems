const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const promoteUser = async () => {
  const email = process.argv[2];

  if (!email) {
    console.log("Please provide an email address. Usage: node promoteAdmin.js example@mail.com");
    process.exit(1);
  }

  try {
    const connStr = process.env.MONGO_URI || 'mongodb://localhost:27017/kids-poems';
    await mongoose.connect(connStr);

    const user = await User.findOne({ email });

    if (!user) {
      console.log("User not found!");
      process.exit(1);
    }

    user.role = 'admin';
    await user.save();

    console.log(`Success! ${email} is now an admin! 👑`);
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

promoteUser();

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const checkUser = async () => {
  const email = process.argv[2];
  if (!email) {
    console.log("Provide email");
    process.exit(1);
  }

  try {
    const connStr = process.env.MONGO_URI || 'mongodb://localhost:27017/kids-poems';
    console.log("Connecting to:", connStr);
    await mongoose.connect(connStr);

    const user = await User.findOne({ email });
    if (!user) {
      console.log("User not found!");
    } else {
      console.log("User Found:");
      console.log("- Name:", user.name);
      console.log("- Email:", user.email);
      console.log("- Role:", user.role);
    }
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

checkUser();

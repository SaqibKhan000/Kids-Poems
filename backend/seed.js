const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Poem = require('./models/Poem');

dotenv.config();

const poems = [
  {
    title: "The Moon's Night Cap",
    description: "A gentle poem about the moon going to sleep.",
    content: `When the sun goes down to rest,
And the birds are in their nest,
The moon comes out so bright and white,
To watch over us through the night.

She puts on her silver cap,
And takes a little evening nap,
While stars around her start to play,
Until the coming of the day.`,
    category: "Bedtime",
    ageGroup: "3-5",
    coverImage: "https://images.unsplash.com/photo-1532693322450-2cb5c511067d?auto=format&fit=crop&q=80&w=800",
    audioUrl: ""
  },
  {
    title: "A Giggling Garden",
    description: "A funny poem about flowers making jokes.",
    content: `In the garden, flowers play,
Laughing all the sunny day.
The Rose tells jokes to the Bee,
"Why are you so buzzy?" said she.

The Daisy does a little dance,
If you give her half a chance.
Even the grass begins to tickle,
Making the ladybugs start to giggle!`,
    category: "Funny",
    ageGroup: "6-8",
    coverImage: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&q=80&w=800",
    audioUrl: ""
  },
  {
    title: "The Friendly Whale",
    description: "Meet a big blue friend in the ocean.",
    content: `Deep within the ocean blue,
Lives a whale who's kind and true.
With a tail that's wide and strong,
He sings a happy, bubbly song.

He splashes water in the air,
With a playful, salty flair.
Friend to fish and friend to you,
In his home of sparkling blue.`,
    category: "Animals",
    ageGroup: "9-12",
    coverImage: "https://images.unsplash.com/photo-1518144591331-17a5dd71c477?auto=format&fit=crop&q=80&w=800",
    audioUrl: ""
  }
];

const seedDB = async () => {
  try {
    const connStr = process.env.MONGO_URI || 'mongodb://localhost:27017/kids-poems';
    console.log('Connecting to:', connStr);
    await mongoose.connect(connStr);
    await Poem.deleteMany({});
    await Poem.insertMany(poems);
    console.log("Database Seeded Successfully!");
    process.exit();
  } catch (err) {
    console.error("Seeding error:", err);
    process.exit(1);
  }
};

seedDB();

const axios = require('axios');
const dotenv = require('dotenv');
dotenv.config();

const listVoices = async () => {
  console.log("--- Fetching Available Voices ---");
  try {
    const response = await axios({
      method: 'get',
      url: 'https://api.elevenlabs.io/v1/voices',
      headers: {
        'xi-api-key': process.env.ELEVEN_LABS_API_KEY,
      },
    });

    console.log("✅ Success! Here are the voices you can use:");
    response.data.voices.slice(0, 10).forEach(v => {
      console.log(`- NAME: ${v.name} | ID: ${v.voice_id} | Category: ${v.category}`);
    });
    console.log("\n(Showing first 10 voices only)");
    process.exit(0);
  } catch (error) {
    console.error("❌ FAILED to fetch voices!");
    if (error.response) {
      console.error("Status:", error.response.status);
      console.error("Data:", error.response.data.toString());
    } else {
      console.error("Message:", error.message);
    }
    process.exit(1);
  }
};

listVoices();

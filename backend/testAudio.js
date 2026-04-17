require('dotenv').config();
const googleTTS = require('google-tts-api');
const axios = require('axios');
const cloudinary = require('./config/cloudinary');


const testAudio = async () => {
  const text = "Hello children! This is a test of your amazing poem website using the FREE Google Audio system.";
  console.log("--- Starting FREE AI Audio Test (Google TTS) ---");
  console.log("Using Cloudinary Cloud Name:", process.env.CLOUDINARY_CLOUD_NAME);

  try {
    console.log("1. Generating Google TTS URL...");
    const url = googleTTS.getAudioUrl(text, {
      lang: 'en',
      slow: false,
      host: 'https://translate.google.com',
    });

    console.log("2. Downloading audio from Google...");
    const response = await axios({
      method: 'get',
      url: url,
      responseType: 'arraybuffer',
    });

    console.log("   ✅ Audio Buffer Received!");

    console.log("3. Uploading to Cloudinary...");
    const cloudinaryResponse = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        { resource_type: 'video', folder: 'test_audios' },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );
      uploadStream.end(Buffer.from(response.data));
    });

    console.log("   ✅ Cloudinary Upload Successful!");
    console.log("   🔗 Audio URL:", cloudinaryResponse.secure_url);
    console.log("\n--- Test Finished Successfully! Enjoy the FREE audio! ---");
    process.exit(0);
  } catch (error) {
    console.error("\n❌ TEST FAILED!");
    console.error("Message:", error.message);
    process.exit(1);
  }
};

testAudio();

const googleTTS = require('google-tts-api');
const cloudinary = require('../config/cloudinary');
const axios = require('axios'); // For downloading the audio from the generated URL

const generateAudio = async (text) => {
  try {
    console.log('Generating Free Google TTS URL...');
    
    // 1. Get Google TTS URL (max 200 chars for standard free, so we take the first 200 or more if we use a library that handles chunks)
    // For now, we'll use a sweet simple narration of the first part or use a trick for longer text
    const url = googleTTS.getAudioUrl(text.substring(0, 200), {
      lang: 'en',
      slow: false,
      host: 'https://translate.google.com',
    });

    console.log('Downloading audio from Google...');
    const response = await axios({
      method: 'get',
      url: url,
      responseType: 'arraybuffer',
    });

    console.log('Uploading audio to Cloudinary...');
    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        { resource_type: 'video', folder: 'poem_audios' },
        (error, result) => {
          if (error) reject(error);
          else resolve(result.secure_url);
        }
      );
      uploadStream.end(Buffer.from(response.data));
    });
  } catch (error) {
    console.error('Google TTS Error:', error.message);
    throw new Error('Failed to generate free AI audio');
  }
};

module.exports = { generateAudio };


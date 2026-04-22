const googleTTS = require('google-tts-api');
const cloudinary = require('../config/cloudinary');
const axios = require('axios');

const generateAudio = async (text) => {
  try {
    console.log('Generating Free Google TTS for long text...');
    
    // 1. Get multiple URLs for the entire text (this library splits at 200 chars automatically)
    const results = googleTTS.getAllAudioUrls(text, {
      lang: 'en',
      slow: false,
      host: 'https://translate.google.com',
      splitPunct: '.,!?', // Split at logical sentencing
    });

    console.log(`Narration split into ${results.length} chunks.`);

    // 2. Download all chunks
    const audioBuffers = [];
    for (const item of results) {
      console.log(`Downloading chunk: "${item.shortText.substring(0, 20)}..."`);
      const response = await axios({
        method: 'get',
        url: item.url,
        responseType: 'arraybuffer',
      });
      audioBuffers.push(Buffer.from(response.data));
    }

    // 3. Concatenate all buffers into one
    const finalBuffer = Buffer.concat(audioBuffers);

    console.log('Uploading consolidated audio to Cloudinary...');
    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        { resource_type: 'video', folder: 'poem_audios' },
        (error, result) => {
          if (error) reject(error);
          else resolve(result.secure_url);
        }
      );
      uploadStream.end(finalBuffer);
    });
  } catch (error) {
    console.error('Google TTS Error:', error.message);
    throw new Error('Failed to generate complete AI audio');
  }
};

module.exports = { generateAudio };



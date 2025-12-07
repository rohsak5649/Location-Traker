// api/save-photo.js
export const config = { runtime: 'nodejs' };

import { v2 as cloudinary } from 'cloudinary';

// configure from env
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ message: 'Method Not Allowed' });
    return;
  }

  try {
    const { image, meta } = req.body || {};
    if (!image) {
      res.status(400).json({ message: 'No image provided' });
      return;
    }

    // Example: data:image/jpeg;base64,/...
    const match = image.match(/^data:(image\/[a-zA-Z]+);base64,(.*)$/);
    if (!match) {
      res.status(400).json({ message: 'Invalid image format' });
      return;
    }
    const base64Data = match[2];

    // Upload to Cloudinary using base64 buffer
    const uploadResult = await cloudinary.uploader.upload(`data:${match[1]};base64,${base64Data}`, {
      folder: 'verification_photos',
      use_filename: false,
      unique_filename: true,
      resource_type: 'image',
      context: `latitude=${meta?.latitude || ''}|longitude=${meta?.longitude || ''}|accuracy=${meta?.accuracy || ''}`
    });

    return res.status(200).json({ ok: true, result: uploadResult });
  } catch (err) {
    console.error('upload error', err);
    res.status(500).json({ message: 'Upload failed', error: String(err) });
  }
}

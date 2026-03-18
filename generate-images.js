import fetch from 'node-fetch';
import fs from 'fs';
import path from 'path';

const FAL_KEY = '7f1dbc92-e019-4c9b-8837-d421f5af3c0a:b48e654f2618c1fc22397ba2ed925ba6';

const images = [
  {
    name: 'hero-mother-baby',
    prompt: 'African mother holding newborn baby in modern hospital, both wearing medical identification wristbands, soft warm lighting, tender loving moment, professional medical photography, clean white background, ultra realistic, 8k quality, cinematic'
  },
  {
    name: 'hospital-corridor',
    prompt: 'Modern hospital corridor in Africa, empty hallway, dramatic golden hour lighting through large windows, security checkpoint visible, architectural photography, warm earthy tones, photorealistic, 8k quality, cinematic mood'
  },
  {
    name: 'nfc-wristband',
    prompt: 'Close-up of medical NFC smart wristband with glowing blue LED indicator, soft pink baby blanket in background, modern medical device, macro photography, high detail, soft lighting, 8k quality, product photography'
  },
  {
    name: 'security-scan',
    prompt: 'African hospital security guard using smartphone to scan patient wristband, professional uniform, modern hospital lobby, dramatic lighting, photorealistic, security checkpoint, 8k quality, cinematic'
  },
  {
    name: 'nurse-tablet',
    prompt: 'African nurse using tablet computer at modern hospital reception desk, professional attire, warm welcoming smile, clean modern interior design, photorealistic, 8k quality, professional photography'
  },
  {
    name: 'happy-family',
    prompt: 'Happy African family with newborn baby leaving hospital, father mother and baby, joyful smiles, sunlight streaming through hospital entrance, green plants visible, photorealistic, emotional moment, 8k quality, cinematic'
  }
];

async function generateImage(imageConfig) {
  console.log(`Generating: ${imageConfig.name}...`);
  
  try {
    // Use the synchronous endpoint
    const response = await fetch('https://fal.run/fal-ai/flux/schnell', {
      method: 'POST',
      headers: {
        'Authorization': `Key ${FAL_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt: imageConfig.prompt,
        image_size: 'landscape_16_9',
        num_inference_steps: 4,
        num_images: 1,
        enable_safety_checker: true
      })
    });

    const data = await response.json();
    
    if (data.images && data.images[0]) {
      const imageUrl = data.images[0].url;
      console.log(`  Got URL: ${imageUrl.substring(0, 80)}...`);
      
      // Download the image
      const imageResponse = await fetch(imageUrl);
      const buffer = await imageResponse.buffer();
      const outputPath = path.join('src/assets/images', `${imageConfig.name}.png`);
      fs.writeFileSync(outputPath, buffer);
      console.log(`  ✓ Saved: ${outputPath}`);
      return true;
    } else {
      console.log(`  Error: ${JSON.stringify(data).substring(0, 200)}`);
      return false;
    }
  } catch (error) {
    console.error(`  Failed: ${error.message}`);
    return false;
  }
}

async function main() {
  console.log('Starting image generation with fal.ai (FLUX Schnell)...\n');
  
  for (const img of images) {
    await generateImage(img);
  }
  
  console.log('\n✓ All images generated!');
}

main();

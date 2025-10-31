import { createContext, useContext, useEffect, useState } from 'react';
import type { AiImageStyle } from '~types';

const imageStyles = [
    {
      id: 'photorealistic',
      title: 'Photorealistic',
      description: 'Ultra-realistic images that look like real photographs with perfect lighting and detail',
      stylePrompt: 'photorealistic, highly detailed, 8k resolution, professional photography, natural lighting, sharp focus, realistic textures, lifelike, ultra HD, DSLR quality, perfect exposure',
      image: 'https://i.ibb.co/wZ0bNq83/Gemini-Generated-Image-63vp4663vp4663vp.png',
      category: 'Photography'
    },
    {
      id: 'pixel-art',
      title: 'Pixel Art',
      description: 'Retro 8-bit or 16-bit style graphics with blocky, pixelated charm',
      stylePrompt: 'pixel art style, 16-bit graphics, retro gaming aesthetic, pixelated, vibrant colors, nostalgic design, 8-bit sprites, pixel perfect, retro game art',
      image: 'https://i.ibb.co/2YcQzWpQ/Gemini-Generated-Image-j9nce9j9nce9j9nc.png',
      category: 'Digital Art'
    },
    {
      id: 'cartoon',
      title: 'Cartoon',
      description: 'Fun and playful cartoon illustrations with bold colors and expressive characters',
      stylePrompt: 'cartoon style, animated illustration, vibrant colors, clean lines, playful design, character art, bold outlines, cel-shaded, cartoon network style, expressive features',
      image: 'https://i.ibb.co/VhmCX1y/Gemini-Generated-Image-2qzw4a2qzw4a2qzw.png',
      category: 'Illustration'
    },
    {
      id: 'retro-vintage',
      title: 'Retro',
      description: 'Vintage-inspired designs from the 60s-90s with nostalgic color palettes',
      stylePrompt: 'retro vintage style, 70s aesthetic, nostalgic design, warm color palette, classic typography, vintage vibes, faded colors, old-school, retro futurism, vintage poster art',
      image: 'https://i.ibb.co/HpTFjR8x/Gemini-Generated-Image-b8lg8bb8lg8bb8lg.png',
      category: 'Vintage'
    },
    {
      id: 'surreal',
      title: 'Surreal',
      description: 'Dreamlike and imaginative visuals that blend reality with fantasy',
      stylePrompt: 'surreal art, dreamlike atmosphere, imaginative composition, ethereal lighting, fantasy elements, artistic interpretation, surrealism, Salvador Dali inspired, impossible architecture, dream sequence',
      image: 'https://i.ibb.co/ksQkk3dR/Gemini-Generated-Image-7ynuaa7ynuaa7ynu.png',
      category: 'Fine Art'
    },
    {
      id: 'matte-painting',
      title: 'Matte Painting',
      description: 'Epic cinematic landscapes and environments with dramatic lighting',
      stylePrompt: 'matte painting style, cinematic landscape, epic environment, dramatic lighting, highly detailed, concept art quality, sweeping vistas, atmospheric perspective, film production art',
      image: 'https://i.ibb.co/67X1RjKz/Gemini-Generated-Image-kc80mvkc80mvkc80.png',
      category: 'Concept Art'
    },
    {
      id: 'watercolor',
      title: 'Watercolor',
      description: 'Soft, flowing watercolor paintings with gentle color blending',
      stylePrompt: 'watercolor painting, soft edges, color bleeding, artistic brushstrokes, paper texture, gentle gradients, traditional art, aquarelle style, delicate colors, artistic interpretation',
      image: 'https://i.ibb.co/4nc8t5bW/Gemini-Generated-Image-uxemqduxemqduxem.png',
      category: 'Traditional Art'
    },
    {
      id: 'oil-painting',
      title: 'Oil Painting',
      description: 'Rich, textured oil paintings with bold brushstrokes and depth',
      stylePrompt: 'oil painting style, impasto technique, visible brushstrokes, rich colors, canvas texture, classical art, impressionist style, thick paint application, artistic masterpiece',
      image: 'https://i.ibb.co/fYQ33n5b/Gemini-Generated-Image-khlk4skhlk4skhlk.png',
      category: 'Traditional Art'
    },
    {
      id: 'anime',
      title: 'Anime',
      description: 'Japanese anime style with large expressive eyes and vibrant colors',
      stylePrompt: 'anime style, manga art, Japanese animation, large expressive eyes, vibrant hair colors, cel shading, detailed linework, Studio Ghibli inspired, modern anime aesthetic',
      image: 'https://i.ibb.co/N6PppMKd/Gemini-Generated-Image-jgibwtjgibwtjgib.png',
      category: 'Animation'
    },
    {
      id: 'cyberpunk',
      title: 'Cyberpunk',
      description: 'Futuristic neon-lit cityscapes with high-tech dystopian vibes',
      stylePrompt: 'cyberpunk aesthetic, neon lights, dystopian future, high-tech low-life, urban sprawl, holographic displays, rain-soaked streets, blade runner inspired, futuristic cityscape, purple and cyan neon',
      image: 'https://i.ibb.co/prZSf61h/Gemini-Generated-Image-y97zf7y97zf7y97z.png',
      category: 'Sci-Fi'
    },
    {
      id: 'minimalist',
      title: 'Minimalist',
      description: 'Clean, simple designs with negative space and limited color palettes',
      stylePrompt: 'minimalist design, clean composition, negative space, simple geometric shapes, limited color palette, modern aesthetic, flat design, zen-like simplicity, elegant simplicity',
      image: 'https://i.ibb.co/v48ztxKd/Gemini-Generated-Image-3106231062310623.png',
      category: 'Modern Art'
    },
    {
      id: 'steampunk',
      title: 'Steampunk',
      description: 'Victorian-era industrial aesthetics with brass, gears, and steam power',
      stylePrompt: 'steampunk style, Victorian era, brass and copper, mechanical gears, steam-powered machinery, industrial revolution, clockwork mechanisms, vintage futurism, gothic architecture',
      image: 'https://i.ibb.co/39GBt47H/Gemini-Generated-Image-lh23uklh23uklh23.png',
      category: 'Fantasy'
    },
    {
      id: '3d-render',
      title: '3D Render',
      description: 'High-quality 3D rendered images with realistic materials and lighting',
      stylePrompt: '3D render, photorealistic CGI, ray tracing, global illumination, physically based rendering, realistic materials, Unreal Engine quality, octane render, cinema 4D style',
      image: 'https://i.ibb.co/TqN5SL1m/Gemini-Generated-Image-fnmz2ofnmz2ofnmz.png',
      category: 'Digital Art'
    },
    {
      id: 'pop-art',
      title: 'Pop Art',
      description: 'Bold, colorful pop art style with strong contrasts and comic book aesthetics',
      stylePrompt: 'pop art style, bold colors, high contrast, comic book aesthetic, Roy Lichtenstein inspired, Andy Warhol style, halftone dots, vibrant flat colors, graphic design',
      image: 'https://i.ibb.co/9mc0pjLm/Gemini-Generated-Image-ncbmzpncbmzpncbm.png',
      category: 'Modern Art'
    },
    {
      id: 'sketch',
      title: 'Sketch',
      description: 'Hand-drawn pencil sketches with hatching and shading',
      stylePrompt: 'pencil sketch, hand-drawn, graphite, cross-hatching, sketchy lines, technical drawing, architectural sketch, detailed linework, monochrome drawing',
      image: 'https://i.ibb.co/5z3gPYC/Gemini-Generated-Image-fb6xhafb6xhafb6x.png',
      category: 'Drawing'
    },
    {
      id: 'gothic',
      title: 'Gothic',
      description: 'Dark, mysterious gothic art with Victorian and medieval influences',
      stylePrompt: 'gothic art style, dark atmosphere, Victorian gothic, medieval architecture, dramatic shadows, ornate details, mysterious mood, dark romanticism, cathedral aesthetics',
      image: 'https://i.ibb.co/d0H7r8WS/Gemini-Generated-Image-kdptnnkdptnnkdpt.png',
      category: 'Dark Art'
    },
    {
      id: 'abstract',
      title: 'Abstract',
      description: 'Non-representational art with shapes, colors, and forms',
      stylePrompt: 'abstract art, non-representational, geometric shapes, color theory, modern art, experimental composition, bold colors, artistic expression, contemporary abstract',
      image: 'https://i.ibb.co/zVgrRMJM/Gemini-Generated-Image-hdc8hfhdc8hfhdc8.png',
      category: 'Modern Art'
    },
    {
      id: 'comic-book',
      title: 'Comic Book',
      description: 'Dynamic comic book style with action lines and speech bubbles',
      stylePrompt: 'comic book art, dynamic poses, action lines, panel layout, bold inking, comic book coloring, superhero style, graphic novel aesthetic, Marvel/DC inspired',
      image: 'https://i.ibb.co/Wp6wqQtS/Gemini-Generated-Image-on9qx3on9qx3on9q.png',
      category: 'Comics'
    },
    {
      id: 'fantasy',
      title: 'Fantasy',
      description: 'Magical fantasy worlds with mythical creatures and enchanted landscapes',
      stylePrompt: 'fantasy art, magical atmosphere, mythical creatures, enchanted forest, epic fantasy, D&D inspired, magical lighting, fantasy illustration, otherworldly landscapes',
      image: 'https://i.ibb.co/zV9017hD/Gemini-Generated-Image-mipl8amipl8amipl.png',
      category: 'Fantasy'
    },
    {
      id: 'neon',
      title: 'Neon',
      description: 'Vibrant neon-lit designs with glowing elements and dark backgrounds',
      stylePrompt: 'neon aesthetic, glowing neon lights, dark background, vibrant glow, electric colors, cyberpunk neon, synthwave style, retro futuristic, luminous effects',
      image: 'https://i.ibb.co/mK5RxSj/Gemini-Generated-Image-356dtw356dtw356d.png',
      category: 'Digital Art'
    }
  ];

function getThreadContext(tweetThread: string[]) {
    let threadContext = "";
    for (let i = 0; i < tweetThread.length; i++) {
        threadContext += ` Tweet ${i + 1}: "${tweetThread[i]}"\n`;
    }
    return threadContext;
}

function getFinalPrompt(
    styleId: string,
    tweetThread: string[],
    currentTweetIndex: number
  ) {
    const currentTweet = tweetThread[currentTweetIndex];
    const threadContext = getThreadContext(tweetThread);
    const stylePrompt = imageStyles.find(style => style.id === styleId)?.stylePrompt || '';
  
    return `
 ## Role
Act as a world-class digital illustrator specializing in social-media-optimized visuals.  
Your goal is to generate a single image that visually represents the essence of a tweet within its broader thread context, using the specified visual style.

## Context
The image is intended for use on Twitter/X.  
It should capture the main message or emotion of the current tweet, while subtly reflecting supporting ideas from the rest of the thread.  
The result should feel engaging, scroll-stopping, and share-worthy.

## Input
- Current Tweet: "${currentTweet}"
- Thread Context: 
${threadContext}
- Image Style: "${stylePrompt}"

## Approach
1. Focus the composition on the **core idea or emotion** of the current tweet.  
2. Use the thread context to add **supporting background or atmosphere**, not to overpower the main subject.  
3. Apply the described **stylePrompt** faithfully—color palette, lighting, texture, and visual tone should match the style's intent.  
4. Compose the image with balanced framing, strong subject focus, and visual clarity suitable for a Twitter feed thumbnail.

## Response Format
Produce a single, high-resolution image.  
Ensure the composition is clean, legible, and visually striking when displayed in Twitter/X timelines.

## Guidelines
1. **No text or captions** should appear in the image unless explicitly mentioned in the tweet.  
2. Maintain aesthetic coherence and professionalism; avoid cluttered or noisy backgrounds.  
3. Use lighting, depth, and color contrast to emphasize key subjects.  
4. Keep all visual storytelling consistent with the tone of the tweet—serious, humorous, motivational, etc.  
5. Output should feel polished, production-grade, and immediately post-ready for social media audiences.
`;
}

interface AiImageStyleContextType {
    styles: AiImageStyle[];
    getFinalPrompt: (styleId: string, tweetThread: string[], currentTweetIndex: number) => string;
}

const AiImageStyleContext = createContext<AiImageStyleContextType | undefined>(undefined);

export function AiImageStyleProvider({ children }: { children: React.ReactNode }) {
    return (
        <AiImageStyleContext.Provider value={{ styles: imageStyles, getFinalPrompt: getFinalPrompt }}>
            {children}
        </AiImageStyleContext.Provider>
    )
}

export function useAiImageStyle() {
    const context = useContext(AiImageStyleContext);
    if (!context) {
        throw new Error('useAiImageStyle must be used within an AiImageStyleProvider');
    }
    return context;
}
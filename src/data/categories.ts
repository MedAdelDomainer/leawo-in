import type { FAQ } from './products';
export type { FAQ };

export interface Category {
  slug: string;
  name: string;
  h1: string;
  title: string;
  description: string;
  intro: string[];
  tips: string[];
  faqs: FAQ[];
}

export const CATEGORIES: Category[] = [
  {
    slug: 'disc-suite',
    name: 'All-in-one media suite',
    h1: 'Best all-in-one DVD & Blu-ray software in India',
    title: 'Best All-in-One DVD & Blu-ray Software in India (2026)',
    description: 'Need to rip, copy, burn and convert DVDs and Blu-rays? Compare Leawo Prof. Media 13 with single tools, with prices in rupees.',
    intro: [
      'If you handle several disc jobs — ripping films to MP4, burning wedding videos to DVD and converting phone clips — a suite is cheaper and simpler than juggling separate programs.',
      'Leawo Prof. Media 13 bundles 16 modules for DVD, Blu-ray and 4K UHD Blu-ray. Below we explain who needs it and who should save money with a single module.',
    ],
    tips: [
      'Count the tasks you really need. Two or fewer? Buy single modules.',
      'Check that your PC has a Blu-ray drive before paying for Blu-ray features.',
      'Use the free trial on one of your own discs first.',
    ],
    faqs: [
      { q: 'What is the best all-in-one DVD software in India?', a: 'For a single licence covering DVD, Blu-ray and 4K UHD ripping, copying and burning, Leawo Prof. Media 13 is one of the most complete options, listed at $229.95 (≈₹21,850).' },
      { q: 'Is there a cheaper alternative?', a: 'Yes: buy only the module you need, such as DVD Ripper ($29.95) or Blu-ray Ripper ($44.95).' },
    ],
  },
  {
    slug: 'blu-ray',
    name: 'Blu-ray software',
    h1: 'Best Blu-ray ripper, copy & burning software in India',
    title: 'Best Blu-ray Ripper & Burner Software in India (2026)',
    description: 'Rip, copy and burn Blu-ray discs in India — Region A/B/C explained, 4K UHD tools and Leawo Blu-ray software prices in ₹.',
    intro: [
      'India uses Blu-ray region C, while most discs sold in the US are region A and UK/European discs are region B. That is why imported Blu-rays often refuse to play on Indian players.',
      'Leawo’s Blu-ray tools let you play, rip, copy and burn discs you own, including region-locked imports, and turn them into files for any device.',
    ],
    tips: [
      'Windows 10/11 has no built-in Blu-ray playback — start with the free Leawo Blu-ray Player.',
      'For 4K UHD discs choose UHD Ripper or Prof. Media and check drive compatibility.',
      'MKV keeps all audio tracks and subtitles; MP4 is best for phones.',
    ],
    faqs: [
      { q: 'Which Blu-ray region is India?', a: 'India is in Blu-ray region C (and DVD region 5). Discs from the US (A) or UK/Europe (B) may not play on Indian players.' },
      { q: 'How do I play a Blu-ray on Windows 11?', a: 'You need an internal or USB Blu-ray drive and a player application. Leawo Blu-ray Player is free.' },
    ],
  },
  {
    slug: 'dvd',
    name: 'DVD software',
    h1: 'Best DVD ripper, copy & DVD maker software in India',
    title: 'Best DVD Ripper & DVD Maker Software in India (2026)',
    description: 'Convert old DVDs to MP4, copy DVDs and burn wedding videos to DVD. Leawo DVD software compared with prices in rupees.',
    intro: [
      'Millions of Indian households still have shelves of film DVDs and wedding-function discs from the 2000s. Discs degrade, and DVD players are disappearing.',
      'The answer is simple: rip what you want to keep to MP4, and keep a DVD Creator for the relatives who still prefer discs.',
    ],
    tips: [
      'Rip family DVDs first — they are irreplaceable, films are not.',
      'Choose PAL when burning DVDs for Indian players.',
      'Store ripped files in two places (external drive + cloud).',
    ],
    faqs: [
      { q: 'How can I convert DVD to MP4 in India?', a: 'Insert the DVD into a drive, open Leawo DVD Ripper, choose MP4 as output and convert. A typical film takes a few minutes with GPU acceleration.' },
      { q: 'Does India use PAL or NTSC?', a: 'India uses PAL. Leawo DVD Creator lets you choose PAL or NTSC when burning.' },
    ],
  },
  {
    slug: 'video',
    name: 'Video converter & recorder',
    h1: 'Best video converter & screen recorder software in India',
    title: 'Best Video Converter Software in India (2026) — Leawo',
    description: 'Convert videos for WhatsApp, YouTube and government portals, record your screen and compress files. Leawo video tools with ₹ prices.',
    intro: [
      'From compressing a video for WhatsApp to converting a recording to the format a portal accepts, a reliable video converter saves time every week.',
      'Leawo Video Converter covers 180+ formats; the Ultimate edition adds disc and download features, and Screen Recorder captures classes and tutorials.',
    ],
    tips: ['Use H.265/HEVC to halve file size at similar quality.', 'Batch-convert to save time.', 'Keep originals until you have checked the output.'],
    faqs: [
      { q: 'Which is the best video converter for Windows in India?', a: 'Leawo Video Converter ($29.95) is a good-value paid choice with GPU acceleration and 180+ formats; HandBrake is a free alternative with fewer presets.' },
    ],
  },
  {
    slug: 'downloader',
    name: 'Video downloader',
    h1: 'CleverGet video downloader — guide for Indian users',
    title: 'CleverGet Video Downloader in India — Price, Legality & Review',
    description: 'What CleverGet can download, prices in rupees, 8K/1080p limits and what Indian copyright law says about downloading videos.',
    intro: [
      'CleverGet is Leawo’s family of video downloaders. The main Video Downloader handles mainstream video sites; separate modules target individual streaming platforms.',
      'Before buying, understand the legal side: downloading copyrighted streams or bypassing protection may breach platform terms and the Copyright Act, 1957.',
    ],
    tips: ['Use downloads for content you own, licensed or Creative-Commons material.', 'Check the official supported-site list before buying a module.', 'Streaming-service downloads are capped at 1080p according to Leawo.'],
    faqs: [
      { q: 'Does CleverGet support Indian OTT apps?', a: 'Leawo’s product menu does not list Indian services such as JioHotstar, ZEE5 or SonyLIV as dedicated modules. Check the official supported-site list before buying.' },
    ],
  },
  {
    slug: 'photo-ai',
    name: 'AI photo tools',
    h1: 'Best AI photo enhancer & background remover in India',
    title: 'Best AI Photo Enhancer & Background Remover in India (2026)',
    description: 'Restore old photos, remove backgrounds for Amazon/Flipkart listings and upscale images — Leawo PhotoIns tools with rupee prices.',
    intro: [
      'AI photo tools are now useful for everyday jobs: restoring scanned family albums, making clean product photos for marketplaces and enlarging small images for print.',
      'Leawo’s PhotoIns suite bundles Photo Enhancer, BG Remover and Enlarger, each also sold individually.',
    ],
    tips: ['Scan old prints at 600 dpi before enhancing.', 'Marketplaces usually prefer pure white (#FFFFFF) backgrounds for main images.', 'Batch-process catalogues to save hours.'],
    faqs: [
      { q: 'What is the best background remover for Flipkart and Amazon sellers?', a: 'Any reliable AI remover with batch mode works. Leawo Photo BG Remover ($29.95) processes catalogues offline on your PC, which avoids per-image cloud fees.' },
    ],
  },
  {
    slug: 'audio',
    name: 'Audio & music tools',
    h1: 'Leawo audio & music software for Indian users',
    title: 'Leawo Music Recorder & Prof. DRM — Guide for India',
    description: 'Record computer audio, convert purchased iTunes media and organise music. Leawo audio tools, prices in ₹ and legal notes.',
    intro: ['Leawo’s audio tools range from a simple Music Recorder to the Prof. DRM bundle for purchased iTunes media.'],
    tips: ['Record at 320 kbps MP3 for music, 128 kbps for speech.', 'Read the legal note on DRM before using Prof. DRM.'],
    faqs: [{ q: 'What is the cheapest Leawo audio tool?', a: 'Leawo Music Recorder at $19.99 (≈₹1,900).' }],
  },
  {
    slug: 'ios',
    name: 'iPhone tools',
    h1: 'Leawo iPhone transfer & data recovery software in India',
    title: 'Leawo iPhone Transfer & iOS Data Recovery — India Guide',
    description: 'Transfer iPhone photos to PC, free up storage and recover deleted iPhone data. Leawo iOS tools compared with prices in rupees.',
    intro: ['iPhones are popular in India, but moving files to a Windows PC is still awkward. Leawo’s iOS tools fill that gap.'],
    tips: ['Back up before any recovery attempt.', 'Stop using a phone immediately after accidental deletion.'],
    faqs: [{ q: 'How do I transfer iPhone photos to a Windows PC?', a: 'You can use Windows Photos import, iCloud, or a tool such as Leawo iTransfer ($19.95) for more control over music, videos and contacts.' }],
  },
  {
    slug: 'presentation',
    name: 'PowerPoint tools',
    h1: 'Convert PowerPoint to video or DVD — Leawo tools for India',
    title: 'PowerPoint to Video & DVD Converter — Leawo India Guide',
    description: 'Turn PPT lessons into YouTube videos or DVDs for schools and events. Leawo PowerPoint to Video Pro and DVD Pro prices in ₹.',
    intro: ['Teachers, coaching institutes and trainers across India reuse PowerPoint content as video. Leawo’s two converters keep animations and narration.'],
    tips: ['Record narration in PowerPoint first, then convert.', 'Export 1080p MP4 for YouTube.'],
    faqs: [{ q: 'Can PowerPoint export video by itself?', a: 'Yes, recent PowerPoint versions export MP4, but dedicated converters add batch mode, more formats and DVD burning.' }],
  },
  {
    slug: 'free',
    name: 'Free Leawo tools',
    h1: 'Free Leawo software: Blu-ray Player, screen recorder & trials',
    title: 'Leawo Free Download — Free Tools & Trial Versions (India)',
    description: 'Which Leawo tools are free, what the trial versions allow and how to download safely from the official site.',
    intro: [
      'Leawo offers a fully free Blu-ray Player and Free Screen Recorder, plus trial versions of its paid tools.',
      'Always download from the official Leawo website. Cracked “full version” downloads are a common source of malware.',
    ],
    tips: ['Avoid “Leawo crack” or “keygen” sites — they often bundle malware.', 'Test the trial on your own files before buying.'],
    faqs: [{ q: 'Is Leawo free?', a: 'Some tools are free (Blu-ray Player, Free Screen Recorder). Paid tools have free trials with limits on output.' }],
  },
];

export const catBySlug = (s: string) => CATEGORIES.find((c) => c.slug === s);

import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 30;

/* =====================================================================
   SETTINGS (Cost Optimized, Fast & Hard-Locked Model)
   Permanent Length Rule: 3 to 6 Lines Maximum (Strictly 20 to 50 Words)
   Upgraded Anti-Repeat Opening Guard (First-Word + 2-Word + Server Opener Rotation)
   ===================================================================== */
const MODEL = 'gemini-3.5-flash-lite'; // Hard-locked: sabse fast aur sasta model
const MAX_ROUNDS = 2;                   // 1 single call; fail hone par sirf 1 retry round
const CALL_TIMEOUT_MS = 12000;          // 12 second timeout
const MAX_OUTPUT_TOKENS = 280;          // 20 to 50 words (3 to 6 lines) ke liye fast token cap
const HISTORY_SIZE = 120;               // Server memory: pichhle 120 reviews track honge
const RECENT_WINDOW = 25;               // Lagatar 25 reviews me pattern repeat nahi hoga

/* =====================================================================
   BUSINESS PACK  (Client: DJ Suraj Rohini — Sector 24, Rohini, Delhi)
   Verified Address: House No. B-115, B-116, near Shiv Mandir, JJ Colony,
                     Sector 24, Rohini, Delhi 110085
   Verified Phone / WhatsApp: +91 85859 06647 | Instagram: @dj_suraj_rohini
   Rating: 4.9★ (75+ Google Reviews, 101+ Justdial) | Open 24 Hours
   Operating Since: 2015 | Coverage: Rohini, North West Delhi & Delhi NCR
   100% Verified Services & Specialties from Google Profile & Services List:
   1. Wedding & Baraat DJ:
      - Wedding events, Weddings, grand Baraat celebrations & sangeet nights
   2. Pickup DJ Setup:
      - Mobile Pickup DJ setup for lively Baraats, processions & outdoor events
   3. High-Bass Sound & Live Sound:
      - Loud, punchy high-bass sound, PA systems & Live Sound setups
   4. Wedding & Event Lighting:
      - Concert-style truss lighting, Wedding lighting & Event lighting services
   5. Special Effects Services:
      - Crowd-wowing stage special effects for grand entries & dance floors
   6. Projector Screen & Audio/Visual Services:
      - Projector screen services & Special event audio/visual setups
   7. Birthday & Private Parties:
      - Birthday parties, Private events & Special events with custom playlists
   8. Corporate & Touring DJ Services:
      - Corporate events, Touring DJ services & professional event sound
   9. School & Kids Events:
      - School events, School sound functions, Kid events & Children's party planning
   10. Energetic Crowd-Pleasing Playlists & 24-Hour Support (Since 2015):
       - Non-stop Bollywood, Punjabi & party mixes that keep guests dancing
       - Open 24 hours support & punctual setup across Rohini & Delhi NCR
   ===================================================================== */
const OWNER_NAME = process.env.OWNER_NAME || 'DJ Suraj';
const SHOP_WORD = 'DJ, event sound, lighting and audio-visual service provider';
const PRODUCT_WORD = 'wedding DJ, Pickup DJ setup for baraat, high-bass live sound, wedding & event lighting, special effects, projector screens, birthday/private party, corporate event or school/kids event';

// Verified Service & Event Category groups (MODEL_SERIES):
const MODEL_SERIES = [
  { n: 'wedding|baraat|sangeet|pickup dj|wedding dj',                          w: 10, variants: [['Wedding & Baraat DJ Setup', 5], ['Mobile Pickup DJ Setup', 5]] },
  { n: 'high bass|bass|live sound|pa system|sound quality|speakers',           w: 10, variants: [['High-Bass Sound & PA System', 5], ['Live Sound Setup', 4]] },
  { n: 'lighting|wedding lighting|event lighting|truss|stage light',           w: 9,  variants: [['Wedding & Event Lighting', 5], ['Stage Truss & Moving-Head Lights', 4]] },
  { n: 'special effects|projector|screen|audio visual|av setup',               w: 9,  variants: [['Stage Special Effects', 5], ['Projector Screen & AV Setup', 4]] },
  { n: 'birthday|private party|corporate|touring dj|school|kids',              w: 9,  variants: [['Birthday & Private Party DJ', 5], ['Corporate & Touring DJ Service', 4], ['School & Kids Event Sound', 4]] },
];

// Dedicated Local SEO Keywords covering Sector 24 Rohini, North West Delhi & Delhi NCR
const SEO_KEYWORDS = [
  'best DJ service in Rohini Delhi',
  'DJ Suraj Rohini Sector 24',
  'wedding DJ and baraat pickup DJ in Rohini',
  'high bass DJ sound system in North West Delhi',
  'DJ service in Delhi NCR',
  'event and wedding lighting services in Rohini',
  'live sound and PA system in Rohini Sector 24',
  'birthday and private party DJ in Rohini Delhi',
  'corporate event DJ and AV setup in Delhi NCR',
  'school event and kids party DJ in Rohini',
  'special effects and projector screen service in Delhi',
  'touring DJ and event sound in North West Delhi',
  'pickup DJ setup near Sector 24 Rohini 110085',
  '24 hour DJ booking service in Rohini Delhi',
  'trusted DJ service in Rohini since 2015',
  'top rated wedding DJ in Rohini Delhi',
];

const KEYWORD_PLACEMENTS = [
  'in the first half of the review (never as the very first words)',
  'somewhere naturally in the middle of the review',
  'near the end of the review',
  'wherever it blends most naturally into a sentence',
];

// Topics: id, prompt text, aur check regex — 100% matched to DJ Suraj Rohini
const TOPICS = {
  location: {
    id: 'location',
    text: 'the convenient North West Delhi base: operating out of Sector 24 Rohini near Shiv Mandir, JJ Colony (110085) and serving Rohini and all of Delhi NCR smoothly',
    must: /rohini|sector 24|shiv mandir|jj colony|north west delhi|delhi ncr|delhi|110085|location|area/i,
  },
  wedding_baraat: {
    id: 'wedding_baraat',
    text: 'electrifying wedding and baraat DJ sets: non-stop wedding, sangeet and baraat hits that keep the whole family dancing all night',
    must: /wedding|weddings|baraat|sangeet|shaadi|dj|dance|dancing|guests/i,
  },
  pickup_dj: {
    id: 'pickup_dj',
    text: 'powerful Pickup DJ setup: loud, clear mobile Pickup DJ rig for baraats and outdoor processions with punchy bass and zero distortion',
    must: /pickup dj|pickup|baraat|mobile|outdoor|loud|bass|setup|dj/i,
  },
  high_bass_live_sound: {
    id: 'high_bass_live_sound',
    text: 'punchy high-bass sound, PA systems and Live Sound: crisp audio clarity, deep thumping bass and balanced volume without harsh screeching',
    must: /bass|high-bass|high bass|sound|live sound|pa system|speaker|speakers|audio|clarity|punchy/i,
  },
  wedding_event_lighting: {
    id: 'wedding_event_lighting',
    text: 'vibrant wedding and event lighting: dynamic stage truss lighting, moving beams and colourful dance-floor lights that transform the venue vibe',
    must: /light|lights|lighting|truss|stage|beam|beams|vibe|venue|setup/i,
  },
  special_effects: {
    id: 'special_effects',
    text: 'memorable special effects services: well-timed stage special effects for couple entries, cake cutting and peak dance moments',
    must: /special effect|special effects|effect|effects|entry|stage|moment|moments/i,
  },
  projector_av_screens: {
    id: 'projector_av_screens',
    text: 'projector screen and special event audio/visual services: clear visual projection and smooth AV sound sync for weddings, parties and corporate events',
    must: /projector|screen|screens|audio\/visual|audio visual|visual|av|display|sync/i,
  },
  birthday_private_party: {
    id: 'birthday_private_party',
    text: 'fun birthday parties and private events: tailored party playlists, smooth sound and lively vibe for family birthdays and private gatherings',
    must: /birthday|private|party|parties|gathering|celebration|friends|family|fun/i,
  },
  corporate_touring: {
    id: 'corporate_touring',
    text: 'professional corporate events and touring DJ services: clean audio/visual setup, disciplined execution and energetic evening sets for corporate gatherings',
    must: /corporate|touring|professional|office|event|events|setup|audio/i,
  },
  school_kids_events: {
    id: 'school_kids_events',
    text: 'engaging school events, school sound functions and kids parties: clear mic/PA audio for school programs and cheerful, age-appropriate music for children’s parties',
    must: /school|kids|kid|children|children's|function|program|mic|sound|party/i,
  },
  energetic_playlists: {
    id: 'energetic_playlists',
    text: 'crowd-pleasing energetic playlists and mixing: smooth transitions across Bollywood, Punjabi and party tracks that read the crowd and keep the dance floor packed',
    must: /playlist|playlists|mix|mixes|song|songs|music|track|tracks|crowd|energetic|dance floor|dancing/i,
  },
  open_24_punctual: {
    id: 'open_24_punctual',
    text: 'open 24 hours booking support and punctual setup: easy to coordinate anytime, arrives on schedule and handles sound checks smoothly before guests arrive',
    must: /24|24 hours|anytime|punctual|on time|time|schedule|setup|coordination|booking|responsive/i,
  },
  legacy_2015_trust: {
    id: 'legacy_2015_trust',
    text: 'trusted Rohini DJ since 2015: nearly a decade of experience in North West Delhi with polite behaviour, reliable equipment and repeat family bookings',
    must: /2015|years|experience|trusted|trust|polite|friendly|reliable|again|recommend|suraj/i,
  },
};

// 14 Top Synced Keywords (CHIPS) — exact labels for frontend page.js + 5 diverse openers per chip
const CHIPS = {
  'All': {
    id: 'chip_all',
    text: 'overall DJ, high-bass sound, wedding/event lighting, special effects, screens and energetic party experience with DJ Suraj Rohini',
    must: /dj|sound|bass|lighting|wedding|baraat|party|music|playlist|rohini|delhi|suraj/i,
  },
  'Wedding & Baraat DJ': {
    id: 'chip_wedding_baraat',
    text: 'high-energy wedding DJ and baraat music sets that keep the bride, groom and guests dancing non-stop',
    must: /wedding|weddings|baraat|sangeet|shaadi|dance|dancing|dj/i,
    forbid: /school|kids party|children's party|corporate|projector/i,
    strictRule: 'Focus strictly on Wedding & Baraat DJ services (weddings, sangeet, baraat dance floor energy). Do NOT mention school events, kids parties, corporate events, or projector screens.',
    personas: [
      'a wedding host in Rohini Delhi who booked DJ Suraj Rohini for a wedding and baraat, thrilled by how non-stop the dance floor stayed',
      'a wedding guest in North West Delhi who loved the punchy bass and Bollywood/Punjabi baraat mixes',
    ],
    buyerLines: [
      'You booked DJ Suraj Rohini for a family wedding and baraat celebration.',
      'You danced at a wedding sangeet and baraat powered by DJ Suraj Rohini.',
    ],
    openers: [
      'start with how nonstop the wedding dance floor stayed from the baraat entry till late night',
      'start with every relative asking who was handling the shaadi and sangeet music',
      'start with the electric energy of the Punjabi and Bollywood baraat mixes',
      'start directly with your honest verdict on their wedding DJ performance without starting with "Booked"',
      'start casually in the middle of a thought about how memorable your cousin’s wedding night felt',
    ],
    middleFlows: [
      'highlight the non-stop Bollywood and Punjabi wedding mixes, punchy bass and smooth transitions that kept every age group dancing',
    ],
    seoKeywords: [
      'wedding DJ and baraat pickup DJ in Rohini',
      'top rated wedding DJ in Rohini Delhi',
      'DJ Suraj Rohini Sector 24',
      'best DJ service in Rohini Delhi',
    ],
  },
  'Pickup DJ Setup': {
    id: 'chip_pickup_dj',
    text: 'loud, punchy mobile Pickup DJ setup for baraats, processions and outdoor celebrations',
    must: /pickup dj|pickup|baraat|outdoor|mobile|bass|loud|setup/i,
    forbid: /school|kids party|corporate|projector screen/i,
    strictRule: 'Focus strictly on the Pickup DJ Setup (mobile vehicle-mounted DJ rig for baraats and outdoor celebrations). Do NOT mention school events, corporate events, or projector screens.',
    personas: [
      'a groom’s brother in Rohini who booked the Pickup DJ setup for the baraat and loved the clean thumping bass on the road',
      'a baraati in North West Delhi impressed by how clear and loud the mobile Pickup DJ sounded outdoors',
    ],
    buyerLines: [
      'You booked their Pickup DJ setup for a grand baraat procession in Delhi.',
      'You danced along with their mobile Pickup DJ rig outdoors.',
    ],
    openers: [
      'start with the clean thumping bass of the mobile Pickup DJ rig echoing cleanly on the road',
      'start with how punctual the Pickup DJ arrival was right before the baraat started',
      'start with zero speaker distortion even at full outdoor baraat volume',
      'start casually with how our whole baraat procession danced non-stop behind the Pickup DJ',
      'start with a plain verdict on why their Pickup DJ setup beats ordinary roadside rigs',
    ],
    middleFlows: [
      'mention the distortion-free high bass, punctual arrival of the Pickup DJ rig and nonstop baraat energy',
    ],
    seoKeywords: [
      'pickup DJ setup near Sector 24 Rohini 110085',
      'wedding DJ and baraat pickup DJ in Rohini',
      'DJ Suraj Rohini Sector 24',
    ],
  },
  'High-Bass & Live Sound': {
    id: 'chip_sound',
    text: 'loud, punchy high-bass sound, professional PA systems and crisp Live Sound without distortion',
    must: /bass|high-bass|high bass|sound|live sound|pa system|speaker|speakers|audio|clarity/i,
    forbid: /projector screen|school function|children's party/i,
    strictRule: 'Focus strictly on High-Bass Sound, PA Systems and Live Sound quality. Do NOT mention projector screens or children’s party planning.',
    personas: [
      'an audio-conscious event host in Rohini Delhi impressed by the deep punchy bass and crystal-clear Live Sound PA speakers',
      'a music lover at a Delhi celebration praising the balanced high-bass audio with zero harsh screeching',
    ],
    buyerLines: [
      'You hired their high-bass sound and Live Sound PA system for an event.',
      'You experienced their crisp Live Sound and punchy bass speakers at a party.',
    ],
    openers: [
      'start with the clean, deep bass thump that had zero harsh distortion even at peak volume',
      'start with how crisp the Live Sound and PA speakers sounded from every corner of the venue',
      'start with the relief of having zero mic screeching or audio dropouts during the whole function',
      'start casually with how much proper sound quality changed the entire mood of the night',
      'start directly with your honest take on their high-bass speaker setup',
    ],
    middleFlows: [
      'highlight the deep thumping bass, zero mic feedback and balanced Live Sound coverage across the venue',
    ],
    seoKeywords: [
      'high bass DJ sound system in North West Delhi',
      'live sound and PA system in Rohini Sector 24',
      'DJ Suraj Rohini Sector 24',
    ],
  },
  'Wedding & Event Lighting': {
    id: 'chip_lighting',
    text: 'concert-style stage truss lighting, Wedding lighting services and vibrant Event lighting setups',
    must: /light|lights|lighting|truss|stage|beam|beams|setup/i,
    forbid: /school function|kids party|projector screen/i,
    strictRule: 'Focus strictly on Wedding Lighting and Event Lighting services (truss lights, moving beams, dance-floor lighting). Do NOT mention school functions or projector screens.',
    personas: [
      'an event host in Delhi NCR who loved how the truss lights and wedding lighting setup elevated the entire stage and photos',
      'a photography-loving guest in Rohini praising the moving beams and vibrant dance-floor lighting',
    ],
    buyerLines: [
      'You booked Wedding and Event lighting services from DJ Suraj Rohini.',
      'You admired their stage truss lighting and dance-floor beams during an event.',
    ],
    openers: [
      'start with how concert-grade the truss lighting and moving beams made the stage look',
      'start with every wedding photo popping brightly thanks to their vibrant event lighting',
      'start with how neatly the truss lights were rigged and synced to the dance floor beats',
      'start casually with the moment the venue lights came on and transformed the whole mood',
      'start with a plain appreciative comment on their clean wedding lighting setup',
    ],
    middleFlows: [
      'describe the dynamic beams, well-synced dance-floor colours and neat truss rigging that made the stage look concert-ready',
    ],
    seoKeywords: [
      'event and wedding lighting services in Rohini',
      'best DJ service in Rohini Delhi',
      'DJ Suraj Rohini Sector 24',
    ],
  },
  'Special Effects': {
    id: 'chip_sfx',
    text: 'crowd-wowing Special Effects services that elevate couple entries, stage performances and dance peaks',
    must: /special effect|special effects|effect|effects|entry|stage|grand/i,
    forbid: /school function|corporate|projector screen/i,
    strictRule: 'Focus strictly on Special Effects services for weddings and events. Do NOT mention school functions, corporate meetings, or projector screens.',
    personas: [
      'a wedding host in Rohini Delhi thrilled by how the special effects made the bride-and-groom entry and dance floor look magical',
      'a family member who loved the exact timing of the stage special effects during peak celebration moments',
    ],
    buyerLines: [
      'You booked Special Effects services along with your event setup here.',
      'You witnessed their stage special effects during a grand wedding entry.',
    ],
    openers: [
      'start with the magical bride-and-groom entry elevated by their well-timed special effects',
      'start with guests pulling out their phones the second the stage special effects fired up',
      'start with how safe, neat and spot-on the timing of their special effects felt',
      'start casually with how those special effects turned a regular stage moment into a highlight',
      'start with a plain compliment on the wow-factor of their celebration effects',
    ],
    middleFlows: [
      'highlight the neat timing, safe execution and visual wow-factor of their stage special effects',
    ],
    seoKeywords: [
      'special effects and projector screen service in Delhi',
      'DJ Suraj Rohini Sector 24',
      'best DJ service in Rohini Delhi',
    ],
  },
  'Projector & AV Screens': {
    id: 'chip_screens',
    text: 'clear Projector screen services and Special event audio/visual setups for weddings, tributes and presentations',
    must: /projector|screen|screens|audio\/visual|audio visual|visual|av|display/i,
    forbid: /pickup dj|baraat|kids party/i,
    strictRule: 'Focus strictly on Projector Screen services and Special Event Audio/Visual setups. Do NOT mention Pickup DJ, baraat, or kids parties.',
    personas: [
      'an event organizer in Delhi NCR who booked projector screens and AV sound from DJ Suraj Rohini and appreciated the crisp display and clean audio sync',
      'a family host who ran a wedding video tribute on their bright projector screen without a single glitch',
    ],
    buyerLines: [
      'You booked Projector Screen and Audio/Visual services from DJ Suraj Rohini.',
      'You used their AV screen setup for a family video montage and event presentation.',
    ],
    openers: [
      'start with how bright and clear the projector screen looked even from the back row',
      'start with zero audio-video lag during our family tribute and presentation',
      'start with how smoothly the AV team tested and synced the projector screens ahead of time',
      'start casually with how neat the audio/visual display setup looked at the venue',
      'start with a direct verdict on their reliable projector screen service',
    ],
    middleFlows: [
      'mention the smooth setup, bright screen clarity and well-balanced audio/visual coordination throughout the event',
    ],
    seoKeywords: [
      'special effects and projector screen service in Delhi',
      'corporate event DJ and AV setup in Delhi NCR',
      'DJ Suraj Rohini Sector 24',
    ],
  },
  'Birthday & Private Parties': {
    id: 'chip_birthday_private',
    text: 'lively Birthday parties, Private events and Special events with custom mixes and compact or full sound',
    must: /birthday|private|party|parties|celebration|gathering|friends|family/i,
    forbid: /baraat|pickup dj|school function|corporate/i,
    strictRule: 'Focus strictly on Birthday Parties and Private Events. Do NOT mention baraat, Pickup DJ, school functions, or corporate events.',
    personas: [
      'a family host in Rohini Delhi who booked DJ Suraj Rohini for a milestone birthday / private party and loved the fun playlist and crisp sound',
      'a friend attending a private party in North West Delhi who enjoyed every song request played smoothly',
    ],
    buyerLines: [
      'You booked DJ Suraj Rohini for a birthday / private party celebration.',
      'You hosted a lively private gathering with their DJ and sound setup.',
    ],
    openers: [
      'start with how much friends and family danced at our milestone birthday party',
      'start with the lively private-party playlist that played every song request right on cue',
      'start with how neatly their sound rig fit our private party venue without crowding the space',
      'start casually with how upbeat the whole birthday evening felt thanks to the music',
      'start with a plain comment on why our private celebration turned out super fun',
    ],
    middleFlows: [
      'mention how cleanly they fit the sound and lighting into the party space and played crowd-pleasing tracks on request',
    ],
    seoKeywords: [
      'birthday and private party DJ in Rohini Delhi',
      'best DJ service in Rohini Delhi',
      'DJ Suraj Rohini Sector 24',
    ],
  },
  'Corporate & Touring DJ': {
    id: 'chip_corporate_touring',
    text: 'disciplined Corporate events, Touring DJ services and Special event audio/visual support across Delhi NCR',
    must: /corporate|touring|office|professional|event|events|audio/i,
    forbid: /baraat|pickup dj|kids party|school function/i,
    strictRule: 'Focus strictly on Corporate Events and Touring DJ services. Do NOT mention baraat, Pickup DJ, kids parties, or school functions.',
    personas: [
      'a corporate event coordinator in Delhi NCR who hired DJ Suraj Rohini for an annual corporate gathering and appreciated the punctual AV setup and upbeat after-party set',
      'an office team member in Delhi praising the disciplined mic/PA sound and energetic corporate DJ night',
    ],
    buyerLines: [
      'You hired DJ Suraj Rohini for a corporate gathering / touring event in Delhi NCR.',
      'You attended an office annual party handled by their touring DJ team.',
    ],
    openers: [
      'start with how disciplined and punctual the sound check was before our corporate event started',
      'start with crisp mic audio during office speeches followed by an upbeat corporate after-party set',
      'start with how smoothly their touring DJ team handled our entire Delhi NCR event',
      'start casually with colleagues still talking about how fun the annual corporate DJ night was',
      'start with a straightforward verdict on their professional corporate audio and DJ execution',
    ],
    middleFlows: [
      'highlight the crisp mic/PA clarity during speeches followed by an energetic DJ set that got the whole team dancing',
    ],
    seoKeywords: [
      'corporate event DJ and AV setup in Delhi NCR',
      'touring DJ and event sound in North West Delhi',
      'DJ service in Delhi NCR',
    ],
  },
  'School & Kids Events': {
    id: 'chip_school_kids',
    text: 'well-managed School events, School sound functions, Kid events and Children’s party planning',
    must: /school|kids|kid|children|children's|function|program|party/i,
    forbid: /baraat|pickup dj|corporate|cocktail/i,
    strictRule: 'Focus strictly on School Events, School Sound Functions, Kid Events and Children’s Party Planning. Do NOT mention baraat, Pickup DJ, or corporate parties.',
    personas: [
      'a school coordinator or parent in Rohini Delhi who booked DJ Suraj Rohini for a school sound function / children’s party and loved the clean audio and kid-friendly energy',
      'a parent hosting a children’s party in North West Delhi pleased with the cheerful age-appropriate music',
    ],
    buyerLines: [
      'You booked DJ Suraj Rohini for a school sound function / kids event in Rohini.',
      'You organized a children’s party with their sound and music team.',
    ],
    openers: [
      'start with how clear the microphones and speakers stayed throughout our school sound function',
      'start with how cheerfully all the kids danced to the fun, age-appropriate party music',
      'start with how patiently the team managed stage tracks for every school performance',
      'start casually with parents appreciating the clean, well-balanced volume for a kids event',
      'start with a plain thank-you for making our children’s party lively and well-organized',
    ],
    middleFlows: [
      'highlight the clear mic/PA audio for announcements and performances alongside cheerful, fun music that kept kids engaged',
    ],
    seoKeywords: [
      'school event and kids party DJ in Rohini',
      'best DJ service in Rohini Delhi',
      'DJ Suraj Rohini Sector 24',
    ],
  },
  'Energetic Party Mixes': {
    id: 'chip_playlists',
    text: 'crowd-pleasing playlists and energetic Bollywood, Punjabi & party mixes that keep guests dancing non-stop',
    must: /playlist|playlists|mix|mixes|song|songs|music|track|tracks|crowd|energetic|dancing/i,
  },
  'Open 24 Hours Support': {
    id: 'chip_24_hours',
    text: '24-hour open booking availability, quick coordination and punctual setup before the event starts',
    must: /24|24 hours|anytime|punctual|on time|schedule|coordination|booking|responsive/i,
  },
  'Trusted Since 2015': {
    id: 'chip_legacy_2015',
    text: 'operating in Rohini Sector 24 since 2015 with 4.9-star reliability, solid equipment and polite staff',
    must: /2015|years|experience|trusted|trust|polite|reliable|suraj/i,
  },
  'Rohini & Delhi NCR': {
    id: 'chip_location',
    text: 'based near Shiv Mandir, JJ Colony, Sector 24, Rohini (110085) serving North West Delhi and all of Delhi NCR',
    must: /rohini|sector 24|shiv mandir|jj colony|north west delhi|delhi ncr|delhi|110085|location/i,
  },
};

const ALL_TOPICS = [
  'location', 'wedding_baraat', 'pickup_dj', 'high_bass_live_sound',
  'wedding_event_lighting', 'special_effects', 'projector_av_screens',
  'birthday_private_party', 'corporate_touring', 'school_kids_events',
  'energetic_playlists', 'open_24_punctual', 'legacy_2015_trust',
];

const SUPPORTING_TOPICS = [
  'location', 'energetic_playlists', 'open_24_punctual', 'legacy_2015_trust',
];

const PERSONAS = [
  { id: 'rohini_wedding_host', cls: 'upper', text: 'a family host from Rohini Delhi who booked DJ Suraj Rohini for a wedding and baraat, thrilled with the punchy bass, truss lighting and nonstop dancing' },
  { id: 'north_west_local', cls: 'mass', text: 'a local resident from Sector 24 Rohini / North West Delhi, speaks plain and natural, short sentences, a little loose grammar is fine' },
  { id: 'party_organizer', cls: 'middle', text: 'someone who organized a birthday or private party in Delhi NCR and loved the energetic playlists and clean sound setup' },
  { id: 'corporate_planner', cls: 'upper', text: 'an event coordinator in Delhi NCR who hired DJ Suraj Rohini for corporate sound, projector screens and evening DJ, pleased with the punctuality' },
  { id: 'school_parent', cls: 'middle', text: 'a parent or school event organizer in Rohini who booked their school sound function / kids event setup, happy with clear audio and friendly behaviour' },
  { id: 'blunt', cls: 'mass', text: 'a straightforward no-nonsense client, few words, says only what mattered about loud punchy bass and good song selection' },
];

const WRITING_STYLES = [
  'neat spelling and proper grammar',
  'casual WhatsApp-style typing, relaxed',
  'all small letters, casual typing, no capital letters',
  'simple and direct everyday typing',
];

const HINGLISH_LEVELS = [
  'mostly Hindi words, only a few English words like DJ, high bass, sound, lighting, baraat, pickup DJ, playlist, party, wedding, Rohini',
  'half Hindi, half English words',
  'Hindi grammar but many common English words mixed in',
];

// 10 diverse opener angles (prevents repeating "Booked / Hired / Rohini me...")
const OPENERS = [
  'start with the deep, punchy high-bass sound that had zero distortion even at full volume',
  'start with how nonstop the dance floor stayed with their Bollywood and Punjabi mixes',
  'start with the concert-grade stage truss lighting, moving beams or special effects',
  'start with guests asking who was running the music and sound setup',
  'start with how punctual the sound check and 24-hour booking coordination felt',
  'start with a personal family celebration (wedding, baraat, birthday or corporate event) without starting with "Booked" or "Hired"',
  'start with the loud, clear outdoor energy of their mobile Pickup DJ rig',
  'start directly with your honest verdict on DJ Suraj’s mixing and crowd sense',
  'start in the middle of a thought about why families in Rohini have trusted them since 2015',
  'start with how crisp the Live Sound PA speakers or projector AV screens performed',
];

const MIDDLE_FLOWS = [
  'highlight the punchy high-bass sound, clean Live Sound PA speakers and zero distortion even at full party energy',
  'mention the crowd-pleasing Bollywood and Punjabi mixes that read the vibe and kept the dance floor packed',
  'describe the vibrant wedding/event truss lighting, stage special effects or crisp projector screen audio/visual setup',
  'talk about the punctual setup, polite coordination from DJ Suraj and team, and 24-hour booking availability in Rohini Sector 24',
];

const ENDINGS = [
  'end with a small heartfelt thanks to DJ Suraj and the team',
  'end by recommending DJ Suraj Rohini to anyone planning a wedding or party in Rohini and Delhi NCR',
  'end by saying you will definitely book them again for future family events',
  'just stop naturally after your last point, no wrap-up line',
];

const BUYER_LINES = [
  'You booked DJ Suraj Rohini for a wedding, baraat and stage lighting setup.',
  'You hired their Pickup DJ setup and high-bass sound for a family celebration.',
  'You booked them for a birthday / private party in Rohini Delhi.',
  'You used their Live Sound, projector screens and DJ for a corporate or school event.',
];

// Diverse openings in every concise 20–50 word tone sample
const EXAMPLES = {
  ENGLISH: [
    'Punchy high-bass sound and nonstop Bollywood mixes kept our whole wedding dance floor packed with DJ Suraj Rohini.',
    'Punctual setup, vibrant truss lighting and zero audio distortion made our cousin’s baraat in Sector 24 North West Delhi super lively.',
    'Every guest kept asking about the DJ at our private party in Rohini. Clean PA sound, quick 24-hour coordination and energetic mixing that genuinely read the crowd.',
  ],
  HINGLISH: [
    'punchy high-bass sound aur nonstop punjabi mixes ne shaadi ka poora mahol bana diya, DJ Suraj Rohini ki mixing kamaal hai.',
    'humari family wedding me Pickup DJ aur stage lighting bilkul time par ready mili, koi distortion nahi tha aur sab guests khul kar naache.',
    '24 hours coordination aur solid bass quality ki wajah se Sector 24 Rohini me yeh best DJ service lagi, lighting aur special effects bhi shandaar the.',
  ],
};

/* =====================================================================
   ENGINE  (Permanent 3–6 Line / 20–50 Word Rotation + Strict Opening Diversity)
   ===================================================================== */
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const chance = (p) => Math.random() < p;
const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);
const countWords = (t) => t.trim().split(/\s+/).filter(Boolean).length;

function pickWeighted(items) {
  const total = items.reduce((s, i) => s + i.w, 0);
  let r = Math.random() * total;
  for (const i of items) {
    if ((r -= i.w) <= 0) return i;
  }
  return items[0];
}

function pickModel(recentModels) {
  const flat = [];
  for (const sr of MODEL_SERIES) {
    const total = sr.variants.reduce((a, v) => a + v[1], 0);
    for (const [name, vw] of sr.variants) {
      if (recentModels.includes(name)) continue;
      flat.push({ name, series: sr.n, w: sr.w * (vw / total) });
    }
  }
  return pickWeighted(flat.length ? flat : [{ name: MODEL_SERIES[0].variants[0][0], series: MODEL_SERIES[0].n, w: 1 }]);
}

/* ---- Permanent Concise Length System (3 to 6 Lines · Strictly 20 to 50 Words) ---- */
const LENGTHS = [
  {
    w: 26,
    lines: 3,
    bucket: 'compact',
    min: 20,
    max: 27,
    rule: 'STRICTLY THREE crisp lines (2 natural sentences, 20 to 27 words total). Keep it concise and punchy.',
  },
  {
    w: 30,
    lines: 4,
    bucket: 'balanced',
    min: 28,
    max: 35,
    rule: 'FOUR neat lines (2 to 3 sentences, 28 to 35 words total). Balanced, natural and specific.',
  },
  {
    w: 26,
    lines: 5,
    bucket: 'balanced',
    min: 36,
    max: 43,
    rule: 'FIVE natural lines (3 sentences, 36 to 43 words total). Share concrete sound, lighting and crowd-energy details concisely.',
  },
  {
    w: 18,
    lines: 6,
    bucket: 'detailed',
    min: 44,
    max: 50,
    rule: 'SIX crisp lines (3 to 4 sentences, 44 to 50 words total — NEVER exceed 50 words).',
  },
];

const SERVER_LENGTHS = [];
const SERVER_OPENERS = [];
const SERVER_KWS = [];

function chooseLength(recent, minLines = 3) {
  const history = recent.length ? recent : SERVER_LENGTHS;
  const lastEntries = history.filter((r) => r && r.lines).slice(-3);
  const lastLines = lastEntries.map((r) => r.lines);
  const lastBucket = lastEntries.length
    ? lastEntries[lastEntries.length - 1].bucket ||
      (lastEntries[lastEntries.length - 1].lines <= 3
        ? 'compact'
        : lastEntries[lastEntries.length - 1].lines <= 5
          ? 'balanced'
          : 'detailed')
    : null;

  let pool = LENGTHS.filter((x) => x.lines >= minLines);

  if (lastBucket) {
    const diffBucket = pool.filter((x) => x.bucket !== lastBucket);
    if (diffBucket.length) pool = diffBucket;
  }

  const freshLines = pool.filter((x) => !lastLines.includes(x.lines));
  if (freshLines.length) pool = freshLines;

  return pickWeighted(pool);
}

function choosePersona(recent) {
  const lastVoices = recent.map((r) => r.voice).filter(Boolean).slice(-12);
  const lastClass = recent.map((r) => r.cls).filter(Boolean).slice(-2);

  let pool = PERSONAS.filter((v) => !lastVoices.includes(v.id));
  if (lastClass.length === 2 && lastClass[0] === lastClass[1]) {
    const diffClass = pool.filter((v) => v.cls !== lastClass[1]);
    if (diffClass.length) pool = diffClass;
  }
  return pick(pool.length ? pool : PERSONAS);
}

function chooseTopic(recent) {
  const last = recent.map((r) => r.topic).filter(Boolean).slice(-12);
  const pool = ALL_TOPICS.filter((t) => !last.includes(t));
  return TOPICS[pick(pool.length ? pool : ALL_TOPICS)];
}

// Single-keyword selection only
function chosenChips(body) {
  const labels = Array.isArray(body.selectedChips) ? body.selectedChips : [];
  const valid = labels.filter((l) => typeof l === 'string' && CHIPS[l]).slice(0, 1);
  return valid.map((l) => ({ label: l, ...CHIPS[l] }));
}

function chooseFrom(list, key, recent, n = 8, serverFallback = []) {
  const clientUsed = recent.map((r) => r[key]).filter((v) => v !== undefined && v !== null);
  const combined = [...serverFallback, ...clientUsed].slice(-n);
  let pool = list.filter((x) => !combined.includes(x));
  if (!pool.length && list.length > 2) {
    const lastTwo = combined.slice(-2);
    pool = list.filter((x) => !lastTwo.includes(x));
  }
  return pick(pool.length ? pool : list);
}

function chooseKeyword(recent, allowedList = SEO_KEYWORDS) {
  let used = recent.map((r) => r.seo).filter(Boolean).slice(-15);
  if (!used.length) used = SERVER_KWS.slice(-15);
  const pool = allowedList.filter((k) => !used.includes(k));
  return pick(pool.length ? pool : allowedList);
}

const BANNED_OPENINGS = [
  'Great', 'Best', 'Amazing', 'Excellent', 'Highly recommend', 'Bhai', 'Superb', 'Awesome', 'The staff here',
  'Outstanding', 'Fantastic', 'Wonderful', 'Perfect', 'Must visit', 'Trust me',
];

const AI_PHRASES = /seamless|hassle[- ]free|top[- ]notch|look no further|go-to|game[- ]changer|one[- ]stop|unparalleled|exceptional|impeccable|commendable|must[- ]visit|highly recommended|hands down|truly|delighted|kudos|—|–/i;

const DANGLING = new Set([
  'to', 'aur', 'ki', 'ke', 'ka', 'se', 'me', 'mein', 'par', 'pe', 'ko', 'toh',
  'and', 'but', 'the', 'a', 'an', 'of', 'in', 'on', 'for', 'with', 'at', 'that',
  'so', 'if', 'or', 'because', 'jo', 'jab', 'agar', 'lekin', 'ya', 'jaise', 'kyunki',
]);

const HINDI_WORDS = new Set([
  'hai', 'hain', 'nahi', 'nahin', 'bahut', 'bohot', 'bhot', 'mera', 'meri', 'mere', 'mujhe', 'hume',
  'aur', 'ki', 'ke', 'ka', 'ko', 'se', 'par', 'pe', 'tha', 'thi', 'kiya', 'mila', 'mil', 'gaya', 'gayi',
  'liya', 'wala', 'wale', 'jo', 'kaafi', 'accha', 'acha', 'achha', 'sach', 'yahan', 'yaha', 'kar', 'karke', 'raha',
  'rahe', 'rahi', 'laga', 'lagi', 'bilkul', 'ekdum', 'sab', 'kuch', 'koi', 'phir', 'fir', 'bhi', 'toh', 'lekin',
  'isliye', 'abhi', 'dekh', 'dekha', 'diya', 'dikhaya', 'samjhaya', 'sahi', 'mahol', 'shaadi', 'aap', 'aapne',
  'paise', 'kam', 'jyada', 'zyada', 'badhiya', 'mast', 'yaar', 'mein', 'yeh', 'ye', 'woh', 'wo', 'ne', 'hu', 'hun', 'tak', 'wahan', 'sabse',
]);

const KW_STOP_WORDS = new Set([
  'dj', 'suraj', 'rohini', 'sector', '24', 'delhi', 'ncr', 'north', 'west',
  'shiv', 'mandir', 'jj', 'colony', 'service', 'best', 'near', 'in', 'and', 'for',
]);

/* ------------------ Memory & 120-Review Anti-Repetition (Upgraded Opening Guards) ------------------ */
const HISTORY = [];
const HITS = new Map();

const cleanTokens = (text) => text.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(Boolean);
const firstWordOf = (text) => cleanTokens(text)[0] || '';
const opening2Of = (text) => cleanTokens(text).slice(0, 2).join(' ');
const openingOf = (text) => cleanTokens(text).slice(0, 3).join(' ');

const wordSet = (t) =>
  new Set(
    t
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 2 && !KW_STOP_WORDS.has(w))
  );

function tooSimilar(text, recent) {
  const open3 = openingOf(text);
  const open2 = opening2Of(text);
  const w1 = firstWordOf(text);

  const clientOpen3 = recent.map((r) => r.open).filter(Boolean);
  const clientOpen2 = recent.map((r) => r.open2 || (r.open ? r.open.split(' ').slice(0, 2).join(' ') : '')).filter(Boolean);
  const clientFirst4 = recent.slice(-4).map((r) => r.first || (r.open ? r.open.split(' ')[0] : '')).filter(Boolean);

  // Guard 1: Exact 3-word or 2-word opening repeat in client window
  if (clientOpen3.includes(open3) || clientOpen2.includes(open2)) return true;

  // Guard 2: Same starting word (e.g. "Booked", "Hired", "Rohini") within last 4 reviews
  if (w1 && clientFirst4.includes(w1)) return true;

  const serverLast4First = HISTORY.slice(-4).map((h) => h.first).filter(Boolean);
  if (w1 && serverLast4First.includes(w1)) return true;

  const serverLast25Open2 = HISTORY.slice(-RECENT_WINDOW).map((h) => h.open2).filter(Boolean);
  if (open2 && serverLast25Open2.includes(open2)) return true;

  // Guard 3: 120-review full history check for exact 3-word opening & >36% word overlap
  const ws = wordSet(text);
  for (const h of HISTORY) {
    if (h.open === open3) return true;
    if (ws.size < 7 || h.ws.size < 7) continue;
    let inter = 0;
    for (const w of ws) if (h.ws.has(w)) inter++;
    const union = ws.size + h.ws.size - inter || 1;
    if (inter / union > 0.36) return true;
  }
  return false;
}

function remember(text) {
  HISTORY.push({
    first: firstWordOf(text),
    open2: opening2Of(text),
    open: openingOf(text),
    ws: wordSet(text),
  });
  while (HISTORY.length > HISTORY_SIZE) HISTORY.shift();
}

function getRecentAvoidOpenings(recent, extraAvoid = []) {
  const fromClient = recent.slice(-8).map((r) => r.open2 || r.open).filter(Boolean);
  const fromServer = HISTORY.slice(-8).map((h) => h.open2).filter(Boolean);
  const firstWords = [
    ...recent.slice(-4).map((r) => r.first || (r.open ? r.open.split(' ')[0] : '')),
    ...HISTORY.slice(-4).map((h) => h.first),
  ].filter(Boolean);
  return [...new Set([...extraAvoid, ...fromClient, ...fromServer, ...firstWords])].slice(0, 14);
}

function rateLimited(request) {
  const ip = (request.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim();
  const now = Date.now();
  const arr = (HITS.get(ip) || []).filter((t) => now - t < 5 * 60 * 1000);
  arr.push(now);
  HITS.set(ip, arr);
  if (HITS.size > 2000) {
    for (const [k, v] of HITS) if (!v.some((t) => now - t < 5 * 60 * 1000)) HITS.delete(k);
  }
  return arr.length > 35;
}

/* ------------------ Auto-Repair & Cleaning Pipeline ------------------ */
function scrubRobotic(text) {
  const startedUpper = /^[A-Z]/.test(text);
  let t = text
    .replace(/\s*[—–]\s*/g, ', ')
    .replace(/\btruly\s+/gi, '')
    .replace(/\bseamless(ly)?\b/gi, (m, ly) => (ly ? 'smoothly' : 'smooth'))
    .replace(/\bhassle[- ]free\b/gi, 'easy')
    .replace(/\btop[- ]notch\b/gi, 'very good')
    .replace(/\bexceptional(ly)?\b/gi, (m, ly) => (ly ? 'very' : 'very good'))
    .replace(/\bimpeccabl(e|y)\b/gi, (m, e) => (e === 'y' ? 'very well' : 'very good'))
    .replace(/\bcommendable\b/gi, 'good')
    .replace(/\bunparalleled\b/gi, 'very good')
    .replace(/\bgo-to\b/gi, 'favourite')
    .replace(/\bgame[- ]changer\b/gi, 'big plus')
    .replace(/\bone[- ]stop\b/gi, 'complete')
    .replace(/\bmust[- ]visit\b/gi, 'worth visiting')
    .replace(/\bhighly recommended\b/gi, 'recommended')
    .replace(/\bhands down,?\s*/gi, '')
    .replace(/\bdelighted\b/gi, 'happy')
    .replace(/\bkudos( to)?\b/gi, (m, to) => (to ? 'thanks to' : 'thanks'));
  t = t.replace(/\s{2,}/g, ' ').replace(/\s+([.,])/g, '$1').trim();
  if (startedUpper && /^[a-z]/.test(t)) t = t[0].toUpperCase() + t.slice(1);
  return t;
}

function cleanReview(text, useFullStop) {
  let t = text
    .replace(/[*#]/g, '')
    .replace(/^["'`\s]+|["'`\s]+$/g, '')
    .replace(/\s*\n+\s*/g, ' ')
    .replace(/[—–]/g, ', ');

  if (useFullStop) {
    t = t
      .replace(/!+/g, '.')
      .replace(/\.{2,}|…/g, '.')
      .replace(/\s+([.,])/g, '$1')
      .replace(/\.(?=[A-Za-z])/g, '. ')
      .replace(/\.\s*\./g, '.')
      .replace(/,\s*\./g, '.');
  } else {
    t = t
      .replace(/!+/g, ',')
      .replace(/\.{2,}|…/g, ' ')
      .replace(/\.\s+/g, ', ')
      .replace(/\.+$/g, '');
  }

  return t
    .replace(/,\s*,/g, ',')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function fixCutOff(text) {
  let parts = text.trim().replace(/[,\-\s]+$/g, '').split(/\s+/);
  while (parts.length > 5) {
    const last = parts[parts.length - 1].toLowerCase().replace(/[^a-z]/g, '');
    if (!DANGLING.has(last)) break;
    parts.pop();
    parts = parts.join(' ').replace(/[,\-\s]+$/g, '').split(/\s+/);
  }
  return parts.join(' ');
}

function trimToLimit(text, maxWords, stillOk) {
  const m = text.match(/^([\s\S]*?)([\s\uFE0F\u200D\p{Extended_Pictographic}]*)$/u);
  const core = m ? m[1].trim() : text;
  const tail = m ? m[2].trim() : '';
  const sentences = core.split(/(?<=[.,])\s+/).filter(Boolean);

  while (countWords(sentences.join(' ')) > maxWords && sentences.length > 2) {
    let removed = false;
    for (let i = sentences.length - 1; i >= 1; i--) {
      const test = sentences.filter((_, j) => j !== i).join(' ');
      if (!stillOk(test)) continue;
      sentences.splice(i, 1);
      removed = true;
      break;
    }
    if (!removed) break;
  }
  const out = sentences.join(' ');
  return tail ? `${out} ${tail}` : out;
}

function finalizeReview(text, useFullStop) {
  const m = text.match(/^([\s\S]*?)([\s\p{Extended_Pictographic}\uFE0F\u200D]*)$/u);
  let core = (m ? m[1] : text).replace(/[,;:\-\s]+$/g, '').trim();
  const tail = (m ? m[2] : '').replace(/\s+/g, '');

  if (useFullStop) {
    if (!/\.$/.test(core)) core += '.';
  } else {
    core = core.replace(/\.+$/g, '').trim();
  }
  return tail ? `${core} ${tail}` : core;
}

function looksCutOff(text) {
  const last = text.split(/\s+/).pop().toLowerCase().replace(/[^a-z]/g, '');
  return DANGLING.has(last) || /[,\-]$/.test(text.trim());
}

function hindiCount(text) {
  return text.toLowerCase().replace(/[^a-z\s]/g, ' ').split(/\s+/).filter((w) => HINDI_WORDS.has(w)).length;
}

function languageOk(text, language, words) {
  const h = hindiCount(text);
  if (language === 'HINGLISH') return h >= Math.max(2, Math.floor(words * 0.18));
  return h <= 2;
}

function startsBanned(text) {
  const t = text.trim().toLowerCase();
  return BANNED_OPENINGS.some((b) => t.startsWith(b.toLowerCase()));
}

/* ------------------ Compressed Prompt Builder (3–6 Lines + Fresh Openings) ------------------ */
function buildPrompt(body, recent, extraAvoidOpenings = []) {
  const language = body.language === 'HINGLISH' ? 'HINGLISH' : 'ENGLISH';
  const businessName = String(body.businessName || 'DJ Suraj Rohini').slice(0, 120);
  const category = String(body.category || 'DJ SERVICE, HIGH-BASS SOUND, LIGHTING & EVENT AV IN ROHINI, DELHI').slice(0, 200);
  const description = String(
    body.description ||
      '4.9-star rated DJ and event-sound provider operating since 2015 from House No. B-115, B-116, near Shiv Mandir, JJ Colony, Sector 24, Rohini, Delhi 110085 (open 24 hours), serving Rohini and Delhi NCR for weddings, baraats, Pickup DJ setups, high-bass PA & Live Sound, wedding & event lighting, special effects, projector screens, audio/visual setups, birthday & private parties, corporate events, touring DJ and school/kids events.'
  ).slice(0, 600);
  const city = String(body.city || 'Sector 24, Rohini, Delhi').slice(0, 120);

  const recentModels = recent.map((r) => r.model).filter(Boolean).slice(-6);
  const chips = chosenChips(body);
  const activeChip = chips[0] || null;
  const isStrictChip = Boolean(activeChip && activeChip.strictRule);

  const length = chooseLength(recent, 3);
  const isDetailed = length.bucket === 'detailed';

  const picked = !isStrictChip && chance(0.55) ? pickModel(recentModels) : null;
  const model = picked ? picked.name : null;

  const persona = isStrictChip
    ? { id: `chip_${activeChip.id}`, cls: 'middle', text: pick(activeChip.personas) }
    : choosePersona(recent);

  const primaryTopic = activeChip
    ? { id: activeChip.id, text: activeChip.text, must: activeChip.must, forbid: activeChip.forbid || null }
    : chooseTopic(recent);
  const extraChips = [];

  let bonusTopic = null;
  if (length.lines >= 5 && (isDetailed || chance(0.55))) {
    const bonusPool = isStrictChip ? SUPPORTING_TOPICS : ALL_TOPICS;
    const recentTopics = recent.map((r) => r.topic).filter(Boolean).slice(-12);
    const freshPool = bonusPool.filter((t) => t !== primaryTopic.id && !recentTopics.includes(t));
    const candidateKey = pick(freshPool.length ? freshPool : bonusPool.filter((t) => t !== primaryTopic.id));
    if (candidateKey && TOPICS[candidateKey]) bonusTopic = TOPICS[candidateKey];
  }

  // Both strict chips and All mode now rotate openers with server + client memory!
  const opener = isStrictChip
    ? chooseFrom(activeChip.openers, 'opener', recent, 4, SERVER_OPENERS)
    : chooseFrom(OPENERS, 'opener', recent, 9, SERVER_OPENERS);
  const middleFlow = isStrictChip
    ? pick(activeChip.middleFlows)
    : chooseFrom(MIDDLE_FLOWS, 'mid', recent, 5);
  const ending = chooseFrom(ENDINGS, 'ending', recent, 5);

  const hasSpellingSlip = chance(0.10);
  const style = hasSpellingSlip
    ? 'casual WhatsApp typing with 1 or 2 natural human spelling slips (like real party guests typing fast on phone)'
    : pick(WRITING_STYLES);
  const useFullStop = chance(0.80);
  const hinglishLevel = pick(HINGLISH_LEVELS);
  const buyerLine = isStrictChip
    ? pick(activeChip.buyerLines) + ' '
    : chance(0.5)
      ? pick(BUYER_LINES) + ' '
      : '';

  const mentionName = chance(0.45);
  const mentionArtist = primaryTopic.id === 'legacy_2015_trust' ? chance(0.65) : chance(0.28);
  const useEmoji = chance(0.08);

  const seo = chooseKeyword(recent, isStrictChip ? activeChip.seoKeywords : SEO_KEYWORDS);
  const kwPlacement = pick(KEYWORD_PLACEMENTS);
  const avoidOpenings = getRecentAvoidOpenings(recent, extraAvoidOpenings);

  const languageBlock =
    language === 'HINGLISH'
      ? `LANGUAGE: HINGLISH = Hindi sentences typed in Roman/English letters like a Delhi / Rohini customer on WhatsApp. Level: ${hinglishLevel}. Hindi grammar (hai, tha, kiya, mila, nahi, bahut, aur, ke liye). DJ/sound/lighting/SEO words can stay in English. Never write a full English sentence. No Devanagari.`
      : `LANGUAGE: Simple natural Indian English. Do not use Hindi words.`;

  const examples = shuffle(EXAMPLES[language]).map((e) => `- ${e}`).join('\n');

  const punctuationRule = useFullStop
    ? `- FULL STOPS: End every sentence with a full stop (.) and end the review with a full stop (.). No exclamation marks or dashes.`
    : `- NO FULL STOPS: Do NOT use a full stop (.) anywhere. Use commas, "aur"/"and", or natural flow.`;

  const prompt = `${languageBlock}

You are ${persona.text}. ${buyerLine}You booked or experienced this ${SHOP_WORD} for ${isStrictChip ? activeChip.text : PRODUCT_WORD} and are writing a Google Maps review.
Business: ${businessName} (${city}) | ${category}
About: ${description}

Tone samples (feel only — NEVER copy their opening words or sentence structure):
${examples}

THIS REVIEW:
- TARGET LENGTH (CRITICAL — DO NOT EXCEED 50 WORDS): ${length.rule} Stay strictly between ${length.min} and ${length.max} words (overall hard limit: 20 to 50 words max).
- Main topic: ${primaryTopic.text}.
${isStrictChip ? `- STRICT SERVICE BOUNDARY: ${activeChip.strictRule}` : ''}
${bonusTopic ? `- Also weave in a brief natural mention of ${bonusTopic.text}.` : '- Keep it focused strictly on the main topic.'}
- Style: ${style}.
- Opening angle: ${opener}.
${length.lines >= 4 ? `- Middle flow: ${middleFlow}.` : ''}
- Ending: ${ending}.
- SEO KEYWORD (MANDATORY): Naturally include the phrase "${seo}" ${kwPlacement}.
${mentionName ? `- Mention "DJ Suraj Rohini" once naturally.` : '- Do not repeat the full business name.'}
${model ? `- You may mention ${model}.` : ''}
${mentionArtist ? `- Mention "${OWNER_NAME}" once naturally.` : '- Do not name any person.'}
${useEmoji ? '- One emoji at the very end is allowed.' : '- No emojis.'}

RULES:
- ONE single paragraph. No line breaks, bullets, or title.
${punctuationRule}
- Never start with: ${BANNED_OPENINGS.join(', ')}.
${avoidOpenings.length ? `- FRESH OPENING MANDATORY: Do NOT start your review with any of these recently used opening words/phrases: ${avoidOpenings.join(', ')}.` : ''}
- Sound like a real human host or party guest praising from the heart, not an ad. No hashtags, slogans, keyword stuffing, or heavy marketing words.
- SERVICE ACCURACY: Only mention verified services of DJ Suraj Rohini (Wedding & Baraat DJ, Pickup DJ setup, High-Bass Sound & PA systems, Live Sound, Wedding & Event Lighting, Special Effects, Projector Screens & Audio/Visual services, Birthday & Private Parties, Corporate Events, Touring DJ, School Events / School Sound Functions & Kids Events). Never mention catering, photography, or venue rooms.
- No fake facts: no other DJ names, no exact rupee event fees (like ₹15,000 or ₹1,50,000), no fake discount percentages.
- Complete thought only. Output ONLY the review text.`;

  return { prompt, length, persona, topic: primaryTopic, extraChips, opener, middleFlow, ending, seo, model, language, useFullStop };
}

async function callGemini(apiKey, payload, signal) {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal,
    }
  );
  const data = await res.json();
  return { res, data };
}

/* ------------------ Single-Shot Attempt + Auto-Repair (Hard 20–50 Word Cap) ------------------ */
async function attempt(apiKey, body, recent, signal, strict = true, extraAvoidOpenings = []) {
  const built = buildPrompt(body, recent, extraAvoidOpenings);
  const { prompt, length, persona, topic, extraChips, opener, middleFlow, ending, seo, model, language, useFullStop } = built;

  const payload = {
    contents: [{ role: 'user', parts: [{ text: `Write the review for ${body.businessName || 'DJ Suraj Rohini'} now.` }] }],
    systemInstruction: { parts: [{ text: prompt }] },
    generationConfig: {
      temperature: 1.0,
      topP: 0.95,
      maxOutputTokens: MAX_OUTPUT_TOKENS,
    },
  };

  try {
    const { res, data } = await callGemini(apiKey, payload, signal);
    if (!res.ok) return { ok: false, error: data?.error?.message || 'Gemini API request failed.' };

    const candidate = data.candidates?.[0];
    const parts = candidate?.content?.parts || [];
    const raw = parts.filter((p) => !p.thought).map((p) => p.text || '').join('');
    const usage = data.usageMetadata;

    if (!raw.trim()) return { ok: false, error: 'Empty response from Gemini.' };
    if (candidate?.finishReason === 'MAX_TOKENS') return { ok: false, error: 'Response was cut off.' };

    let review = scrubRobotic(raw);
    review = fixCutOff(cleanReview(review, useFullStop));
    if (looksCutOff(review)) return { ok: false, error: 'Review ended mid-sentence.' };

    const stillOk = (t) => topic.must.test(t) && extraChips.every((c) => c.must.test(t));

    let words = countWords(review);
    const hardCap = Math.min(50, length.max + 2);
    if (words > hardCap) {
      review = trimToLimit(review, Math.min(50, length.max), stillOk);
      words = countWords(review);
    }

    review = finalizeReview(review, useFullStop);
    words = countWords(review);

    const maxAllowed = strict ? Math.min(50, length.max + 2) : 52;
    const minAllowed = strict ? Math.max(20, length.min - 2) : 18;

    if (words > maxAllowed) return { ok: false, error: 'Review too long (max 50 words).', rejectedOpen: opening2Of(review) };
    if (words < minAllowed) return { ok: false, error: 'Review too short (min 20 words).', rejectedOpen: opening2Of(review) };
    if (/[\u0900-\u097F]/.test(review)) return { ok: false, error: 'Devanagari used.' };
    if (AI_PHRASES.test(review)) return { ok: false, error: 'Robotic phrase used.' };
    if (startsBanned(review)) return { ok: false, error: 'Banned opening used.', rejectedOpen: opening2Of(review) };
    if (!languageOk(review, language, words)) return { ok: false, error: 'Wrong language style.' };
    if (!topic.must.test(review)) return { ok: false, error: 'Review missed the selected topic.' };
    if (topic.forbid && topic.forbid.test(review)) return { ok: false, error: 'Review mentioned an unrelated service.' };
    if (/\b(catering|photographer|photography|makeup artist|hotel room)\b/i.test(review)) {
      return { ok: false, error: 'Mentioned unrelated event vendor service.' };
    }
    if (extraChips.some((c) => !c.must.test(review))) return { ok: false, error: 'Review missed a selected keyword.' };

    if (tooSimilar(review, recent)) {
      return { ok: false, error: 'Opening or wording too similar to an earlier review.', rejectedOpen: opening2Of(review) };
    }

    return {
      ok: true,
      review,
      usage,
      meta: {
        lines: length.lines,
        bucket: length.bucket,
        voice: persona.id,
        cls: persona.cls,
        topic: topic.id,
        opener,
        mid: middleFlow,
        ending,
        seo,
        model: model || null,
        first: firstWordOf(review),
        open2: opening2Of(review),
        open: openingOf(review),
      },
    };
  } catch (e) {
    return {
      ok: false,
      error: e?.name === 'AbortError' ? 'Request timed out.' : e?.message || 'Request failed.',
    };
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'API Key not configured.' }, { status: 500 });
    }
    if (rateLimited(request)) {
      return NextResponse.json({ error: 'Too many requests. Please wait a minute.' }, { status: 429 });
    }

    const recent = (Array.isArray(body.recentLengths) ? body.recentLengths : [])
      .filter((r) => r && typeof r === 'object')
      .slice(-RECENT_WINDOW);

    let lastError = 'Failed to generate review draft.';
    const extraAvoidOpenings = [];

    for (let round = 0; round < MAX_ROUNDS; round++) {
      const strict = round === 0;
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), CALL_TIMEOUT_MS);

      const result = await attempt(apiKey, body, recent, controller.signal, strict, extraAvoidOpenings);
      clearTimeout(timer);

      if (result.ok) {
        remember(result.review);
        SERVER_KWS.push(result.meta.seo);
        while (SERVER_KWS.length > SEO_KEYWORDS.length) SERVER_KWS.shift();
        SERVER_OPENERS.push(result.meta.opener);
        while (SERVER_OPENERS.length > RECENT_WINDOW) SERVER_OPENERS.shift();
        SERVER_LENGTHS.push({ lines: result.meta.lines, bucket: result.meta.bucket });
        while (SERVER_LENGTHS.length > RECENT_WINDOW) SERVER_LENGTHS.shift();

        if (result.usage) {
          console.log(
            `[API Cost] ${MODEL} | In: ${result.usage.promptTokenCount} | Out: ${result.usage.candidatesTokenCount} | Total: ${result.usage.totalTokenCount}`
          );
        }
        return NextResponse.json({ review: result.review, meta: result.meta });
      }
      if (result.rejectedOpen) extraAvoidOpenings.push(result.rejectedOpen);
      lastError = result.error;
    }

    throw new Error(lastError);
  } catch (error) {
    console.error('API Review Generation Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate review draft.' },
      { status: 500 }
    );
  }
}

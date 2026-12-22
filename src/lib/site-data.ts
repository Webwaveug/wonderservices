import mubukadde from "@/assets/poster-mubukadde.png";
import abayala from "@/assets/poster-abayala.png";
import loketo from "@/assets/poster-loketo.jpeg";
import mamboMingi from "@/assets/poster-mambo-mingi.png";
import bwotyo from "@/assets/poster-bwotyo.png";
import keepMoving from "@/assets/poster-keep-moving.png";
import musicPromotion from "@/assets/service-music-promotion.jpg";
import artistManagement from "@/assets/artist-management-meeting.png";
import eventsManagement from "@/assets/service-events-management.jpg";
import stageManagement from "@/assets/service-stage-management.jpg";
import toursTravel from "@/assets/service-tours-travel.jpg";
import commercialCleaning from "@/assets/service-commercial-cleaning.jpg";
import garmentDesign from "@/assets/service-garment-design.jpg";
import productPromotion from "@/assets/service-product-promotion.jpg";
import stage from "@/assets/stage.jpg";

export type Song = { id: string; title: string; artist: string; tag: string; poster?: string };

export const songs: Song[] = [
  { id: "cSnj9Jhmjh0", title: "Mubukadde", artist: "Stviez Osito", tag: "Latest Single", poster: mubukadde },
  { id: "fs9pTA4MFHc", title: "Abayala", artist: "Stviez Osito", tag: "Official Video", poster: abayala },
  { id: "RF6_WfDx3jQ", title: "Loketo", artist: "Stviez Osito", tag: "New Release", poster: loketo },
  { id: "9t5hQ2B5uoA", title: "Mambo Mingi Remix", artist: "Stviez", tag: "Remix", poster: mamboMingi },
  { id: "DG2zNTfXtbo", title: "Bwotyo", artist: "Stviez x Amara", tag: "Official Video", poster: bwotyo },
  { id: "t6sVzOkJ_mQ", title: "Keep Moving", artist: "Stviez & Didi", tag: "Official HD", poster: keepMoving },
  { id: "-iTx3dio0ao", title: "Sure", artist: "Stviez x Didi", tag: "Collaboration" },
  { id: "snT6J-W1HuI", title: "Sidung", artist: "Stviez ft Adhima", tag: "Featuring" },
  { id: "FeY7pwafvNY", title: "Kebatugase", artist: "Stviez Osito", tag: "Album" },
];

export const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
export const watchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const YOUTUBE_CHANNEL = "https://www.youtube.com/results?search_query=Stviez+Osito";
export const ARTIST_LANGUAGES = "English, Swahili, Luganda and Spanish";
export const EMAIL = "support@wonderservices.us";
export const SECONDARY_EMAIL = "wonderservices2@gmail.com";
export const WEBSITE = "www.wonderservices.us";
export const WEBSITE_URL = "https://www.wonderservices.us";
export const WHATSAPP_NUMBER = "+14244819434";
export const WHATSAPP_URL = "https://wa.me/14244819434";
export const ADDRESS = "13805 Lemoli Ave, Apt 35, Hawthorne, CA 90250, USA";

export type Offering = {
  slug: string;
  name: string;
  text: string;
  description: string;
  points: readonly string[];
  image: string;
  icon?: keyof typeof serviceIcons;
};

export const divisions: Offering[] = [
  {
    slug: "wonder-music",
    name: "Wonder Music",
    text: "Music promotion, artist development and management support, helping artists organise their work and connect with listeners.",
    description: "Our founding division brings releases, artist identity and audience growth together. We shape practical campaigns around each song and help artists move from a finished recording to a release people can discover, hear and remember.",
    points: ["Release planning and promotion", "Artist development", "Media and audience engagement", "Music and video distribution support"],
    image: stage,
  },
  {
    slug: "wonder-management",
    name: "Wonder Management",
    text: "Coordination and management support for artists, creative projects, events and promotional activities.",
    description: "Wonder Management keeps creative work organised. We coordinate schedules, people and project requirements so artists and clients can focus on the performance, release or experience they want to deliver.",
    points: ["Career and project coordination", "Appearance and tour schedules", "Partner and supplier liaison", "Promotional activity planning"],
    image: artistManagement,
  },
  {
    slug: "wonder-fashion",
    name: "Wonder Fashion",
    text: "Garment design, artist costumes, merchandise printing and branding through the Royce Khan Garments label.",
    description: "Wonder Fashion turns creative identity into clothing people want to wear. Through Royce Khan Garments, we support custom performance pieces, merchandise and branded garments from concept through production coordination.",
    points: ["Artist costumes and stage wear", "Garment design", "Merchandise printing", "Clothing and brand identity"],
    image: garmentDesign,
  },
  {
    slug: "wonder-production",
    name: "Wonder Production",
    text: "Event, stage and production coordination for concerts, recordings, performances and corporate occasions.",
    description: "Wonder Production coordinates the technical and practical details behind memorable live and recorded work. We help bring performers, crews, equipment and schedules together around a clear production plan.",
    points: ["Stage and technical coordination", "Rehearsal and recording support", "Live performance planning", "Event production logistics"],
    image: stageManagement,
  },
];

export const serviceIcons = { Music: "Music", Mic2: "Mic2", Sparkles: "Sparkles", Speaker: "Speaker", Shirt: "Shirt", Plane: "Plane", Building2: "Building2", Megaphone: "Megaphone" } as const;

export const services = [
  { slug: "music-promotion", icon: "Music", name: "Music Promotion", text: "Release plans, promotional timelines, press materials and digital visibility for tracks, EPs and albums.", description: "We build focused promotional campaigns that give each release a clear story, a practical timeline and consistent audience outreach across digital and media channels.", points: ["Release planning", "Press and publicity", "Media engagement", "Digital campaign coordination"], image: musicPromotion },
  { slug: "artist-management", icon: "Mic2", name: "Artist Management", text: "Coordination of promotional activities, appearances, tours, recording and release activities.", description: "We help artists organise the moving parts of their careers, from schedules and appearances to recording priorities, release activity and professional relationships.", points: ["Career coordination", "Scheduling", "Tour support", "Appearance coordination"], image: artistManagement },
  { slug: "events-management", icon: "Sparkles", name: "Events Management", text: "Planning and coordinating events with attention to performers, organisers, partners and guests.", description: "From the first brief to the final guest departure, we coordinate the people, timing and practical details that make concerts, celebrations and corporate occasions run smoothly.", points: ["Concerts and showcases", "Corporate events", "Run-of-show planning", "Supplier and guest coordination"], image: eventsManagement },
  { slug: "stage-management", icon: "Speaker", name: "Stage Management", text: "Coordination of rehearsals, stage requirements, recordings and performances, scaled to each project.", description: "We keep performers, crews and production teams aligned before and during a show, with clear stage plans, rehearsal coordination and attentive live-show support.", points: ["Stage planning", "Rehearsal coordination", "Technical requirements", "Live show support"], image: stageManagement },
  { slug: "tours-travel", icon: "Plane", name: "Tours & Travel", text: "Travel coordination for artists, teams and travellers connected to music and events.", description: "We coordinate travel around the real rhythm of a tour or event, helping artists and teams organise itineraries, timing and the practical details between destinations.", points: ["Travel itineraries", "Team travel", "Tour logistics", "Schedule coordination"], image: toursTravel },
  { slug: "commercial-cleaning", icon: "Building2", name: "Commercial Cleaning", text: "Dependable cleaning for commercial spaces, venues and event environments.", description: "Our commercial cleaning service supports professional spaces with dependable routines, clear expectations and cleaning plans shaped around each premises or event.", points: ["Routine commercial cleaning", "Venue cleaning", "Event clean-up", "Scheduled cleaning plans"], image: commercialCleaning },
  { slug: "garment-design-branding", icon: "Shirt", name: "Garment Design & Branding", text: "Royce Khan Garments: artist costumes, performance wear, merchandise printing and branding.", description: "We translate an artist, event or organisation's identity into custom garments and branded merchandise, coordinating design choices and production requirements.", points: ["Custom garment design", "Artist costumes", "Merchandise printing", "Brand application"], image: garmentDesign },
  { slug: "product-promotion", icon: "Megaphone", name: "Product Promotion", text: "Creative promotion and coordinated campaigns that help products reach the right audience.", description: "We help businesses present products with clear messaging, creative campaign ideas and coordinated promotional activity across relevant audience touchpoints.", points: ["Campaign planning", "Product messaging", "Promotional content", "Launch coordination"], image: productPromotion },
] as const satisfies readonly Offering[];

export const values = [
  ["Creativity", "We bring fresh thinking and imaginative solutions to every project."],
  ["Professionalism", "We value preparation, respectful communication and responsible execution."],
  ["Reliability", "We work to honour agreed expectations, timelines and commitments."],
  ["Quality", "We pay attention to detail and seek high standards in the work we deliver."],
  ["Collaboration", "We build productive relationships with clients, artists, suppliers and partners."],
  ["Integrity", "We aim to act honestly, transparently and respectfully in our business dealings."],
  ["Audience Focus", "We consider the people a project is intended to reach and serve."],
] as const;

export const news = [
  { date: "Latest", title: "Mubukadde out now", text: "Stviez Osito's newest single Mubukadde is streaming now on YouTube. Watch the official video and share it with your people.", id: "cSnj9Jhmjh0" },
  { date: "Album", title: "Kebatugase — the full collection", text: `Listen to Kebatugase and the full album playlist from Stviez Osito, an artist who sings in ${ARTIST_LANGUAGES}.`, id: "FeY7pwafvNY" },
  { date: "Collab", title: "Stviez & Didi: Keep Moving and Sure", text: "Two collaborations with Didi that keep the energy high. Both official videos are available now.", id: "t6sVzOkJ_mQ" },
  { date: "Video", title: "Bwotyo with Amara", text: "Stviez teams up with Amara on Bwotyo, a feel-good release with a vibrant official video.", id: "DG2zNTfXtbo" },
];

export const articles = [
  { slug: "music-promotion", date: "Insights", title: "Why a great song needs a great release plan", paragraphs: [
    "Uploading a track is only the first step. A successful release is planned weeks ahead, with artwork, a premiere date and a clear message ready before the song goes live.",
    "Our music promotion team connects artists with radio presenters, TV shows, bloggers and media houses across Uganda and East Africa, so a new song reaches listeners where they already are.",
    "We also track what happens after release — streams, shares and audience response — and adjust the campaign so momentum keeps building instead of fading after week one." ] },
  { slug: "artist-management", date: "Artists", title: "What artist management really does for your career", paragraphs: [
    "Talent opens the door, but structure keeps it open. Artist management gives musicians a team that handles bookings, contracts, scheduling and brand partnerships.",
    "At Wonder Services we help artists shape a consistent image, plan releases around the right moments and build lasting relationships with promoters and media.",
    "That leaves the artist free to do what matters most: write, record and perform at their best." ] },
  { slug: "events-management", date: "Events", title: "Behind the scenes of an unforgettable event", paragraphs: [
    "Every great show starts long before the lights go up. Venue, permits, sound, staging, security and guest flow all need careful coordination.",
    "Our events and stage management teams work together so concerts, launches and private functions run on time and feel effortless to the audience.",
    "From the first planning call to the final song, one team owns the details — so you can enjoy the night." ] },
  { slug: "garment-design-branding", date: "Fashion", title: "Wear your brand: custom garments that tell a story", paragraphs: [
    "Merchandise is more than a T-shirt — it is how fans and customers carry your brand into the world.",
    "Through Royce Khan Garments, we design and produce tees, hoodies, caps and uniforms for artists, businesses, schools and events, with quality printing and dependable delivery.",
    "Whether you need fifty pieces for a launch or a full uniform order, we guide you from design idea to finished product." ] },
];

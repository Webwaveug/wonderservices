export type Song = { id: string; title: string; artist: string; tag: string };

export const songs: Song[] = [
  { id: "cSnj9Jhmjh0", title: "Mubukadde", artist: "Stviez Osito", tag: "Latest Single" },
  { id: "fs9pTA4MFHc", title: "Abayala", artist: "Stviez Osito", tag: "Official Video" },
  { id: "RF6_WfDx3jQ", title: "Loketo", artist: "Stviez Osito", tag: "New Release" },
  { id: "9t5hQ2B5uoA", title: "Mambo Mingi Remix", artist: "Stviez", tag: "Remix" },
  { id: "DG2zNTfXtbo", title: "Bwotyo", artist: "Stviez x Amara", tag: "Official Video" },
  { id: "t6sVzOkJ_mQ", title: "Keep Moving", artist: "Stviez & Didi", tag: "Official HD" },
  { id: "-iTx3dio0ao", title: "Sure", artist: "Stviez x Didi", tag: "Collaboration" },
  { id: "snT6J-W1HuI", title: "Sidung", artist: "Stviez ft Adhima", tag: "Featuring" },
  { id: "FeY7pwafvNY", title: "Kebatugase", artist: "Stviez Osito", tag: "Album" },
];

export const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
export const watchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const YOUTUBE_CHANNEL = "https://www.youtube.com/results?search_query=Stviez+Osito";
export const EMAIL = "support@wonderservices.co";
export const ADDRESS = "13805 Lemoli Ave, Apt 35, Hawthorne, CA 90250, USA";

export const divisions = [
  { name: "Wonder Music", text: "Music promotion, artist development and management support, helping artists organise their work and connect with listeners." },
  { name: "Wonder Management", text: "Coordination and management support for artists, creative projects, events and promotional activities." },
  { name: "Wonder Fashion", text: "Garment design, artist costumes, merchandise printing and branding through the Royce Khan Garments label." },
  { name: "Wonder Production", text: "Event, stage and production coordination for concerts, recordings, performances and corporate occasions." },
];

export const services = [
  { icon: "Music", title: "Music Promotion", text: "Release plans, promotional timelines, press materials and digital visibility for tracks, EPs and albums.", points: ["Release planning", "Press & publicity", "Media engagement"] },
  { icon: "Mic2", title: "Artist Management", text: "Coordination of promotional activities, appearances, tours, recording and release activities.", points: ["Career coordination", "Scheduling", "Tour support"] },
  { icon: "Sparkles", title: "Events Management", text: "Planning and coordinating events with attention to performers, organisers, partners and guests.", points: ["Concerts", "Corporate events", "Run-of-show"] },
  { icon: "Speaker", title: "Stage & Production", text: "Coordination of rehearsals, recordings and performances, scaled to each project.", points: ["Rehearsals", "Recordings", "Live shows"] },
  { icon: "Shirt", title: "Wonder Fashion", text: "Royce Khan Garments: artist costumes, performance wear, merchandise printing and branding.", points: ["Costumes", "Merch printing", "Branding"] },
  { icon: "Plane", title: "Tours & Travel", text: "Travel coordination for artists, teams and travellers connected to music and events.", points: ["Itineraries", "Team travel", "Logistics"] },
  { icon: "Building2", title: "Commercial Cleaning", text: "Dependable cleaning for commercial spaces, venues and event environments.", points: ["Routine cleaning", "Venue cleaning", "Scheduled plans"] },
] as const;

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
  { date: "Album", title: "Kebatugase — the full collection", text: "Listen to Kebatugase and the full album playlist from Stviez Osito, sung in Luganda and Kiswahili.", id: "FeY7pwafvNY" },
  { date: "Collab", title: "Stviez & Didi: Keep Moving and Sure", text: "Two collaborations with Didi that keep the energy high. Both official videos are available now.", id: "t6sVzOkJ_mQ" },
  { date: "Video", title: "Bwotyo with Amara", text: "Stviez teams up with Amara on Bwotyo, a feel-good release with a vibrant official video.", id: "DG2zNTfXtbo" },
];

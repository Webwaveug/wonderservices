import studioSession from "@/assets/stviez-studio-session.jpeg";
import studioCollaboration from "@/assets/stviez-studio-collaboration.jpeg";
import eventAppearance from "@/assets/stviez-event-appearance.jpeg";
import radioStudio from "@/assets/stviez-radio-studio.jpeg";
import livePoster from "@/assets/stviez-osito-live-poster.jpeg";
import mixtapePoster from "@/assets/stamp-chemicals-mixtape-poster.jpeg";
import eventPortrait from "@/assets/stviez-event-portrait.jpeg";
import loketoCover from "@/assets/loketo-cover-art.jpeg";
import sureCover from "@/assets/sure-cover-art.jpg";
import whispersTracklist from "@/assets/whispers-ep-tracklist.jpeg";
import denimPortrait from "@/assets/stviez-denim-portrait.jpeg";
import artworkPortrait from "@/assets/stviez-artwork-portrait.jpeg";
import casualPortrait from "@/assets/stviez-casual-portrait.jpg";
import outdoorPortrait from "@/assets/stviez-outdoor-fashion-portrait.jpeg";
import outdoorPose from "@/assets/stviez-outdoor-fashion-pose.jpeg";
import patchworkFashion from "@/assets/stviez-patchwork-fashion.jpeg";
import armsOpen from "@/assets/stviez-outdoor-arms-open.jpeg";

import eventGreeting from "@/assets/stviez-event-greeting.jpeg";
import livePerformance from "@/assets/stviez-live-microphone-performance.jpeg";
import stagePerformance from "@/assets/stviez-stage-performance.jpeg";
import performancePortrait from "@/assets/stviez-performance-portrait.jpeg";
import vocalPerformance from "@/assets/stviez-live-vocal-performance.jpeg";
import eventGroup from "@/assets/stviez-event-group-portrait.jpeg";
import celebration from "@/assets/stviez-event-celebration.jpeg";
import guestGroup from "@/assets/stviez-with-event-guests.jpeg";
import friendsPortrait from "@/assets/stviez-event-friends-portrait.jpeg";

const galleryImages = [
  { src: livePoster, alt: "Stviez Osito Live promotional poster", width: 720, height: 720 },
  { src: mixtapePoster, alt: "Stamp Chemicals Mixtape promotional artwork", width: 1080, height: 1080 },
  { src: eventPortrait, alt: "Stviez and a guest at a music industry gathering", width: 1170, height: 1170 },
  { src: loketoCover, alt: "Loketo by Stviez cover artwork", width: 1600, height: 1600 },
  { src: sureCover, alt: "Sure by Didi and Stviez cover artwork", width: 768, height: 768 },
  { src: whispersTracklist, alt: "Whispers EP by Stviez tracklist artwork", width: 1920, height: 1920 },
  { src: studioSession, alt: "Stviez with a collaborator during a studio session", width: 1362, height: 908 },
  { src: studioCollaboration, alt: "Stviez and a collaborator in a recording studio", width: 1599, height: 1066 },
  { src: eventAppearance, alt: "Stviez with a guest at an entertainment event", width: 1599, height: 1066 },
  { src: radioStudio, alt: "Stviez seated at a radio studio mixing desk", width: 1362, height: 908 },
  { src: livePerformance, alt: "Stviez singing into a microphone on stage", width: 1024, height: 683 },
  { src: stagePerformance, alt: "Stviez performing alongside the event DJ", width: 1024, height: 683 },
  { src: vocalPerformance, alt: "Stviez singing during a live show", width: 1024, height: 683 },
  { src: denimPortrait, alt: "Stviez wearing denim in a hallway", width: 1440, height: 1920 },
  { src: artworkPortrait, alt: "Stviez in a burgundy sweatshirt beside colourful artwork", width: 1041, height: 1388 },
  { src: casualPortrait, alt: "Stviez posing in a burgundy sweatshirt", width: 702, height: 936 },
  { src: outdoorPortrait, alt: "Stviez outdoors in a white sleeveless shirt and patchwork trousers", width: 1200, height: 1600 },
  { src: outdoorPose, alt: "Stviez posing outdoors with one hand raised", width: 1200, height: 1600 },
  { src: patchworkFashion, alt: "Stviez looking down at his patchwork fashion outfit", width: 1200, height: 1600 },
  { src: armsOpen, alt: "Stviez outdoors with his arms outstretched", width: 1200, height: 1600 },
  { src: eventGreeting, alt: "Stviez greeting a guest at a live music event", width: 1024, height: 1536 },
  { src: performancePortrait, alt: "Stviez performing in an orange patterned jacket", width: 1024, height: 1536 },
  { src: eventGroup, alt: "Stviez with two guests at a music event", width: 1024, height: 1536 },
  { src: celebration, alt: "Stviez and a guest raising their hands at an event", width: 1024, height: 1536 },
  { src: guestGroup, alt: "Stviez posing with a group of event guests", width: 1024, height: 1536 },
  { src: friendsPortrait, alt: "Stviez and friends posing together at a live event", width: 1024, height: 1536 },
];

export function PhotoGallery() {
  return (
    <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {galleryImages.map((image) => (
        <figure key={image.src} className="m-0 overflow-hidden rounded-2xl border border-border bg-card">
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading="lazy"
            decoding="async"
            className="h-auto w-full object-cover"
          />
        </figure>
      ))}
    </div>
  );
}

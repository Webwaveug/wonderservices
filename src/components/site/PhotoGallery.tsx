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

const galleryImages = [
  { src: studioSession, alt: "Stviez with a collaborator during a studio session", width: 1362, height: 908 },
  { src: studioCollaboration, alt: "Stviez and a collaborator in a recording studio", width: 1599, height: 1066 },
  { src: eventAppearance, alt: "Stviez with a guest at an entertainment event", width: 1599, height: 1066 },
  { src: radioStudio, alt: "Stviez seated at a radio studio mixing desk", width: 1362, height: 908 },
  { src: livePoster, alt: "Stviez Osito Live promotional poster", width: 720, height: 720 },
  { src: mixtapePoster, alt: "Stamp Chemicals Mixtape promotional artwork", width: 1080, height: 1080 },
  { src: eventPortrait, alt: "Stviez and a guest at a music industry gathering", width: 1170, height: 1170 },
  { src: loketoCover, alt: "Loketo by Stviez cover artwork", width: 1600, height: 1600 },
  { src: sureCover, alt: "Sure by Didi and Stviez cover artwork", width: 768, height: 768 },
  { src: whispersTracklist, alt: "Whispers EP by Stviez tracklist artwork", width: 1920, height: 1920 },
  { src: denimPortrait, alt: "Stviez wearing denim in a hallway", width: 1440, height: 1920 },
  { src: artworkPortrait, alt: "Stviez in a burgundy sweatshirt beside colourful artwork", width: 1041, height: 1388 },
  { src: casualPortrait, alt: "Stviez posing in a burgundy sweatshirt", width: 702, height: 936 },
  { src: outdoorPortrait, alt: "Stviez outdoors in a white sleeveless shirt and patchwork trousers", width: 1200, height: 1600 },
  { src: outdoorPose, alt: "Stviez posing outdoors with one hand raised", width: 1200, height: 1600 },
  { src: patchworkFashion, alt: "Stviez looking down at his patchwork fashion outfit", width: 1200, height: 1600 },
  { src: armsOpen, alt: "Stviez outdoors with his arms outstretched", width: 1200, height: 1600 },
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

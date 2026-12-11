"use strict";

// Keep these IDs stable once used in a published puzzle.
window.SECOND_LOOK_PHOTOS = [
  {
    id: "viaduct", src: "./images/01.jpg", type: "ai",
    alt: "A red train crossing a stone viaduct among forested mountains.",
    note: "AI-generated. The train, bridge, and valley were created together from a text prompt.",
  },
  {
    id: "lake", src: "./images/02.jpg", type: "real",
    alt: "Wooden boats on a turquoise lake surrounded by mountains.",
    note: "Real photo. Luca Bravo photographed the boats and the mountain lake.",
    source: "https://unsplash.com/photos/T7K4aEPoGGk",
  },
  {
    id: "market", src: "./images/03.jpg", type: "ai",
    alt: "Buckets of flowers outside painted shops on a wet street.",
    note: "AI-generated. The wet pavement and flower stalls were rendered from a text prompt.",
  },
  {
    id: "ocean", src: "./images/04.jpg", type: "real",
    alt: "Low swells in a dark blue sea under a pale sky.",
    note: "Real photo. The low viewpoint puts the camera close to the surface of the water.",
    source: "https://images.unsplash.com/photo-1518837695005-2083093ee35b",
  },
  {
    id: "forest", src: "./images/05.jpg", type: "real",
    alt: "Pine trees and a grassy clearing below steep rock cliffs.",
    note: "Real photo. The clearing and rock face were photographed in daylight.",
    source: "https://images.unsplash.com/photo-1472396961693-142e6e269027",
  },
  {
    id: "headland", src: "./images/06.jpg", type: "ai",
    alt: "A white lighthouse on a rocky headland beneath a pink and blue sky.",
    note: "AI-generated. The lighthouse, coastline, and light were synthesized from one prompt.",
  },
  {
    id: "waterfall", src: "./images/07.jpg", type: "real",
    alt: "A footbridge in front of a two-tier waterfall surrounded by trees.",
    note: "Real photo. The bridge and waterfall were photographed from farther down the slope.",
    source: "https://images.unsplash.com/photo-1433086966358-54859d0ed716",
  },
  {
    id: "puffin", src: "./images/08.jpg", type: "ai",
    alt: "A puffin standing on a grassy sea cliff.",
    note: "AI-generated. The puffin and its cliffside setting were created from a text prompt.",
  },
  {
    id: "night", src: "./images/09.jpg", type: "real",
    alt: "Stars and the Milky Way over a dark, snow-covered mountain ridge.",
    note: "Real photo. The bright stars and mountain silhouette come from a night photograph.",
    source: "https://images.unsplash.com/photo-1519681393784-d120267933ba",
  },
  {
    id: "cafe", src: "./images/10.jpg", type: "ai",
    alt: "Empty cafe tables on a cobblestone street at dusk.",
    note: "AI-generated. The cafe, chairs, and warm light were rendered from a text prompt.",
  },
];

// Optional. Add a UTC date and exactly five distinct IDs to curate a day.
window.SECOND_LOOK_DAYS = {
  "2026-12-11": ["viaduct", "lake", "market", "ocean", "forest"],
  "2026-12-12": ["waterfall", "puffin", "headland", "night", "cafe"],
};

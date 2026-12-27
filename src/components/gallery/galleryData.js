import {
  FaBuilding,
  FaLeaf,
  FaPaw,
  FaThLarge,
  FaUniversity,
} from "react-icons/fa";

/* ================= CAROUSEL (FEATURED) ================= */
import carousel1 from "../../assets/gallery/Carousel/1.jpg";
import carousel2 from "../../assets/gallery/Carousel/2.jpg";
import carousel3 from "../../assets/gallery/Carousel/3.jpg";
import carousel4 from "../../assets/gallery/Carousel/4.jpg";
import carousel5 from "../../assets/gallery/Carousel/5.jpg";
import carousel6 from "../../assets/gallery/Carousel/6.jpg";
import carousel7 from "../../assets/gallery/Carousel/7.jpg";
import carousel8 from "../../assets/gallery/Carousel/8.jpg";
import carousel9 from "../../assets/gallery/Carousel/9.jpg";
import carousel10 from "../../assets/gallery/Carousel/10.jpg";

/* ================= ARCHITECTURE (24) ================= */
import arch1 from "../../assets/gallery/Architecture/1.jpg";
import arch2 from "../../assets/gallery/Architecture/2.jpg";
import arch3 from "../../assets/gallery/Architecture/3.jpg";
import arch4 from "../../assets/gallery/Architecture/4.jpg";
import arch5 from "../../assets/gallery/Architecture/5.jpg";
import arch6 from "../../assets/gallery/Architecture/6.jpg";
import arch7 from "../../assets/gallery/Architecture/7.jpg";
import arch8 from "../../assets/gallery/Architecture/8.jpg";
import arch9 from "../../assets/gallery/Architecture/9.jpg";
import arch10 from "../../assets/gallery/Architecture/10.jpg";
import arch11 from "../../assets/gallery/Architecture/11.jpg";
import arch12 from "../../assets/gallery/Architecture/12.jpg";
import arch13 from "../../assets/gallery/Architecture/13.jpg";
import arch14 from "../../assets/gallery/Architecture/14.jpg";
import arch15 from "../../assets/gallery/Architecture/15.jpg";
import arch16 from "../../assets/gallery/Architecture/16.jpg";
import arch17 from "../../assets/gallery/Architecture/17.jpg";
import arch18 from "../../assets/gallery/Architecture/18.jpg";
import arch19 from "../../assets/gallery/Architecture/19.jpg";
import arch20 from "../../assets/gallery/Architecture/20.jpg";
import arch21 from "../../assets/gallery/Architecture/21.jpg";
import arch22 from "../../assets/gallery/Architecture/22.jpg";
import arch23 from "../../assets/gallery/Architecture/23.jpg";
import arch24 from "../../assets/gallery/Architecture/24.jpg";

/* ================= NATURE (22) ================= */
import nature1 from "../../assets/gallery/Nature/1.jpg";
import nature2 from "../../assets/gallery/Nature/2.jpg";
import nature3 from "../../assets/gallery/Nature/3.jpg";
import nature4 from "../../assets/gallery/Nature/4.jpg";
import nature5 from "../../assets/gallery/Nature/5.JPG";
import nature6 from "../../assets/gallery/Nature/6.JPG";
import nature7 from "../../assets/gallery/Nature/7.jpg";
import nature8 from "../../assets/gallery/Nature/8.JPG";
import nature9 from "../../assets/gallery/Nature/9.jpg";
import nature10 from "../../assets/gallery/Nature/10.jpg";
import nature11 from "../../assets/gallery/Nature/11.jpg";
import nature12 from "../../assets/gallery/Nature/12.jpg";
import nature13 from "../../assets/gallery/Nature/13.jpg";
import nature14 from "../../assets/gallery/Nature/14.jpg";
import nature15 from "../../assets/gallery/Nature/15.jpg";
import nature16 from "../../assets/gallery/Nature/16.jpg";
import nature17 from "../../assets/gallery/Nature/17.jpg";
import nature18 from "../../assets/gallery/Nature/18.JPG";
import nature19 from "../../assets/gallery/Nature/19.jpg";
import nature20 from "../../assets/gallery/Nature/20.jpg";
import nature21 from "../../assets/gallery/Nature/21.jpg";
import nature22 from "../../assets/gallery/Nature/22.jpg";

/* ================= CAMPUS TOUR (17) ================= */
import campus1 from "../../assets/gallery/Campus Tour/1.jpg";
import campus2 from "../../assets/gallery/Campus Tour/2.jpg";
import campus3 from "../../assets/gallery/Campus Tour/3.jpg";
import campus4 from "../../assets/gallery/Campus Tour/4.jpg";
import campus5 from "../../assets/gallery/Campus Tour/5.jpg";
import campus6 from "../../assets/gallery/Campus Tour/6.jpg";
import campus7 from "../../assets/gallery/Campus Tour/7.jpg";
import campus8 from "../../assets/gallery/Campus Tour/8.jpg";
import campus9 from "../../assets/gallery/Campus Tour/9.jpg";
import campus10 from "../../assets/gallery/Campus Tour/10.jpg";
import campus11 from "../../assets/gallery/Campus Tour/11.jpg";
import campus12 from "../../assets/gallery/Campus Tour/12.jpg";
import campus13 from "../../assets/gallery/Campus Tour/13.jpg";
import campus14 from "../../assets/gallery/Campus Tour/14.jpg";
import campus15 from "../../assets/gallery/Campus Tour/15.jpg";
import campus16 from "../../assets/gallery/Campus Tour/16.jpg";
import campus17 from "../../assets/gallery/Campus Tour/17.jpg";

/* ================= WILDLIFE (6) ================= */
import wildlife1 from "../../assets/gallery/Wildlife/1.jpg";
import wildlife2 from "../../assets/gallery/Wildlife/2.jpg";
import wildlife3 from "../../assets/gallery/Wildlife/3.jpg";
import wildlife4 from "../../assets/gallery/Wildlife/4.jpg";
import wildlife5 from "../../assets/gallery/Wildlife/5.jpg";
import wildlife6 from "../../assets/gallery/Wildlife/6.JPG";

export const CATEGORY_DESCRIPTIONS = {
  "Campus Tour": "A glimpse into campus life through my lens.",
  Architecture: "Exploring structures, symmetry and timeless details.",
  Nature: "Finding beauty in the simplicity of nature.",
  Wildlife: "Capturing life in its natural element.",
};

export function shufflePhotos(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const GALLERY_CATEGORIES = [
  { name: "All", icon: FaThLarge },
  { name: "Campus Tour", icon: FaUniversity },
  { name: "Architecture", icon: FaBuilding },
  { name: "Nature", icon: FaLeaf },
  { name: "Wildlife", icon: FaPaw },
];

const makeItems = (srcs, category, idPrefix, featured = false) =>
  srcs.map((src, idx) => ({
    id: `${idPrefix}-${idx + 1}`,
    src,
    category,
    featured,
    caption: null, // Optional: add authentic per-photo captions here when ready
    alt: `${category} photograph ${idx + 1} by Prabhav Deshpande`,
  }));

export const CAROUSEL_PHOTOS = [
  { id: "carousel-1", src: carousel1, category: "Campus Tour", featured: true, caption: null, alt: "Featured Campus Tour photograph 1 by Prabhav Deshpande" },
  { id: "carousel-2", src: carousel2, category: "Campus Tour", featured: true, caption: null, alt: "Featured Campus Tour photograph 2 by Prabhav Deshpande" },
  { id: "carousel-3", src: carousel3, category: "Architecture", featured: true, caption: null, alt: "Featured Architecture photograph 1 by Prabhav Deshpande" },
  { id: "carousel-4", src: carousel4, category: "Architecture", featured: true, caption: null, alt: "Featured Architecture photograph 2 by Prabhav Deshpande" },
  { id: "carousel-5", src: carousel5, category: "Campus Tour", featured: true, caption: null, alt: "Featured Campus Tour photograph 3 by Prabhav Deshpande" },
  { id: "carousel-6", src: carousel6, category: "Nature", featured: true, caption: null, alt: "Featured Nature photograph 1 by Prabhav Deshpande" },
  { id: "carousel-7", src: carousel7, category: "Nature", featured: true, caption: null, alt: "Featured Nature photograph 2 by Prabhav Deshpande" },
  { id: "carousel-8", src: carousel8, category: "Architecture", featured: true, caption: null, alt: "Featured Architecture photograph 3 by Prabhav Deshpande" },
  { id: "carousel-9", src: carousel9, category: "Campus Tour", featured: true, caption: null, alt: "Featured Campus Tour photograph 4 by Prabhav Deshpande" },
  { id: "carousel-10", src: carousel10, category: "Nature", featured: true, caption: null, alt: "Featured Nature photograph 3 by Prabhav Deshpande" },
];

export const CATEGORY_PHOTOS = {
  Architecture: makeItems(
    [
      arch1, arch2, arch3, arch4, arch5, arch6,
      arch7, arch8, arch9, arch10, arch11, arch12,
      arch13, arch14, arch15, arch16, arch17, arch18,
      arch19, arch20, arch21, arch22, arch23, arch24,
    ],
    "Architecture",
    "arch"
  ),
  Nature: makeItems(
    [
      nature1, nature2, nature3, nature4, nature5, nature6,
      nature7, nature8, nature9, nature10, nature11, nature12,
      nature13, nature14, nature15, nature16, nature17, nature18,
      nature19, nature20, nature21, nature22,
    ],
    "Nature",
    "nature"
  ),
  "Campus Tour": makeItems(
    [
      campus1, campus2, campus3, campus4, campus5, campus6,
      campus7, campus8, campus9, campus10, campus11, campus12,
      campus13, campus14, campus15, campus16, campus17,
    ],
    "Campus Tour",
    "campus"
  ),
  Wildlife: makeItems(
    [wildlife1, wildlife2, wildlife3, wildlife4, wildlife5, wildlife6],
    "Wildlife",
    "wildlife"
  ),
};

export const TOTAL_GALLERY_COUNT =
  CAROUSEL_PHOTOS.length +
  Object.values(CATEGORY_PHOTOS).reduce((sum, list) => sum + list.length, 0);

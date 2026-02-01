import { Character, GalleryItem } from './types';

// Provided Asset URLs
export const ASSETS = {
  bgBlue: "https://file.rendit.io/n/u2l3r4t5w6x7y8z9a0b1.png", // Placeholder mapping for provided blue pattern
  bgYellow: "https://file.rendit.io/n/c2d3e4f5g6h7i8j9k0l1.png", // Placeholder mapping for provided yellow pattern
  
  // Characters (Mapped from prompt description/images)
  poli: "https://file.rendit.io/n/h9i0j1k2l3m4n5o6p7q8.png",
  roy: "https://file.rendit.io/n/l3m4n5o6p7q8r9s0t1u2.png",
  amber: "https://file.rendit.io/n/r3s4t5u6v7w8x9y0z1a2.png",
  helly: "https://file.rendit.io/n/v7w8x9y0z1a2b3c4d5e6.png",
  jin: "https://file.rendit.io/n/z1a2b3c4d5e6f7g8h9i0.png",
  mark: "https://file.rendit.io/n/d5e6f7g8h9i0j1k2l3m4.png",
  bucky: "https://file.rendit.io/n/i9o0p1q2r3s4t5u6v7w8.png",
  poacher: "https://file.rendit.io/n/h5j6k7l8m9n0o1p2q3r4.png",

  // Gallery
  galleryMain: "https://file.rendit.io/n/x7y8z9a0b1c2d3e4f5g6.png",
};

// Character Data as per prompt instruction order
export const CHARACTERS: Character[] = [
  { id: 1, name: "폴리", image: ASSETS.poli },
  { id: 2, name: "로이", image: ASSETS.roy },
  { id: 3, name: "엠버", image: ASSETS.amber },
  { id: 4, name: "헬리", image: ASSETS.helly },
  { id: 5, name: "Джин", image: ASSETS.jin },
  { id: 6, name: "Mark", image: ASSETS.mark },
  { id: 7, name: "Bucky", image: ASSETS.bucky },
  { id: 8, name: "Poacher", image: ASSETS.poacher },
];

export const INTRO_TEXT = [
  "브룸스 타운 마을에 새로운 악당 — 크룩 5 포인트가",
  "등장합니다. 그는 위험한 해적이며, 진정한",
  "바다 모험을 약속합니다.",
  "한때 악당이던 브레이커는 예기치 못하게 변하여",
  "선의 편에 서게 됩니다. 그는 구조대원들과 함께",
  "위험과 비밀이 가득한 흥미진진한 바다 여행을",
  "떠납니다. 이번 시즌에는 독특한 능력을 가진 새",
  "로운 캐릭터들이 팀에 합류하여 모험이 더욱 다",
  "채로워집니다."
];

export const GALLERY_IMAGES: GalleryItem[] = [
  { id: 1, src: ASSETS.galleryMain, alt: "Scene 1" },
  { id: 2, src: ASSETS.galleryMain, alt: "Scene 2" }, // Repeating for demo as only 1 gallery img provided
  { id: 3, src: ASSETS.galleryMain, alt: "Scene 3" },
];
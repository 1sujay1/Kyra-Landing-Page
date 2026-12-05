// Gallery items. To replace an image: drop a new file into src/assets/images/gallery/
// and set `file` to its name (.jpg / .png / .webp). Astro converts it to AVIF/WebP at build time.

export type GalleryCategory = 'land' | 'amenities' | 'visits' | 'events';

export const galleryFilters: { value: 'all' | GalleryCategory; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'land', label: 'Land view' },
  { value: 'amenities', label: 'Amenities' },
  { value: 'visits', label: 'Farm visits' },
  { value: 'events', label: 'Events' },
];

// Order is the "All" view: categories mixed so the first screen shows a bit of everything.
export const gallery: { file: string; alt: string; caption: string; category: GalleryCategory }[] = [
  { file: 'land-aerial-layout.webp', alt: 'Aerial view of the laid-out farms and internal roads', caption: 'Aerial view of the farm layout', category: 'land' },
  { file: 'launch-2.webp', alt: 'Unveiling the Kyra Farms (Nadupuni) board at the launch', caption: 'Kyra Farms (Nadupuni) unveiled', category: 'events' },
  { file: 'visit-1.webp', alt: 'Kyra team showing a family around the farms', caption: 'Walking the farms with our team', category: 'visits' },
  { file: 'amenity-drip-irrigation.webp', alt: 'Drip irrigation line watering a young plant', caption: 'Drip irrigation', category: 'amenities' },
  { file: 'launch-1.webp', alt: 'Lighting the traditional lamp at the Kyra Farms launch', caption: 'Lamp lighting at the launch', category: 'events' },
  { file: 'visit-3.webp', alt: 'Visitors talking with the Kyra team at the farm', caption: 'Questions answered on site', category: 'visits' },
  { file: 'phase-1-layout.jpg', alt: 'Phase 1 layout plan of Kyra Farms with booked farms marked', caption: 'Phase 1 layout – booked farms marked', category: 'land' },
  { file: 'amenity-cctv.webp', alt: 'CCTV camera on a solar-powered pole', caption: 'CCTV surveillance', category: 'amenities' },
  { file: 'visit-4.webp', alt: 'Kyra team members in uniform with visitors', caption: 'Our team on a farm visit', category: 'visits' },
  { file: 'launch-3.webp', alt: 'The Kyra team giving a thumbs up at the launch', caption: 'Our team at the launch', category: 'events' },
  { file: 'amenity-solar-light.webp', alt: 'Solar-powered street light', caption: 'Solar street lights', category: 'amenities' },
  { file: 'visit-2.webp', alt: 'Visitors walking along a farm road with a Kyra team member', caption: 'Checking the farm roads', category: 'visits' },
  { file: 'launch-4.webp', alt: 'Decorated welcome hall with the Kyra Group logo', caption: 'Launch day welcome hall', category: 'events' },
  { file: 'amenity-security-cabin.webp', alt: 'Security guard cabin at the farm', caption: 'Security cabin', category: 'amenities' },
  { file: 'visit-6.webp', alt: 'Families exploring the farms among young trees', caption: 'Families exploring the farms', category: 'visits' },
  { file: 'land-sapling-handover.webp', alt: 'Kyra team handing a sapling to an elderly couple on their farm', caption: 'Sapling handover on the farm', category: 'land' },
  { file: 'launch-5.webp', alt: 'Farm fun zone with decorations at the launch', caption: 'Farm fun zone for families', category: 'events' },
  { file: 'visit-5.webp', alt: 'Visitors walking a farm road on a weekend visit', caption: 'Weekend farm visit', category: 'visits' },
];

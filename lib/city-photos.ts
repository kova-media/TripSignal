// Verified city photography for the 15 tracked airports (batch 96, Dec 14,
// 2026). Every photo is from Pexels (free license), its source page names
// the city in title/description/location, and the CDN URL was checked live
// (200 image/jpeg) before being added. Do not add a city here without the
// same verification — a wrong-city photo is worse than none.
export interface CityPhoto {
  city: string;
  /** Pexels CDN URL without sizing params; append via cityPhotoUrl(). */
  image: string;
  source: string;
  photographer: string;
  alt: string;
  /** object-position focal point so panoramic crops keep the city in frame. */
  focal: string;
}

export const CITY_PHOTOS: Record<string, CityPhoto> = {
  MCI: {
    city: 'Kansas City',
    image: 'https://images.pexels.com/photos/349506/pexels-photo-349506.jpeg',
    source: 'https://www.pexels.com/photo/grass-field-beside-building-structures-349506/',
    photographer: 'Andrew Peterson',
    alt: 'Union Station and the downtown Kansas City skyline seen from the Liberty Memorial lawn',
    focal: '50% 75%',
  },
  ATL: {
    city: 'Atlanta',
    image:
      'https://images.pexels.com/photos/35420341/pexels-photo-35420341/free-photo-of-atlanta-skyline-from-jackson-street-bridge.jpeg',
    source: 'https://www.pexels.com/photo/atlanta-skyline-from-jackson-street-bridge-35420341/',
    photographer: 'Connor Scott McManus',
    alt: 'Atlanta skyline from the Jackson Street Bridge',
    focal: '50% 50%',
  },
  BNA: {
    city: 'Nashville',
    image:
      'https://images.pexels.com/photos/28981891/pexels-photo-28981891/free-photo-of-nashville-skyline-with-pedestrian-bridge-at-sunrise.jpeg',
    source: 'https://www.pexels.com/photo/nashville-skyline-with-pedestrian-bridge-at-sunrise-28981891/',
    photographer: 'Colon Freld',
    alt: 'Nashville skyline and pedestrian bridge over the Cumberland River at sunrise',
    focal: '50% 45%',
  },
  CUN: {
    city: 'Cancun',
    image: 'https://images.pexels.com/photos/4306947/pexels-photo-4306947.jpeg',
    source: 'https://www.pexels.com/photo/an-aerial-shot-of-a-beautiful-beach-4306947/',
    photographer: 'Zachary DeBottis',
    alt: "Aerial view of Cancun's beachfront hotels and turquoise water",
    focal: '50% 62%',
  },
  DEN: {
    city: 'Denver',
    image:
      'https://images.pexels.com/photos/16108565/pexels-photo-16108565/free-photo-of-denver-downtown-at-sunset.jpeg',
    source: 'https://www.pexels.com/photo/denver-downtown-at-sunset-16108565/',
    photographer: 'Noel Aph',
    alt: 'Downtown Denver skyscrapers under a colorful sunset sky',
    focal: '50% 68%',
  },
  DFW: {
    city: 'Dallas/Fort Worth',
    image: 'https://images.pexels.com/photos/4658019/pexels-photo-4658019.jpeg',
    source: 'https://www.pexels.com/photo/the-bank-of-america-plaza-at-dallas-texas-4658019/',
    photographer: 'Nate Hovee',
    alt: 'Dallas skyline at night with the illuminated Bank of America Plaza',
    focal: '50% 45%',
  },
  LAS: {
    city: 'Las Vegas',
    image: 'https://images.pexels.com/photos/833916/pexels-photo-833916.jpeg',
    source: 'https://www.pexels.com/photo/high-angle-view-of-city-scape-833916/',
    photographer: 'Quintin Gellar',
    alt: 'Las Vegas skyline lit up at night',
    focal: '50% 92%',
  },
  LAX: {
    city: 'Los Angeles',
    image:
      'https://images.pexels.com/photos/28738232/pexels-photo-28738232/free-photo-of-stunning-los-angeles-skyline-at-sunset.jpeg',
    source: 'https://www.pexels.com/photo/stunning-los-angeles-skyline-at-sunset-28738232/',
    photographer: 'Simon Steiner',
    alt: 'Downtown Los Angeles skyline at sunset',
    focal: '50% 68%',
  },
  MCO: {
    city: 'Orlando',
    image:
      'https://images.pexels.com/photos/31361485/pexels-photo-31361485/free-photo-of-orlando-cityscape-at-twilight-with-lake-eola.jpeg',
    source: 'https://www.pexels.com/photo/orlando-cityscape-at-twilight-with-lake-eola-31361485/',
    photographer: 'Dominik Gryzbon',
    alt: 'Orlando skyline reflected in Lake Eola at twilight',
    focal: '50% 50%',
  },
  MIA: {
    city: 'Miami',
    image: 'https://images.pexels.com/photos/8574509/pexels-photo-8574509.jpeg',
    source: 'https://www.pexels.com/photo/aerial-view-of-a-city-during-sunset-8574509/',
    photographer: 'Brendon Spring',
    alt: "Aerial view of Miami's skyline at sunset",
    focal: '50% 82%',
  },
  ORD: {
    city: 'Chicago',
    image: 'https://images.pexels.com/photos/2627063/pexels-photo-2627063.jpeg',
    source: 'https://www.pexels.com/photo/scenic-view-of-city-under-cloudy-sky-2627063/',
    photographer: 'Ricky Esquivel',
    alt: 'Downtown Chicago skyline at twilight along the waterfront',
    focal: '50% 48%',
  },
  PHX: {
    city: 'Phoenix',
    image:
      'https://images.pexels.com/photos/32371655/pexels-photo-32371655/free-photo-of-sunset-over-phoenix-arizona-desert-landscape.jpeg',
    source: 'https://www.pexels.com/photo/sunset-over-phoenix-arizona-desert-landscape-32371655/',
    photographer: 'Nicole Seidl',
    alt: 'Phoenix cityscape and desert mountains with silhouetted cacti at sunset',
    focal: '50% 78%',
  },
  SEA: {
    city: 'Seattle',
    image: 'https://images.pexels.com/photos/1796730/pexels-photo-1796730.jpeg',
    source: 'https://www.pexels.com/photo/photo-of-seattle-skyline-1796730/',
    photographer: 'Chait Goli',
    alt: "Seattle skyline with the Space Needle and Mount Rainier behind it",
    focal: '50% 72%',
  },
  SFO: {
    city: 'San Francisco',
    image:
      'https://images.pexels.com/photos/30894221/pexels-photo-30894221/free-photo-of-golden-gate-bridge-with-san-francisco-skyline.jpeg',
    source: 'https://www.pexels.com/photo/golden-gate-bridge-with-san-francisco-skyline-30894221/',
    photographer: 'Anatolii Grytsenko',
    alt: 'The Golden Gate Bridge with the San Francisco skyline behind it',
    focal: '50% 65%',
  },
  JFK: {
    city: 'New York City',
    image: 'https://images.pexels.com/photos/7078467/pexels-photo-7078467.jpeg',
    source: 'https://www.pexels.com/photo/picturesque-cityscape-of-new-york-under-sundown-sky-7078467/',
    photographer: 'Laura Tancredi',
    alt: 'Manhattan skyline at dusk over the Hudson River',
    focal: '50% 55%',
  },
};

export function getCityPhoto(code: string): CityPhoto | null {
  return CITY_PHOTOS[code.trim().toUpperCase()] ?? null;
}

/** Pexels CDN sizing: keep page weight sane, never ship originals. */
export function cityPhotoUrl(photo: CityPhoto, width: number): string {
  const height = Math.round((width * 9) / 16);
  return `${photo.image}?auto=compress&cs=tinysrgb&w=${width}&h=${height}&fit=crop`;
}

// Site photography (Step 5). Every image is also listed in CREDITS.md.
// Sources: Wikimedia Commons. Each was checked by eye for subject, identifiable
// people and third-party branding. Originals (2400px; beacon-hill.jpg cropped) are in
// source/photos/; the files imported here are graded into the palette by
// scripts/grade-photos.mjs (Step 14a). EditorialImage renders the caption. No on-site credits (photographers consented; Cooper 2026-11-26, confirmed 2026-11-28); author/license kept here and in CREDITS.md as the record.
import type { ImageMetadata } from 'astro';
import bostonDusk from '../assets/photos/boston-skyline-harbor-dusk.jpg';
import rowesWharf from '../assets/photos/boston-rowes-wharf-harbor.jpg';
import customHouse from '../assets/photos/custom-house-tower.jpg';
import beaconHill from '../assets/photos/beacon-hill.jpg';
import ballouHall from '../assets/photos/ballou-hall.jpg';
import industryDataCenter from '../assets/photos/industry-data-center.jpg';
import industryWildfire from '../assets/photos/industry-wildfire-lookout.jpg';
import industryWind from '../assets/photos/industry-wind-farm.jpg';
import industryChemicals from '../assets/photos/industry-chemicals.jpg';

export interface Photo {
  src: ImageMetadata;
  alt: string;
  author: string;
  authorUrl: string;
  license: string;
  licenseUrl: string;
  source: string;
  /** File inside src/assets/photos/ (for the blur-up LQIP). */
  file: string;
  /** Short place caption, rendered in small caps under the image. */
  caption: string;
  /** CSS object-position: the focal point kept when the frame crops. */
  focus?: string;
}

export const photos = {
  bostonDusk: {
    src: bostonDusk,
    file: 'boston-skyline-harbor-dusk.jpg',
    caption: 'Financial District from East Boston',
    alt: 'Boston Financial District skyline at dusk, office towers lit across the harbor from East Boston',
    author: '4300streetcar',
    authorUrl: 'https://commons.wikimedia.org/wiki/User:4300streetcar',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Boston_skyline_at_dusk_from_Jeffries_Point_November_2025_1.jpg',
    focus: '50% 62%',
  },
  rowesWharf: {
    src: rowesWharf,
    file: 'boston-rowes-wharf-harbor.jpg',
    caption: 'Rowes Wharf from Boston Harbor',
    alt: 'Downtown Boston towers rising behind the Rowes Wharf arch, seen from the harbor',
    author: 'lovinkat',
    authorUrl: 'https://www.flickr.com/people/28272897@N08',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Boston_skyline,_viewed_from_the_harbor_(8904751817).jpg',
    focus: '50% 55%',
  },
  customHouse: {
    src: customHouse,
    file: 'custom-house-tower.jpg',
    caption: 'Custom House Tower, Boston',
    alt: 'The Custom House Tower framed between office buildings on Congress Street, Boston',
    author: 'Marco Almbauer',
    authorUrl: 'https://commons.wikimedia.org/wiki/User:A,Ocram',
    license: 'CC0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Custom_House_Tower_in_Boston.jpg',
    focus: '50% 42%',
  },
  beaconHill: {
    src: beaconHill,
    file: 'beacon-hill.jpg',
    caption: 'Beacon Hill, Boston',
    alt: 'Brick Federal-style rowhouse with black shutters and autumn ivy on a Beacon Hill corner, Boston',
    author: 'ajay_suresh',
    authorUrl: 'https://www.flickr.com/people/ajay_suresh/',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Beacon_Hill,_Boston_(54954550355).jpg',
    focus: '50% 45%',
  },
  ballouHall: {
    src: ballouHall,
    file: 'ballou-hall.jpg',
    caption: 'Ballou Hall and Jumbo, Tufts University',
    alt: 'Ballou Hall on the Tufts Medford campus in winter, with the bronze Jumbo statue in the foreground',
    author: 'Swampyank',
    authorUrl: 'https://commons.wikimedia.org/wiki/User:Swampyank',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Ballou_Hall_at_Tufts_University_in_Medford_Massachusetts_USA_built_in_1852_by_Gridley_JF_Bryant.jpg',
    focus: '50% 48%',
  },
  // Work hero collage (2026-11-29): industries like those of past projects. Sector images only,
  // never tied to a client. Public domain / CC0 only (no credit line needed; record kept in CREDITS.md).
  industryDataCenter: {
    src: industryDataCenter,
    file: 'industry-data-center.jpg',
    caption: 'Data centers',
    alt: 'Aisle between rows of black server racks in a data center',
    author: 'Derrick Coetzee',
    authorUrl: 'https://commons.wikimedia.org/wiki/File:Front_of_server_racks_at_NERSC.jpg',
    license: 'CC0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Front_of_server_racks_at_NERSC.jpg',
    focus: '55% 50%',
  },
  industryWildfire: {
    src: industryWildfire,
    file: 'industry-wildfire-lookout.jpg',
    caption: 'Wildfire detection',
    alt: 'Fire lookout tower above a forested valley, with a snow-capped peak behind',
    author: 'U.S. Forest Service, Pacific Northwest Region',
    authorUrl: 'https://commons.wikimedia.org/wiki/File:Green_Ridge_Lookout_Tower,_Deschutes_National_Forest_(34415002842).jpg',
    license: 'Public domain',
    licenseUrl: 'https://commons.wikimedia.org/wiki/File:Green_Ridge_Lookout_Tower,_Deschutes_National_Forest_(34415002842).jpg',
    source: 'https://commons.wikimedia.org/wiki/File:Green_Ridge_Lookout_Tower,_Deschutes_National_Forest_(34415002842).jpg',
    focus: '68% 40%',
  },
  industryWind: {
    src: industryWind,
    file: 'industry-wind-farm.jpg',
    caption: 'Wind energy',
    alt: 'Wind turbines spread across open moorland under a wide sky',
    author: 'rachelalienergy',
    authorUrl: 'https://commons.wikimedia.org/wiki/File:Whitelee_Wind_Farm_turbines.jpg',
    license: 'CC0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Whitelee_Wind_Farm_turbines.jpg',
    focus: '45% 55%',
  },
  industryChemicals: {
    src: industryChemicals,
    file: 'industry-chemicals.jpg',
    caption: 'Chemicals',
    alt: 'Distillation columns and process buildings of a chemical plant under a dark sky',
    author: 'WinterforceMedia',
    authorUrl: 'https://commons.wikimedia.org/wiki/File:Petrochemical_Plant_Near_Mulhurst_Bay_Alberta_Canada_03A.jpg',
    license: 'CC0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Petrochemical_Plant_Near_Mulhurst_Bay_Alberta_Canada_03A.jpg',
    focus: '60% 70%',
  },
} satisfies Record<string, Photo>;

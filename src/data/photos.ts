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
import industryDataCenter from '../assets/photos/industry-data-center-aisle.jpg';
import industryChips from '../assets/photos/industry-chips.jpg';
import industryRenewables from '../assets/photos/industry-renewables.jpg';
import industryHydrogen from '../assets/photos/industry-hydrogen.jpg';
import industryPharma from '../assets/photos/industry-pharma.jpg';
import industryEnergy from '../assets/photos/industry-energy.jpg';
import industryChemicalLogistics from '../assets/photos/industry-chemical-logistics.jpg';
import industryStadium from '../assets/photos/industry-stadium.jpg';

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
  // Work hero collage (Cooper 2026-11-29): vivid, ungraded photos of industries like past projects
  // (sectors only, never a client). Not credited on the site for now: Cooper is asking the owners
  // and will add credits before the site goes live if any do not reply. Licences recorded here + CREDITS.md.
  // Supplied by Cooper 2026-11-29 (Images/ folder); owners being asked, credits before launch if needed.
  industryDataCenter: {
    src: industryDataCenter,
    file: 'industry-data-center-aisle.jpg',
    caption: 'Data centers',
    alt: 'Long data center aisle between server racks lit in blue and green',
    author: 'Supplied by TCRG (owner credit pending)',
    authorUrl: '',
    license: 'Permission requested from the owner',
    licenseUrl: '',
    source: '',
    focus: '50% 50%',
  },
  industryChips: {
    src: industryChips,
    file: 'industry-chips.jpg',
    caption: 'Semiconductors',
    alt: 'Circuit boards with processors moving along an automated assembly line',
    author: 'Supplied by TCRG (owner credit pending)',
    authorUrl: '',
    license: 'Permission requested from the owner',
    licenseUrl: '',
    source: '',
    focus: '50% 50%',
  },
  industryRenewables: {
    src: industryRenewables,
    file: 'industry-renewables.jpg',
    caption: 'Renewable energy',
    alt: 'Rows of solar panels and wind turbines in front of mountains under heavy clouds',
    author: 'Supplied by TCRG (owner credit pending)',
    authorUrl: '',
    license: 'Permission requested from the owner',
    licenseUrl: '',
    source: '',
    focus: '50% 50%',
  },
  industryHydrogen: {
    src: industryHydrogen,
    file: 'industry-hydrogen.jpg',
    caption: 'Hydrogen and chemicals',
    alt: 'Sprawling chemical plant with blue pipework, storage spheres and tall columns under a blue sky',
    author: 'Supplied by TCRG (owner credit pending)',
    authorUrl: '',
    license: 'Permission requested from the owner',
    licenseUrl: '',
    source: '',
    focus: '50% 50%',
  },
  industryPharma: {
    src: industryPharma,
    file: 'industry-pharma.jpg',
    caption: 'Pharmaceuticals',
    alt: 'Glass vials on a filling line in a clean room, with technicians in blue gowns behind',
    author: 'Supplied by TCRG (owner credit pending)',
    authorUrl: '',
    license: 'Permission requested from the owner',
    licenseUrl: '',
    source: '',
    focus: '50% 50%',
  },
  industryEnergy: {
    src: industryEnergy,
    file: 'industry-energy.jpg',
    caption: 'Energy infrastructure',
    alt: 'Offshore substation on yellow legs in turquoise sea, with wind turbines on the horizon',
    author: 'Russss',
    authorUrl: 'https://commons.wikimedia.org/wiki/File:20250329_-_Rampion_Wind_Farm_offshore_substation.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source: 'https://commons.wikimedia.org/wiki/File:20250329_-_Rampion_Wind_Farm_offshore_substation.jpg',
    focus: '65% 50%',
  },
  industryChemicalLogistics: {
    src: industryChemicalLogistics,
    file: 'industry-chemical-logistics.jpg',
    caption: 'Chemical logistics',
    alt: 'Chemical and products tanker under way on deep blue water',
    author: 'Gordon Leggett',
    authorUrl: 'https://commons.wikimedia.org/wiki/File:2022-09-04_01_ACADIAN_-_IMO_9298715_tanker_%E2%80%93_St._John%E2%80%99s_NL_Canada.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source: 'https://commons.wikimedia.org/wiki/File:2022-09-04_01_ACADIAN_-_IMO_9298715_tanker_%E2%80%93_St._John%E2%80%99s_NL_Canada.jpg',
    focus: '50% 62%',
  },
  industryStadium: {
    src: industryStadium,
    file: 'industry-stadium.jpg',
    caption: 'Sports infrastructure',
    alt: 'Empty football stadium with red seats around a green pitch under a blue sky',
    author: 'KENNPEZU',
    authorUrl: 'https://commons.wikimedia.org/wiki/File:Kashima_Soccer_Stadium_Interior_View.jpg',
    license: 'CC0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Kashima_Soccer_Stadium_Interior_View.jpg',
    focus: '50% 60%',
  },
} satisfies Record<string, Photo>;

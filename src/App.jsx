import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  X,
  Phone,
  Mail,
  Send,
  MessageCircle,
  Menu,
  Maximize2,
  Compass,
  Layers,
  Box,
  PenTool,
  Layout,
  Sparkles,
  CheckCircle2,
  MapPin,
  ChevronLeft,
  SlidersHorizontal,
  Copy,
  Check,
} from 'lucide-react';

/**
 * ============================================================================
 * ORIGINAL POWERPOINT IMAGE INVENTORY (Zero Stock Photography)
 * Extract your original high-res images from Architecture_Interior_Design_Portfolio.pptx
 * into public/images/... using the exact paths mapped below.
 * ============================================================================
 */
const CONTACT_CONFIG = {
  name: 'WEGENE TADESSE',
  title: 'ARCHITECTURE & INTERIOR DESIGNER',
  phoneDisplay: '+251923678858',
  phoneRaw: '+251923678858',
  email: 'tadessewegene@gmail.com',
  whatsappUrl: 'https://wa.me/251923678858',
  telegramUrl: 'https://t.me/+251923678858',
  location: 'Addis Ababa, Ethiopia',
};

// A platform with empty quotes stays hidden on the website.
const SOCIAL_LINKS = [
  { name: 'Facebook', url: 'https://www.facebook.com/wegn.td.5' },
  { name: 'Instagram', url: 'https://www.instagram.com/wegene188' },
  { name: 'YouTube', url: 'https://www.youtube.com/@wegntd' },
  { name: 'TikTok', url: 'https://www.tiktok.com/@wegntd' },
  { name: 'Ye-Buna', url: 'https://ye-buna.com/wegntd' },
].filter((s) => s.url);

const PROJECTS_DATA = [
  {
    id: 'interior-final-project',
    number: '04',
    title: 'Residential Interior Design',
    subtitle: 'Featured Final Course Project',
    category: 'Interior Design',
    location: 'Residential Apartment',
    status: 'Featured Academic Work',
    area: 'Complete Apartment Interior',
    coverImage: './images/interior/slide12_living_room.jpg',
    coverSlide: 'Slide 01',
    overview:
      'A complete residential apartment interior emphasizing warm neutral tones, natural light, curved seating geometry, and functional spatial zoning across social, culinary, private, and utility spaces.',
    concept:
      'Cohesive material continuity using natural light oak cabinetry, veined quartz/marble surfaces, warm ivory plaster walls, matte charcoal fixtures, and brushed brass accents.',
    brief:
      'Develop a fully resolved interior layout balancing compact urban efficiency with serene residential comfort—integrating living, dining, kitchen, master suite, children’s room, home office, and wet zones.',
    spacePlanning: [
      { room: 'Master Bedroom', area: '14 m²' },
      { room: 'Living Room', area: '10 m²' },
      { room: 'Dining Area', area: '8 m²' },
      { room: 'Home Office', area: '7 m²' },
      { room: 'Kitchen', area: '6 m²' },
      { room: 'Child Bedroom', area: '5 m²' },
      { room: 'Master Bath', area: '4 m²' },
      { room: 'Common Bath', area: '2.8 m²' },
      { room: 'Balcony', area: '2 m²' },
    ],
    contribution: [
      'Complete interior space planning & area scheduling',
      '3D modeling & scene assembly in Autodesk 3ds Max',
      'Lighting calibration & photorealistic V-Ray rendering',
      'Interior architectural sections (Living, Dining, Kitchen, Bath)',
      'Material & finish palette curation',
    ],
    gallery: [
      {
        label: 'Main Interior Floor Plan & Zoning',
        space: 'Floor Plan · Slide 01',
        src: './images/interior/slide11_floor_plan.jpg',
        isDrawing: true,
      },
      {
        label: 'Living Room — Curved Bouclé Seating & Daylight',
        space: 'Living Room · Slide 02',
        src: './images/interior/slide12_living_room.jpg',
      },
      {
        label: 'Dining Area & Entryway Partition',
        space: 'Dining Area · Slide 03',
        src: './images/interior/slide12_dining_area.jpg',
      },
      {
        label: 'L-Shaped Kitchen & Veined Quartz Breakfast Bar',
        space: 'Kitchen · Slide 04',
        src: './images/interior/slide13_kitchen.jpg',
      },
      {
        label: 'Master Bedroom (14 m²) — Fluted Wood Panels',
        space: 'Master Bedroom · Slide 05',
        src: './images/interior/slide14_master_bedroom.jpg',
      },
      {
        label: 'Children’s Bedroom (5 m²) — Mural & Skylight',
        space: 'Bedroom · Slide 06',
        src: './images/interior/slide14_child_bedroom.jpg',
      },
      {
        label: 'Home Office (7 m²) — Backlit Shelving & Desk',
        space: 'Home Office · Slide 07',
        src: './images/interior/slide15_home_office.jpg',
      },
      {
        label: 'Master & Common Bath — Vanity & Stacked Laundry',
        space: 'Bathroom · Slide 08',
        src: './images/interior/slide15_bathroom.jpg',
      },
    ],
    drawingsNote:
      'Includes Main Interior Floor Plan, Zoning Schedule, and Interior Sections (Living/Dining/Kitchen/Bath) from Slide 11.',
  },
  {
    id: 'church-design',
    number: '01',
    title: 'Church Architectural Design',
    subtitle: 'Centralized Liturgical Form',
    category: 'Architectural Design',
    location: 'Ethiopia',
    status: 'Competition Entry · Certificate of Recognition',
    area: 'Cruciform Site & Plaza',
    coverImage: './images/church/slide04_exterior_dusk.jpg',
    coverSlide: 'Slide 01',
    overview:
      'A centralized liturgical architectural design exploring cruciform spatial symmetry, arched entrance porticoes, and a prominent drummed dome.',
    concept:
      'Rooted in balanced exterior massing and sacred geometry, the proposal organizes outdoor seating plazas symmetrically around the central sanctuary axis.',
    brief:
      'Architectural competition entry requiring a dignified exterior silhouette, clear ceremonial circulation, and complete technical documentation.',
    spacePlanning: [
      { room: 'Central Sanctuary', area: 'Cruciform Core' },
      { room: 'Drummed Dome', area: 'Natural Clerestory' },
      { room: 'Arched Porticoes', area: 'Primary & Side Entries' },
      { room: 'Exterior Plazas', area: 'Outdoor Seating' },
    ],
    contribution: [
      'Conceptual massing & architectural form development',
      'Full 2D CAD floor plan, North/South elevations & sections',
      '3D modeling and exterior daylight / dusk visualization',
      'Awarded a Certificate of Recognition for the competition entry',
    ],
    gallery: [
      {
        label: 'Exterior Dusk Visualization',
        space: 'Exterior · Slide 01',
        src: './images/church/slide04_exterior_dusk.jpg',
      },
      {
        label: 'Daylight Perspective & Aerial Site',
        space: 'Aerial · Slide 02',
        src: './images/church/slide04_aerial_daylight.jpg',
      },
      {
        label: 'Architectural Floor Plan',
        space: 'Drawing · Slide 03',
        src: './images/church/slide05_floor_plan.jpg',
        isDrawing: true,
      },
      {
        label: 'Elevations & Sections (North/South, N-S, W-E)',
        space: 'Drawing · Slide 04',
        src: './images/church/slide05_elevations_sections.jpg',
        isDrawing: true,
      },
    ],
    drawingsNote:
      'Includes Architectural Floor Plan, North Elevation, South Elevation, North-South Section & West-East Section from Slide 05.',
  },
  {
    id: 'g2-residence-adama',
    number: '02',
    title: 'G+2 Residential Building, Adama',
    subtitle: 'Efficient Multi-Level Family Residence',
    category: 'Residential Architecture',
    location: 'Adama, Ethiopia',
    status: 'Concept, 3D & Drawings',
    area: '100 m² Urban Plot',
    coverImage: './images/g2-adama/slide06_exterior.jpg',
    coverSlide: 'Slide 01',
    overview:
      'Designing an efficient, multi-level family residence on a compact 100 m² urban plot in Adama through clear vertical zoning and articulated balconies.',
    concept:
      'Articulated balcony projections create depth and passive solar shading, while laser-cut decorative screening balances privacy with natural airflow and a rooftop pergola extends living space outdoors.',
    brief:
      'Maximize habitable space, natural daylight, parking, and outdoor terrace living within a constrained 100 m² urban footprint.',
    spacePlanning: [
      { room: 'Ground Floor', area: 'Living, Dining, Kitchen, Parking' },
      { room: 'First Floor', area: 'Master Suite, Bedrooms, Balconies' },
      { room: 'Second Floor', area: 'Family/Pray Room & Terraces' },
      { room: 'Roof Level', area: 'Pergola Lounge & Services' },
    ],
    contribution: [
      'Complete vertical space planning across G+2 and roof levels',
      'Scale 1:50 architectural floor plans in AutoCAD',
      'Façade articulation, decorative screen & pergola detailing',
      'Daytime, evening lighting, and street context 3D views',
    ],
    gallery: [
      {
        label: 'Primary Exterior Perspective',
        space: 'Exterior · Slide 01',
        src: './images/g2-adama/slide06_exterior.jpg',
      },
      {
        label: 'Evening Lighting & Street Context Views',
        space: 'Perspectives · Slide 02',
        src: './images/g2-adama/slide07_lighting_context.jpg',
      },
      {
        label: 'Decorative Screen & Rooftop Pergola Lounge',
        space: 'Details · Slide 03',
        src: './images/g2-adama/slide07_pergola_screen.jpg',
      },
      {
        label: 'Scale 1:50 Floor Plans (Ground, First, Second, Roof)',
        space: 'Drawings · Slide 04',
        src: './images/g2-adama/slide08_floor_plans.jpg',
        isDrawing: true,
      },
    ],
    drawingsNote:
      'Includes Scale 1:50 Ground Floor, First Floor, Second Floor, and Roof Plans from Slide 08.',
  },
  {
    id: 'g2-residence-adama-built',
    number: '03',
    title: 'G+2 Residential Building, Adama',
    subtitle: 'Efficient multi-story family Residence',
    category: 'Residential Architecture',
    location: 'Adama, Ethiopia',
    status: 'Constructed',
    area: '100 m² Urban Plot',
    coverImage: './images/residential_exteriror.jpg',
    coverSlide: 'Slide 01',
    overview:
      'Designing an efficient, multi-level family residence on a compact 100 m² urban plot in Adama through clear vertical zoning and articulated balconies.',
    concept: 'Articulated roof projections create classical shading.',
    brief: 'Maximize space, harsh light break, and preserve backyard service building.',
    spacePlanning: [
      { room: 'Ground Floor', area: 'Living, Dining, Kitchen, Parking' },
      { room: 'First Floor', area: 'Master Suite, Bedrooms, Balconies' },
      { room: 'Second Floor', area: 'Family/Pray Room & common spaces' },
      { room: 'Roof Level', area: 'Classical roof style' },
    ],
    contribution: [
      'Complete vertical space planning',
      'Façade articulation, and detailing',
      'Conceptualize roof styling as client need',
    ],
    gallery: [
      {
        label: 'Primary Exterior Perspective',
        space: 'Exterior · Slide 01',
        src: './images/residential_bird.jpg',
      },
      {
        label: 'Street Context Views',
        space: 'Perspectives · Slide 02',
        src: './images/residential_exteriror.jpg',
      },
      {
        label: '3D view',
        space: 'Details · Slide 03',
        src: './images/residence_3d.jpg',
      },
      {
        label: 'Under construction view',
        space: 'Details · Slide 04',
        src: './images/residence_underconstruction.jpg',
      },
      {
        label: 'Under construction',
        space: 'Details · Slide 05',
        src: './images/under_construction.jpg',
      },
    ],
    drawingsNote: 'Includes rendering and architectural documents.',
  },
  {
    id: 'g1-to-g2-development',
    number: '05',
    title: 'G+1 to G+2 Development Proposal',
    subtitle: 'Mixed Owner-Occupied & Rental Residential',
    category: 'Residential Design Development',
    location: 'Urban Residential Site',
    status: 'Conceptual Client-Driven Proposal',
    area: 'Multi-Unit Plot',
    coverImage: './images/g1-to-g2/slide09_exterior.jpg',
    coverSlide: 'Slide 02',
    overview:
      'Evolving an initial client brief from a single-family G+1 home into a G+2 owner-occupied and rental apartment building to introduce long-term rental income without compromising homeowner privacy.',
    concept:
      'Independent vertical circulation separates the dedicated ground-floor homeowner residence from upper-level rental apartments, complemented by warm wood-accented façade option studies.',
    brief:
      'Original requirement was a G+1 single-family home. After evaluating plot potential and client goals, the proposal was developed into a G+2 mixed-use residential layout.',
    spacePlanning: [
      { room: 'Ground Floor', area: 'Homeowner Residence & Parking' },
      { room: 'First Floor', area: 'Independent Rental Apartments' },
      { room: 'Second Floor', area: 'Rental Units & Roof Terrace' },
    ],
    contribution: [
      'Client brief evaluation & design development strategy',
      'First-floor rental apartment spatial layout planning',
      'Alternative façade material & massing option studies',
      'Side entry, parking, and aerial rooftop massing views',
    ],
    gallery: [
      {
        label: 'Proposed G+2 Exterior Massing',
        space: 'Exterior · Slide 01',
        src: './images/g1-to-g2/slide09_exterior.jpg',
      },
      {
        label: 'First Floor Plan — Rental Units',
        space: 'Drawing · Slide 02',
        src: './images/g1-to-g2/slide10_first_floor_plan.jpg',
        isDrawing: true,
      },
      {
        label: 'Alternative Façade — Wood Accents & Side Views',
        space: 'Option Study · Slide 03',
        src: './images/g1-to-g2/slide10_facade_options.jpg',
      },
    ],
    drawingsNote:
      'Includes First Floor Rental Units Plan and Alternative Façade Option Studies from Slide 03.',
  },
];

const INTERIOR_CATEGORIES = [
  'All',
  'Living Room',
  'Dining Area',
  'Kitchen',
  'Master Bedroom',
  'Bedroom',
  'Home Office',
  'Bathroom',
];

const INTERIOR_GALLERY = [
  {
    id: 'int-1',
    title: 'Living Room — Curved Bouclé Seating',
    category: 'Living Room',
    slide: 'Slide 1',
    caption: '10 m² · Layered warm textiles, sculpted armchairs & floor-to-ceiling daylight',
    image: './images/interior/slide12_living_room.jpg',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'int-2',
    title: 'Dining Area & Entryway Partition',
    category: 'Dining Area',
    slide: 'Slide 2',
    caption: '8 m² · Vertical timber slats, globe pendants & warm cove lighting',
    image: './images/interior/slide12_dining_area.jpg',
    span: 'md:col-span-1',
  },
  {
    id: 'int-3',
    title: 'L-Shaped Kitchen & Breakfast Bar',
    category: 'Kitchen',
    slide: 'Slide 3',
    caption: '6 m² · Light oak cabinetry, veined quartz waterfall counter & LED strips',
    image: './images/interior/slide13_kitchen.jpg',
    span: 'md:col-span-1',
  },
  {
    id: 'int-4',
    title: 'Master Bedroom Suite',
    category: 'Master Bedroom',
    slide: 'Slide 4',
    caption: '14 m² · Fluted wood accent panels, upholstered headboard & ring chandelier',
    image: './images/interior/slide14_master_bedroom.jpg',
    span: 'md:col-span-2',
  },
  {
    id: 'int-5',
    title: 'Children’s Bedroom',
    category: 'Bedroom',
    slide: 'Slide 5',
    caption: '5 m² · Imaginative themed mural & ceiling skylight',
    image: './images/interior/slide14_child_bedroom.jpg',
    span: 'md:col-span-1',
  },
  {
    id: 'int-6',
    title: 'Home Office & Study',
    category: 'Home Office',
    slide: 'Slide 6',
    caption: '7 m² · Built-in backlit shelving & curved oak desk',
    image: './images/interior/slide15_home_office.jpg',
    span: 'md:col-span-1',
  },
  {
    id: 'int-7',
    title: 'Master Bath — Vanity & WC Detail',
    category: 'Bathroom',
    slide: 'Slide 7',
    caption: '4 m² · Marble-effect porcelain tiles, floating vanity & concealed lighting',
    image: './images/interior/slide15_bathroom.jpg',
    span: 'md:col-span-1',
  },
  {
    id: 'int-8',
    title: 'Common Bath & Stacked Laundry',
    category: 'Bathroom',
    slide: 'Slide 8',
    caption: '2.8 m² · Compact wet-zone efficiency with integrated utility alcove',
    image: './images/interior/slide15_shower_laundry.jpg',
    span: 'md:col-span-1',
  },
];

const CAPABILITIES = [
  {
    icon: Compass,
    title: 'Architectural Design',
    desc: 'Spatial organization, residential planning, massing, and coordinated building design.',
  },
  {
    icon: Layout,
    title: 'Interior Design',
    desc: 'Furniture layout, spatial flow, lighting mood, and cohesive residential aesthetics.',
  },
  {
    icon: Layers,
    title: 'Space Planning',
    desc: 'Functional zoning, circulation efficiency, and optimal area allocation for compact plots.',
  },
  {
    icon: Box,
    title: '3D Modeling',
    desc: 'Detailed exterior and interior scene assembly, custom millwork, and camera staging.',
  },
  {
    icon: Sparkles,
    title: 'Architectural Visualization',
    desc: 'Natural and artificial lighting calibration with photorealistic presentation renders.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Material & Finish Selection',
    desc: 'Curating tactile palettes across natural woods, stone, plaster, metals, and textiles.',
  },
  {
    icon: PenTool,
    title: 'Technical Drawing',
    desc: 'Floor plans, elevations, sections, dimensioning, and organized CAD/BIM drawing sets.',
  },
  {
    icon: CheckCircle2,
    title: 'Design Development',
    desc: 'Translating client briefs into iterative proposals, schedules, and coordinated deliverables.',
  },
];

const SOFTWARE_TOOLS = [
  {
    num: '01',
    name: 'Autodesk 3ds Max',
    role: '3D Modeling & Interior Scenes',
    desc: 'Detailed interior and exterior modeling, custom millwork, furniture placement, and camera composition.',
  },
  {
    num: '02',
    name: 'V-Ray',
    role: 'Photorealistic Rendering & Lighting',
    desc: 'Natural and artificial lighting simulation, PBR material calibration, and presentation visualizations.',
  },
  {
    num: '03',
    name: 'Autodesk Revit',
    role: 'BIM & Spatial Coordination',
    desc: 'Parametric modeling, interior zoning, schedules, and structured architectural documentation.',
  },
  {
    num: '04',
    name: 'AutoCAD',
    role: '2D Drafting & Technical Drawings',
    desc: 'Floor plans, elevations, sections, dimensioning, and coordinated drawing sets ready for review.',
  },
  {
    num: '05',
    name: 'ArchiCAD',
    role: '3D visualization & BIM',
    desc: 'Modeling, Schedule and architectural documentation.',
  },
  {
    num: '06',
    name: 'Ms Word',
    role: 'Document',
    desc: 'lettering and Document preparation.',
  },
  {
    num: '07',
    name: 'Ms PowerPoint',
    role: 'Presentation',
    desc: 'Presentating project, analysis and case studies.',
  },
  {
    num: '08',
    name: 'Ms Access',
    role: 'Database',
    desc: 'database building, form, table, record report.',
  },
  {
    num: '09',
    name: 'Spreadsheet',
    role: 'Data & Analysis',
    desc: 'Data analysts and turn raw numbers into process or revenue recommendations.',
  },
  {
    num: '10',
    name: 'Photoshop',
    role: 'Raster graphics',
    desc: 'create, edit, and manipulate digital images across design, photography, and 3D workflows.',
  },
  {
    num: '11',
    name: 'Illustrator',
    role: 'visual artist',
    desc: 'clarify, narrate, or elevate ideas across print, digital, and physical products.',
  },
];

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'interior', label: 'Interior Design' },
  { id: 'skills', label: 'Capabilities' },
  { id: 'contact', label: 'Contact' },
];

function SocialIcon({ name, className = 'w-4 h-4' }) {
  switch (name) {
    case 'WhatsApp':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.01c-.24.68-1.41 1.31-1.95 1.39-.5.07-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.14-.19-1.18-1.57-1.18-2.99s.75-2.12 1.01-2.41c.26-.29.58-.36.77-.36h.55c.18 0 .42-.07.65.5.24.58.82 2 .89 2.14.07.15.12.32.02.51-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.58.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.28 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38Z" />
        </svg>
      );
    case 'Telegram':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42Z" />
        </svg>
      );
    case 'Facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.55c0-.93.26-1.56 1.59-1.56h1.7V4.12A22.7 22.7 0 0 0 14.31 4c-2.46 0-4.14 1.5-4.14 4.25v2.35H7.4v3.2h2.77V22h3.33Z" />
        </svg>
      );
    case 'Instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case 'YouTube':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.56A3.02 3.02 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.56 9.38.56 9.38.56s7.5 0 9.38-.56a3.02 3.02 0 0 0 2.12-2.14A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.75 15.5v-7l6.25 3.5-6.25 3.5Z" />
        </svg>
      );
    case 'TikTok':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.86.12V9.4a6.33 6.33 0 0 0-.86-.06A6.34 6.34 0 0 0 3.14 15.7a6.34 6.34 0 0 0 10.82 4.48 6.27 6.27 0 0 0 1.86-4.48V8.8a8.26 8.26 0 0 0 4.84 1.56V6.91a4.83 4.83 0 0 1-1.07-.22Z" />
        </svg>
      );
    case 'Ye-Buna':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
          <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
          <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
          <line x1="6" y1="2" x2="6" y2="4" />
          <line x1="10" y1="2" x2="10" y2="4" />
          <line x1="14" y1="2" x2="14" y2="4" />
        </svg>
      );
  }
}

function OriginalSlideImage({ src, alt, slideLabel, className = '', isDrawing = false }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#E8E0D5]/70 border border-dashed border-[#A99884] ${className}`}
      >
        <span className="text-[10px] uppercase tracking-[0.24em] text-[#89958A] mb-2">
          {slideLabel || 'Original PPTX Image'}
        </span>
        <span className="font-serif text-lg md:text-xl text-[#292D30] leading-snug max-w-xs">
          {alt}
        </span>
        <code className="mt-3 text-[10px] text-[#525557] bg-white/70 px-2.5 py-1 break-all">
          {src}
        </code>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={`w-full h-full ${isDrawing ? 'object-contain bg-white p-2' : 'object-cover'} ${className}`}
    />
  );
}

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);
  const [projectFilter, setProjectFilter] = useState('All');
  const [interiorFilter, setInteriorFilter] = useState('All');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [copiedField, setCopiedField] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileMenuOpen(false);
  }, [activePage, selectedProject]);

  useEffect(() => {
    const link = document.createElement('link');
    link.href =
      'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Sans:wght@300;400;500;600&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => {
      if (link.parentNode) {
        link.parentNode.removeChild(link);
      }
    };
  }, []);

  const navigateTo = (page, project = null) => {
    setSelectedProject(project);
    setActivePage(page);
  };

  const handleCopy = async (text, field) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      setCopiedField(null);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    const subject = encodeURIComponent(
      formData.subject || `Portfolio inquiry from ${formData.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );

    window.location.href = `mailto:${CONTACT_CONFIG.email}?subject=${subject}&body=${body}`;
    setFormSubmitted(true);
  };

  const filteredProjects =
    projectFilter === 'All'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === projectFilter);

  const filteredInteriors =
    interiorFilter === 'All'
      ? INTERIOR_GALLERY
      : INTERIOR_GALLERY.filter((item) => item.category === interiorFilter);

  const Header = () => (
    <header className="sticky top-0 z-40 w-full bg-[#F5F2EC]/95 backdrop-blur-md border-b border-[#E8E0D5]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        <button onClick={() => navigateTo('home')} className="text-left group focus:outline-none">
          <div className="font-serif text-xl md:text-2xl tracking-[0.14em] text-[#292D30] leading-none">
            WEGENE TADESSE
          </div>
          <div className="text-[10px] tracking-[0.22em] text-[#89958A] uppercase mt-1">
            Architect &amp; Interior Designer
          </div>
        </button>

        <nav className="hidden lg:flex items-center space-x-8">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => navigateTo(item.id)}
              className={`text-xs uppercase tracking-[0.18em] transition-colors pb-1 border-b ${
                activePage === item.id ||
                (item.id === 'projects' && activePage === 'project-detail')
                  ? 'text-[#292D30] border-[#292D30] font-medium'
                  : 'text-[#66696B] border-transparent hover:text-[#292D30]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-[#292D30] focus:outline-none"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#F5F2EC] border-t border-[#E8E0D5] px-6 py-6 space-y-4">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => navigateTo(item.id)}
              className={`block w-full text-left text-sm uppercase tracking-[0.2em] py-2 ${
                activePage === item.id ? 'text-[#292D30] font-medium' : 'text-[#66696B]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );

  const Footer = () => (
    <footer className="bg-[#292D30] text-[#F5F2EC] pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          <div className="md:col-span-5">
            <h3 className="font-serif text-3xl md:text-4xl font-normal tracking-wide mb-4">
              Let’s create something <span className="italic text-[#A99884]">meaningful.</span>
            </h3>
            <p className="text-sm text-[#E8E0D5]/75 leading-relaxed max-w-md mb-6">
              An architectural mind with an eye for interior spaces, functionality, and design excellence.
            </p>
            <button
              onClick={() => navigateTo('contact')}
              className="inline-flex items-center space-x-3 text-xs uppercase tracking-[0.2em] text-[#F5F2EC] border border-[#A99884] px-6 py-3 hover:bg-[#A99884] hover:text-[#292D30] transition-all"
            >
              <span>Start a Conversation</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="text-[10px] uppercase tracking-[0.24em] text-[#89958A] mb-4">
              Navigation
            </div>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id)}
                className="block text-sm text-[#E8E0D5]/80 hover:text-white transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="md:col-span-4 space-y-4">
            <div className="text-[10px] uppercase tracking-[0.24em] text-[#89958A] mb-4">
              Direct Contact
            </div>
            <a
              href={`tel:${CONTACT_CONFIG.phoneRaw}`}
              className="flex items-center space-x-3 text-sm text-[#E8E0D5]/90 hover:text-white transition-colors"
            >
              <Phone size={15} className="text-[#A99884]" />
              <span>{CONTACT_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${CONTACT_CONFIG.email}`}
              className="flex items-center space-x-3 text-sm text-[#E8E0D5]/90 hover:text-white transition-colors"
            >
              <Mail size={15} className="text-[#A99884]" />
              <span>{CONTACT_CONFIG.email}</span>
            </a>
            <div className="flex items-center space-x-3 text-sm text-[#E8E0D5]/80">
              <MapPin size={15} className="text-[#A99884]" />
              <span>{CONTACT_CONFIG.location}</span>
            </div>

            <div className="pt-2 flex flex-wrap gap-2">
              <a
                href={CONTACT_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#A99884]/50 text-[#A99884] hover:bg-[#A99884] hover:text-[#292D30] transition-colors text-[11px] uppercase tracking-[0.16em]"
              >
                <SocialIcon name="WhatsApp" className="w-3.5 h-3.5 shrink-0" />
                <span>WhatsApp</span>
              </a>
              <a
                href={CONTACT_CONFIG.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#A99884]/50 text-[#A99884] hover:bg-[#A99884] hover:text-[#292D30] transition-colors text-[11px] uppercase tracking-[0.16em]"
              >
                <SocialIcon name="Telegram" className="w-3.5 h-3.5 shrink-0" />
                <span>Telegram</span>
              </a>
            </div>

            {SOCIAL_LINKS.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/20 text-[#F5F2EC] hover:border-[#A99884] hover:text-[#A99884] transition-colors text-[11px] uppercase tracking-[0.16em]"
                  >
                    <SocialIcon name={s.name} className="w-3.5 h-3.5 shrink-0" />
                    <span>{s.name}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#E8E0D5]/50 tracking-wider gap-3">
          <span>© 2027 {CONTACT_CONFIG.name}. All Rights Reserved.</span>
          <span>3ds Max · V-Ray · Revit · AutoCAD · ArchiCAD</span>
        </div>
      </div>
    </footer>
  );

  const HomePage = () => (
    <div>
      <section
        className="relative bg-cover bg-center bg-no-repeat bg-[#F5F2EC]"
        style={{ backgroundImage: "url('./images/pg-art.jpg')" }}
      >
        <div className="absolute inset-0 bg-[#F5F2EC]/15 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-10 pb-20 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-8 order-2 lg:order-1">
              <div className="flex items-center space-x-3">
                <span className="w-8 h-px bg-[#f5bb69]" />
                <span className="text-[12px] uppercase tracking-[0.24em] text-[#f5bb69] font-medium">
                  {CONTACT_CONFIG.title}
                </span>
              </div>

              <div className="space-y-3">
                <h1 className="font-serif text-5xl sm:text-6xl xl:text-7xl font-normal tracking-tight text-[#292D30] leading-[1.03]">
                  {CONTACT_CONFIG.name}
                </h1>
                <p className="font-serif italic text-2xl sm:text-3xl text-[#ffffff]">
                  Spaces shaped with intention.
                </p>
              </div>

              <p className="text-base text-[#030303] leading-relaxed max-w-lg font-light">
                “Creating thoughtful spaces through architectural vision, functional planning, and refined interior design.”
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => navigateTo('projects')}
                  className="inline-flex items-center space-x-3 bg-[#292D30] text-[#F5F2EC] text-xs uppercase tracking-[0.2em] px-8 py-4 hover:bg-[#89958A] transition-colors"
                >
                  <span>Explore Portfolio</span>
                  <ArrowRight size={14} />
                </button>
                <button
                  onClick={() => navigateTo('contact')}
                  className="inline-flex items-center space-x-2 border border-[#292D30] text-[#292D30] text-xs uppercase tracking-[0.2em] px-7 py-4 hover:bg-[#E8E0D5] transition-colors"
                >
                  <span>Contact Me</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="relative bg-[#292D30] overflow-hidden aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/4] shadow-xl">
                <OriginalSlideImage
                  src="./images/profile.jpg"
                  alt="Wegene Tadesse — Architecture Graduate & Interior Designer"
                  slideLabel="Bold Portrait · ./images/profile.jpg"
                  className="object-top transition-transform duration-1000 hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#292D30]/85 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-[#F5F2EC]">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.24em] text-[#f5bb69] mb-1">
                      Founder &amp; Designer
                    </div>
                    <div className="font-serif text-2xl md:text-3xl leading-none">
                      {CONTACT_CONFIG.name}
                    </div>
                    <div className="text-xs text-[#E8E0D5]/75 mt-1.5 font-light">
                      Architecture Graduate · Interior Designer · 3D Visualization
                    </div>
                  </div>
                  <button
                    onClick={() => navigateTo('about')}
                    className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.18em] border border-[#A99884]/70 px-4 py-2.5 hover:bg-[#A99884] hover:text-[#292D30] transition-colors w-fit"
                  >
                    <span>About Me</span>
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 border-y border-[#E8E0D5]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <div className="text-[11px] uppercase tracking-[0.24em] text-[#89958A] mb-2">
                Selected Works
              </div>
              <h2 className="font-serif text-4xl md:text-5xl text-[#292D30]">
                Curated Projects
              </h2>
            </div>
            <button
              onClick={() => navigateTo('projects')}
              className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] text-[#292D30] hover:text-[#89958A] transition-colors"
            >
              <span>View All Projects</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROJECTS_DATA.slice(0, 4).map((project) => (
              <div
                key={project.id}
                onClick={() => navigateTo('project-detail', project)}
                className="group cursor-pointer flex flex-col bg-[#F5F2EC] border border-[#E8E0D5] overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#f7e7d0]">
                  <OriginalSlideImage
                    src={project.coverImage}
                    alt={project.title}
                    slideLabel={`PPTX · ${project.coverSlide}`}
                    className="transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#89958A] mb-2">
                      <span>{project.category}</span>
                      <span>{project.number}</span>
                    </div>
                    <h3 className="font-serif text-xl text-[#292D30] group-hover:text-[#89958A] transition-colors leading-snug">
                      {project.title}
                    </h3>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#E8E0D5] flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#292D30]">
                    <span>{project.location}</span>
                    <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 md:px-12 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[16/11] bg-[#E8E0D5] overflow-hidden">
              <OriginalSlideImage
                src="./images/interior/lrm.jpg"
                alt="Interior Design Spatial Quality"
                slideLabel="Original PPTX · Slide 12"
              />
            </div>
          </div>
          <div className="lg:col-span-6 lg:pl-8 space-y-6">
            <div className="text-[11px] uppercase tracking-[0.24em] text-[#89958A]">
              Design Approach
            </div>
            <h2 className="font-serif text-4xl md:text-5xl text-[#292D30] leading-tight">
              Designing Spaces.<br />
              <span className="italic text-[#A99884]">Shaping Experiences.</span>
            </h2>
            <p className="text-[#525557] leading-relaxed font-light">
              I am Wegene Tadesse, an architecture graduate from DDU and certified with interior design from Hanic Interior design Institute. My design approach combines architectural understanding, spatial planning, functionality, and visual refinement.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              {['3ds Max', 'V-Ray', 'Revit', 'AutoCAD'].map((tool) => (
                <span
                  key={tool}
                  className="text-[11px] uppercase tracking-[0.18em] px-4 py-2 bg-[#E8E0D5]/70 text-[#292D30]"
                >
                  {tool}
                </span>
              ))}
            </div>
            <div className="pt-4">
              <button
                onClick={() => navigateTo('about')}
                className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] text-[#292D30] border-b border-[#292D30] pb-1 hover:text-[#89958A] hover:border-[#89958A] transition-colors"
              >
                <span>More About Me</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  const AboutPage = () => (
    <div className="bg-[#F5F2EC] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-3xl mb-16">
          <div className="text-[11px] uppercase tracking-[0.24em] text-[#89958A] mb-3">
            About Me
          </div>
          <h1 className="font-serif text-5xl md:text-6xl text-[#292D30] leading-tight">
            Designing Spaces. <span className="italic text-[#A99884]">Shaping Experiences.</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <div className="aspect-[3/4] bg-[#292D30] relative overflow-hidden shadow-xl">
              <OriginalSlideImage
                src="./images/profile.jpg"
                alt="Wegene Tadesse Studio Portrait"
                slideLabel="Bold Portrait · ./images/profile.jpg"
                className="object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#292D30]/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-[#F5F2EC]">
                <div className="font-serif text-2xl md:text-3xl tracking-wide">
                  {CONTACT_CONFIG.name}
                </div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-[#A99884] mt-1">
                  Architecture Graduate &amp; Interior Designer
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-5">
              <h2 className="font-serif text-3xl text-[#292D30]">Professional Biography</h2>
              <p className="text-[#4A4D50] leading-relaxed font-light text-lg">
                I am Wegene Tadesse, an architecture graduate from DDU and certified with interior design from Hanic Interior design Institute. My design approach combines architectural understanding, spatial planning, functionality, and visual refinement. I am interested in developing spaces that balance practical requirements with aesthetic quality.
              </p>
              <p className="text-[#4A4D50] leading-relaxed font-light">
                Through architectural design, interior visualization, space planning, and project coordination, I work to translate client briefs and spatial opportunities into coherent, livable environments supported by clear technical documentation.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-[#E8E0D5]">
              <div>
                <div className="text-[10px] uppercase tracking-[0.24em] text-[#89958A] mb-3">
                  Education &amp; Training
                </div>
                <ul className="space-y-4">
                  <li>
                    <div className="font-serif text-xl text-[#292D30]">
                      Graduated BSc in Architecture from DDU
                    </div>
                    <p className="text-sm text-[#525557] font-light mt-1">
                      Architectural planning, building design, spatial organization, and technical documentation.
                    </p>
                  </li>
                  <li>
                    <div className="font-serif text-xl text-[#292D30]">
                      Certified in Interior Design from Hanic Interior Design Institute
                    </div>
                    <p className="text-sm text-[#525557] font-light mt-1">
                      Space planning, material &amp; finish selection, lighting design, and residential interior visualization.
                    </p>
                  </li>
                </ul>
              </div>

              <div>
                <div className="text-[10px] uppercase tracking-[0.24em] text-[#89958A] mb-3">
                  Professional Interests
                </div>
                <ul className="space-y-2.5 text-sm text-[#4A4D50] font-light">
                  {[
                    'Architectural Design',
                    'Interior Design',
                    'Space Planning',
                    '3D Visualization',
                    'Project Coordination',
                  ].map((interest) => (
                    <li key={interest} className="flex items-center space-x-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#A99884]" />
                      <span>{interest}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E8E0D5]">
              <div className="text-[10px] uppercase tracking-[0.24em] text-[#89958A] mb-4">
                Technical Tools
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {SOFTWARE_TOOLS.map((sw) => (
                  <div key={sw.name} className="bg-white border border-[#E8E0D5] p-4">
                    <div className="font-serif text-lg text-[#292D30]">{sw.name}</div>
                    <div className="text-[10px] uppercase tracking-[0.14em] text-[#89958A] mt-1">
                      {sw.role}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const ProjectsPage = () => {
    const categories = [
      'All',
      'Architectural Design',
      'Residential Architecture',
      'Residential Design Development',
      'Interior Design',
    ];

    return (
      <div className="bg-[#F5F2EC] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <div>
              <div className="text-[11px] uppercase tracking-[0.24em] text-[#89958A] mb-3">
                Portfolio
              </div>
              <h1 className="font-serif text-5xl md:text-6xl text-[#292D30]">Selected Projects</h1>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setProjectFilter(cat)}
                  className={`text-[11px] uppercase tracking-[0.16em] px-4 py-2 border transition-colors ${
                    projectFilter === cat
                      ? 'bg-[#292D30] text-[#F5F2EC] border-[#292D30]'
                      : 'bg-white text-[#525557] border-[#E8E0D5] hover:border-[#292D30]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
            {filteredProjects.map((project, idx) => (
              <article
                key={project.id}
                onClick={() => navigateTo('project-detail', project)}
                className={`group cursor-pointer bg-white border border-[#E8E0D5] overflow-hidden flex flex-col ${
                  idx === 0 && projectFilter === 'All'
                    ? 'md:col-span-2 lg:grid lg:grid-cols-12'
                    : ''
                }`}
              >
                <div
                  className={`overflow-hidden bg-[#E8E0D5] ${
                    idx === 0 && projectFilter === 'All'
                      ? 'lg:col-span-7 aspect-[16/10] lg:aspect-auto'
                      : 'aspect-[16/11]'
                  }`}
                >
                  <OriginalSlideImage
                    src={project.coverImage}
                    alt={project.title}
                    slideLabel={`PPTX · ${project.coverSlide}`}
                    className="transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div
                  className={`p-8 md:p-10 flex flex-col justify-between ${
                    idx === 0 && projectFilter === 'All' ? 'lg:col-span-5' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[#89958A] mb-4">
                      <span>{project.category}</span>
                      <span>Project {project.number}</span>
                    </div>
                    <h2 className="font-serif text-3xl md:text-4xl text-[#292D30] group-hover:text-[#89958A] transition-colors mb-3">
                      {project.title}
                    </h2>
                    <p className="text-sm text-[#525557] leading-relaxed font-light mb-6">
                      {project.overview}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-[#E8E0D5] space-y-3">
                    <div className="flex items-center justify-between text-xs text-[#66696B]">
                      <span>{project.location}</span>
                      <span className="italic">{project.status}</span>
                    </div>
                    <div className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] text-[#292D30] pt-2">
                      <span>View Project</span>
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const ProjectDetailPage = () => {
    const project = selectedProject || PROJECTS_DATA[0];

    return (
      <div className="bg-[#F5F2EC] pb-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12 pt-10 pb-6">
          <button
            onClick={() => navigateTo('projects')}
            className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] text-[#66696B] hover:text-[#292D30] transition-colors"
          >
            <ChevronLeft size={14} />
            <span>Back to Selected Projects</span>
          </button>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="mb-10 max-w-4xl">
            <div className="text-[11px] uppercase tracking-[0.24em] text-[#89958A] mb-3">
              Project {project.number} · {project.category}
            </div>
            <h1 className="font-serif text-5xl md:text-6xl text-[#292D30] mb-4">
              {project.title}
            </h1>
            <p className="text-lg text-[#525557] font-light">
              {project.subtitle} — {project.status}
            </p>
          </div>

          <div
            onClick={() => setLightboxImage({ src: project.coverImage, label: project.title })}
            className="aspect-[16/9] bg-[#E8E0D5] overflow-hidden cursor-zoom-in relative group mb-16"
          >
            <OriginalSlideImage
              src={project.coverImage}
              alt={project.title}
              slideLabel={`PPTX · ${project.coverSlide}`}
            />
            <div className="absolute bottom-4 right-4 bg-[#292D30]/80 text-white p-3 opacity-0 group-hover:opacity-100 transition-opacity">
              <Maximize2 size={16} />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-[#E8E0D5]">
            <div className="lg:col-span-4 space-y-6 bg-white border border-[#E8E0D5] p-8 h-fit">
              <div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-[#89958A]">Location</div>
                <div className="text-sm text-[#292D30] mt-1">{project.location}</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-[#89958A]">Status</div>
                <div className="text-sm text-[#292D30] mt-1">{project.status}</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-[#89958A]">
                  Scope / Area
                </div>
                <div className="text-sm text-[#292D30] mt-1">{project.area}</div>
              </div>
              <div className="pt-4 border-t border-[#E8E0D5]">
                <div className="text-[10px] uppercase tracking-[0.22em] text-[#89958A] mb-3">
                  Space Planning / Program
                </div>
                <ul className="space-y-2 text-xs text-[#4A4D50]">
                  {project.spacePlanning.map((sp) => (
                    <li key={sp.room} className="flex justify-between">
                      <span>{sp.room}</span>
                      <span className="text-[#89958A] font-medium">{sp.area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-10">
              <div>
                <h2 className="font-serif text-3xl text-[#292D30] mb-3">Project Overview</h2>
                <p className="text-[#4A4D50] leading-relaxed font-light">{project.overview}</p>
              </div>
              <div>
                <h2 className="font-serif text-3xl text-[#292D30] mb-3">Design Brief</h2>
                <p className="text-[#4A4D50] leading-relaxed font-light">{project.brief}</p>
              </div>
              <div>
                <h2 className="font-serif text-3xl text-[#292D30] mb-3">Design Concept</h2>
                <p className="text-[#4A4D50] leading-relaxed font-light">{project.concept}</p>
              </div>
              <div>
                <h2 className="font-serif text-3xl text-[#292D30] mb-3">My Contribution</h2>
                <ul className="space-y-2.5">
                  {project.contribution.map((item) => (
                    <li key={item} className="flex items-start space-x-3 text-[#4A4D50] font-light">
                      <CheckCircle2 size={16} className="text-[#89958A] mt-1 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#E8E0D5]/60 p-6 border-l-2 border-[#A99884]">
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#292D30] font-medium mb-1">
                  Technical Documentation
                </div>
                <p className="text-sm text-[#4A4D50] font-light">{project.drawingsNote}</p>
              </div>
            </div>
          </div>

          <div className="pt-16">
            <h2 className="font-serif text-3xl text-[#292D30] mb-8">Project Visualizations</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {project.gallery.map((img, i) => (
                <figure
                  key={i}
                  onClick={() => setLightboxImage(img)}
                  className="group cursor-zoom-in bg-white border border-[#E8E0D5] overflow-hidden"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#E8E0D5]">
                    <OriginalSlideImage
                      src={img.src}
                      alt={img.label}
                      slideLabel={img.space}
                      isDrawing={img.isDrawing}
                      className="transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="p-5 flex items-center justify-between">
                    <span className="text-sm text-[#292D30]">{img.label}</span>
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[#89958A]">
                      {img.space}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const InteriorPage = () => (
    <div className="bg-[#F5F2EC] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-3xl mb-12">
          <div className="text-[11px] uppercase tracking-[0.24em] text-[#89958A] mb-3">
            Dedicated Showcase
          </div>
          <h1 className="font-serif text-5xl md:text-6xl text-[#292D30] mb-4">Interior Design</h1>
          <p className="text-[#525557] font-light leading-relaxed">
            A visual editorial gallery presenting residential interior spaces unified by warm light oak, veined stone, soft ivory plaster, and calm architectural lighting.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-12">
          {INTERIOR_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setInteriorFilter(cat)}
              className={`text-[11px] uppercase tracking-[0.16em] px-4 py-2 border transition-colors ${
                interiorFilter === cat
                  ? 'bg-[#292D30] text-[#F5F2EC] border-[#292D30]'
                  : 'bg-white text-[#525557] border-[#E8E0D5] hover:border-[#292D30]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredInteriors.map((item) => (
            <div
              key={item.id}
              onClick={() =>
                setLightboxImage({ src: item.image, label: `${item.title} — ${item.caption}` })
              }
              className={`group relative cursor-zoom-in overflow-hidden bg-[#E8E0D5] aspect-[4/3] ${
                interiorFilter === 'All' ? item.span : ''
              }`}
            >
              <OriginalSlideImage
                src={item.image}
                alt={item.title}
                slideLabel={item.slide}
                className="transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#292D30]/80 via-[#292D30]/10 to-transparent opacity-90 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6 text-[#F5F2EC]">
                <div className="text-[10px] uppercase tracking-[0.22em] text-[#A99884] mb-1">
                  {item.category}
                </div>
                <div className="font-serif text-xl">{item.title}</div>
                <div className="text-xs text-[#E8E0D5]/80 font-light mt-1">{item.caption}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const SkillsPage = () => (
    <div className="bg-[#F5F2EC] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-3xl mb-16">
          <div className="text-[11px] uppercase tracking-[0.24em] text-[#89958A] mb-3">
            Expertise &amp; Workflow
          </div>
          <h1 className="font-serif text-5xl md:text-6xl text-[#292D30] mb-4">
            Skills &amp; Capabilities
          </h1>
          <p className="text-[#525557] font-light leading-relaxed">
            Technical and creative capabilities supporting architectural design, residential interiors, 3D visualization, and project coordination.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                className="bg-white border border-[#E8E0D5] p-8 flex flex-col justify-between hover:border-[#A99884] transition-colors"
              >
                <div>
                  <div className="w-11 h-11 bg-[#F5F2EC] flex items-center justify-center text-[#89958A] mb-6">
                    <Icon size={20} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-serif text-2xl text-[#292D30] mb-3">{cap.title}</h3>
                  <p className="text-sm text-[#525557] font-light leading-relaxed">{cap.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-white border border-[#E8E0D5] p-8 md:p-14">
          <div className="text-[11px] uppercase tracking-[0.24em] text-[#89958A] mb-2">
            Technical Tools
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-[#292D30] mb-10">Software Stack</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {SOFTWARE_TOOLS.map((tool) => (
              <div
                key={tool.name}
                className="flex items-start space-x-6 pb-8 border-b border-[#E8E0D5] last:border-b-0 md:last:border-b"
              >
                <span className="font-serif text-3xl text-[#A99884]">{tool.num}</span>
                <div>
                  <h3 className="font-serif text-2xl text-[#292D30]">{tool.name}</h3>
                  <div className="text-[11px] uppercase tracking-[0.18em] text-[#89958A] mt-1 mb-2">
                    {tool.role}
                  </div>
                  <p className="text-sm text-[#525557] font-light leading-relaxed">{tool.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const ContactPage = () => (
    <div className="bg-[#F5F2EC] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-3xl mb-16">
          <div className="text-[11px] uppercase tracking-[0.24em] text-[#89958A] mb-3">
            Get in Touch
          </div>
          <h1 className="font-serif text-5xl md:text-6xl text-[#292D30] leading-tight mb-4">
            LET’S CREATE SOMETHING <span className="italic text-[#A99884]">MEANINGFUL.</span>
          </h1>
          <p className="text-[#525557] font-light text-lg">
            Have a project, collaboration, or design opportunity in mind? I would be glad to connect.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white border border-[#E8E0D5] p-8 md:p-10 space-y-6">
              <div>
                <div className="font-serif text-2xl text-[#292D30]">{CONTACT_CONFIG.name}</div>
                <div className="text-[11px] uppercase tracking-[0.2em] text-[#89958A] mt-1">
                  {CONTACT_CONFIG.title}
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#E8E0D5]">
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`tel:${CONTACT_CONFIG.phoneRaw}`}
                    className="flex items-center space-x-4 text-sm text-[#292D30] hover:text-[#89958A] transition-colors"
                  >
                    <Phone size={18} className="text-[#A99884]" />
                    <span>{CONTACT_CONFIG.phoneDisplay}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(CONTACT_CONFIG.phoneDisplay, 'phone')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] border border-[#D6CEC2] text-[#292D30] hover:border-[#292D30]"
                  >
                    {copiedField === 'phone' ? <Check size={12} /> : <Copy size={12} />}
                    <span>{copiedField === 'phone' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${CONTACT_CONFIG.email}`}
                    className="flex items-center space-x-4 text-sm text-[#292D30] hover:text-[#89958A] transition-colors min-w-0"
                  >
                    <Mail size={18} className="text-[#A99884] shrink-0" />
                    <span className="truncate">{CONTACT_CONFIG.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(CONTACT_CONFIG.email, 'email')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] border border-[#D6CEC2] text-[#292D30] hover:border-[#292D30] shrink-0"
                  >
                    {copiedField === 'email' ? <Check size={12} /> : <Copy size={12} />}
                    <span>{copiedField === 'email' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="flex items-center space-x-4 text-sm text-[#525557]">
                  <MapPin size={18} className="text-[#A99884]" />
                  <span>{CONTACT_CONFIG.location}</span>
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <a
                  href={CONTACT_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center space-x-3 bg-[#292D30] text-[#F5F2EC] text-xs uppercase tracking-[0.2em] py-4 hover:bg-[#89958A] transition-colors"
                >
                  <MessageCircle size={16} />
                  <span>Message on WhatsApp</span>
                </a>
                <a
                  href={CONTACT_CONFIG.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center space-x-3 border border-[#292D30] text-[#292D30] text-xs uppercase tracking-[0.2em] py-4 hover:bg-[#E8E0D5] transition-colors"
                >
                  <Send size={15} />
                  <span>Connect on Telegram</span>
                </a>
              </div>

              {SOCIAL_LINKS.length > 0 && (
                <div className="pt-4 border-t border-[#E8E0D5]">
                  <div className="text-[10px] uppercase tracking-[0.22em] text-[#89958A] mb-3">
                    Social &amp; Profiles
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {SOCIAL_LINKS.map((s) => (
                      <a
                        key={s.name}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#D6CEC2] text-[#292D30] hover:border-[#292D30] hover:bg-[#F5F2EC] transition-colors text-[11px] uppercase tracking-[0.14em]"
                      >
                        <SocialIcon name={s.name} className="w-3.5 h-3.5 text-[#89958A] shrink-0" />
                        <span>{s.name}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white border border-[#E8E0D5] p-8 md:p-12">
              {formSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <CheckCircle2 size={44} className="text-[#89958A] mx-auto" />
                  <h3 className="font-serif text-3xl text-[#292D30]">Message Received</h3>
                  <p className="text-sm text-[#525557] font-light max-w-md mx-auto">
                    Thank you for reaching out, {formData.name}. Your inquiry has been noted, and you can also reach me directly via WhatsApp or email at {CONTACT_CONFIG.email}.
                  </p>
                  <button
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="mt-4 inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] text-[#292D30] border-b border-[#292D30] pb-1"
                  >
                    <span>Send Another Message</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] text-[#0a0a0a] mb-2">
                        Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full bg-[#F5F2EC]/60 border-b border-[#D6CEC2] focus:border-[#292D30] px-3 py-3 text-sm text-[#292D30] focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] text-[#0a0a0a] mb-2">
                        Email <span className="text-red-600">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="your@email.com"
                        className="w-full bg-[#F5F2EC]/60 border-b border-[#D6CEC2] focus:border-[#292D30] px-3 py-3 text-sm text-[#292D30] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-[#0a0a0a] mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Project inquiry, collaboration, or opportunity"
                      className="w-full bg-[#F5F2EC]/60 border-b border-[#D6CEC2] focus:border-[#292D30] px-3 py-3 text-sm text-[#292D30] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-[#0a0a0a] mb-2">
                      Message <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about your project or design requirements..."
                      className="w-full bg-[#F5F2EC]/60 border-b border-[#D6CEC2] focus:border-[#292D30] px-3 py-3 text-sm text-[#292D30] focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center space-x-3 bg-[#292D30] text-[#F5F2EC] text-xs uppercase tracking-[0.2em] px-8 py-4 hover:bg-[#89958A] transition-colors"
                  >
                    <span>Send Inquiry</span>
                    <ArrowRight size={14} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const LightboxModal = () => {
    if (!lightboxImage) return null;
    return (
      <div
        onClick={() => setLightboxImage(null)}
        className="fixed inset-0 z-50 bg-[#292D30]/95 backdrop-blur-sm flex items-center justify-center p-6 md:p-12"
      >
        <button
          onClick={() => setLightboxImage(null)}
          className="absolute top-6 right-6 text-[#F5F2EC] hover:text-[#A99884] p-2 transition-colors"
          aria-label="Close Preview"
        >
          <X size={28} />
        </button>
        <div
          onClick={(e) => e.stopPropagation()}
          className="max-w-5xl w-full flex flex-col items-center"
        >
          <img
            src={lightboxImage.src}
            alt={lightboxImage.label}
            className="max-h-[80vh] w-auto object-contain shadow-2xl"
          />
          {lightboxImage.label && (
            <p className="text-sm text-[#E8E0D5] mt-5 text-center font-light tracking-wide">
              {lightboxImage.label}
            </p>
          )}
        </div>
      </div>
    );
  };

  const renderPage = () => {
    switch (activePage) {
      case 'about':
        return AboutPage();
      case 'projects':
        return ProjectsPage();
      case 'project-detail':
        return ProjectDetailPage();
      case 'interior':
        return InteriorPage();
      case 'skills':
        return SkillsPage();
      case 'contact':
        return ContactPage();
      case 'home':
      default:
        return HomePage();
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-[#F5F2EC] text-[#292D30] selection:bg-[#A99884]/30"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <style>{`
        .font-serif { font-family: 'Cormorant Garamond', Georgia, serif; }
        html { scroll-behavior: smooth; }
      `}</style>
      <Header />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
      <LightboxModal />
      <PortfolioAssistant />

      {copiedField && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#292D30] text-[#F5F2EC] border border-[#A99884]/50 px-4 py-3 shadow-xl text-xs uppercase tracking-[0.16em]"
        >
          <CheckCircle2 size={15} className="text-[#A99884]" />
          <span>{copiedField === 'phone' ? 'Phone copied' : 'Email copied'}</span>
        </div>
      )}
    </div>
  );
}

function PortfolioAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: "Hello! I'm Wegene's portfolio assistant. Ask me about his architecture projects, interior design work, software skills (3ds Max, V-Ray, Revit, AutoCAD, ArchiCAD), or how to get in touch.",
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const getLocalReply = (text) => {
    const q = text.toLowerCase();

    if (
      /(skill|software|tool|program|use|know|3ds|v-?ray|revit|autocad|archicad|bim|cad|render|modeling)/.test(
        q
      )
    ) {
      return 'Wegene specializes in Architectural Design, Interior Design, Space Planning, 3D Modeling, Photorealistic Visualization, Material Selection, and Technical Drawings. His core software tools are Autodesk 3ds Max, V-Ray, Autodesk Revit, AutoCAD, and ArchiCAD.';
    }

    if (
      /(interior|living|kitchen|bedroom|dining|office|bathroom|bath|final project|apartment)/.test(q)
    ) {
      return "His featured Residential Interior Design final course project is a complete apartment interior featuring a Living Room (10 m²), Dining Area (8 m²), L-Shaped Kitchen (6 m²), Master Bedroom (14 m²), Children's Bedroom (5 m²), Home Office (7 m²), Master Bath (4 m²), and Common Bath & Laundry (2.8 m²). Check out the Interior Design page to explore all slides!";
    }

    if (/(church|dome|competition|award|certificate|recognition)/.test(q)) {
      return 'His Church Architectural Design is a centralized liturgical competition entry featuring cruciform spatial symmetry, arched porticoes, and a drummed dome—awarded a Certificate of Recognition. You can view the dusk renders, floor plan, and elevations in the Projects section.';
    }

    if (/(adama|g\+2|g\+1|residential|villa|building|project|work|portfolio)/.test(q)) {
      return "Wegene's featured projects include: (1) Residential Interior Design (Featured Final Course Project), (2) Church Architectural Design (Competition Entry), (3) G+2 Residential Building in Adama (100 m² urban plot), and (4) G+1 to G+2 Development Proposal (mixed owner-occupied & rental). Visit the Projects page to see full drawings and renders!";
    }

    if (
      /(contact|email|phone|call|whatsapp|telegram|reach|hire|message|number|address|location|where|addis|ethiopia)/.test(
        q
      )
    ) {
      return `You can reach Wegene in ${CONTACT_CONFIG.location} via Email at ${CONTACT_CONFIG.email} or Phone/WhatsApp at ${CONTACT_CONFIG.phoneDisplay}. Feel free to also use the Contact page form!`;
    }

    if (/(hi|hello|hey|greetings|who|about|wegene)/.test(q)) {
      return "Hello! Wegene Tadesse is an Architecture & Interior Designer based in Addis Ababa, Ethiopia. Ask me about his skills, software tools, interior design work, projects, or how to contact him!";
    }

    return `I can help with questions about Wegene's skills, software tools (3ds Max, V-Ray, Revit, AutoCAD, ArchiCAD), architecture & interior projects, or contact details. For specific inquiries, reach him on WhatsApp (${CONTACT_CONFIG.phoneDisplay}) or email ${CONTACT_CONFIG.email}.`;
  };

  const sendMessage = async (textToSend) => {
    const query = (textToSend ?? input).trim();
    if (!query || isLoading) return;

    const updatedMessages = [...messages, { role: 'user', text: query }];
    setMessages(updatedMessages);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('https://port-folio-lmdh5f6n6-self-7f2a.vercel.app/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      if (!response.ok) throw new Error('Backend error');
      const data = await response.json();
      const reply = data?.reply || getLocalReply(query);

      setMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
    } catch {
      const fallbackReply = getLocalReply(query);
      setMessages((prev) => [...prev, { role: 'assistant', text: fallbackReply }]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickPrompts = [
    'What software does he use?',
    'Tell me about his interior design',
    'How can I contact Wegene?',
  ];

  return (
    <>
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Toggle AI Portfolio Assistant"
        className="fixed bottom-6 right-6 z-50 flex items-center space-x-2.5 bg-[#292D30] text-[#F5F2EC] border border-[#A99884]/60 px-5 py-3.5 rounded-full shadow-2xl hover:bg-[#89958A] hover:-translate-y-0.5 transition-all duration-300"
      >
        {isOpen ? (
          <>
            <X size={18} />
            <span className="text-xs uppercase tracking-[0.18em]">Close</span>
          </>
        ) : (
          <>
            <Sparkles size={16} className="text-[#A99884]" />
            <span className="text-xs uppercase tracking-[0.18em]">Ask AI</span>
          </>
        )}
      </button>

      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-[calc(100vw-3rem)] max-w-sm bg-[#F5F2EC] border border-[#D6CEC2] rounded-sm shadow-2xl flex flex-col overflow-hidden max-h-[520px]">
          <div className="bg-[#292D30] text-[#F5F2EC] px-5 py-4 flex items-center justify-between border-b border-[#3E4347]">
            <div>
              <div className="font-serif text-xl leading-none flex items-center space-x-2">
                <span>Portfolio Assistant</span>
              </div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#A99884] mt-1">
                Instant Portfolio Guide
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-[#D6CEC2] hover:text-[#F5F2EC] p-1"
              aria-label="Close Chat"
            >
              <X size={18} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F5F2EC]">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] px-4 py-2.5 text-sm leading-relaxed rounded-sm ${
                    msg.role === 'user'
                      ? 'bg-[#292D30] text-[#F5F2EC]'
                      : 'bg-white border border-[#E8E0D5] text-[#292D30] font-light'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-[#E8E0D5] text-[#89958A] text-xs px-4 py-2.5 rounded-sm tracking-widest uppercase">
                  Thinking...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {messages.length <= 2 && (
            <div className="px-4 py-2 bg-[#F5F2EC] border-t border-[#E8E0D5] flex flex-wrap gap-1.5">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => sendMessage(prompt)}
                  className="text-[10px] uppercase tracking-[0.1em] px-2.5 py-1.5 bg-white border border-[#D6CEC2] text-[#292D30] hover:border-[#292D30] hover:bg-[#E8E0D5]/50 transition-colors rounded-sm"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-3 bg-white border-t border-[#E8E0D5] flex items-center space-x-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills, contact..."
              className="flex-1 bg-[#F5F2EC]/70 border border-[#D6CEC2] focus:border-[#292D30] px-3 py-2 text-sm text-[#292D30] focus:outline-none rounded-sm"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Send Message"
              className="bg-[#292D30] text-[#F5F2EC] p-2.5 rounded-sm hover:bg-[#89958A] disabled:opacity-40 transition-colors"
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}

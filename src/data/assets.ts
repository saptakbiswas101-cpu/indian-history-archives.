import type { MediaAsset } from '../types/archive';

export const ARCHIVAL_MEDIA: Record<MediaAsset['key'], MediaAsset> = {
  hero: {
    id: 'media-hero-manuscript',
    key: 'hero',
    url: '/src/assets/images/hero_archival_manuscript_1795437973862.jpg',
    caption:
      'Editorial archival composition featuring Sanskrit palm-leaf manuscripts (tala-patra), a carved Brahmi inscription fragment, and historical drafting instruments.',
    archivalPlateNumber: 'Plate I · Institutional Monograph Frontispiece',
    attributionNote: 'Commissioned archival plate for Indian History Archives',
  },
  ancient: {
    id: 'media-plate-ancient',
    key: 'ancient',
    url: '/src/assets/images/plate_ancient_maurya_gupta_1795437973200.jpg',
    caption:
      'Classical North Indian sandstone architectural gateway and monolithic pillar tradition reflecting Mauryan and Gupta imperial stonework.',
    archivalPlateNumber: 'Plate II · Gangetic Imperial Architecture',
    attributionNote: 'Commissioned archival plate for Indian History Archives',
  },
  south: {
    id: 'media-plate-south',
    key: 'south',
    url: '/src/assets/images/plate_chola_vijayanagara_1795437963073.jpg',
    caption:
      'Dravidian granite temple vimana and pillared stone mandapa traditions characteristic of Imperial Chola and Vijayanagara patronage.',
    archivalPlateNumber: 'Plate III · Peninsular Granite Monumentality',
    attributionNote: 'Commissioned archival plate for Indian History Archives',
  },
  northeast: {
    id: 'media-plate-northeast',
    key: 'northeast',
    url: '/src/assets/images/plate_ahom_northeast_1795437974169.jpg',
    caption:
      'Vaulted brick and terracotta royal pavilion traditions of Upper Assam along the Brahmaputra valley during the Ahom era.',
    archivalPlateNumber: 'Plate IV · Brahmaputra Valley Architecture',
    attributionNote: 'Commissioned archival plate for Indian History Archives',
  },
  maratha: {
    id: 'media-plate-maratha',
    key: 'maratha',
    url: '/src/assets/images/plate_maratha_fort_1795437972648.jpg',
    caption:
      'Basalt Sahyadri hill-fort fortifications (giri-durga) central to Maratha military geography and Deccan strategic defense.',
    archivalPlateNumber: 'Plate V · Sahyadri Fortification Architecture',
    attributionNote: 'Commissioned archival plate for Indian History Archives',
  },
};

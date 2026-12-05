import type { HistoricalPeriod, Region } from '../types/archive';

export const REGIONS: Region[] = [
  {
    id: 'north',
    name: 'Northern India & Gangetic Plains',
    modernGeography: 'Bihar, Uttar Pradesh, Uttarakhand, Delhi, Haryana, Madhya Pradesh',
    historicalSignificance:
      'Heartland of the Mahajanapadas, Magadhan imperial consolidation (Nanda, Maurya, Gupta), Kanauj geopolitics, the Delhi Sultanate, and Mughal imperial administration.',
  },
  {
    id: 'south',
    name: 'Peninsular South India (Tamilakam & Kaveri Basin)',
    modernGeography: 'Tamil Nadu, Kerala, Southern Karnataka, Andhra Pradesh',
    historicalSignificance:
      'Home to Sangam polities, Pallava temple architecture, Chola agrarian-maritime imperial institutions, and deep Indian Ocean commercial networks.',
  },
  {
    id: 'deccan',
    name: 'Deccan Plateau',
    modernGeography: 'Maharashtra, Karnataka, Telangana, Northern Andhra Pradesh',
    historicalSignificance:
      'Strategic hinge between northern plains and southern peninsulas—ruled successively by the Satavahanas, Chalukyas, Rashtrakutas, Bahmanis, Vijayanagara, and Marathas.',
  },
  {
    id: 'northeast',
    name: 'Northeast India & Brahmaputra Valley',
    modernGeography: 'Assam, Manipur, Tripura, Arunachal Pradesh, Nagaland, Meghalaya, Mizoram',
    historicalSignificance:
      'Distinctive historiographical zone of the Kamarupa, Ahom, Koch, Chutia, Kachari, Manipur (Ningthouja), and Tripura (Manikya) kingdoms with rich chronicle traditions such as the Buranjis and Cheitharol Kumbaba.',
  },
  {
    id: 'west',
    name: 'Western India & Rajputana',
    modernGeography: 'Gujarat, Rajasthan, Konkan Coast',
    historicalSignificance:
      'Harappan maritime ports, Western Kshatrapa trade corridors, Rajput martial kingdoms (Mewar, Marwar, Amber), Gujarati sultanate commerce, and Maratha coastal forts.',
  },
  {
    id: 'east',
    name: 'Eastern India & Bengal–Odisha Littoral',
    modernGeography: 'West Bengal, Odisha, Jharkhand, Historical Vanga & Kalinga',
    historicalSignificance:
      'Kalinga maritime networks, Pala monastic universities (Nalanda, Vikramashila, Somapura), Sena Sanskrit scholarship, and early colonial fiscal transformation.',
  },
  {
    id: 'northwest',
    name: 'Northwestern Subcontinent & Indus Basin',
    modernGeography: 'Punjab, Himachal Pradesh, Jammu & Kashmir, Historical Gandhara & Sindhu',
    historicalSignificance:
      'Indus Valley urbanization, Gandharan Buddhist-Hellenistic synthesis, Kushana Silk Road corridors, and the nineteenth-century Sikh Empire.',
  },
];

export const HISTORICAL_PERIODS: HistoricalPeriod[] = [
  {
    id: 'prehistoric',
    name: 'Prehistoric India',
    dateSpan: 'c. 500,000 BCE – c. 1500 BCE',
    startYear: -500000,
    endYear: -1500,
    shortDescription:
      'Paleolithic lithic cultures, Mesolithic rock art, Neolithic agrarian transitions, and the proto-historic Indus–Saraswati urban civilization.',
    overview: [
      'Prehistoric and proto-historic India spans hundreds of millennia of hominid tool-making traditions, Mesolithic rock-shelter paintings such as Bhimbetka, early Neolithic sedentary agriculture at Mehrgarh, Burzahom, and Daojali Hading, and the Chalcolithic communities of central and peninsular India.',
      'Between c. 2600 BCE and 1900 BCE, the Mature Harappan (Indus Valley) civilization achieved urban planning, standardized weights and measures, baked-brick drainage engineering, bead-making industries, and maritime exchange with Mesopotamia. Because the Indus script remains undeciphered, historians categorize the Mature Harappan era as proto-historic rather than purely prehistoric.',
    ],
    overlapNote:
      'Prehistoric lifeways did not end uniformly across the subcontinent. Chalcolithic, Megalithic, and forest-foraging societies continued alongside urban Harappan centers and early Iron Age kingdoms well into the first millennium BCE.',
    regions: ['northwest', 'west', 'north', 'deccan', 'south', 'northeast'],
    keyDynastyIds: [],
    keyRulerIds: [],
    keyEventIds: [],
    culturalDevelopments: [
      'Mesolithic rock-shelter art panels across Vindhya ranges (Bhimbetka, Adamgarh).',
      'Standardized Harappan steatite seals, terracotta figurines, and civic citadel-lower town geometry.',
      'Regional Megalithic burial monumentality across the Deccan and South India (c. 1200–300 BCE).',
    ],
    technologicalDevelopments: [
      'Lower Paleolithic Acheulean hand-axes (Attirampakkam, Soan Valley) through microlithic blades.',
      'Harappan hydraulic architecture: corbelled drains, Great Bath waterproofing, and Lothal tidal basin.',
      'Lost-wax bronze metallurgy (cire perdue) and early copper-hoard traditions.',
    ],
    timeline: [
      {
        dateLabel: 'c. 10,000–5000 BCE',
        yearSort: -8000,
        title: 'Mesolithic Microlithic & Rock Art Traditions',
        description:
          'Widespread microlith toolkits and painted rock shelters in central India, accompanied by early pastoral domestication.',
      },
      {
        dateLabel: 'c. 7000–5500 BCE',
        yearSort: -6500,
        title: 'Early Neolithic Agriculture at Mehrgarh',
        description:
          'Cultivation of barley and wheat, mud-brick granaries, and early dental/lapidary crafts in Balochistan.',
      },
      {
        dateLabel: 'c. 2600–1900 BCE',
        yearSort: -2500,
        title: 'Mature Harappan Urban Phase',
        description:
          'Flourishing of Harappa, Mohenjo-daro, Dholavira, Rakhigarhi, Kalibangan, and Lothal with long-distance Oman and Mesopotamian exchange.',
      },
      {
        dateLabel: 'c. 1900–1300 BCE',
        yearSort: -1700,
        title: 'Late Harappan Localization & Deurbanization',
        description:
          'Gradual shift of urban populations eastward toward the upper Ganga-Yamuna doab and Gujarat alongside climatic/fluvial shifts.',
      },
    ],
    plateKey: 'ancient',
  },
  {
    id: 'ancient',
    name: 'Ancient India',
    dateSpan: 'c. 1500 BCE – c. 550 CE',
    startYear: -1500,
    endYear: 550,
    shortDescription:
      'Vedic textual traditions, second urbanization and the sixteen Mahajanapadas, rise of Buddhism and Jainism, and the pan-regional Mauryan, Kushana, Satavahana, and Gupta polities.',
    overview: [
      'Ancient Indian history encompasses the composition of Vedic literature, the spread of iron plough agriculture across the Gangetic plains, the rise of sixteen Mahajanapadas (including oligarchic ganasanghas and monarchies), and the intellectual ferment of the Shramana movements—Buddhism, Jainism, and Ajivikism.',
      'Political consolidation culminated in Magadha under the Nandas and the Mauryan Empire (c. 322–185 BCE), whose epigraphic record under Ashoka provides the earliest datable stone decrees in South Asia. Following post-Mauryan pluralism—marked by Shunga, Satavahana, Indo-Greek, Shaka, and Kushana states alongside the Sangam kingdoms of Tamilakam—the Gupta Empire (c. 319–550 CE) fostered Sanskrit literature, classical sculpture, mathematical astronomy, and temple architecture.',
    ],
    overlapNote:
      'Historians emphasize that the decline of the Guptas in northern India around c. 550 CE did not represent a simultaneous rupture in the Deccan, Tamilakam, or Kamarupa, where Vakataka, Kadamba, Pallava, and Varman polities followed distinct regional chronologies.',
    regions: ['north', 'northwest', 'west', 'east', 'deccan', 'south'],
    keyDynastyIds: ['maurya', 'gupta', 'nanda', 'shunga', 'satavahana', 'kushana'],
    keyRulerIds: ['chandragupta-maurya', 'ashoka', 'chanakya', 'samudragupta'],
    keyEventIds: ['kalinga-war', 'third-buddhist-council', 'aryabhatiya-composition'],
    culturalDevelopments: [
      'Codification of Sanskrit grammar (Panini, Patanjali), epics, Pali canon, and Sangam Tamil poetry.',
      'Emergence of Ashokan Brahmi and Kharosthi scripts, rock-cut chaityas (Ajanta, Karle), and Gandhara/Mathura/Sarnath sculptural schools.',
      'Institutionalization of monastic centers of learning culminating in Nalanda.',
    ],
    technologicalDevelopments: [
      'High-carbon wootz steel metallurgy and rust-resistant forge-welding (Mehrauli Iron Pillar, c. 4th–5th century CE).',
      'Decimal place-value notation, zero conceptualization, and trigonometric sine tables (Aryabhata, c. 499 CE).',
      'Hydraulic engineering including the Sudarshana Lake dam and sluice repairs documented in the Junagadh inscription.',
    ],
    timeline: [
      {
        dateLabel: 'c. 600–400 BCE',
        yearSort: -550,
        title: 'Sixteen Mahajanapadas & Shramana Awakening',
        description:
          'Urban resurgence in the Gangetic valley; lifetimes of Mahavira and Siddhartha Gautama (the Buddha) and emergence of Magadhan dominance.',
      },
      {
        dateLabel: 'c. 322–185 BCE',
        yearSort: -322,
        title: 'Mauryan Imperial Era',
        description:
          'Unification of vast tracts of the subcontinent from Afghanistan to Karnataka under Chandragupta, Bindusara, and Ashoka.',
      },
      {
        dateLabel: 'c. 1st–3rd Century CE',
        yearSort: 127,
        title: 'Kushana & Satavahana Commercial Apex',
        description:
          'Silk Road and Indo-Roman monsoon trade flourish; flourishing of Mahayana art, Amaravati stupa, and gold/lead coinage.',
      },
      {
        dateLabel: 'c. 319–550 CE',
        yearSort: 335,
        title: 'Gupta Empire & Vakataka Alliance',
        description:
          'Imperial consolidation under Chandragupta I, Samudragupta, and Chandragupta II; peak of Sanskrit kavya and classical astronomy.',
      },
    ],
    plateKey: 'ancient',
  },
  {
    id: 'early-medieval',
    name: 'Early Medieval India',
    dateSpan: 'c. 550 CE – c. 1200 CE',
    startYear: 550,
    endYear: 1200,
    shortDescription:
      'Regional state formation, temple-centered agrarian expansion, the Tripartite Struggle, Bhakti devotional movements, and Chola maritime projection across the Bay of Bengal.',
    overview: [
      'Once mischaracterized as a period of fragmentation, Early Medieval India (c. 550–1200 CE) is understood by modern historians as an era of intense regional state formation, agrarian expansion through land grants (brahmadeya and devadana), vernacular literary genesis, and architectural innovation.',
      'Northern India witnessed the Pushyabhutis of Thanesar–Kanauj and the Tripartite Struggle among the Gurjara-Pratiharas, Palas of Bengal–Bihar, and Rashtrakutas of the Deccan. Simultaneously, the Pallavas, Chalukyas, and Imperial Cholas transformed peninsular India through granite temple complexes, village assemblies (sabha and ur), and maritime diplomacy reaching Srivijaya and Song China. In the Northeast, the Varman, Mlechchha, and Pala dynasties of Kamarupa consolidated Brahmaputra valley statecraft.',
    ],
    overlapNote:
      'The transition from Ancient to Early Medieval varied markedly by region: temple urbanization in Tamilakam accelerated in the 7th–9th centuries, while the Ghaznavid and Ghurid campaigns in northern India around 1192 CE mark the conventional onset of the Delhi Sultanate rather than an immediate political shift in southern or northeastern India.',
    regions: ['south', 'deccan', 'north', 'east', 'west', 'northeast'],
    keyDynastyIds: ['chola', 'pallava', 'chalukya', 'rashtrakuta', 'pala', 'pratihara'],
    keyRulerIds: ['rajaraja-chola-i', 'rajendra-chola-i'],
    keyEventIds: ['chola-srivijaya-expedition'],
    culturalDevelopments: [
      'Nayanmar and Alvar Bhakti poetry in Tamil, early Kannada vacanas, and Apabhramsha/early eastern vernacular traditions.',
      'Monumental Dravida, Nagara, and Vesara temple architecture: Kailasa at Ellora, Brihadisvara at Thanjavur, Khajuraho, Konark precursors.',
      'Flourishing of Vajrayana Buddhist scholarship at Nalanda, Vikramashila, and Odantapuri under Pala patronage.',
    ],
    technologicalDevelopments: [
      'Large-scale tank, anicut, and canal irrigation systems across the Kaveri delta and dryland Deccan.',
      'Chola lost-wax bronze casting achieving anatomical and iconographic mastery.',
      'Blue-water merchant-guild shipping (Ayyavole 500, Manigramam) and naval logistics across the Indian Ocean.',
    ],
    timeline: [
      {
        dateLabel: 'c. 606–647 CE',
        yearSort: 606,
        title: 'Reign of Harshavardhana & Xuanzang’s Travels',
        description:
          'Kanauj emerges as northern political symbol; detailed eyewitness documentation by Chinese pilgrim Xuanzang.',
      },
      {
        dateLabel: 'c. 750–950 CE',
        yearSort: 780,
        title: 'The Tripartite Struggle for Kanauj',
        description:
          'Prolonged geopolitical contest among the Palas, Gurjara-Pratiharas, and Rashtrakutas for northern supremacy.',
      },
      {
        dateLabel: '985–1044 CE',
        yearSort: 1010,
        title: 'Imperial Chola Zenith under Rajaraja I & Rajendra I',
        description:
          'Completion of Brihadisvara Temple (c. 1010 CE), Gangetic expedition, and 1025 CE naval raid on Srivijaya.',
      },
      {
        dateLabel: '1192 CE',
        yearSort: 1192,
        title: 'Second Battle of Tarain',
        description:
          'Ghurid victory over Prithviraj Chauhan III opens the Gangetic plain to Turkic sultanate rule.',
      },
    ],
    plateKey: 'south',
  },
  {
    id: 'medieval',
    name: 'Medieval India',
    dateSpan: 'c. 1200 CE – c. 1526 CE',
    startYear: 1200,
    endYear: 1526,
    shortDescription:
      'Establishment of the Delhi Sultanate, founding of the Ahom Kingdom in Assam, rise of the Vijayanagara and Bahmani empires in the south, and Indo-Persian–vernacular synthesis.',
    overview: [
      'Medieval India (c. 1200–1526 CE) was defined by the coexistence and rivalry of diverse regional empires rather than monolithic rule. In northern India, five successive dynasties of the Delhi Sultanate (Mamluk, Khalji, Tughlaq, Sayyid, and Lodi) introduced the iqta revenue system, Persianate chancery administration, and arcuate masonry architecture.',
      'Simultaneously, independent kingdoms shaped the rest of the subcontinent: Chaolung Sukaphaa founded the Ahom Kingdom in Upper Assam in 1228 CE, inaugurating six centuries of continuous polity; in peninsular India, the Vijayanagara Empire (est. 1336 CE) and the Bahmani Sultanate (est. 1347 CE) contested the fertile Raichur Doab while sponsoring vibrant Telugu, Kannada, Sanskrit, Persian, and Deccani cultural production. Across the subcontinent, the Bhakti and Sufi movements reshaped devotional and social ethics.',
    ],
    overlapNote:
      'The 1526 CE boundary (First Battle of Panipat) applies primarily to northern imperial politics. Vijayanagara reached its zenith under Krishnadevaraya (1509–1529 CE) and remained powerful until 1565 CE, while the Ahom Kingdom maintained uninterrupted sovereignty from 1228 CE to 1826 CE.',
    regions: ['north', 'deccan', 'south', 'northeast', 'west', 'east'],
    keyDynastyIds: ['delhi-sultanate', 'vijayanagara', 'bahmani', 'ahom', 'chutia', 'kachari', 'rajput-kingdoms'],
    keyRulerIds: ['chaolung-sukaphaa', 'krishnadevaraya'],
    keyEventIds: ['ahom-founding-1228'],
    culturalDevelopments: [
      'Bhakti saint-poets (Kabir, Guru Nanak, Mirabai, Srimanta Sankardev, Purandara Dasa) and Chishti/Suhrawardi Sufi orders.',
      'Emergence of the Ahom Buranji chronicle tradition in Tai-Ahom and Assamese.',
      'Vijayanagara imperial urbanism at Hampi and Indo-Islamic architectural synthesis across Delhi, Jaunpur, Bengal, and Bidar.',
    ],
    technologicalDevelopments: [
      'Widespread adoption of the Persian wheel (saqiya), spinning wheel (charkha), paper manufacturing, and lime-mortar dome vaulting.',
      'Wet-rice cultivation reclamation and dike management across the Upper Brahmaputra valley under Ahom paik organization.',
      'Introduction of early gunpowder artillery and matchlocks in Deccan and northern warfare by the late 15th century.',
    ],
    timeline: [
      {
        dateLabel: '1206 CE',
        yearSort: 1206,
        title: 'Founding of the Delhi Sultanate',
        description:
          'Qutb ud-Din Aibak establishes the Mamluk Sultanate in Delhi following Muhammad of Ghor’s death.',
      },
      {
        dateLabel: '1228 CE',
        yearSort: 1228,
        title: 'Chaolung Sukaphaa Enters the Brahmaputra Valley',
        description:
          'Crossing of the Patkai hills and gradual foundation of the Ahom Kingdom (Mung Dun Sun Kham) with capital at Charaideo.',
      },
      {
        dateLabel: '1336 CE',
        yearSort: 1336,
        title: 'Establishment of Vijayanagara Empire',
        description:
          'Harihara I and Bukka Raya I establish the Sangama dynasty along the Tungabhadra River.',
      },
      {
        dateLabel: '1347 CE',
        yearSort: 1347,
        title: 'Establishment of the Bahmani Sultanate',
        description:
          'Ala-ud-Din Bahman Shah establishes an independent Deccan sultanate centered at Gulbarga and later Bidar.',
      },
    ],
    plateKey: 'northeast',
  },
  {
    id: 'early-modern',
    name: 'Early Modern India',
    dateSpan: 'c. 1526 CE – c. 1757 CE',
    startYear: 1526,
    endYear: 1757,
    shortDescription:
      'Mughal imperial bureaucracy, Vijayanagara’s late zenith and Talikota, Ahom resistance at Saraighat, rise of the Maratha Swarajya under Shivaji Maharaj, and global Indian Ocean monetization.',
    overview: [
      'Early Modern India (c. 1526–1757 CE) was integrated into global silver flows, trans-oceanic textile commerce, and gunpowder statecraft. The Mughal Empire instituted the mansabdari and zabt fiscal-military apparatus while fostering monumental architecture and miniature painting.',
      'Crucially, Early Modern India was never solely Mughal. The Ahom Kingdom decisively repulsed Mughal expansion in the Northeast at the Battle of Saraighat (1671 CE) under Lachit Borphukan. In the Deccan, Chhatrapati Shivaji Maharaj established Maratha Swarajya (coronation 1674 CE) through fortified mountain defense, light cavalry mobility, Ashtapradhan council governance, and an indigenous coastal navy, laying the foundation for eighteenth-century Maratha pan-Indian ascendancy alongside emerging regional states such as Mysore, Hyderabad, Bengal, Awadh, and the Sikh Misls.',
    ],
    overlapNote:
      'While 1757 CE (Battle of Plassey) marks the onset of British East India Company territorial power in Bengal, the Maratha Confederacy, the Sikh Empire (1799–1849 CE), Mysore, the Ahom Kingdom (until 1826 CE), and Rajput polities operated as sovereign Early Modern powers well into the late 18th and early 19th centuries.',
    regions: ['north', 'deccan', 'west', 'south', 'northeast', 'east', 'northwest'],
    keyDynastyIds: ['mughal', 'maratha', 'ahom', 'vijayanagara', 'koch', 'sikh-empire', 'manipur', 'tripura'],
    keyRulerIds: ['shivaji-maharaj', 'lachit-borphukan', 'krishnadevaraya'],
    keyEventIds: ['battle-of-talikota', 'treaty-of-purandar', 'battle-of-saraighat', 'coronation-of-shivaji'],
    culturalDevelopments: [
      'Mughal, Rajput, Pahari, and Deccani painting ateliers; Hindustani and Carnatic classical music systematization.',
      'Assamese Neo-Vaishnavite satra institutions (Sankardev and Madhavdev) and Maratha Marathi/Sanskrit administrative lexicography (Rajyavyavaharakosha).',
      'Flourishing of Sikh Gurbani scripture (compilation of Adi Granth, 1604 CE; Guru Granth Sahib, 1708 CE).',
    ],
    technologicalDevelopments: [
      'Advanced bronze/iron swivel guns, Mysorean iron-cased rockets (late 18th c.), and riverine naval warfare in Assam and Konkan.',
      'Highly productive cotton, muslin, and silk artisanal workshops supplying roughly a quarter of global manufacturing output in c. 1700 CE.',
      'Astronomical masonry observatories (Jantar Mantar) constructed by Sawai Jai Singh II.',
    ],
    timeline: [
      {
        dateLabel: '1565 CE',
        yearSort: 1565,
        title: 'Battle of Talikota (Rakshasa-Tangadi)',
        description:
          'Coalition of Deccan Sultanates defeats Vijayanagara forces, leading to the sack of Hampi and shift southward to Penukonda.',
      },
      {
        dateLabel: '1671 CE',
        yearSort: 1671,
        title: 'Battle of Saraighat',
        description:
          'Ahom riverine fleet and land fortifications under Lachit Borphukan decisively halt Mughal imperial conquest of Assam.',
      },
      {
        dateLabel: '1674 CE',
        yearSort: 1674,
        title: 'Coronation of Chhatrapati Shivaji Maharaj at Raigad',
        description:
          'Formal proclamation of sovereign Maratha Swarajya with Ashtapradhan council administration and new Rajyabhisheka era.',
      },
      {
        dateLabel: '1757 CE',
        yearSort: 1757,
        title: 'Battle of Plassey',
        description:
          'British East India Company victory over Nawab Siraj-ud-Daulah inaugurates colonial political-fiscal dominance in Bengal.',
      },
    ],
    plateKey: 'maratha',
  },
  {
    id: 'colonial',
    name: 'Colonial India',
    dateSpan: 'c. 1757 CE – 1947 CE',
    startYear: 1757,
    endYear: 1947,
    shortDescription:
      'East India Company territorial expansion, economic restructuring, peasant and tribal uprisings, the 1857 Rebellion, socio-religious reform, and the multi-stream Indian Independence Movement.',
    overview: [
      'Colonial India traces the gradual subjugation of Indian polities by the British East India Company—through Plassey (1757), Buxar (1764), the Anglo-Mysore, Anglo-Maratha, First Anglo-Burmese (Treaty of Yandabo, 1826, ending Ahom sovereignty), and Anglo-Sikh wars (1849)—followed by direct British Crown rule after the Revolt of 1857.',
      'Colonial revenue settlements (Permanent Settlement, Ryotwari, Mahalwari), deindustrialization of artisanal textiles, and railway/telegraph networks transformed India’s economy while sparking recurrent famines and sustained anti-colonial resistance—from the Paika, Santhal, and Indigo rebellions to the constitutional, mass Gandhian satyagraha, revolutionary, and Indian National Army movements that culminated in independence in August 1947.',
    ],
    overlapNote:
      'Portuguese Goa (1510–1961), French Pondicherry (until 1954), and over 560 semi-autonomous Princely States coexisted alongside British Indian provinces, illustrating layered rather than uniform colonial sovereignty.',
    regions: ['east', 'north', 'west', 'south', 'deccan', 'northeast', 'northwest'],
    keyDynastyIds: ['maratha', 'ahom', 'sikh-empire', 'manipur', 'tripura'],
    keyRulerIds: [],
    keyEventIds: ['battle-of-plassey', 'revolt-of-1857'],
    culturalDevelopments: [
      'Print capitalism, Indian-language journalism, and modern literary renaissances in Bengali, Marathi, Tamil, Assamese, Urdu, and Hindi.',
      'Socio-religious reform movements (Brahmo Samaj, Satyashodhak Samaj, Arya Samaj, Aligarh Movement, Self-Respect Movement).',
      'Archaeological Survey of India epigraphic decipherments (James Prinsep’s decipherment of Brahmi in 1837) transforming historical knowledge.',
    ],
    technologicalDevelopments: [
      'Expansion of rail, telegraph, modern printing presses, and early indigenous heavy industry (Tata Iron and Steel, 1907).',
      'Modern scientific institutions led by Indian pioneers including J.C. Bose, C.V. Raman, Srinivasa Ramanujan, and Meghnad Saha.',
    ],
    timeline: [
      {
        dateLabel: '1757 & 1764 CE',
        yearSort: 1757,
        title: 'Plassey and Buxar Establish Company Rule in Bengal',
        description:
          'Grant of Diwani revenue rights (1765) transforms the East India Company into a territorial fiscal power.',
      },
      {
        dateLabel: '1826 CE',
        yearSort: 1826,
        title: 'Treaty of Yandabo',
        description:
          'British annexation of Assam and Manipur’s restructuring following Burmese invasions ends six centuries of Ahom rule.',
      },
      {
        dateLabel: '1857 CE',
        yearSort: 1857,
        title: 'The Great Uprising of 1857',
        description:
          'Widespread military and civil rebellion across northern and central India resulting in the transfer of governance to the British Crown (1858).',
      },
      {
        dateLabel: '1920–1947 CE',
        yearSort: 1942,
        title: 'Mass Nationalist Movements & Independence',
        description:
          'Non-Cooperation, Civil Disobedience, Quit India (1942), Royal Indian Navy mutiny (1946), and Independence with Partition on 15 August 1947.',
      },
    ],
    plateKey: 'maratha',
  },
  {
    id: 'modern',
    name: 'Modern India',
    dateSpan: '1947 CE – Present',
    startYear: 1947,
    endYear: 2026,
    shortDescription:
      'Constitutional republic, integration of princely states, linguistic federal reorganization, green and digital transformations, and contemporary democratic historiography.',
    overview: [
      'Modern India begins with the trauma of Partition and the monumental institutional achievement of the Constitution of India (enacted 26 November 1949, effective 26 January 1950), drafted under the chairmanship of Dr. B.R. Ambedkar to guarantee universal adult franchise, fundamental rights, and federal pluralism.',
      'Post-independence history documents the political integration of over 560 princely states, linguistic reorganization of states (1956), agricultural self-sufficiency through the Green Revolution, space and nuclear research programs, the 1991 economic liberalization, and ongoing social, regional, and environmental transformations.',
    ],
    overlapNote:
      'Modern historiography remains an open archive; decolonization of Goa (1961), Sikkim’s accession (1975), and statehood reorganizations across Northeast India occurred decades after 1947.',
    regions: ['north', 'south', 'deccan', 'west', 'east', 'northeast', 'northwest'],
    keyDynastyIds: [],
    keyRulerIds: [],
    keyEventIds: ['indian-independence-1947'],
    culturalDevelopments: [
      'Institutionalization of universal democratic elections and multilingual cinema, literature, and performing arts.',
      'Expansion of public universities, national archives, and critical regional historiography.',
    ],
    technologicalDevelopments: [
      'Indigenous space exploration (ISRO: Aryabhata satellite 1975, Mars Orbiter 2014, Chandrayaan-3 lunar south-pole landing 2023).',
      'Digital public infrastructure, telecommunications expansion, and global software/biotech research ecosystems.',
    ],
    timeline: [
      {
        dateLabel: '15 August 1947',
        yearSort: 1947,
        title: 'Independence and Partition of British India',
        description:
          'End of British rule accompanied by massive displacement across Punjab and Bengal and transfer of sovereignty.',
      },
      {
        dateLabel: '26 January 1950',
        yearSort: 1950,
        title: 'Adoption of the Constitution of India',
        description:
          'India becomes a sovereign democratic republic grounded in universal adult suffrage and constitutional rights.',
      },
      {
        dateLabel: '1956 CE',
        yearSort: 1956,
        title: 'States Reorganisation Act',
        description:
          'Reorganization of federal state boundaries primarily along linguistic lines, strengthening democratic federalism.',
      },
      {
        dateLabel: '1991 CE',
        yearSort: 1991,
        title: 'Economic Liberalization Reforms',
        description:
          'Deregulation, trade opening, and industrial reform accelerate India’s integration with the global economy.',
      },
    ],
    plateKey: 'hero',
  },
];

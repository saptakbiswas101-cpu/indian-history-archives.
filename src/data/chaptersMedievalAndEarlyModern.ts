import type { Chapter } from '../types/archive';

export const CHAPTERS_MEDIEVAL_AND_EARLY_MODERN: Chapter[] = [
  {
    id: 'ch-delhi-sultanate-01',
    dynastyId: 'delhi-sultanate',
    periodId: 'medieval',
    regionIds: ['north', 'west', 'east', 'deccan'],
    chapterNumber: 1,
    title: 'Iqta Administration, Mongol Defense & Indo-Persian Urbanism',
    subtitle: 'Five dynasties from Iltutmish and Razia Sultan to Alauddin Khalji’s market controls and Tughlaq experiments',
    chronologySpan: '1206 CE – 1526 CE',
    readingMinutes: 17,
    status: 'Published',
    author: 'Editorial Board — Medieval South Asia Desk',
    lastReviewed: '2026-11-27',
    introduction:
      'Spanning 320 years across five distinct ruling houses—Mamluk (1206–1290), Khalji (1290–1320), Tughlaq (1320–1414), Sayyid (1414–1451), and Lodi (1451–1526)—the Delhi Sultanate fundamentally reshaped northern Indian fiscal administration, military organization, urban craftsmanship, and architecture. Crucially, Delhi’s armies also served as the decisive bulwark that repelled repeated thirteenth- and fourteenth-century Chagatai Mongol invasions when much of Central and West Asia fell.',
    sections: [
      {
        id: 'sec-ds-iqta-mongol',
        heading: 'Iltutmish, Razia Sultan & Alauddin Khalji’s Fiscal-Military State',
        paragraphs: [
          'Following Qutb ud-Din Aibak’s brief reign, Shams ud-Din Iltutmish (1211–1236 CE) consolidated the Sultanate’s institutional bedrock: introducing the standardized silver tanka and copper jital currency, establishing the Iqta system (assigning non-hereditary land revenue collection to military governors, muqtis, who remitted surplus fawazil to the central treasury), and deflecting Genghis Khan’s immediate wrath at the Indus in 1221 CE. Breaking dynastic precedent, Iltutmish nominated his capable daughter Razia Sultan (1236–1240 CE) as sovereign—chronicler Minhaj-i-Siraj praised her justice and leadership while documenting the fierce noble factionalism of the Turkish Chahalgani that toppled her.',
          'Under Alauddin Khalji (1296–1316 CE), the Sultanate confronted existential Chagatai Mongol invasions reaching the outskirts of Delhi (Battles of Kili 1299 and Amroha 1305). To sustain a massive cash-paid standing cavalry without bankrupting the treasury, Alauddin instituted direct land measurement (masahat), abolished predatory rural intermediaries’ perquisites, introduced horse-branding (dagh) and troop descriptive rolls (chehra), and enforced strict price regulations in Delhi’s three central grain, cloth, and horse markets—vividly detailed by contemporary historian Ziauddin Barani in the Tarikh-i-Firuz Shahi.',
        ],
        citationIds: ['cit-barani-sultanate', 'cit-chandra-medieval'],
      },
      {
        id: 'sec-ds-tughlaq-culture',
        heading: 'Tughlaq Experiments, Ibn Battuta & Indo-Persian Cultural Synthesis',
        paragraphs: [
          'The brilliant yet erratic reign of Muhammad bin Tughlaq (1325–1351 CE)—observed firsthand by Moroccan jurist Ibn Battuta in his Rihla—expanded Sultanate borders to their widest fleeting reach before bold administrative experiments faltered: the establishment of Daulatabad (Devagiri) as a second Deccan capital, a bronze/copper token currency undermined by unchecked private counterfeiting, and heavy Doab taxation during famine. His cousin Firuz Shah Tughlaq (1351–1388 CE) restored agrarian stability through vast Yamuna–Satluj irrigation canals and public works, yet Timur’s devastating 1398 sack of Delhi shattered central authority, leaving northern India multipolar until Babur defeated Ibrahim Lodi at Panipat (1526 CE).',
          'Technologically and culturally, the Sultanate era catalyzed the spread of paper-making, the geared Persian waterwheel (saqiya), true voussoir arches and domes (Alai Darwaza, Qutb complex, Lodi tombs), spinning wheels, and vibrant syncretic literature led by Amir Khusrau (1253–1325 CE)—who celebrated India’s languages, seasons, and music in Persian and early Hindavi while Chishti Sufi khanqahs (Nizamuddin Auliya) and vernacular Bhakti saints fostered cross-community dialogue.',
        ],
        citationIds: ['cit-barani-sultanate', 'cit-chandra-medieval'],
      },
    ],
    keyPersonalities: [
      { name: 'Shams ud-Din Iltutmish & Razia Sultan', role: 'Consolidator of iqta/tanka institutions and Delhi’s sole female sovereign' },
      { name: 'Alauddin Khalji', role: 'Repelled Chagatai Mongols; pioneered market price controls and dagh/chehra' },
      { name: 'Amir Khusrau', role: 'Poet, musician, and pioneer of Hindavi–Persian cultural synthesis' },
      { name: 'Ziauddin Barani & Ibn Battuta', role: 'Primary eyewitness chroniclers of 14th-century Delhi' },
    ],
    keyDates: [
      { date: '1206–1236 CE', event: 'Foundation by Aibak; institutional consolidation under Iltutmish' },
      { date: '1236–1240 CE', event: 'Reign of Razia Sultan' },
      { date: '1299–1306 CE', event: 'Alauddin Khalji decisively repels Chagatai Mongol armies; enforces market regulations' },
      { date: '1327–1332 CE', event: 'Muhammad bin Tughlaq’s Daulatabad transfer and token currency experiment' },
      { date: '1398 CE & 1526 CE', event: 'Timur’s sack of Delhi (1398); First Battle of Panipat ends Lodi rule (1526)' },
    ],
    historicalEvidence: [
      { statement: 'Ziauddin Barani’s Tarikh-i-Firuz Shahi details Alauddin Khalji’s market price lists and Tughlaq fiscal policies.', epistemicStatus: 'Established Evidence', sourceId: 'src-barani-tarikh' },
      { statement: 'Ibn Battuta’s Rihla provides eyewitness documentation of Delhi’s postal relay (ulag/dawa), courts, and urban commerce.', epistemicStatus: 'Established Evidence', sourceId: 'src-ibn-battuta' },
    ],
    historicalDebates: [
      {
        topic: 'Extent of the Daulatabad Capital Transfer (1327 CE)',
        perspectives: 'While Barani and Ibn Battuta dramatically portray Delhi as emptied of inhabitants, modern historians (K.A. Nizami, Satish Chandra) note that Sanskrit inscriptions and coins confirm Delhi remained populated and administrative; primarily elites, Sufis, and bureaucrats were relocated to anchor Deccan rule.',
        epistemicStatus: 'Scholarly Interpretation',
      },
    ],
    citationIds: ['cit-barani-sultanate', 'cit-chandra-medieval'],
    sourceIds: ['src-barani-tarikh', 'src-ibn-battuta', 'src-chandra-medieval'],
    relatedChapterIds: ['ch-bahmani-01', 'ch-mughal-01', 'ch-vjn-01'],
    mapPlaceIds: ['place-delhi'],
  },
  {
    id: 'ch-bahmani-01',
    dynastyId: 'bahmani',
    periodId: 'medieval',
    regionIds: ['deccan'],
    chapterNumber: 1,
    title: 'Gulbarga, Bidar & Mahmud Gawan’s Deccan Reforms',
    subtitle: 'First independent Deccan Sultanate, Deccani–Afaqi politics, Persianate architecture, and Bidriware',
    chronologySpan: '1347 CE – 1527 CE',
    readingMinutes: 15,
    status: 'Published',
    author: 'Editorial Board — Deccan & Peninsular Desk',
    lastReviewed: '2026-11-27',
    introduction:
      'Breaking away from Muhammad bin Tughlaq’s overstretched empire in 1347 CE—just eleven years after Vijayanagara’s founding across the Tungabhadra—the Bahmani Sultanate forged a distinctly Deccani Islamicate civilization. Spanning capitals at Gulbarga (Ahsanabad) and Bidar (Muhammadabad), the Bahmanis bridged Iranian-Central Asian architectural aesthetics with Marathi, Kannada, and Telugu agrarian elites before evolving into the five Deccan Sultanates.',
    sections: [
      {
        id: 'sec-bahmani-polity',
        heading: 'From Gulbarga to Bidar: Linguistic & Administrative Synthesis',
        paragraphs: [
          'Established by Ala-ud-Din Bahman Shah (Hasan Gangu) with backing from rebellious Deccan military commanders (amiran-i-sadah), the early Bahmani state relied heavily on Marathi and Telugu revenue clerks and Deshmukh chiefs to collect agrarian taxes across the northern Deccan plateau. Under the polyglot scholar-sultan Taj-ud-Din Firuz Shah (1397–1422 CE)—reportedly conversant in Persian, Arabic, Turkish, Telugu, Kannada, and Marathi—Hindu nobles were recruited extensively into central administration, while coastal ports of Chaul and Dabhol linked Deccan textiles directly to Hormuz and the Red Sea.',
          'Around 1425 CE, Ahmad Shah I relocated the capital to the breezy plateau fortress of Bidar, inaugurating a spectacular architectural horizon influenced by Timurid Iran and celebrated by the Russian merchant-traveler Afanasy Nikitin, who resided in Bidar between 1470 and 1473 CE and left a candid eyewitness record of Deccan trade, courtly pageantry, and stark rural-urban wealth contrasts.',
        ],
        citationIds: ['cit-eaton-deccan-synthesis', 'cit-wagoner-cosmopolitan'],
      },
      {
        id: 'sec-bahmani-gawan',
        heading: 'Mahmud Gawan’s Reforms, Bidar Madrasa & the Five Successor Sultanates',
        paragraphs: [
          'The administrative apex of the Bahmani realm coincided with the vizierate of Iranian merchant-statesman Mahmud Gawan (1463–1481 CE). Seeking to curb centrifugal provincial governors and manage fierce court factionalism between native Deccanis (including East African Habshi commanders) and immigrant Afaqis ("Westerners"), Gawan subdivided the four oversized provinces (tarafs) into eight manageable units, placed key forts directly under royal officers, instituted measured land revenue surveys, and founded the magnificent three-story glazed-tile Madrasa of Bidar (1472 CE) housing a library of 3,000 manuscripts. Bidar’s artisans also perfected Bidriware—silver-inlaid blackened zinc-copper metalwork.',
          'Tragically, court rivals forged a treasonous letter that led young Sultan Muhammad Shah III to execute the 78-year-old Mahmud Gawan in 1481 CE—an irreversible blunder that destroyed central cohesion. Between 1490 and 1527 CE, provincial governors peacefully or militarily emerged as the five independent Deccan Sultanates: Bijapur (Adil Shahi), Golconda (Qutb Shahi), Ahmadnagar (Nizam Shahi), Bidar (Barid Shahi), and Berar (Imad Shahi)—each shaping early modern South Asian art, Dakhni Urdu literature, and Maratha/Vijayanagara geopolitics.',
        ],
        citationIds: ['cit-eaton-deccan-synthesis', 'cit-chandra-medieval'],
      },
    ],
    keyPersonalities: [
      { name: 'Ala-ud-Din Bahman Shah', role: 'Founder of the Bahmani Sultanate at Gulbarga (1347 CE)' },
      { name: 'Taj-ud-Din Firuz Shah', role: 'Polyglot scholar-sultan integrating Deccan elites (1397–1422 CE)' },
      { name: 'Mahmud Gawan', role: 'Reforming Prime Minister and founder of the Bidar Madrasa (d. 1481)' },
      { name: 'Afanasy Nikitin', role: 'Russian merchant eyewitness at Bidar (1470–1473 CE)' },
    ],
    keyDates: [
      { date: '1347 CE', event: 'Ala-ud-Din Bahman Shah proclaims independence from Delhi at Gulbarga' },
      { date: 'c. 1425 CE', event: 'Capital relocated to Bidar; patronage of Sufi saint Banda Nawaz Gesu Daraz' },
      { date: '1472 CE', event: 'Completion of the tile-clad Mahmud Gawan Madrasa at Bidar' },
      { date: '1481 CE', event: 'Execution of Mahmud Gawan accelerates provincial fragmentation' },
      { date: '1490–1527 CE', event: 'Emergence of Bijapur, Ahmadnagar, Golconda, Berar, and Bidar sultanates' },
    ],
    historicalEvidence: [
      { statement: 'Mahmud Gawan’s surviving Persian epistolary collection (Riyaz-ul-Insha) documents his administrative reforms and Ottoman/Timurid diplomacy.', epistemicStatus: 'Established Evidence', sourceId: 'src-eaton-deccan' },
      { statement: 'Bidar Fort and the 1472 Mahmud Gawan Madrasa preserve surviving Timurid-Deccani glazed-tile masonry.', epistemicStatus: 'Established Evidence', sourceId: 'src-eaton-deccan' },
    ],
    historicalDebates: [
      {
        topic: 'Religious Ideology vs. Geopolitical Pragmatism in Bahmani–Vijayanagara Wars',
        perspectives: 'While chroniclers like Firishta framed conflicts in rhetorical religious vocabulary, Richard Eaton and Phillip Wagoner demonstrate that wars centered primarily on the fertile Raichur Doab and coastal horse-trade ports, with cross-religious alliances and mercenary recruitment routine on both sides.',
        epistemicStatus: 'Scholarly Interpretation',
      },
    ],
    citationIds: ['cit-eaton-deccan-synthesis', 'cit-wagoner-cosmopolitan', 'cit-chandra-medieval'],
    sourceIds: ['src-eaton-deccan', 'src-wagoner-sultan', 'src-chandra-medieval'],
    relatedChapterIds: ['ch-vjn-01', 'ch-vjn-04', 'ch-maratha-01'],
    mapPlaceIds: ['place-hampi'],
  },
  {
    id: 'ch-mughal-01',
    dynastyId: 'mughal',
    periodId: 'early-modern',
    regionIds: ['north', 'northwest', 'west', 'east', 'deccan'],
    chapterNumber: 1,
    title: 'Mansabdari Bureaucracy, Ain-i-Akbari & Imperial Overstretch',
    subtitle: 'From Panipat (1526) and Akbar’s Sulh-i-Kul synthesis to the agrarian jagirdari crisis and 18th-century limits',
    chronologySpan: '1526 CE – 1857 CE (Imperial Apex 1556–1707 CE)',
    readingMinutes: 18,
    status: 'Published',
    author: 'Editorial Board — Early Modern South Asia Desk',
    lastReviewed: '2026-11-27',
    introduction:
      'Founded by Zahir-ud-Din Muhammad Babur at the First Battle of Panipat (1526 CE) and transformed into a deeply rooted subcontinental administrative machine by Akbar (1556–1605 CE), the Mughal Empire became one of the wealthiest early modern states in world history. Documented with statistical rigor in Abul Fazl’s Ain-i-Akbari, Mughal hegemony nonetheless confronted structural agrarian contradictions and sustained military resistance from the Ahoms, Marathas, Sikhs, and Rajputs.',
    sections: [
      {
        id: 'sec-mughal-akbar',
        heading: 'Sher Shah’s Prelude, Akbar’s Mansabdari System & Sulh-i-Kul',
        paragraphs: [
          'After Babur’s combined use of Ottoman-style field artillery (araba wagon-forts) and flanking cavalry (tulughma) overcame Ibrahim Lodi at Panipat (1526) and Rana Sanga at Khanwa (1527), his son Humayun was briefly driven into exile by the brilliant Afghan reformer Sher Shah Suri (1540–1545 CE)—whose standardized silver rupiya, surveyed land schedules, and restored Grand Trunk Road became the institutional blueprint inherited by Akbar after the Second Battle of Panipat (1556 CE).',
          'Under Akbar, the empire achieved durable integration across three pillars: (1) the Mansabdari rank system—assigning every civil and military officer a dual numerical rank of zat (personal status/salary) and sawar (cavalry quota), paid via cash or transferable non-hereditary revenue assignments (jagirs); (2) Raja Todar Mal’s Dahsala/Zabt agrarian survey calculating ten-year average crop yields and market prices; and (3) a deliberate policy of Sulh-i-Kul ("universal peace"), abolishing jizya (1564) and pilgrimage taxes, integrating Rajput ruling houses (Amber, Bikaner, Jodhpur) as high-ranking partners in sovereignty, and hosting interfaith philosophical debates at Fatehpur Sikri’s Ibadat Khana.',
        ],
        citationIds: ['cit-habib-mughal-agrarian', 'cit-chandra-medieval'],
      },
      {
        id: 'sec-mughal-economy-overstretch',
        heading: 'Global Textile Trade, Cultural Synthesis & Aurangzeb’s Imperial Overstretch',
        paragraphs: [
          'During the seventeenth century under Jahangir and Shah Jahan, Mughal Bengal and Gujarat functioned as global manufacturing powerhouses whose cotton calicoes, muslins, silk, and indigo drew massive inflows of New World and Japanese silver through Indian Ocean and European East India Company ports—financing both imperial miniature painting ateliers and marble-sandstone architectural masterpieces (Humayun’s Tomb, Fatehpur Sikri, Shahjahanabad/Delhi, and the Taj Mahal). Simultaneously, Prince Dara Shikoh oversaw the Persian translation of fifty Upanishads (Sirr-i-Akbar, 1657).',
          'Under Aurangzeb (1658–1707 CE), the empire reached its widest geographical outline yet suffered fatal structural strain. Reimposition of jizya (1679), alienation of Marwar and Mewar Rajputs, decisive defeats by the Ahom Kingdom in Assam (Saraighat 1671, Itakhuli 1682), and a ruinous twenty-seven-year Deccan campaign against the Marathas (1680–1707) triggered what economic historians term the jagirdari crisis: too many mansabdars competing for stagnant agrarian revenue assignments (pajbaqi), squeezing peasant cultivators and fueling Jat, Satnami, Sikh, and Maratha uprisings. Following Aurangzeb’s death (1707) and Nadir Shah’s 1739 sack of Delhi, imperial authority fractured into regional successor states before ending formally after the 1857 Uprising.',
        ],
        citationIds: ['cit-habib-mughal-agrarian', 'cit-sarkar-purandar', 'cit-bhuyan-saraighat'],
      },
    ],
    keyPersonalities: [
      { name: 'Akbar (Jalal-ud-Din Muhammad)', role: 'Architect of Mansabdari, Todar Mal’s Zabt survey, and Sulh-i-Kul', figureId: 'akbar' },
      { name: 'Raja Todar Mal', role: 'Finance minister who designed the Dahsala agrarian assessment system' },
      { name: 'Abul Fazl', role: 'Author of the Akbarnama and statistical gazetteer Ain-i-Akbari' },
      { name: 'Aurangzeb (Alamgir)', role: 'Final Great Mughal; oversaw maximal territorial reach and Deccan overstretch' },
    ],
    keyDates: [
      { date: '21 April 1526', event: 'Babur defeats Ibrahim Lodi at the First Battle of Panipat' },
      { date: '1556–1605 CE', event: 'Reign of Akbar; abolition of jizya (1564); Mansabdari and Dahsala (1580)' },
      { date: '1632–1653 CE', event: 'Construction of the Taj Mahal at Agra and founding of Shahjahanabad (1639)' },
      { date: '1671 & 1680–1707 CE', event: 'Mughal defeat at Saraighat (1671) and 27-year Deccan War against the Marathas' },
      { date: '1739 & 1857 CE', event: 'Nadir Shah’s invasion (1739); deposition of Bahadur Shah Zafar (1857)' },
    ],
    historicalEvidence: [
      { statement: 'Abul Fazl’s Ain-i-Akbari preserves provincial revenue statistics, crop price tables, mansab regulations, and artisanal wage scales.', epistemicStatus: 'Established Evidence', sourceId: 'src-ain-i-akbari' },
      { statement: 'Irfan Habib’s archival synthesis of Mughal farmans and dastur-ul-amals documents rising agrarian fiscal strain in the late 17th century.', epistemicStatus: 'Scholarly Interpretation', sourceId: 'src-habib-mughal' },
    ],
    historicalDebates: [
      {
        topic: 'Primary Causes of Eighteenth-Century Mughal Decline',
        perspectives: 'Earlier colonial and Jadunath Sarkar narratives emphasized Aurangzeb’s religious policies; Aligarh historians (Irfan Habib, Satish Chandra, Athar Ali) highlight the structural agrarian and jagirdari crisis; revisionist historians (Muzaffar Alam, C.A. Bayly) emphasize regional commercial growth empowering autonomous provincial elites.',
        epistemicStatus: 'Scholarly Interpretation',
      },
    ],
    citationIds: ['cit-habib-mughal-agrarian', 'cit-chandra-medieval', 'cit-sarkar-purandar', 'cit-bhuyan-saraighat'],
    sourceIds: ['src-ain-i-akbari', 'src-habib-mughal', 'src-chandra-medieval', 'src-sarkar-shivaji'],
    relatedChapterIds: ['ch-delhi-sultanate-01', 'ch-maratha-03', 'ch-ahom-03', 'ch-sikh-empire-01'],
    mapPlaceIds: ['place-delhi', 'place-saraighat'],
  },
  {
    id: 'ch-sikh-empire-01',
    dynastyId: 'sikh-empire',
    periodId: 'colonial',
    regionIds: ['northwest'],
    chapterNumber: 1,
    title: 'Sarkar-i-Khalsa: Secular Statecraft & Northwestern Strategy',
    subtitle: 'Maharaja Ranjit Singh, the modernized Fauj-i-Khas, Himalayan frontiers, and the Anglo-Sikh Wars (1845–1849)',
    chronologySpan: '1799 CE – 1849 CE',
    readingMinutes: 16,
    status: 'Published',
    author: 'Editorial Board — Northwestern & Modern Transition Desk',
    lastReviewed: '2026-11-27',
    introduction:
      'Forged out of the resilient eighteenth-century Sikh Misl confederacy that had resisted both Mughal persecution and Ahmad Shah Abdali’s Afghan invasions, the Sikh Empire—styled Sarkar-i-Khalsa ("Government of the Khalsa")—emerged in 1799 CE when nineteen-year-old Ranjit Singh captured Lahore. Over forty years, Maharaja Ranjit Singh constructed a disciplined, religiously impartial sovereign empire that reversed centuries of northwestern invasions across the Khyber Pass and stood as the last major independent Indian power confronting British paramountcy.',
    sections: [
      {
        id: 'sec-sikh-statecraft',
        heading: 'Secular Governance, Nanakshahi Coinage & Territorial Consolidation',
        paragraphs: [
          'Although deeply rooted in the spiritual egalitarianism of Guru Nanak and the Khalsa Panth founded by Guru Gobind Singh (1699 CE), Ranjit Singh deliberately styled himself a humble servant of the Khalsa rather than an autocratic monarch: silver Nanakshahi coins bore the names of the Gurus rather than his own portrait or name, and his court seal read Akal Sahai ("May the Timeless One Help"). Crucially, his cabinet embodied strict multi-community meritocracy—Foreign Minister Fakir Azizuddin (a Muslim scholar-physician), Finance Minister Diwan Dina Nath (a Kashmiri Pandit), Prime Minister Raja Dhian Singh Dogra, and frontier General Hari Singh Nalwa.',
          'Geopolitically, while the 1809 Treaty of Amritsar fixed the Sutlej River as the diplomatic boundary with the British East India Company, Ranjit Singh turned westward and northward with decisive precision—capturing Attock (1813), Multan (1818), Kashmir (1819), and Peshawar (1834), sealing the Khyber Pass against Afghan incursions via Jamrud Fort (1837), while Dogra General Zorawar Singh extended empire suzerainty across Ladakh (1834) and Baltistan into the high Himalayas.',
        ],
        citationIds: ['cit-umdat-ranjit', 'cit-grewal-khalsa'],
      },
      {
        id: 'sec-sikh-military-1849',
        heading: 'Fauj-i-Khas Modernization, Cultural Patronage & the Anglo-Sikh Wars',
        paragraphs: [
          'Recognizing the artillery and infantry discipline that had enabled British victories over Mysore and the Marathas, Ranjit Singh systematically modernized his forces into the regular Fauj-i-Ain and elite Fauj-i-Khas ("Model Brigade"), recruiting European veterans of Napoleon’s armies—Jean-Baptiste Ventura, Jean-François Allard, Paolo Avitabile, and Claude Auguste Court—to drill Punjabi infantry and artillery foundries in Lahore without ever ceding strategic command. Culturally, the Maharaja funded the gold-plating and marble embellishment of Sri Harmandir Sahib (the Golden Temple) at Amritsar while donating gold to Kashi Vishwanath Temple in Varanasi and issuing dharmarth land grants to mosques, temples, and gurdwaras alike.',
          'Following Ranjit Singh’s death in June 1839, rapid palace assassinations and court intrigues fractured civil leadership even as the Khalsa army remained intensely cohesive. British military encirclement along the Sutlej precipitated the First Anglo-Sikh War (1845–1846: fiercely contested battles at Mudki, Ferozeshah, Aliwal, and Sobraon), imposing the Treaty of Lahore and carving away Kashmir under Gulab Singh. Renewed resistance at Chillianwala and Gujrat during the Second Anglo-Sikh War (1848–1849) ended with British annexation of Punjab in March 1849 and the exile of young Maharaja Duleep Singh and Queen Regent Maharani Jind Kaur.',
        ],
        citationIds: ['cit-grewal-khalsa', 'cit-bandyopadhyay-1818'],
      },
    ],
    keyPersonalities: [
      { name: 'Maharaja Ranjit Singh', role: 'Founder of Sarkar-i-Khalsa (1799–1839 CE)', figureId: 'maharaja-ranjit-singh' },
      { name: 'Hari Singh Nalwa', role: 'Commander-in-Chief on the Peshawar–Khyber frontier (d. 1837 at Jamrud)' },
      { name: 'Fakir Azizuddin', role: 'Foreign Minister and chief diplomatic negotiator with the British' },
      { name: 'Maharani Jind Kaur', role: 'Queen Regent leading diplomatic resistance after 1843' },
    ],
    keyDates: [
      { date: '7 July 1799', event: 'Ranjit Singh captures Lahore, founding Sarkar-i-Khalsa' },
      { date: '25 April 1809', event: 'Treaty of Amritsar fixes the Sutlej boundary with British India' },
      { date: '1818–1819 & 1834', event: 'Incorporation of Multan (1818), Kashmir (1819), Peshawar & Ladakh (1834)' },
      { date: '27 June 1839', event: 'Death of Maharaja Ranjit Singh in Lahore' },
      { date: '1845–1849 CE', event: 'First and Second Anglo-Sikh Wars culminate in British annexation of Punjab (29 March 1849)' },
    ],
    historicalEvidence: [
      { statement: 'Sohan Lal Suri’s five-volume Persian court diary Umdat-ut-Tawarikh provides day-by-day primary records of Lahore’s administration and diplomacy.', epistemicStatus: 'Established Evidence', sourceId: 'src-umdat-ut-tawarikh' },
      { statement: 'Surviving dharmarth revenue records and Nanakshahi coins confirm multi-faith patronage and non-personal Khalsa sovereignty.', epistemicStatus: 'Established Evidence', sourceId: 'src-grewal-sikhs' },
    ],
    historicalDebates: [
      {
        topic: 'Causes of Rapid Post-1839 Collapse',
        perspectives: 'Historians weigh whether the empire’s collapse stemmed primarily from over-personalization of executive authority in Ranjit Singh himself without a durable succession mechanism, or from deliberate British encirclement and collusion with court factions (Tej Singh, Lal Singh) during the 1845–1846 campaigns.',
        epistemicStatus: 'Scholarly Interpretation',
      },
    ],
    citationIds: ['cit-umdat-ranjit', 'cit-grewal-khalsa', 'cit-bandyopadhyay-1818'],
    sourceIds: ['src-umdat-ut-tawarikh', 'src-grewal-sikhs', 'src-bandyopadhyay-plassey'],
    relatedChapterIds: ['ch-mughal-01', 'ch-maratha-04'],
    mapPlaceIds: ['place-taxila', 'place-delhi'],
  },
  {
    id: 'ch-rajput-kingdoms-01',
    dynastyId: 'rajput-kingdoms',
    periodId: 'early-modern',
    regionIds: ['west', 'north'],
    chapterNumber: 1,
    title: 'Mewar, Marwar & Amber: Fortress Geography and Khyat Historiography',
    subtitle: 'Hill-fort engineering, Maharana Pratap’s guerrilla resistance, Muhnot Nainsi’s gazetteers, and Jaipur’s urban astronomy',
    chronologySpan: 'c. 8th Century CE – 1818 CE (Integration 1948–1950)',
    readingMinutes: 17,
    status: 'Published',
    author: 'Editorial Board — Northern & Western India Desk',
    lastReviewed: '2026-11-27',
    introduction:
      'Across more than a millennium, the Rajput kingdoms of Rajasthan, Malwa, and Bundelkhand—led prominently by Sisodia Mewar, Rathore Marwar and Bikaner, Kachwaha Amber–Jaipur, Hada Bundi–Kota, and Bhati Jaisalmer—formed a durable network of regional states. Moving beyond romanticized nineteenth-century colonial clichés, modern scholarship draws on indigenous Rajasthani Khyats, Sanskrit prashastis, and architectural surveys to reveal pragmatic statecraft, advanced fortress engineering, commercial patronage, and astronomical urbanism.',
    sections: [
      {
        id: 'sec-rajput-mewar-forts',
        heading: 'Rana Kumbha, Rana Sanga & Maharana Pratap: Aravalli Fortress Strategy',
        paragraphs: [
          'Anchored in the rugged Aravalli hills, the Sisodia kingdom of Mewar achieved an extraordinary fifteenth-century cultural and architectural zenith under Rana Kumbha (1433–1468 CE), who constructed or fortified thirty-two hill citadels—most notably the 36-kilometer perimeter wall of Kumbhalgarh and the nine-story Victory Tower (Vijay Stambha) at Chittorgarh—while composing the encyclopedic Sanskrit musicological treatise Sangitaraja. His grandson Rana Sanga (1508–1528 CE) forged a formidable pan-Rajput coalition against the Delhi, Malwa, and Gujarat sultanates before confronting Babur’s field artillery at the Battle of Khanwa (1527 CE).',
          'Following Akbar’s brutal 1568 siege of Chittorgarh, Maharana Pratap (1572–1597 CE) pioneered an asymmetric Aravalli mountain-defense doctrine deeply allied with indigenous Bhil archers under Rana Punja. Although Mughal forces commanded by Raja Man Singh of Amber gained the field at Haldighati (June 1576 CE), they failed to capture Pratap or pacify western Mewar; operating from Chavand and winning the strategic Battle of Dewair (1582 CE), Pratap recovered most of Mewar except Chittor and Mandalgarh, establishing an enduring symbol of regional autonomy.',
        ],
        citationIds: ['cit-nainsi-marwar', 'cit-chandra-medieval'],
      },
      {
        id: 'sec-rajput-khyat-jaipur',
        heading: 'Muhnot Nainsi’s Empirical Gazetteers, Rathore Autonomy & Sawai Jai Singh II',
        paragraphs: [
          'Alongside heroic ballads, seventeenth-century Rajput courts cultivated rigorous administrative prose historiography. Muhnot Nainsi, Diwan of Marwar under Maharaja Jaswant Singh, compiled both the Nainsi ri Khyat (comparative regional histories) and the Marwar ra Pargana ri Vigat (c. 1660s)—a village-by-village statistical survey recording land revenues, wells, crops, castes, and trade routes rivaling the Ain-i-Akbari in empirical detail. Following Jaswant Singh’s death in 1678, when Aurangzeb attempted to annex Marwar directly, Rathore warrior-statesman Durgadas Rathore waged a thirty-year guerrilla war (1679–1707 CE) to protect infant Ajit Singh and restore Rathore sovereignty.',
          'Meanwhile, Kachwaha Amber–Jaipur exemplified diplomatic-scientific synthesis: Maharaja Sawai Jai Singh II (1699–1743 CE), working with Bengali town planner Vidyadhar Bhattacharya, founded the planned grid metropolis of Jaipur (1727 CE) based on Shilpa Shastra geometry, and engineered five monumental masonry astronomical observatories (Jantar Mantar at Jaipur, Delhi, Ujjain, Varanasi, and Mathura) alongside the Zij-i-Muhammad Shahi astronomical tables—integrating Sanskrit Siddhantic, Islamic Persian, and European telescopic astronomy. Simultaneously, Mewar, Bundi, Kota, Kishangarh, and Marwar painting ateliers enriched Indian visual art before nineteenth-century subsidiary treaties with Britain (1818) and democratic integration into Rajasthan (1948–1950).',
        ],
        citationIds: ['cit-nainsi-marwar', 'cit-habib-mughal-agrarian'],
      },
    ],
    keyPersonalities: [
      { name: 'Rana Kumbha & Rana Sanga', role: 'Architect of Kumbhalgarh/Vijay Stambha and leader of the 1527 confederacy' },
      { name: 'Maharana Pratap', role: 'Sisodia ruler leading Aravalli resistance at Haldighati (1576) and Dewair (1582)' },
      { name: 'Muhnot Nainsi & Durgadas Rathore', role: 'Marwar’s statistical historian-diwan and defender of Rathore sovereignty' },
      { name: 'Sawai Jai Singh II', role: 'Founder of Jaipur (1727) and architect of the Jantar Mantar observatories' },
    ],
    keyDates: [
      { date: '1433–1468 CE', event: 'Reign of Rana Kumbha; construction of Kumbhalgarh and Vijay Stambha' },
      { date: '16 March 1527', event: 'Battle of Khanwa between Rana Sanga’s Rajput confederacy and Babur' },
      { date: '18 June 1576 & 1582', event: 'Battle of Haldighati and Maharana Pratap’s recovery victory at Dewair' },
      { date: 'c. 1660s CE', event: 'Muhnot Nainsi compiles Nainsi ri Khyat and Marwar ra Pargana ri Vigat' },
      { date: '1727–1734 CE', event: 'Founding of planned city of Jaipur and Jaipur Jantar Mantar by Sawai Jai Singh II' },
    ],
    historicalEvidence: [
      { statement: 'Muhnot Nainsi’s Marwar ra Pargana ri Vigat provides primary village-level revenue, irrigation, and demographic records of 17th-century Marwar.', epistemicStatus: 'Established Evidence', sourceId: 'src-nainsi-khyat' },
      { statement: 'Six Hill Forts of Rajasthan (Chittorgarh, Kumbhalgarh, Ranthambore, Gagron, Amber, Jaisalmer) and Jaipur Jantar Mantar survive as UNESCO World Heritage monuments.', epistemicStatus: 'Established Evidence', sourceId: 'src-chandra-medieval' },
    ],
    historicalDebates: [
      {
        topic: 'Colonial vs. Indigenous Interpretations of Rajput State Formation',
        perspectives: 'James Tod’s 1829 Annals and Antiquities of Rajasthan cast Rajput polity through a European feudal lens; modern historians (B.D. Chattopadhyaya, Norman Ziegler, Cynthia Talbot) demonstrate dynamic clan-based state formation, agrarian colonization, and pragmatic diplomacy documented in indigenous inscriptions and Khyats.',
        epistemicStatus: 'Scholarly Interpretation',
      },
    ],
    citationIds: ['cit-nainsi-marwar', 'cit-chandra-medieval', 'cit-habib-mughal-agrarian'],
    sourceIds: ['src-nainsi-khyat', 'src-ain-i-akbari', 'src-chandra-medieval', 'src-habib-mughal'],
    relatedChapterIds: ['ch-pratihara-01', 'ch-mughal-01', 'ch-maratha-04'],
    mapPlaceIds: ['place-delhi', 'place-ujjayini'],
  },
];

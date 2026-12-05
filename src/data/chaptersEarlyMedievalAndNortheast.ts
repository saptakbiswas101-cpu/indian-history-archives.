import type { Chapter } from '../types/archive';

export const CHAPTERS_EARLY_MEDIEVAL_AND_NORTHEAST: Chapter[] = [
  // =========================================================================
  // EARLY MEDIEVAL DYNASTIES (PALLAVA, CHALUKYA, RASHTRAKUTA, PALA, PRATIHARA)
  // =========================================================================
  {
    id: 'ch-pallava-01',
    dynastyId: 'pallava',
    periodId: 'early-medieval',
    regionIds: ['south'],
    chapterNumber: 1,
    title: 'Kanchipuram, Mamallapuram & the Genesis of Dravida Stone Architecture',
    subtitle: 'From rock-cut cave mandapas to freestanding shore temples, Bhakti synthesis, and Southeast Asian scripts',
    chronologySpan: 'c. 575 CE – 897 CE',
    readingMinutes: 15,
    status: 'Published',
    author: 'Editorial Board — South India & Indian Ocean Desk',
    lastReviewed: '2026-11-27',
    introduction:
      'Centered on the temple-university city of Kanchipuram and the bustling maritime port of Mamallapuram (Mahabalipuram), the Imperial Pallavas (revived by Simhavishnu c. 575 CE) inaugurated South India’s permanent stone architectural revolution. Through four distinct evolutionary stages of rock-cut and structural granite building, the Pallavas laid the foundational grammar of Dravida architecture while transmitting South Indian scripts and temple aesthetics across the Bay of Bengal.',
    sections: [
      {
        id: 'sec-pallava-architecture',
        heading: 'From Perishable Timber to Eternal Stone: Mahendravarman I to Rajasimha',
        paragraphs: [
          'In his celebrated Mandagappattu Sanskrit inscription (c. 610 CE), King Mahendravarman I—a polymath poet, musician, and painter who styled himself Vichitrachitta ("the curious-minded")—boasted of creating a rock-cut shrine for Brahma, Ishvara, and Vishnu "without brick, without timber, without metal, and without mortar." His son Narasimhavarman I Mamalla (c. 630–668 CE) carried this experiment to sculptural mastery at Mamallapuram, carving the five monolithic Pancha Rathas directly from living granite boulders alongside the colossal open-air bas-relief of the Descent of the Ganges (Arjuna’s Penance).',
          'Under Narasimhavarman II Rajasimha (c. 700–728 CE), Pallava architects crossed the decisive threshold from excavated rock to dressed structural stone masonry—constructing the twin-spired Shore Temple facing the Bay of Bengal and the sandstone Kailasanatha Temple at Kanchipuram, whose terraced pyramidal vimana and cloistered prakara wall directly inspired later Chola monumentality.',
        ],
        citationIds: ['cit-sastri-chola-revival', 'cit-aihole-pulakeshin'],
      },
      {
        id: 'sec-pallava-polity-culture',
        heading: 'Kanchipuram Cosmopolitanism, Bhakti & Maritime Connectivity',
        paragraphs: [
          'Seventh-century Chinese pilgrim Xuanzang (Hiuen Tsang), visiting Kanchipuram around 640 CE, noted over a hundred Buddhist monasteries alongside flourishing Hindu and Jain institutions, recalling Kanchipuram as the homeland of the great Buddhist logician Dignaga and Dharmapala of Nalanda. Simultaneously, Tamil devotional Bhakti poetry surged across Tondaimandalam: the Shaiva Nayanmar saint Appar (Tirunavukkarasar) won Mahendravarman I from Jainism to Shaivism, while Vaishnava Alvars sang vernacular Tamil hymns across Pallava temple towns.',
          'Geopolitically, the Pallavas waged a century-long strategic duel against the Badami Chalukyas—with Narasimhavarman I sacking Vatapi in 642 CE and dispatching naval fleets to restore Prince Manavarma in Sri Lanka. Across the eastern ocean, Pallava Grantha paleography became the direct ancestor of scripts used in Khmer Cambodia, Champa (Vietnam), Java, and mainland Southeast Asia, while Rajasimha exchanged formal diplomatic embassies with the Tang Dynasty of China.',
        ],
        citationIds: ['cit-sastri-chola-revival'],
      },
    ],
    keyPersonalities: [
      { name: 'Mahendravarman I', role: 'Pioneer of Tamil rock-cut stone shrines; author of Mattavilasa Prahasana' },
      { name: 'Narasimhavarman I (Mamalla)', role: 'Conqueror of Vatapi (642 CE); patron of Mamallapuram monolithic rathas' },
      { name: 'Narasimhavarman II (Rajasimha)', role: 'Builder of the Shore Temple and Kanchipuram Kailasanatha; Tang envoy' },
      { name: 'Dandin', role: 'Sanskrit prose master at Kanchipuram; author of Dashakumaracharita' },
    ],
    keyDates: [
      { date: 'c. 575–600 CE', event: 'Simhavishnu initiates Imperial Pallava ascendancy from Kanchipuram' },
      { date: 'c. 610 CE', event: 'Mandagappattu inscription marks South India’s stone-temple revolution' },
      { date: '642 CE', event: 'Narasimhavarman I captures Chalukya capital Vatapi (Badami)' },
      { date: 'c. 700–728 CE', event: 'Construction of Shore Temple and Kailasanatha Temple under Rajasimha' },
      { date: 'c. 897 CE', event: 'Aditya I Chola defeats Aparajitavarman, incorporating Tondaimandalam' },
    ],
    historicalEvidence: [
      { statement: 'Mandagappattu inscription explicitly documents Mahendravarman I’s break from brick-and-timber architecture to excavated stone.', epistemicStatus: 'Established Evidence', sourceId: 'src-sastri-cholas' },
      { statement: 'Chinese Tang annals corroborate embassies from Pallava king Narasimhavarman II (Che-li Na-lo-seng-kia) around 720 CE.', epistemicStatus: 'Established Evidence', sourceId: 'src-sastri-cholas' },
    ],
    historicalDebates: [
      {
        topic: 'Origins of the Pallavas',
        perspectives: 'Early 20th-century theories linking "Pallava" to Iranian Pahlavas (Parthians) have been discarded by modern historians (Sastri, Mahalingam), who trace them instead to indigenous Deccan-Andhra feudatories emerging after Satavahana decline.',
        epistemicStatus: 'Scholarly Interpretation',
      },
    ],
    citationIds: ['cit-sastri-chola-revival', 'cit-aihole-pulakeshin'],
    sourceIds: ['src-sastri-cholas', 'src-aihole-prashasti', 'src-upinder-singh'],
    relatedChapterIds: ['ch-chalukya-01', 'ch-chola-01'],
    mapPlaceIds: ['place-uttaramerur'],
  },
  {
    id: 'ch-chalukya-01',
    dynastyId: 'chalukya',
    periodId: 'early-medieval',
    regionIds: ['deccan', 'south', 'west'],
    chapterNumber: 1,
    title: 'The Aihole Inscription & Deccan Architectural Synthesis',
    subtitle: 'Pulakeshin II’s Narmada defense, Pattadakal’s Vesara synthesis, and Kalyani legal scholarship',
    chronologySpan: 'c. 543 CE – 1189 CE',
    readingMinutes: 16,
    status: 'Published',
    author: 'Editorial Board — Deccan & Peninsular Desk',
    lastReviewed: '2026-11-27',
    introduction:
      'Spanning three interlocking royal branches—the Early Chalukyas of Badami (c. 543–753 CE), the Eastern Chalukyas of Vengi, and the Later Western Chalukyas of Kalyani (973–1189 CE)—the Chalukya houses shaped six centuries of Deccan sovereignty. Their legacy lives visibly in the architectural laboratories of Aihole, Badami, and Pattadakal, and intellectually in Sanskrit jurisprudence and foundational Kannada literature.',
    sections: [
      {
        id: 'sec-chalukya-aihole',
        heading: 'Pulakeshin II & the Aihole Prashasti of 634 CE',
        paragraphs: [
          'Engraved on the eastern wall of the Meguti Jain Temple at Aihole in 634–635 CE (dated explicitly in both the Shaka Era 556 and the Mahabharata Kaliyuga reckoning), the 19-line Sanskrit eulogy composed by Jain poet Ravikirti ranks among ancient India’s finest historical inscriptions. Comparing his own poetic skill to Kalidasa and Bharavi, Ravikirti details how Pulakeshin II (r. c. 610–642 CE) suppressed internal rebellion, subordinated the Kadambas, Gangas, Alupas, and Konkan Mauryas, and established a brother (Kubja Vishnuvardhana) as founder of the Eastern Chalukya branch at Vengi.',
          'The inscription’s most celebrated verse records Pulakeshin II’s decisive victory on the Narmada River over Harshavardhana of Kanauj—whose "harsha" (joy) melted away in fear as his war elephants fell in battle—confirmed independently by Chinese pilgrim Xuanzang, who visited Pulakeshin’s Deccan realm around 641 CE and praised the valor and honor of its warriors. Arabic historian Al-Tabari also notes diplomatic correspondence between Pulakeshin II and Sasanian Emperor Khusrau II of Persia.',
        ],
        pullQuote: {
          text: 'Harsha, whose lotus-feet were arrayed with the rays of the jewels of the diadems of hosts of feudatories prosperous with unmeasured might, through him had his mirth (harsha) melted away by fear.',
          attribution: 'Ravikirti, Aihole Meguti Temple Inscription (634 CE, Verse 23)',
        },
        citationIds: ['cit-aihole-pulakeshin', 'cit-upinder-gupta-polity'],
      },
      {
        id: 'sec-chalukya-vesara-kalyani',
        heading: 'Pattadakal’s Vesara Laboratory & Kalyani’s Legal Renaissance',
        paragraphs: [
          'The Malaprabha River valley sites of Aihole, Badami, and Pattadakal represent India’s premier architectural crucible. At Badami, four rock-cut cave temples carved into crimson sandstone cliffs honor Shaiva, Vaishnava, and Jain traditions side by side. At Pattadakal (a UNESCO World Heritage Site used for royal coronations), northern curvilinear Nagara shikharas (Galaganatha, Kashi Vishvanatha) stand meters from southern tiered Dravida vimanas—culminating in Queen Lokamahadevi’s Virupaksha Temple (c. 740 CE), built by architects brought from Kanchipuram after Vikramaditya II’s victorious yet respectful entry into the Pallava capital.',
          'Re-established in 973 CE by Tailapa II at Kalyani (Basavakalyan), the Later Western Chalukyas presided over a golden age of Kannada literature (Ranna’s Gadayuddha) and classical Hindu civil jurisprudence: under Vikramaditya VI (1076–1126 CE), jurist Vijnaneshvara authored the Mitakshara—a commentary on Yajnavalkya Smriti whose joint-family inheritance rules remained the foundational legal authority across most of India into the twentieth century.',
        ],
        citationIds: ['cit-aihole-pulakeshin', 'cit-sastri-chola-revival'],
      },
    ],
    keyPersonalities: [
      { name: 'Pulakeshin II', role: 'Sovereign of Badami who halted Harshavardhana on the Narmada', figureId: 'pulakeshin-ii' },
      { name: 'Ravikirti', role: 'Jain court poet who composed the 634 CE Aihole Prashasti' },
      { name: 'Queen Lokamahadevi', role: 'Patron of the Virupaksha Temple at Pattadakal' },
      { name: 'Vijnaneshvara', role: 'Author of the Mitakshara legal treatise at Kalyani' },
    ],
    keyDates: [
      { date: 'c. 543 CE', event: 'Pulakeshin I fortifies Vatapi (Badami) hill citadel' },
      { date: 'c. 618–634 CE', event: 'Pulakeshin II defeats Harsha on the Narmada; Aihole Prashasti inscribed (634 CE)' },
      { date: 'c. 740 CE', event: 'Virupaksha Temple erected at Pattadakal under Vikramaditya II' },
      { date: '1076–1126 CE', event: 'Reign of Vikramaditya VI at Kalyani; Bilhana and Vijnaneshvara flourish' },
    ],
    historicalEvidence: [
      { statement: 'Aihole Inscription (634 CE) explicitly confirms Pulakeshin II’s victory over Harshavardhana and lists dates in the Shaka Era.', epistemicStatus: 'Established Evidence', sourceId: 'src-aihole-prashasti' },
      { statement: 'Pattadakal Virupaksha inscriptions record the architect Gunda (Anivaritachari) and Queen Lokamahadevi’s patronage.', epistemicStatus: 'Established Evidence', sourceId: 'src-upinder-singh' },
    ],
    historicalDebates: [
      {
        topic: 'Ajanta Cave 1 Embassy Mural Identification',
        perspectives: 'Earlier art historians famously linked a mural in Ajanta Cave 1 to Pulakeshin II receiving envoys from Persian Shah Khusrau II; while Al-Tabari attests the diplomatic exchange, modern art historians (e.g., Walter Spink) date Ajanta Cave 1 to the 5th-century Vakataka horizon, rendering the painting an earlier generic royal scene.',
        epistemicStatus: 'Disputed Claim',
      },
    ],
    citationIds: ['cit-aihole-pulakeshin', 'cit-upinder-gupta-polity', 'cit-sastri-chola-revival'],
    sourceIds: ['src-aihole-prashasti', 'src-upinder-singh', 'src-sastri-cholas'],
    relatedChapterIds: ['ch-pallava-01', 'ch-rashtrakuta-01', 'ch-chola-01'],
    mapPlaceIds: ['place-hampi'],
  },
  {
    id: 'ch-rashtrakuta-01',
    dynastyId: 'rashtrakuta',
    periodId: 'early-medieval',
    regionIds: ['deccan', 'west', 'north'],
    chapterNumber: 1,
    title: 'Ellora, Manyakheta & the Tripartite Balance of Power',
    subtitle: 'Monolithic stone engineering, Arab merchant cosmopolitanism, and Kannada poetics',
    chronologySpan: 'c. 753 CE – 982 CE',
    readingMinutes: 15,
    status: 'Published',
    author: 'Editorial Board — Deccan & Peninsular Desk',
    lastReviewed: '2026-11-27',
    introduction:
      'Rising in 753 CE when Dantidurga overthrew Badami Chalukya overlordship, the Rashtrakutas of Manyakheta transformed the Deccan into a continental military and cultural power for more than two centuries. Ranked by ninth-century Arab geographers among the four greatest sovereign empires of the known world—alongside the Abbasid Caliphate, Byzantium, and Tang China—they left an indelible monument in the monolithic Kailasa Temple at Ellora and laid the foundations of classical Kannada poetics.',
    sections: [
      {
        id: 'sec-rashtrakuta-ellora',
        heading: 'Ellora Cave 16 & Imperial Expansion from the Ganges to Rameswaram',
        paragraphs: [
          'Commissioned by Krishna I (r. 756–774 CE), the Kailasanatha Temple (Cave 16) at Ellora represents one of human history’s most daring feats of subtractive rock-cut engineering. Excavated top-down from a single basalt cliff face by removing an estimated 200,000 tons of living rock, the free-standing multi-story temple complex with its life-sized stone elephants, victory pillars, and Ramayana-Mahabharata friezes astounded contemporaries—the Baroda copper plate declares that even celestial gods marveled whether it was built by human hands.',
          'Strategically, the Rashtrakutas became the decisive southern pivot of the early medieval "Tripartite Struggle" against the Palas of Bengal and Gurjara-Pratiharas of western India for control of imperial Kanauj. Under Dhruva Dharavarsha (780–793 CE), Govinda III (793–814 CE), and Indra III (914–929 CE), Rashtrakuta armies repeatedly marched across the Vindhyas to capture Kanauj, while Krishna III (939–967 CE) shattered Chola forces at the Battle of Takkolam (949 CE) and erected a victory pillar at Rameswaram.',
        ],
        citationIds: ['cit-kavirajamarga-kannada', 'cit-sastri-chola-revival'],
      },
      {
        id: 'sec-rashtrakuta-amoghavarsha',
        heading: 'Amoghavarsha I, Kannada Poetics & Konkan Cosmopolitanism',
        paragraphs: [
          'The sixty-four-year reign of Amoghavarsha I Nrupatunga (814–878 CE) shifted imperial prestige toward urban culture, scholarship, and religious pluralism. Establishing the new capital at Manyakheta (Malkhed), Amoghavarsha patronized Digambara Jain thinkers—including Jinasena (Adipurana) and mathematician Mahaviracharya (Ganitasarasangraha)—and authored or co-authored the Kavirajamarga (c. 850 CE), the earliest surviving work of Kannada literary criticism and poetics, which explicitly maps the cultural geography of Kannada-speaking lands from the Kaveri to the Godavari.',
          'Ninth- and tenth-century Arab travelers Sulaiman (851 CE) and Al-Masudi (c. 915 CE) hailed the Rashtrakuta emperor ("Balhara" — Vallabharaja) as the most benevolent friend of maritime merchants in India. Along the Konkan coast (Chaul, Sanjan, Thana), Arab and Persian traders enjoyed commercial protection, maintained congregational mosques, and adjudicated internal community disputes under their own Muslim judges (hunarmans)—an early benchmark of Indian Ocean pluralism.',
        ],
        pullQuote: {
          text: 'The inhabitants of India and China agree that there are four great kings in the world… and the fourth is the Balhara, prince of the men who have their ears pierced.',
          attribution: 'Sulaiman al-Tajir, Akhbar al-Sin wa-l-Hind (851 CE)',
        },
        citationIds: ['cit-al-masudi-india', 'cit-kavirajamarga-kannada'],
      },
    ],
    keyPersonalities: [
      { name: 'Krishna I', role: 'Patron of the monolithic Kailasa Temple (Cave 16) at Ellora' },
      { name: 'Govinda III', role: 'Led victorious campaigns across both northern and southern India' },
      { name: 'Amoghavarsha I', role: '64-year reign; Manyakheta builder; associated with Kavirajamarga' },
      { name: 'Mahaviracharya', role: 'Jain mathematician at Amoghavarsha’s court; author of Ganitasarasangraha' },
    ],
    keyDates: [
      { date: '753 CE', event: 'Dantidurga establishes Rashtrakuta imperial sovereignty' },
      { date: 'c. 756–774 CE', event: 'Excavation of monolithic Kailasa Temple at Ellora under Krishna I' },
      { date: '814–878 CE', event: 'Reign of Amoghavarsha I; composition of Kavirajamarga' },
      { date: '949 CE', event: 'Krishna III defeats Chola crown prince Rajaditya at Battle of Takkolam' },
      { date: '973–982 CE', event: 'Western Chalukya Tailapa II supersedes the Rashtrakuta dynasty' },
    ],
    historicalEvidence: [
      { statement: 'Kavirajamarga (c. 850 CE) defines the linguistic geography of Karnataka and establishes classical Kannada poetics.', epistemicStatus: 'Established Evidence', sourceId: 'src-kavirajamarga' },
      { statement: 'Arab geographers Sulaiman (851 CE) and Al-Masudi document Rashtrakuta ("Balhara") maritime openness and coastal Muslim communities.', epistemicStatus: 'Established Evidence', sourceId: 'src-al-masudi' },
    ],
    historicalDebates: [
      {
        topic: 'Sole Authorship of Kavirajamarga',
        perspectives: 'While traditionally attributed directly to Emperor Amoghavarsha I, literary scholars note internal references to his court poet Sri Vijaya, suggesting either collaborative royal composition or drafting by Sri Vijaya under Amoghavarsha’s direct sponsorship.',
        epistemicStatus: 'Scholarly Interpretation',
      },
    ],
    citationIds: ['cit-kavirajamarga-kannada', 'cit-al-masudi-india', 'cit-sastri-chola-revival'],
    sourceIds: ['src-kavirajamarga', 'src-al-masudi', 'src-upinder-singh', 'src-sastri-cholas'],
    relatedChapterIds: ['ch-chalukya-01', 'ch-pala-01', 'ch-pratihara-01'],
    mapPlaceIds: ['place-hampi'],
  },
  {
    id: 'ch-pala-01',
    dynastyId: 'pala',
    periodId: 'early-medieval',
    regionIds: ['east', 'north'],
    chapterNumber: 1,
    title: 'Nalanda, Vikramashila & the Eastern Indian Cultural Sphere',
    subtitle: 'Elective monarchy in Bengal, great Buddhist mahaviharas, Srivijaya ties, and proto-Bengali roots',
    chronologySpan: 'c. 750 CE – 1161 CE',
    readingMinutes: 16,
    status: 'Published',
    author: 'Editorial Board — Eastern & Himalayan India Desk',
    lastReviewed: '2026-11-27',
    introduction:
      'Born around 750 CE out of a remarkable political consensus aimed at ending generations of regional anarchy in Bengal, the Pala Empire governed eastern India for four centuries. As the final great royal patrons of Indian Buddhist monastic universities, the Palas transformed Bihar and Bengal into an international intellectual magnet linking Sumatra, Nepal, Tibet, and Southeast Asia while laying the earliest linguistic bedrock of eastern Indo-Aryan vernaculars.',
    sections: [
      {
        id: 'sec-pala-khalimpur',
        heading: 'Ending Matsyanyaya: Gopala, Dharmapala & Devapala',
        paragraphs: [
          'The celebrated Khalimpur Copper Plate Inscription of Dharmapala explicitly recounts that to terminate the condition of matsyanyaya ("the law of the fishes", wherein the strong devoured the weak after Shashanka’s era and Yashovarman’s raids), the regional elites and subjects (prakritibhih) caused Gopala to take the hand of Fortune around 750 CE. While historians interpret prakritibhih as an assembly of regional landed chiefs rather than a modern popular franchise, it remains a striking early medieval testimony to consensual legitimation.',
          'Gopala’s son Dharmapala (c. 770–810 CE) and grandson Devapala (c. 810–850 CE) propelled the dynasty to imperial zenith—briefly installing a nominee on the throne of Kanauj during the Tripartite Struggle and receiving tribute across eastern India. Arab merchant Sulaiman marveled at the Pala king ("Ruhmi"), noting his massive war-elephant corps, fine cotton muslins so delicate they could pass through a signet ring, and cowrie-shell currency.',
        ],
        citationIds: ['cit-khalimpur-pala', 'cit-al-masudi-india'],
      },
      {
        id: 'sec-pala-universities-tibet',
        heading: 'Monastic Universities, Maritime Patronage & the Charyapadas',
        paragraphs: [
          'Pala monarchs styled themselves Parama-Saugata (devout Buddhists) while simultaneously maintaining active patronage for Shaiva and Vaishnava temples and Brahmana ministers. Dharmapala founded the colossal monastic universities of Vikramashila (Antichak, Bihar) and Somapura Mahavihara (Paharpur, Bangladesh—a UNESCO World Heritage Site), while Devapala’s Nalanda Copper Plate records the grant of five tax-free villages to endow a monastery built at Nalanda by Balaputradeva, the Shailendra king of Suvarnadvipa (Sumatra/Java)—illuminating deep maritime scholarly diplomacy.',
          'From Vikramashila, the renowned Bengali scholar-abbot Atisha Dipankara Srijnana traveled to Tibet in 1042 CE at the invitation of Tibetan monarchs, spearheading the second great transmission of Vajrayana Buddhism across the Himalayas. Equally formative was the Pala cultural atmosphere in eastern vernacular history: the mystical dohā songs of the Buddhist Siddhacharyas (the Charyapadas, c. 8th–12th century CE) preserve the earliest surviving literary strata of Bengali, Assamese, Maithili, and Odia, while Pala black-basalt stone carving and bronze casting defined eastern Indian iconography for centuries.',
        ],
        citationIds: ['cit-khalimpur-pala', 'cit-upinder-gupta-polity'],
      },
    ],
    keyPersonalities: [
      { name: 'Gopala', role: 'Founder chosen to end political disorder (matsyanyaya) in Bengal' },
      { name: 'Dharmapala & Devapala', role: 'Founders/patrons of Vikramashila, Somapura, and Nalanda’s international endowments' },
      { name: 'Atisha Dipankara Srijnana', role: 'Vikramashila scholar who revitalized Buddhism in Tibet (1042 CE)' },
      { name: 'Sandhyakaranandi', role: 'Author of the double-entendre Sanskrit chronicle Ramacharitam on Ramapala' },
    ],
    keyDates: [
      { date: 'c. 750 CE', event: 'Gopala ascends in Bengal, founding the Pala Dynasty' },
      { date: 'c. 780–810 CE', event: 'Dharmapala founds Vikramashila and Somapura Mahaviharas' },
      { date: 'c. 840 CE', event: 'Devapala’s Nalanda Copper Plate endows Srivijayan King Balaputradeva’s monastery' },
      { date: '1042 CE', event: 'Atisha Dipankara departs Vikramashila for Tibet' },
      { date: 'c. 1080s CE', event: 'Ramapala suppresses the Kaivarta rebellion of Varendra (documented in Ramacharitam)' },
    ],
    historicalEvidence: [
      { statement: 'Khalimpur Copper Plate confirms Gopala’s selection by regional chiefs to end matsyanyaya.', epistemicStatus: 'Established Evidence', sourceId: 'src-khalimpur-plate' },
      { statement: 'Devapala’s Nalanda Copper Plate documents direct diplomatic-monastic patronage between Bengal and Srivijayan Sumatra.', epistemicStatus: 'Established Evidence', sourceId: 'src-khalimpur-plate' },
    ],
    historicalDebates: [
      {
        topic: 'Nature of the Kaivarta Rebellion (c. 1075–1085 CE)',
        perspectives: 'Historians debate whether the Varendra uprising led by Divya, Rudoka, and Bhima against Mahipala II was a popular peasant revolt against agrarian taxation (R.S. Sharma) or a rival aristocratic feudatory coup by Kaivarta chiefs (R.C. Majumdar).',
        epistemicStatus: 'Scholarly Interpretation',
      },
    ],
    citationIds: ['cit-khalimpur-pala', 'cit-al-masudi-india', 'cit-upinder-gupta-polity'],
    sourceIds: ['src-khalimpur-plate', 'src-al-masudi', 'src-upinder-singh'],
    relatedChapterIds: ['ch-pratihara-01', 'ch-rashtrakuta-01', 'ch-chola-03'],
    mapPlaceIds: ['place-pataliputra'],
  },
  {
    id: 'ch-pratihara-01',
    dynastyId: 'pratihara',
    periodId: 'early-medieval',
    regionIds: ['west', 'north'],
    chapterNumber: 1,
    title: 'Kanauj under Mihira Bhoja & Western Frontier Defense',
    subtitle: 'The Gwalior Prashasti, Arab chronicles of Jurz, and the architectural roots of Maru-Gurjara style',
    chronologySpan: 'c. 730 CE – 1036 CE',
    readingMinutes: 15,
    status: 'Published',
    author: 'Editorial Board — Northern & Western India Desk',
    lastReviewed: '2026-11-27',
    introduction:
      'Consolidating western Rajasthan and Malwa before making imperial Kanauj their seat, the Gurjara-Pratiharas erected the largest northern Indian empire between Harshavardhana and the Delhi Sultanate. Documented both by their monumental Gwalior Prashasti and admiring tenth-century Arab travelogues, they checked early Umayyad expansion east of Sindh and incubated the political and architectural traditions of medieval Rajasthan and central India.',
    sections: [
      {
        id: 'sec-pratihara-defense',
        heading: 'Nagabhata I, Mihira Bhoja & the Gwalior Prashasti',
        paragraphs: [
          'The monumental Sanskrit Sagar-Tal (Gwalior) Prashasti of Emperor Mihira Bhoja (r. c. 836–885 CE) celebrates the dynasty’s founder Nagabhata I (c. 730–760 CE) for shattering the armies of the "Mlechchha king" (identifying the Umayyad Arab governors of Sindh advancing into Rajasthan and Malwa around 738 CE, corroborated in Arabic sources by al-Baladhuri’s mention of resistance in Uzain/Ujjain and Malibah/Malwa).',
          'After Nagabhata II seized Kanauj around 815 CE, his grandson Mihira Bhoja carried the empire to its zenith—controlling territories from the Sutlej foothills in Punjab across Rajasthan, Gujarat, Malwa, and the Gangetic plain into Bihar. Minting distinctive silver Adivaraha dramma coins bearing the boar incarnation of Vishnu, Mihira Bhoja presided over secure caravan arteries praised by Arab traveler Sulaiman, who observed that "no country in India is more safe from robbers."',
        ],
        citationIds: ['cit-gwalior-prashasti', 'cit-al-masudi-india'],
      },
      {
        id: 'sec-pratihara-culture',
        heading: 'Al-Masudi’s Testimony, Rajashekhara & Maru-Gurjara Temple Foundations',
        paragraphs: [
          'Visiting western India around 915 CE, Baghdad polymath Al-Masudi described the Pratihara state ("al-Jurz" / King Ba’ura of Kanauj) as maintaining four permanent frontier armies—each numbered rhetorically in the hundreds of thousands—to guard north against Multan, south against the Rashtrakutas, and east against Bengal, famed especially for superior cavalry and swift camel corps.',
          'At the Kanauj court of Mahendrapala I (885–910 CE) and Mahipala I, the brilliant poet-critic Rajashekhara authored the Prakrit drama Karpuramanjari and the encyclopedic Sanskrit poetics treatise Kavyamimamsa. Architecturally, Pratihara guilds created the towering Teli ka Mandir inside Gwalior Fort, the sandstone temple ensembles of Osian (Jodhpur) and Bateshwar (Morena), and the sculptural vocabulary that blossomed into the Maru-Gurjara and Khajuraho traditions once feudatories—Chandelas, Paramaras, Chahamanas, and Chaulukyas—asserted independence after the tenth-century sack of Kanauj.',
        ],
        citationIds: ['cit-al-masudi-india', 'cit-gwalior-prashasti'],
      },
    ],
    keyPersonalities: [
      { name: 'Nagabhata I', role: 'Founder who halted Umayyad expansion east of Sindh (c. 738 CE)' },
      { name: 'Mihira Bhoja (Bhoja I)', role: 'Imperial zenith monarch; Gwalior Prashasti and Adivaraha silver coinage' },
      { name: 'Rajashekhara', role: 'Renowned Sanskrit and Prakrit dramatist/theorist at Kanauj' },
    ],
    keyDates: [
      { date: 'c. 738 CE', event: 'Nagabhata I and western allies repulse Umayyad raids into Rajasthan and Malwa' },
      { date: 'c. 815 CE', event: 'Nagabhata II establishes Pratihara capital at Kanauj' },
      { date: '836–885 CE', event: 'Reign of Mihira Bhoja; peak territorial extent across northern India' },
      { date: '916 CE & 1018 CE', event: 'Sacks of Kanauj by Rashtrakuta Indra III and later Mahmud of Ghazni' },
    ],
    historicalEvidence: [
      { statement: 'Gwalior Prashasti records Nagabhata I’s defeat of western invaders and Mihira Bhoja’s imperial genealogy.', epistemicStatus: 'Established Evidence', sourceId: 'src-gwalior-prashasti' },
      { statement: 'Al-Masudi (c. 915 CE) independently attests Pratihara cavalry strength, four-front military deployment, and Kanauj’s prominence.', epistemicStatus: 'Established Evidence', sourceId: 'src-al-masudi' },
    ],
    historicalDebates: [
      {
        topic: 'Meaning of the Prefix "Gurjara" in Gurjara-Pratihara',
        perspectives: 'Scholars debate whether "Gurjara" denoted an ethnic/pastoral group migrating into Rajasthan or strictly a territorial designation ("Pratiharas of Gurjaratra", modern southwestern Rajasthan/northern Gujarat). Epigraphic usage of Gurjaratra-bhumi strongly supports a primary geographic-regional identity.',
        epistemicStatus: 'Scholarly Interpretation',
      },
    ],
    citationIds: ['cit-gwalior-prashasti', 'cit-al-masudi-india'],
    sourceIds: ['src-gwalior-prashasti', 'src-al-masudi', 'src-upinder-singh'],
    relatedChapterIds: ['ch-pala-01', 'ch-rashtrakuta-01', 'ch-rajput-kingdoms-01'],
    mapPlaceIds: ['place-ujjayini', 'place-delhi'],
  },

  // =========================================================================
  // NORTHEAST INDIA ADDITIONAL 5 DYNASTIES (KOCH, CHUTIA, KACHARI, MANIPUR, TRIPURA)
  // =========================================================================
  {
    id: 'ch-koch-01',
    dynastyId: 'koch',
    periodId: 'early-modern',
    regionIds: ['northeast', 'east'],
    chapterNumber: 1,
    title: 'Naranarayan, Chilarai & the Kamata Cultural Renaissance',
    subtitle: 'Narayani silver coinage, Kamakhya’s 1565 reconstruction, and royal patronage of Srimanta Sankardev',
    chronologySpan: '1515 CE – 1773 CE (Princely state until 1949)',
    readingMinutes: 15,
    status: 'Published',
    author: 'Editorial Board — Northeast India Desk',
    lastReviewed: '2026-11-27',
    introduction:
      'Rising from the political vacuum left by Bengal Sultan Alauddin Husain Shah’s overthrow of the Khen dynasty of Kamata (1498 CE), Biswa Singha unified Koch, Mech, and Bodo-Kachari chieftaincies in 1515 CE to establish the Koch Kingdom. Under his sons Maharaja Naranarayan (1540–1587 CE) and military genius Chilarai (Sukladhwaj), Kamata–Cooch Behar became both the dominant military power of sixteenth-century Northeast India and a luminous sanctuary of Assamese and Sanskrit learning.',
    sections: [
      {
        id: 'sec-koch-zenith',
        heading: 'Chilarai’s Campaigns, Narayani Coinage & the 1581 Partition',
        paragraphs: [
          'Combining swift riverine logistics with disciplined infantry and hill archery, Commander-in-Chief Sukladhwaj—immortalized as Chilarai ("Kite King") for the lightning speed of his maneuvers—extended Koch suzerainty across almost the entire Northeast: defeating the Ahom army and briefly occupying Garhgaon (1562–1563 CE), and receiving tribute from Cachar, Manipur, Jaintia, Tripura, Khyrim, and Dimarua. To integrate this vast commercial sphere, Naranarayan introduced the high-silver Narayani rupee, whose exceptional metallic reliability made it the preferred regional currency across Assam, northern Bengal, and Bhutan for over two centuries.',
          'Following Chilarai’s death during a campaign against Bengal, Naranarayan took a compassionate yet geopolitically fateful step in 1581 CE: he partitioned the realm along the Sankosh River, retaining western Koch Bihar for himself and granting eastern Koch Hajo (Lower Assam) to Chilarai’s son Raghudev Narayan. Subsequent rivalry between the two cousin houses opened the door for Mughal intervention in Lower Assam in the early seventeenth century.',
        ],
        citationIds: ['cit-darrang-koch', 'cit-gait-suhungmung'],
      },
      {
        id: 'sec-koch-renaissance',
        heading: 'Kamakhya Temple (1565) & the Court of Srimanta Sankardev',
        paragraphs: [
          'The Koch court under Naranarayan and Chilarai exemplifies pluralistic royal patronage. After the ancient Shakta shrine of Kamakhya atop Nilachal Hill suffered severe damage during sixteenth-century conflicts, Naranarayan and Chilarai financed its complete brick-and-stone reconstruction in 1565 CE—memorialized by a surviving Sanskrit stone inscription inside the temple recording their names alongside sculpted devotee portraits.',
          'Simultaneously, Naranarayan offered lifelong royal protection and scholarly patronage to Srimanta Sankardev (1449–1568 CE), the great Assamese Neo-Vaishnavite saint-reformer, poet, and dramatist, at Patbausi and Cooch Behar. At Naranarayan’s court, a vibrant galaxy of scholars—including Ram Saraswati (Assamese Mahabharata), Ananta Kandali, Purushottam Vidyavagish (Sanskrit grammar Prayogaratnamala), and Bakul Kayastha (the Assamese mathematical treatise Kitabat Manjari)—forged one of eastern India’s greatest vernacular literary renaissances.',
        ],
        citationIds: ['cit-darrang-koch', 'cit-barpujari-northeast'],
      },
    ],
    keyPersonalities: [
      { name: 'Biswa Singha', role: 'Founder of the Koch Kingdom (1515–1540 CE)' },
      { name: 'Maharaja Naranarayan', role: 'Scholar-king; introducer of Narayani coinage and patron of Sankardev' },
      { name: 'Chilarai (Sukladhwaj)', role: 'Brilliant military strategist and brother of Naranarayan' },
      { name: 'Srimanta Sankardev', role: 'Neo-Vaishnavite reformer and dramatist sheltered at the Koch court' },
    ],
    keyDates: [
      { date: '1515 CE', event: 'Biswa Singha establishes the Koch Kingdom in Kamata' },
      { date: '1562–1563 CE', event: 'Chilarai’s forces occupy the Ahom capital Garhgaon; Treaty of Majuli' },
      { date: '1565 CE', event: 'Reconstruction of Kamakhya Temple inscribed by Naranarayan and Chilarai' },
      { date: '1581 CE', event: 'Partition of the realm into Koch Bihar (west) and Koch Hajo (east)' },
      { date: '1773 CE & 1949 CE', event: 'Anglo-Cooch Behar Treaty (1773); democratic accession to India (1949)' },
    ],
    historicalEvidence: [
      { statement: '1565 CE Kamakhya Temple stone inscription directly attests Naranarayan and Chilarai’s reconstruction of the shrine.', epistemicStatus: 'Established Evidence', sourceId: 'src-darrang-vamsavali' },
      { statement: 'Dated Narayani silver rupees (from Shaka 1477 / 1555 CE) verify Koch fiscal sovereignty and Bhutan–Assam trade circulation.', epistemicStatus: 'Established Evidence', sourceId: 'src-barpujari-assam' },
    ],
    historicalDebates: [
      {
        topic: 'Identity of the Destroyer of Pre-1565 Kamakhya',
        perspectives: 'Popular folklore blames Bengal general Kalapahar (c. 1568 CE) for demolishing Kamakhya, yet the surviving temple inscription proves Naranarayan’s reconstruction was already completed in 1565 CE—leading historians (E.A. Gait, Maheswar Neog) to attribute earlier damage to Hussein Shah’s 1498 raid or structural earthquake collapse.',
        epistemicStatus: 'Disputed Claim',
      },
    ],
    citationIds: ['cit-darrang-koch', 'cit-gait-suhungmung', 'cit-barpujari-northeast'],
    sourceIds: ['src-darrang-vamsavali', 'src-gait-assam', 'src-barpujari-assam'],
    relatedChapterIds: ['ch-ahom-01', 'ch-chutia-01'],
    mapPlaceIds: ['place-saraighat'],
  },
  {
    id: 'ch-chutia-01',
    dynastyId: 'chutia',
    periodId: 'medieval',
    regionIds: ['northeast'],
    chapterNumber: 1,
    title: 'Sadiya, Tamreswari & Early Upper Assam Statecraft',
    subtitle: 'Copper-plate charters, brick fortifications at Bhishmaknagar, early firearms, and 1524 integration',
    chronologySpan: 'c. 1187 CE – 1524 CE',
    readingMinutes: 14,
    status: 'Published',
    author: 'Editorial Board — Northeast India Desk',
    lastReviewed: '2026-11-27',
    introduction:
      'Long before Ahom hegemony united the entire Brahmaputra Valley, the sovereign Chutia Kingdom governed easternmost Upper Assam and the Arunachal foothills for over three centuries from Swarnagiri, Ratnapur, and Sadiya. Attested by surviving Sanskrit-Assamese copper plates, monumental brick fortresses, and Ahom Buranjis, the Chutias constructed a technologically advanced riverine state notable for copper-roofed temple engineering and some of the earliest documented gunpowder artillery in eastern India.',
    sections: [
      {
        id: 'sec-chutia-epigraphy-arch',
        heading: 'Copper-Plate Charters, Bhishmaknagar & the Tamreswari Shrine',
        paragraphs: [
          'Emerging after the twelfth-century dissolution of the Kamarupa Pala kingdom, early Chutia monarchs—traditionally traced to Birpal and consolidated historically by Ratnadhwajpal (Gaurinarayan, c. 1224–1250 CE)—extended authority across both banks of the upper Brahmaputra (modern Lakhimpur, Dhemaji, Tinsukia, Dibrugarh, and eastern Arunachal foothills). Unlike purely oral frontier polities, Chutia kings issued formal Sanskrit and early Assamese copper-plate land grants (such as the Dhenukhana, Ghilamara, and Sadiya plates of Satyanarayana, Lakshminarayana, and Dharmanarayana in the 14th–15th centuries) documenting structured revenue offices and Brahmana settlements.',
          'Archaeological remains confirm remarkable architectural ambition: the fortified brick ramparts and palace foundations at Bhishmaknagar (Roing, Arunachal Pradesh), the stone sculptural complex at Malinithan, and the celebrated Tamreswari (Copper) Temple near Sadiya—dedicated to Kechai Khati and originally roofed with sheets of beaten copper framed by carved sandstone elephants.',
        ],
        citationIds: ['cit-chutia-copperplates', 'cit-barpujari-northeast'],
      },
      {
        id: 'sec-chutia-gunpowder-integration',
        heading: 'Early Firearms, Queen Sati Sadhani & Synthesis into the Ahom State',
        paragraphs: [
          'As the expanding Ahom Kingdom pushed eastward under Swargadeo Suhungmung (1497–1539 CE), intense rivalry erupted over the fertile Dikhou–Subansiri–Sadiya frontier. Remarkably, Ahom chronicles record that during the climactic 1523–1524 campaigns, Chutia defenders deployed early matchlocks and bronze/iron cannons (hiloi and bortop)—acquired via eastern trade corridors prior to Babur’s 1526 use of artillery at Panipat—capturing several of which directly catalyzed subsequent Ahom firearms manufacturing.',
          'Following the fall of Sadiya and death of King Nitipal in 1524 CE, regional historical memory honors Queen Sati Sadhani for choosing honorable self-sacrifice atop Chandangiri Hill rather than submission. Recognizing the administrative sophistication of the annexed realm, Suhungmung created the high office of Sadiyakhowa Gohain and resettled skilled Chutia blacksmiths, gunsmiths, weavers, and officials across Upper Assam—making Chutia heritage a foundational strand of composite Assamese society.',
        ],
        citationIds: ['cit-chutia-copperplates', 'cit-gait-suhungmung'],
      },
    ],
    keyPersonalities: [
      { name: 'Ratnadhwajpal (Gaurinarayan)', role: 'Consolidated the Chutia capital at Sadiya in the 13th century' },
      { name: 'Dharmanarayana & Lakshminarayana', role: '14th–15th century monarchs attested in copper-plate land grants' },
      { name: 'Queen Sati Sadhani', role: 'Final Chutia queen revered for her 1524 stand at Sadiya' },
    ],
    keyDates: [
      { date: 'c. 1187–1224 CE', event: 'Establishment of Chutia sovereignty in Upper Assam' },
      { date: '1392–1442 CE', event: 'Dated Chutia copper-plate charters issued across Lakhimpur and Sadiya' },
      { date: '1523–1524 CE', event: 'Ahom–Chutia war; fall of Sadiya and creation of the Sadiyakhowa Gohain frontier' },
    ],
    historicalEvidence: [
      { statement: 'Surviving copper-plate grants (Dhenukhana, Sadiya, 1392–1442 CE) confirm formal Chutia royal administration and chronology.', epistemicStatus: 'Established Evidence', sourceId: 'src-chutia-plates' },
      { statement: 'Deodhai Asam Buranji documents capture of Chutia firearms (hiloi/bortop) during Suhungmung’s 1523–1524 campaign.', epistemicStatus: 'Established Evidence', sourceId: 'src-buranjis' },
    ],
    historicalDebates: [
      {
        topic: 'Chronological Alignment of Buranji King-Lists vs. Copper Plates',
        perspectives: 'Names of several Chutia monarchs attested in 14th–15th century copper plates (Satyanarayana, Lakshminarayana) differ from the vernacular titles recorded in later chronicles, prompting historians (Swarna Lata Baruah, H.K. Barpujari) to correlate regnal Sanskrit titles with indigenous Tai/Assamese chronicle names.',
        epistemicStatus: 'Uncertain Chronology',
      },
    ],
    citationIds: ['cit-chutia-copperplates', 'cit-barpujari-northeast', 'cit-gait-suhungmung'],
    sourceIds: ['src-chutia-plates', 'src-buranjis', 'src-barpujari-assam', 'src-gait-assam'],
    relatedChapterIds: ['ch-ahom-01', 'ch-kachari-01'],
    mapPlaceIds: ['place-charaideo'],
  },
  {
    id: 'ch-kachari-01',
    dynastyId: 'kachari',
    periodId: 'medieval',
    regionIds: ['northeast'],
    chapterNumber: 1,
    title: 'Dimapur Monoliths to Maibang: The Dimasa–Kachari Polity',
    subtitle: 'Megalithic urbanism on the Dhansiri, double-descent clan governance, and diplomatic Buranjis',
    chronologySpan: 'c. 13th Century CE – 1854 CE',
    readingMinutes: 14,
    status: 'Published',
    author: 'Editorial Board — Northeast India Desk',
    lastReviewed: '2026-11-27',
    introduction:
      'Among the oldest indigenous polities of Northeast India, the Dimasa–Kachari Kingdom (styled Heramba Rajya in later Sanskritized records) governed sweeping territories from the Dhansiri Valley across the North Cachar Hills into the Barak Valley plains. Its successive capitals—Dimapur, Maibang, and Khaspur—trace a remarkable history of megalithic urban craftsmanship, unique double-descent social organization, and pragmatic hill-plain diplomacy.',
    sections: [
      {
        id: 'sec-kachari-dimapur',
        heading: 'The Brick-and-Monolith Metropolis of Dimapur',
        paragraphs: [
          'Before the westward expansion of the Ahom state in the sixteenth century, the Dimasa–Kachari heartland centered on Dimapur along the Dhansiri River (in modern Nagaland). Enclosed on three sides by fortified brick walls pierced by a finely arched Mughal-precursor eastern gateway and flanked by artificial water tanks, Dimapur contains one of South Asia’s most striking archaeological ensembles: dozens of towering, intricately carved sandstone monoliths sculpted in cylindrical "chessman" and bifurcated V-shaped forms adorned with floral, geometric, elephant, and buffalo motifs.',
          'Scholars interpret these megaliths as ceremonial commemorative or fertility-ritual monuments unique to medieval Dimasa urban culture. Following intense military friction along the Dhansiri frontier, Ahom armies under Suhungmung sacked Dimapur in 1536 CE and killed King Detsung—prompting the Dimasa court to relocate its capital into the defensible mountain valley of Maibang (Dima Hasao).',
        ],
        citationIds: ['cit-barpujari-northeast', 'cit-gait-suhungmung'],
      },
      {
        id: 'sec-kachari-maibang-khaspur',
        heading: 'Maibang, Double-Descent Clan Governance & Khaspur Diplomacy',
        paragraphs: [
          'At Maibang (1536–1750 CE), Dimasa rulers forged a durable hill state combining indigenous social structures—most notably South Asia’s rare double-descent kinship system pairing 40 patriclans (Sengphong) and 42 matriclans (Julu)—with royal councils (Patras) and stone-carved Shakta shrines such as the monolithic Ranachandi Temple (1761 CE). The Assamese Kachari Buranji preserves extensive seventeenth- and eighteenth-century diplomatic correspondence among the Kachari, Ahom, and Jaintia courts, including Rudra Singha’s intervention during King Tamradhwaj Narayan’s reign.',
          'By the mid-eighteenth century, strategic and commercial gravity shifted southward to Khaspur in the fertile Barak Valley (Cachar plains), where kings like Krishna Chandra Narayan (1773–1813 CE) patronized Bengali, Sanskrit, and Dimasa traditions. Weakened by Burmese invasions (1824) and the assassination of Govinda Chandra Narayan (1830), plains Cachar was annexed by the British in 1832, while the northern hills retained brief autonomy under General Tularam Senapati until 1854.',
        ],
        citationIds: ['cit-buranji-sukaphaa', 'cit-barpujari-northeast'],
      },
    ],
    keyPersonalities: [
      { name: 'King Detsung', role: 'Last Dimasa ruler at Dimapur prior to the 1536 shift to Maibang' },
      { name: 'Tamradhwaj Narayan', role: 'Maibang monarch documented in the Kachari Buranji' },
      { name: 'Govinda Chandra Narayan', role: 'Final ruler of Khaspur (Cachar) before British annexation' },
      { name: 'Tularam Senapati', role: 'Autonomous Dimasa leader in North Cachar Hills until 1854' },
    ],
    keyDates: [
      { date: 'c. 13th–15th c. CE', event: 'Flourishing of brick fortifications and carved sandstone monoliths at Dimapur' },
      { date: '1536 CE', event: 'Ahom sack of Dimapur; Dimasa capital moves to mountain fortress of Maibang' },
      { date: '1706–1708 CE', event: 'Ahom–Kachari–Jaintia diplomatic crisis under Tamradhwaj and Rudra Singha' },
      { date: '1750 CE', event: 'Capital shifts to Khaspur in the Barak Valley' },
      { date: '1832 & 1854 CE', event: 'British annexation of Cachar plains (1832) and North Cachar Hills (1854)' },
    ],
    historicalEvidence: [
      { statement: 'Dimapur archaeological ruins preserve brick gateways and carved sandstone chessman/V-shaped monoliths.', epistemicStatus: 'Established Evidence', sourceId: 'src-barpujari-assam' },
      { statement: 'The Kachari Buranji preserves authentic diplomatic letters exchanged between Ahom, Kachari, and Jaintia rulers.', epistemicStatus: 'Established Evidence', sourceId: 'src-buranjis' },
    ],
    historicalDebates: [
      {
        topic: 'Ritual Function of the Dimapur Monoliths',
        perspectives: 'Archaeologists and ethnographers debate whether the V-shaped and chessman sandstone pillars functioned primarily as royal commemorative megaliths linked to buffalo-sacrifice feasts of merit (comparable to Naga/hill megalithic traditions) or as localized fertility-sovereignty emblems.',
        epistemicStatus: 'Scholarly Interpretation',
      },
    ],
    citationIds: ['cit-barpujari-northeast', 'cit-gait-suhungmung', 'cit-buranji-sukaphaa'],
    sourceIds: ['src-barpujari-assam', 'src-buranjis', 'src-gait-assam'],
    relatedChapterIds: ['ch-ahom-01', 'ch-chutia-01', 'ch-manipur-01'],
    mapPlaceIds: ['place-charaideo', 'place-garghaon'],
  },
  {
    id: 'ch-manipur-01',
    dynastyId: 'manipur',
    periodId: 'early-modern',
    regionIds: ['northeast'],
    chapterNumber: 1,
    title: 'Kangla, Cheitharol Kumbaba & Meitei Statecraft',
    subtitle: 'Loiyumba Shinyen constitutional edict, lallup civic-military service, and Ras Lila cultural heritage',
    chronologySpan: 'c. 1074 CE – 1891 CE (Merger with India 1949)',
    readingMinutes: 16,
    status: 'Published',
    author: 'Editorial Board — Northeast India Desk',
    lastReviewed: '2026-11-27',
    introduction:
      'Centered on the moated sacred capital of Kangla in the Imphal Valley, the Ningthouja dynasty of Manipur (Kangleipak) sustained one of South Asia’s most distinctive indigenous monarchies. Armed with a continuous royal court chronicle (the Cheitharol Kumbaba), an early administrative charter (the Loiyumba Shinyen), indigenous Meitei Mayek script, and extraordinary equestrian-martial traditions, Manipur bridged Northeast India and mainland Southeast Asia.',
    sections: [
      {
        id: 'sec-manipur-chronicle-lallup',
        heading: 'The Cheitharol Kumbaba, Loiyumba Shinyen & Lallup Administration',
        paragraphs: [
          'Alongside the Ahom Buranjis and Kashmiri Rajatarangini, Manipur’s Cheitharol Kumbaba ("Royal Chronicle of the Counting of Years", kept by court scribes in Meitei Mayek script) stands among South Asia’s most meticulous indigenous historical diaries. While its opening entries trace the Ningthouja royal house back to Nongda Lairen Pakhangba in 33 CE (treated by historians as traditional foundational chronology), its dated administrative, military, and diplomatic records become richly verifiable from the fifteenth century onward under King Kyamba (1467–1508 CE).',
          'Institutionally, Meitei statecraft drew on two enduring pillars: the Loiyumba Shinyen—an early constitutional decree attributed to King Loiyumba (c. 1074–1122 CE) codifying clan (salai) duties, weaving specializations, priestly offices, and regional governance—and the Lallup system, under which adult male citizens rendered ten days of rotational state military or public-works service out of every forty days in lieu of cash taxation. Simultaneously, Meitei women anchored urban commerce through the historic Ima Keithel (Mothers’ Market), enjoying notable civic agency.',
        ],
        citationIds: ['cit-cheitharol-manipur', 'cit-barpujari-northeast'],
      },
      {
        id: 'sec-manipur-18th-19th',
        heading: 'Garib Niwaz, Rajarshi Bhagyachandra & the 1891 Stand',
        paragraphs: [
          'During the eighteenth century, Manipur reached formidable military and artistic stature. Under Garib Niwaz (Pamheiba, 1709–1748 CE), swift Meitei pony cavalry armed with Arambai poisoned darts mounted deep expeditions across the Chindwin and Irrawaddy rivers into Ava (Burma), while the court adopted Gaudiya Vaishnavism alongside enduring indigenous Sanamahi rituals. His grandson Rajarshi Bhagyachandra (Ching-Thang Khomba, 1759–1798 CE) forged a historic diplomatic-matrimonial alliance with the Ahom court (sending Princess Kuranganayani to Rangpur) and choreographed the classical Manipuri Ras Lila dance tradition—now recognized among India’s premier classical dance forms—while Manipur’s Sagol Kangjei equestrian game gave birth to modern international polo.',
          'Devastated by the Burmese Konbaung occupation known as the Chahi Taret Khuntakpa ("Seven Years’ Devastation", 1819–1826 CE), Manipur was liberated by Maharaja Gambhir Singh’s indigenous Manipur Levy prior to the Treaty of Yandabo (1826). Sovereign autonomy persisted until a British colonial intervention sparked the heroic Anglo-Manipur War of 1891 (Battle of Khongjom), remembered for the leadership of Yuvaraj Tikendrajit, Thangal General, and Paona Brajabasi; Manipur subsequently merged into the Indian Union in October 1949.',
        ],
        citationIds: ['cit-cheitharol-manipur', 'cit-gait-suhungmung'],
      },
    ],
    keyPersonalities: [
      { name: 'King Loiyumba', role: 'Promulgated the Loiyumba Shinyen administrative charter (c. 11th–12th c.)' },
      { name: 'Garib Niwaz (Pamheiba)', role: '18th-century military monarch leading campaigns into Burma' },
      { name: 'Rajarshi Bhagyachandra', role: 'Creator of classical Manipuri Ras Lila and Ahom ally' },
      { name: 'Yuvaraj Tikendrajit & Paona Brajabasi', role: 'Leaders of Manipuri resistance in the 1891 Anglo-Manipur War' },
    ],
    keyDates: [
      { date: 'c. 1074–1122 CE', event: 'Reign of King Loiyumba and codification of Loiyumba Shinyen (traditional dating)' },
      { date: '1467–1508 CE', event: 'King Kyamba expands Kabaw Valley ties; Cheitharol Kumbaba daily chronology firms' },
      { date: '1709–1748 CE', event: 'Reign of Garib Niwaz; Meitei cavalry expeditions reach the Irrawaddy' },
      { date: '1819–1826 CE', event: 'Seven Years’ Devastation under Burmese occupation ended by Gambhir Singh’s Levy' },
      { date: '23 April 1891', event: 'Battle of Khongjom during the Anglo-Manipur War' },
    ],
    historicalEvidence: [
      { statement: 'The Cheitharol Kumbaba preserves centuries of dated court entries, treaties, and administrative decrees in Meitei script.', epistemicStatus: 'Established Evidence', sourceId: 'src-cheitharol-kumbaba' },
      { statement: 'British colonial dispatches and Assamese Buranjis independently corroborate 18th-century Ahom–Manipur diplomacy and the 1891 Khongjom engagement.', epistemicStatus: 'Established Evidence', sourceId: 'src-barpujari-assam' },
    ],
    historicalDebates: [
      {
        topic: 'Early First-Millennium Chronology of the Cheitharol Kumbaba',
        perspectives: 'While traditional chronology opens with Pakhangba in 33 CE, critical historians (Gangmumei Kamei, Saroj Nalini Parratt) distinguish pre-15th-century retrospective genealogy from the remarkably exact contemporary court annals recorded from King Kyamba onward.',
        epistemicStatus: 'Uncertain Chronology',
      },
    ],
    citationIds: ['cit-cheitharol-manipur', 'cit-barpujari-northeast', 'cit-gait-suhungmung'],
    sourceIds: ['src-cheitharol-kumbaba', 'src-barpujari-assam', 'src-gait-assam'],
    relatedChapterIds: ['ch-ahom-04', 'ch-kachari-01', 'ch-tripura-01'],
    mapPlaceIds: ['place-charaideo'],
  },
  {
    id: 'ch-tripura-01',
    dynastyId: 'tripura',
    periodId: 'early-modern',
    regionIds: ['northeast', 'east'],
    chapterNumber: 1,
    title: 'The Manikya Coinage, Rajmala & the Tripura Buranji',
    subtitle: 'Continuous dated silver numismatics, resistance to Bengal Sultans, and hill-plains bilingual governance',
    chronologySpan: 'c. 1464 CE – 1949 CE',
    readingMinutes: 14,
    status: 'Published',
    author: 'Editorial Board — Northeast India Desk',
    lastReviewed: '2026-11-27',
    introduction:
      'Linking the forested eastern hills of Twipra with the fertile deltaic plains of Comilla, Sylhet, and Chittagong, the Manikya dynasty of Tripura ruled continuously for five centuries until accession to the Indian Union in 1949. Unlike many regional dynasties whose chronology depends solely on literary chronicles, Manikya history rests on an extraordinary unbroken series of dated silver tankas/rupees paired with the Bengali verse Rajmala and the diplomatic Tripura Buranji.',
    sections: [
      {
        id: 'sec-tripura-numismatics',
        heading: 'Ratna Manikya I, Dhanya Manikya & Dated Silver Coinage',
        paragraphs: [
          'Although the royal chronicle Rajmala traces mythical Lunar-dynasty kings into remote antiquity, verifiable numismatic and epigraphic history begins decisively with Ratna Manikya I (whose dated silver coins begin in Shaka 1386 / 1464 CE). Striking finely engraved Bengali-Sanskrit silver coins bearing the royal lion emblem and Shaka dates—and uniquely naming both king and queen together on the reverse—the Manikyas left one of South Asia’s most precise numismatic chronologies.',
          'Under Dhanya Manikya (1490–1515 CE), the kingdom reached formidable military power. Utilizing hill-forest terrain and disciplined Tiprasa infantry, Dhanya Manikya repulsed four successive invasions by the mighty Bengal Sultan Alauddin Husain Shah, temporarily captured Chittagong, and constructed the celebrated Tripura Sundari Temple at Udaipur (Rangamati) in 1501 CE, confirmed by its surviving consecration inscription.',
        ],
        citationIds: ['cit-rajmala-tripura', 'cit-barpujari-northeast'],
      },
      {
        id: 'sec-tripura-diplomacy-modernity',
        heading: 'Hill-Plains Dual Governance, the 1724 Tripura Buranji & Tagore’s Patronage',
        paragraphs: [
          'Manikya statecraft bridged two ecological worlds: autonomous Kokborok-speaking Tiprasa hill communities governed through traditional headmen alongside Bengali-administered agrarian revenues in the plains estate of Chakla Roshnabad. In 1710–1715 CE, diplomatic envoys Ratna Kandali and Arjun Das traveled from the Ahom court of Swargadeo Rudra Singha to Udaipur to negotiate an anti-Mughal alliance with Ratna Manikya II—producing the remarkably detailed eyewitness prose chronicle Tripura Buranji (1724 CE).',
          'Following Mughal and later British colonial expansion over the plains estates, the rulers retained sovereign princely jurisdiction over "Hill Tippera" from Agartala. In the nineteenth century, Maharaja Bir Chandra Manikya (1862–1896 CE) abolished slavery and sati, pioneered Indian photography and classical music patronage, and became one of the earliest royal patrons of young Rabindranath Tagore—forging a deep literary link reflected in Tagore’s Rajarshi and Visarjan.',
        ],
        citationIds: ['cit-rajmala-tripura', 'cit-buranji-sukaphaa'],
      },
    ],
    keyPersonalities: [
      { name: 'Ratna Manikya I', role: 'Inaugurated dated Manikya silver coinage (1464 CE)' },
      { name: 'Dhanya Manikya', role: 'Defeated Bengal Sultan Husain Shah; built Tripura Sundari Temple (1501)' },
      { name: 'Bir Chandra Manikya', role: '19th-century reformer and early royal patron of Rabindranath Tagore' },
    ],
    keyDates: [
      { date: '1464 CE', event: 'Earliest dated silver coins struck by Ratna Manikya I (Shaka 1386)' },
      { date: '1501 CE', event: 'Consecration of Tripura Sundari Temple at Udaipur under Dhanya Manikya' },
      { date: '1724 CE', event: 'Completion of the Ahom diplomatic eyewitness chronicle Tripura Buranji' },
      { date: '15 October 1949', event: 'Tripura formally merges into the Indian Union' },
    ],
    historicalEvidence: [
      { statement: 'Continuous Shaka-dated Manikya silver coins (from 1464 CE) independently verify royal succession and queen consorts.', epistemicStatus: 'Established Evidence', sourceId: 'src-rajmala' },
      { statement: 'The 1724 Tripura Buranji by Ahom envoys provides first-hand documentation of Udaipur’s court ritual, festivals, and geography.', epistemicStatus: 'Established Evidence', sourceId: 'src-buranjis' },
    ],
    historicalDebates: [
      {
        topic: 'Historicity of Pre-15th-Century Kings in the Rajmala',
        perspectives: 'While the Rajmala lists over a hundred early monarchs preceding Ratna Manikya I, historians and numismatists (D.C. Sircar, Nicholas Rhodes) treat the pre-1464 list as largely mythic-genealogical synthesis, anchoring reliable history from the mid-15th century coin series.',
        epistemicStatus: 'Traditional Account',
      },
    ],
    citationIds: ['cit-rajmala-tripura', 'cit-barpujari-northeast', 'cit-buranji-sukaphaa'],
    sourceIds: ['src-rajmala', 'src-buranjis', 'src-barpujari-assam'],
    relatedChapterIds: ['ch-ahom-04', 'ch-manipur-01'],
    mapPlaceIds: ['place-saraighat'],
  },
];

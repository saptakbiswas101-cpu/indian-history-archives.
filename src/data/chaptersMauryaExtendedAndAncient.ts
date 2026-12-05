import type { Chapter } from '../types/archive';

export const CHAPTERS_MAURYA_EXTENDED_AND_ANCIENT: Chapter[] = [
  // =========================================================================
  // MAURYA EMPIRE — CHAPTERS 5 TO 8 (COMPLETING THE FULL 8-CHAPTER VOLUME)
  // =========================================================================
  {
    id: 'ch-maurya-05',
    dynastyId: 'maurya',
    periodId: 'ancient',
    regionIds: ['north', 'east'],
    chapterNumber: 5,
    title: 'Origins of the Maurya Dynasty: Sectarian Chronicles vs. Epigraphy',
    subtitle: 'Comparative textual criticism of Buddhist, Jain, Brahmanical, and Greco-Roman traditions',
    chronologySpan: 'c. 4th Century BCE – 8th Century CE (Textual Strata)',
    readingMinutes: 14,
    status: 'Published',
    author: 'Editorial Board — Ancient South Asia Desk',
    lastReviewed: '2026-11-27',
    introduction:
      'No aspect of early Mauryan history illustrates the methodological necessity of source criticism more clearly than the question of Chandragupta Maurya’s social and ancestral origins. Unlike later dynasties that carved elaborate royal genealogies into copper plates, neither Chandragupta nor Ashoka left a single surviving inscription naming a clan or varna ancestry. Instead, historians must triangulate later Buddhist, Jain, Brahmanical, and Greco-Roman accounts—each shaped by distinct religious and political agendas.',
    sections: [
      {
        id: 'sec-m5-buddhist-jain',
        heading: 'Shramana Traditions: The Moriya Kshatriyas and Mayuraposhakas',
        paragraphs: [
          'Early Pali Buddhist chronicles composed in Sri Lanka—notably the Dipavamsa and Mahavamsa (c. 4th–5th century CE), alongside the Mahaparinibbana Sutta’s mention of the Moriyas of Pipphalivana—present the Mauryas as an aristocratic Kshatriya clan related to the Shakyas of Kapilavastu. According to the Mahavamsa commentary (Vamsatthappakasini), after the Shakyas faced destruction by Vidudabha of Kosala, a branch fled to a Himalayan valley abounding in peacocks (mora) and founded Pipphalivana. This Kshatriya pedigree elevated Ashoka, Buddhism’s premier royal patron, to noble lineage.',
          'Jain textual tradition preserves a strikingly different memory. Hemachandra’s twelfth-century Parishishtaparvan (drawing on earlier Jain narratives) describes Chandragupta as the son of a daughter of the chief of a village of peacock-tamers (mayuraposhaka). Rather than claiming high aristocratic rank, the Jain account emphasizes humble rural origins overcome through austere mentorship under Chanakya and ultimate renunciation under Acharya Bhadrabahu.',
        ],
        pullQuote: {
          text: 'The silence of Ashoka’s own inscriptions regarding clan pedigree suggests that imperial legitimacy rested on universal Dhamma and sovereignty rather than hereditary varna boast.',
          attribution: 'Synthesized from Romila Thapar & Upinder Singh on Mauryan historiography',
        },
        citationIds: ['cit-mahavamsa-moriya', 'cit-upinder-maurya-origin'],
      },
      {
        id: 'sec-m5-brahmanical-greek',
        heading: 'Brahmanical Literature & Greco-Roman Testimony',
        paragraphs: [
          'Sanskrit literary and Puranic sources introduce a third interpretive lens. Vishakhadatta’s political drama Mudrarakshasa (dated between the 4th and 8th centuries CE) repeatedly addresses Chandragupta as Vrishala and Kulahina ("of low lineage"), while later medieval commentators such as Dhundiraja invented an etymology deriving "Maurya" from a supposed Nanda concubine named Mura. Modern Sanskritists observe that grammatically, the patronymic of Mura would be Maureya rather than Maurya, exposing the Mura story as a late folk-etymological gloss.',
          'Contemporary Greco-Roman fragments offer an independent external check. Writing from earlier Hellenistic accounts (likely Megasthenes and Cleitarchus), the Roman historian Justin remarks that Sandrokottos was "born in humble life" (humili genere natus) yet inspired by royal ambition after encountering Alexander in the northwest. Together, these converging clues imply that Chandragupta likely arose outside the orthodox Kshatriya royal houses of the Gangetic core—perhaps from a non-monarchical ganasangha or pastoral-borderland clan in the northwest or Terai—whose rapid ascent reshaped Indian norms of kingship.',
        ],
        citationIds: ['cit-megasthenes-sandrokottos', 'cit-upinder-maurya-origin'],
      },
    ],
    keyPersonalities: [
      { name: 'Chandragupta Maurya', role: 'Founder of the Maurya Empire', figureId: 'chandragupta-maurya' },
      { name: 'Chanakya (Kautilya)', role: 'Political strategist and mentor in textual traditions', figureId: 'chanakya' },
      { name: 'Vishakhadatta', role: 'Author of the classical Sanskrit drama Mudrarakshasa' },
      { name: 'Mahanama', role: 'Monk-chronicler credited with the Pali Mahavamsa' },
    ],
    keyDates: [
      { date: 'c. 326 BCE', event: 'Reported youthful meeting of Sandrokottos with Alexander in Punjab (Plutarch/Justin)' },
      { date: 'c. 322 BCE', event: 'Accession of Chandragupta Maurya at Pataliputra' },
      { date: 'c. 5th Century CE', event: 'Compilation of the Mahavamsa linking Mauryas to the Moriyas of Pipphalivana' },
      { date: '12th Century CE', event: 'Hemachandra’s Parishishtaparvan records the mayuraposhaka tradition' },
    ],
    historicalEvidence: [
      { statement: 'No surviving Mauryan inscription mentions Chandragupta’s caste, clan, or parentage.', epistemicStatus: 'Established Evidence', sourceId: 'src-ashokan-edicts' },
      { statement: 'Pali Buddhist chronicles identify the Mauryas with the Kshatriya Moriya clan of Pipphalivana.', epistemicStatus: 'Traditional Account', sourceId: 'src-mahavamsa' },
      { statement: 'Greco-Roman historian Justin describes Sandrokottos as rising from humble origins.', epistemicStatus: 'Established Evidence', sourceId: 'src-indica-megasthenes' },
    ],
    historicalDebates: [
      {
        topic: 'Kshatriya Ganasangha vs. Humble/Shudra Origin',
        perspectives: 'While Buddhist texts affirm Moriya Kshatriya lineage and Romila Thapar notes the plausibility of a northern ganasangha clan (similar to peacock-emblem tribes), Justin and Mudrarakshasa emphasize non-elite roots. Historians agree the divergence reflects each community’s ideological relationship with the dynasty.',
        epistemicStatus: 'Disputed Claim',
      },
    ],
    citationIds: ['cit-mahavamsa-moriya', 'cit-upinder-maurya-origin', 'cit-megasthenes-sandrokottos'],
    sourceIds: ['src-mahavamsa', 'src-upinder-singh', 'src-indica-megasthenes', 'src-thapar-ashoka'],
    relatedChapterIds: ['ch-maurya-01', 'ch-maurya-06'],
    mapPlaceIds: ['place-pataliputra', 'place-taxila'],
  },
  {
    id: 'ch-maurya-06',
    dynastyId: 'maurya',
    periodId: 'ancient',
    regionIds: ['north', 'northwest', 'deccan', 'south'],
    chapterNumber: 6,
    title: 'Bindusara’s Reign & Deccan Consolidation',
    subtitle: 'Southern expansion across the peninsula, Taxila governance, and Hellenistic correspondence',
    chronologySpan: 'c. 298 BCE – c. 272 BCE',
    readingMinutes: 13,
    status: 'Published',
    author: 'Editorial Board — Ancient South Asia Desk',
    lastReviewed: '2026-11-27',
    introduction:
      'Sandwiched between the legendary founder Chandragupta and the epigraphically luminous Ashoka, the twenty-six-year reign of Bindusara (c. 298–272 BCE) is frequently overlooked. Yet circumstantial epigraphic geography, Tibetan Buddhist histories, Sangam Tamil poems, and Greek diplomatic anecdotes confirm that Bindusara was the pivotal consolidator who held the subcontinental empire intact and likely extended Mauryan sovereignty deep into peninsular Karnataka and Andhra.',
    sections: [
      {
        id: 'sec-m6-deccan',
        heading: 'The Conqueror Between Two Seas: Deccan Expansion',
        paragraphs: [
          'Greco-Roman writers refer to Bindusara as Amitrochates (Greek transcription of the Sanskrit epithet Amitraghata, "Slayer of Foes", or Amitrakhada, "Devourer of Enemies"). Because Ashoka’s Major Rock Edict XIII explicitly mentions Kalinga as his sole major war of conquest, yet Ashokan edicts stand as far south as Maski, Brahmagiri, Siddapura, and Erragudi in Karnataka and Andhra Pradesh, historians deduce that the Deccan territories must already have been incorporated under Chandragupta or Bindusara.',
          'Sixteenth-century Tibetan monk-historian Taranatha (relying on older Indian Buddhist records) credits Bindusara and his senior counsellors with subduing sixteen states and conquering "the land between the two seas" (the Arabian Sea and Bay of Bengal). Early Tamil Sangam poet Mamulanar (Akananuru) similarly alludes to southern advances by the Moriyar ("Vamba Moriyar") marching through mountain passes with chariots—an independent literary echo of Mauryan frontier operations north of Tamilakam.',
        ],
        citationIds: ['cit-thapar-core-periphery', 'cit-upinder-maurya-origin'],
      },
      {
        id: 'sec-m6-diplomacy-taxila',
        heading: 'Taxila Unrest, Ajivika Patronage & Seleucid Diplomacy',
        paragraphs: [
          'The Sanskrit Buddhist text Divyavadana records rebellions at Taxila during Bindusara’s reign—explicitly noting that the citizens protested against oppressive local ministers (dushtamatyas) rather than the emperor himself. Bindusara dispatched his young son Ashoka (and later elder son Susima) to pacify the northwestern province, providing Ashoka with crucial administrative apprenticeship prior to his posting at Ujjayini.',
          'On the international stage, Bindusara preserved warm diplomatic parity with the Seleucid Empire. Strabo records that Antiochus I Soter dispatched Deimachus as ambassador to Bindusara’s court at Pataliputra (succeeding Megasthenes). In a celebrated passage preserved by Athenaeus (quoting Hegesander), Bindusara wrote to Antiochus I requesting sweet wine, dried figs, and a Greek sophist to purchase—to which Antiochus wittily replied that he gladly sent figs and wine, but Greek law forbade the sale of philosophers. At court, Bindusara patronized the determinist Ajivika order, foreshadowing Mauryan multi-sectarian support.',
        ],
        citationIds: ['cit-megasthenes-sandrokottos', 'cit-thapar-core-periphery'],
      },
    ],
    keyPersonalities: [
      { name: 'Bindusara (Amitraghata)', role: 'Second Mauryan Emperor (c. 298–272 BCE)' },
      { name: 'Ashoka', role: 'Viceroy at Taxila and Ujjayini under Bindusara', figureId: 'ashoka' },
      { name: 'Deimachus', role: 'Seleucid Greek ambassador to Pataliputra' },
      { name: 'Antiochus I Soter', role: 'Seleucid monarch corresponding with Bindusara' },
    ],
    keyDates: [
      { date: 'c. 298 BCE', event: 'Bindusara succeeds Chandragupta Maurya on the throne of Pataliputra' },
      { date: 'c. 281–272 BCE', event: 'Diplomatic exchange with Antiochus I Soter and embassy of Deimachus' },
      { date: 'c. 272 BCE', event: 'Death of Bindusara followed by a four-year succession interregnum prior to Ashoka’s formal consecration (c. 268 BCE)' },
    ],
    historicalEvidence: [
      { statement: 'Strabo and Athenaeus attest Deimachus’s embassy and Bindusara’s diplomatic correspondence with Antiochus I.', epistemicStatus: 'Established Evidence', sourceId: 'src-indica-megasthenes' },
      { statement: 'Presence of Ashokan Minor Rock Edicts in Karnataka/Andhra without mention of a southern Ashokan war implies pre-Ashokan Deccan incorporation.', epistemicStatus: 'Scholarly Interpretation', sourceId: 'src-thapar-ashoka' },
    ],
    historicalDebates: [
      {
        topic: 'Whether Chandragupta or Bindusara Conquered Karnataka',
        perspectives: 'Jain tradition places Chandragupta at Shravanabelagola in Karnataka at life’s end, suggesting early southern links, whereas Taranatha attributes trans-peninsular expansion to Bindusara. Most historians view Deccan incorporation as a gradual two-reign process.',
        epistemicStatus: 'Scholarly Interpretation',
      },
    ],
    citationIds: ['cit-thapar-core-periphery', 'cit-megasthenes-sandrokottos', 'cit-upinder-maurya-origin'],
    sourceIds: ['src-thapar-ashoka', 'src-indica-megasthenes', 'src-upinder-singh'],
    relatedChapterIds: ['ch-maurya-02', 'ch-maurya-03', 'ch-maurya-07'],
    mapPlaceIds: ['place-pataliputra', 'place-taxila', 'place-ujjayini'],
  },
  {
    id: 'ch-maurya-07',
    dynastyId: 'maurya',
    periodId: 'ancient',
    regionIds: ['northwest', 'north', 'south'],
    chapterNumber: 7,
    title: 'Foreign Relations & the Five Hellenistic Kings',
    subtitle: 'Chronological synchronism, Kandahar Greek-Aramaic edicts, and Indian Ocean diplomacy',
    chronologySpan: 'c. 305 BCE – c. 232 BCE',
    readingMinutes: 14,
    status: 'Published',
    author: 'Editorial Board — Ancient South Asia Desk',
    lastReviewed: '2026-11-27',
    introduction:
      'Far from being an inward-looking continental empire, the Mauryan state operated at the center of an interconnected Afro-Eurasian diplomatic system spanning the Mediterranean, West Asia, Central Asia, and Sri Lanka. Ashoka’s Major Rock Edict XIII—naming five reigning Hellenistic monarchs—not only demonstrates active long-distance diplomacy, it serves as the foundational chronological "sheet-anchor" calibrating ancient Indian dates to Mediterranean history.',
    sections: [
      {
        id: 'sec-m7-hellenistic-kings',
        heading: 'The Five Yona Kings of Rock Edict XIII',
        paragraphs: [
          'In Major Rock Edict XIII (engraved around his 13th regnal year, c. 256–255 BCE), Ashoka declares that his "conquest by Dhamma" (Dhamma-vijaya) had been achieved not only across imperial territories and southern border neighbors (Cholas, Pandyas, Satyaputras, Keralaputras, and Tamraparni/Sri Lanka), but also "as far as six hundred yojanas away, where the Yona king Antiyoka rules, and beyond Antiyoka where four kings named Turamaya, Antekina, Maka, and Alikasudara rule."',
          'Epigraphists unanimously identify these five Hellenistic rulers as: (1) Antiochus II Theos of the Seleucid Empire (r. 261–246 BCE); (2) Ptolemy II Philadelphus of Ptolemaic Egypt (r. 283–246 BCE); (3) Antigonus II Gonatas of Macedon (r. 277–239 BCE); (4) Magas of Cyrene (r. c. 276–250 BCE); and (5) Alexander of Epirus (r. 272–255 BCE) or Alexander of Corinth (r. 252–244 BCE). Because all five monarchs were simultaneously alive between c. 261 and 255 BCE, this single inscription locks Ashoka’s accession tightly to c. 268 BCE.',
        ],
        pullQuote: {
          text: 'Everywhere in the dominions of King Priyadarsi, and likewise among the borderers… and even where the Yona king Antiyoka rules, two kinds of medical treatment have been established: medical treatment for humans and medical treatment for animals.',
          attribution: 'Ashoka, Major Rock Edict II (c. 257 BCE)',
        },
        citationIds: ['cit-ashoka-re13', 'cit-thapar-dhamma'],
      },
      {
        id: 'sec-m7-kandahar-srilanka',
        heading: 'Bilingual Kandahar Epigraphy & Sri Lankan Missions',
        paragraphs: [
          'The discovery in 1958 of the Kandahar Bilingual Rock Inscription (Shar-i-Kuna, Afghanistan)—written in fluent classical Greek and Imperial Aramaic—confirmed that Mauryan chanceries translated Ashokan concepts directly into Hellenistic philosophical vocabulary. Dhamma was rendered as Eusebeia ("piety/righteous conduct"), demonstrating intimate cultural fluency along the northwestern frontier where Greek-speaking Yonas and Iranian Kambojas resided under Mauryan governance.',
          'Southward across the Palk Strait, Sri Lankan chronicles (Dipavamsa and Mahavamsa) document close diplomatic ties between Ashoka and King Devanampiya Tissa of Anuradhapura—who even adopted Ashoka’s royal honorific Devanampiya. Envoys carried gifts, a sapling of the sacred Bodhi tree, and Buddhist monastic missions led by Mahinda and Sanghamitta, permanently linking the historical trajectories of South Asia and the Indian Ocean world.',
        ],
        citationIds: ['cit-ashoka-re13', 'cit-mahavamsa-moriya'],
      },
    ],
    keyPersonalities: [
      { name: 'Ashoka', role: 'Architect of Dhamma diplomacy across Eurasia', figureId: 'ashoka' },
      { name: 'Antiochus II Theos', role: 'Seleucid monarch named as Antiyoka in RE II & XIII' },
      { name: 'Ptolemy II Philadelphus', role: 'Egyptian ruler (Turamaya) who sent envoy Dionysius to India' },
      { name: 'Devanampiya Tissa', role: 'King of Anuradhapura (Sri Lanka) receiving Mauryan missions' },
    ],
    keyDates: [
      { date: 'c. 303 BCE', event: 'Seleucid–Mauryan Treaty establishes diplomatic embassies' },
      { date: 'c. 258–255 BCE', event: 'Major Rock Edicts II and XIII record missions to five Hellenistic kingdoms' },
      { date: 'c. 250 BCE', event: 'Kandahar Greek–Aramaic bilingual edict engraved in Arachosia' },
      { date: 'c. 247 BCE', event: 'Traditional date of Mahinda’s diplomatic-religious mission to Sri Lanka' },
    ],
    historicalEvidence: [
      { statement: 'Major Rock Edict XIII names five contemporary Hellenistic monarchs (Antiyoka, Turamaya, Antekina, Maka, Alikasudara).', epistemicStatus: 'Established Evidence', sourceId: 'src-ashokan-edicts' },
      { statement: 'Kandahar Bilingual Inscription translates Prakrit Dhamma into Greek Eusebeia and Aramaic Qsyt.', epistemicStatus: 'Established Evidence', sourceId: 'src-ashokan-edicts' },
    ],
    historicalDebates: [
      {
        topic: 'Impact of Ashokan Missions in the Mediterranean',
        perspectives: 'While no surviving Hellenistic court text explicitly mentions Ashoka’s envoys, scholars note that diplomatic travel was routine (Pliny confirms Ptolemy II’s envoy Dionysius visited India) and that Ashoka’s Rock Edicts reflect genuine imperial outreach rather than mere rhetoric.',
        epistemicStatus: 'Scholarly Interpretation',
      },
    ],
    citationIds: ['cit-ashoka-re13', 'cit-thapar-dhamma', 'cit-mahavamsa-moriya'],
    sourceIds: ['src-ashokan-edicts', 'src-thapar-ashoka', 'src-mahavamsa', 'src-indica-megasthenes'],
    relatedChapterIds: ['ch-maurya-03', 'ch-maurya-06', 'ch-maurya-08'],
    mapPlaceIds: ['place-taxila', 'place-pataliputra'],
  },
  {
    id: 'ch-maurya-08',
    dynastyId: 'maurya',
    periodId: 'ancient',
    regionIds: ['north', 'east', 'deccan', 'west'],
    chapterNumber: 8,
    title: 'Forest Peoples (Atavikas), Guilds & Urban Daily Life',
    subtitle: 'Social history beyond the Pataliputra palace: shrenis, agrarian towns, and frontier communities',
    chronologySpan: 'c. 322 BCE – c. 185 BCE',
    readingMinutes: 14,
    status: 'Published',
    author: 'Editorial Board — Ancient South Asia Desk',
    lastReviewed: '2026-11-27',
    introduction:
      'Imperial history often risks collapsing an entire subcontinent into royal courts and battlefields. Yet archaeological excavations of Northern Black Polished Ware (NBPW) cities, punch-marked silver coin hoards, Kautilya’s normative regulations, and Ashoka’s stern yet conciliatory warnings to forest communities reveal a remarkably pluralistic Mauryan society composed of urbanized merchant guilds, specialized artisans, village cultivators, pastoralists, and autonomous forest societies.',
    sections: [
      {
        id: 'sec-m8-atavikas',
        heading: 'The State and the Forest: Atavikas in Imperial Geopolitics',
        paragraphs: [
          'Large stretches of central India, Jharkhand, Odisha, and the Vindhya–Satpura hills remained densely forested during the Mauryan period. These forests were not marginal wastelands; they supplied the empire with two indispensable strategic commodities: timber for architecture and war-elephants (hasti-vana) for the military, alongside iron ore, honey, hides, and medicinal herbs.',
          'In Major Rock Edict XIII, Ashoka directly addresses the forest peoples (atavikas), reminding them that despite his remorse over Kalinga, the emperor still possessed coercive power (prabhava) and urged them to remain peaceful so they would not be killed. Simultaneously, the Arthashastra advises monarchs to employ forest tribes as scouts, border guards, and guides rather than attempting costly total military occupation—underscoring the negotiated, mosaic nature of ancient Indian sovereignty.',
        ],
        citationIds: ['cit-ashoka-re13', 'cit-arthashastra-core'],
      },
      {
        id: 'sec-m8-guilds-urban',
        heading: 'Artisan Guilds (Shrenis), Material Culture & Women in Public Economy',
        paragraphs: [
          'Urban life in NBPW strata across Pataliputra, Kaushambi, Vaishali, Taxila (Bhir Mound), and Ujjayini shows brick-lined ring wells, baked-brick drains, iron agricultural implements, glass beads, and terracotta figurines. Commercial production was organized through hereditary guilds (shrenis) of weavers, metalworkers, potters, ivory carvers, and caravan merchants (sarthavahas) governed by elders (jetthakas) and regulated by state market superintendents (panyadhyaksha).',
          'The Arthashastra and classical accounts highlight substantial female economic participation: state textile workshops (sutrashala) employed widows, retired royal attendants, and impoverished women under strict wage-protection and anti-harassment statutes, while Megasthenes recorded armed female palace guards accompanying the emperor on royal hunts and processions.',
        ],
        citationIds: ['cit-arthashastra-core', 'cit-upinder-maurya-art', 'cit-megasthenes-sandrokottos'],
      },
    ],
    keyPersonalities: [
      { name: 'Ashoka', role: 'Addressed forest communities and welfare infrastructure in stone edicts', figureId: 'ashoka' },
      { name: 'Kautilya', role: 'Author of normative urban, guild, and forest regulations in the Arthashastra', figureId: 'chanakya' },
      { name: 'Megasthenes', role: 'Described urban municipal committees and seven functional social groups' },
    ],
    keyDates: [
      { date: 'c. 300 BCE', event: 'Peak horizon of Northern Black Polished Ware (NBPW) urbanism across Gangetic cities' },
      { date: 'c. 257–242 BCE', event: 'Ashokan edicts document road-side banyan shade trees, wells, rest houses, and atavika policy' },
    ],
    historicalEvidence: [
      { statement: 'Major Rock Edict XIII explicitly addresses forest communities (atavikas) with a dual message of conciliation and imperial deterrence.', epistemicStatus: 'Established Evidence', sourceId: 'src-ashokan-edicts' },
      { statement: 'Archaeological NBPW levels at Kumrahar, Bhir Mound (Taxila), and Kaushambi confirm ring-wells, terracotta crafts, and silver punch-marked coinage.', epistemicStatus: 'Established Evidence', sourceId: 'src-upinder-singh' },
    ],
    historicalDebates: [
      {
        topic: 'Extent of State Control Over Guilds and Economy',
        perspectives: 'Earlier historians envisioned a totalitarian "statist" economy based on literal readings of the Arthashastra; contemporary scholarship (Thapar, Olivelle, Upinder Singh) shows that outside Magadha’s crown core, private shrenis and rural communities exercised wide autonomy.',
        epistemicStatus: 'Scholarly Interpretation',
      },
    ],
    citationIds: ['cit-ashoka-re13', 'cit-arthashastra-core', 'cit-upinder-maurya-art', 'cit-megasthenes-sandrokottos'],
    sourceIds: ['src-ashokan-edicts', 'src-arthashastra', 'src-upinder-singh', 'src-indica-megasthenes'],
    relatedChapterIds: ['ch-maurya-02', 'ch-maurya-04'],
    mapPlaceIds: ['place-pataliputra', 'place-taxila', 'place-tosali'],
  },

  // =========================================================================
  // ANCIENT INDIA ADDITIONAL DYNASTIES (NANDA, SHUNGA, SATAVAHANA, KUSHANA)
  // =========================================================================
  {
    id: 'ch-nanda-01',
    dynastyId: 'nanda',
    periodId: 'ancient',
    regionIds: ['north', 'east'],
    chapterNumber: 1,
    title: 'Magadhan Centralization under Mahapadma and Dhana Nanda',
    subtitle: 'First trans-regional fiscal-military state, Kalinga canals, and the Beas frontier deterrence',
    chronologySpan: 'c. 345 BCE – c. 322 BCE',
    readingMinutes: 14,
    status: 'Published',
    author: 'Editorial Board — Ancient South Asia Desk',
    lastReviewed: '2026-11-27',
    introduction:
      'Before Chandragupta Maurya unified the subcontinent, the Nanda dynasty of Magadha (c. 345–322 BCE) broke the mold of archaic Kshatriya lineage kingdoms and forged northern India’s first centralized fiscal-military empire. Though preserved largely through hostile later chronicles, epigraphic corroboration from Kalinga and eyewitness Greco-Roman intelligence from Alexander’s 326 BCE campaign confirm the extraordinary scale of Nanda state power.',
    sections: [
      {
        id: 'sec-nanda-centralization',
        heading: 'Mahapadma Nanda: Ekarat and the Subjugation of the Mahajanapadas',
        paragraphs: [
          'Displacing the Shaishunaga dynasty in Magadha, Mahapadma Nanda (called Ugrasena in Pali Buddhist texts) systematically extinguished rival northern monarchies—including the Ikshvakus of Kosala, Panchalas, Kashis, Kurus, Haihayas, Shurasenas, and Ashmakas—earning the Puranic epithets Ekarat ("sole sovereign") and Sarvakshatrantaka ("uprooter of all Kshatriyas"). Both Puranic and Greco-Roman accounts concur that the founder rose from non-royal/Shudra social roots, marking a decisive social shift in Indian kingship.',
          'Crucial epigraphic confirmation of Nanda reach comes from King Kharavela’s first-century BCE Hathigumpha Inscription at Udayagiri (Odisha), which explicitly recalls that a "Nanda-raja" had excavated an irrigation canal in Kalinga three centuries earlier and carried away a sacred Jina image from Kalinga to Magadha—proving both Nanda administrative engineering and Jain cultural presence in the eastern state.',
        ],
        citationIds: ['cit-hathigumpha-nanda', 'cit-upinder-maurya-origin'],
      },
      {
        id: 'sec-nanda-army-fall',
        heading: 'The Beas Deterrence, Fiscal Innovation & Overthrow',
        paragraphs: [
          'When Alexander of Macedon reached the Hyphasis (Beas) River in 326 BCE, Greek historians Diodorus Siculus, Quintus Curtius Rufus, and Plutarch report that Macedonian scouts learned of King Agrammes/Xandrames (identified with Dhana Nanda) commanding the combined forces of the Prasii (Prachya/Magadha) and Gangaridai (lower Bengal): 200,000 infantry, 20,000 cavalry, 2,000 four-horse chariots, and 3,000–4,000 war elephants. Exhausted by monsoon rains and daunted by the prospect of facing this vast standing army, Alexander’s veterans mutinied and forced a westward retreat.',
          'Maintaining such a permanent salaried army required unprecedented resource extraction. Later Indian folklore (such as the Kathasaritsagara) and Tamil Sangam poet Mamulanar remembered the proverbial wealth of the Nandas hidden beneath the Ganges at Pataliputra. Yet heavy taxation and aristocratic alienation undermined Dhana Nanda’s legitimacy, creating the political opening exploited by Chandragupta Maurya and Chanakya around 322 BCE.',
        ],
        citationIds: ['cit-megasthenes-sandrokottos', 'cit-hathigumpha-nanda'],
      },
    ],
    keyPersonalities: [
      { name: 'Mahapadma Nanda', role: 'Founder of the Nanda Empire; styled Ekarat' },
      { name: 'Dhana Nanda', role: 'Last Nanda emperor (Agrammes/Xandrames of Greek sources)' },
      { name: 'Chandragupta Maurya', role: 'Overthrew the Nanda dynasty c. 322 BCE', figureId: 'chandragupta-maurya' },
    ],
    keyDates: [
      { date: 'c. 345 BCE', event: 'Mahapadma Nanda establishes Nanda hegemony in Magadha' },
      { date: 'c. 326 BCE', event: 'Reports of Nanda–Gangaridai army contribute to Alexander’s halt at the Beas River' },
      { date: 'c. 322 BCE', event: 'Overthrow of Dhana Nanda by Chandragupta Maurya' },
    ],
    historicalEvidence: [
      { statement: 'Kharavela’s Hathigumpha Inscription independently attests Nanda rule, canal construction, and Jina image removal in Kalinga.', epistemicStatus: 'Established Evidence', sourceId: 'src-hathigumpha' },
      { statement: 'Greco-Roman authors report a massive standing army of the Prasii and Gangaridai east of the Beas in 326 BCE.', epistemicStatus: 'Established Evidence', sourceId: 'src-indica-megasthenes' },
    ],
    historicalDebates: [
      {
        topic: 'Duration of Nanda Rule',
        perspectives: 'Puranic lists assign 100 years (or 40 years) to the Nandas, while Sri Lankan Buddhist chronicles (Mahavamsa) assign 22 years across nine brothers. Modern historians generally favor the shorter c. 22–25 year span (c. 345–322 BCE) to align with Alexander’s chronology.',
        epistemicStatus: 'Uncertain Chronology',
      },
    ],
    citationIds: ['cit-hathigumpha-nanda', 'cit-megasthenes-sandrokottos', 'cit-upinder-maurya-origin'],
    sourceIds: ['src-hathigumpha', 'src-upinder-singh', 'src-indica-megasthenes', 'src-mahavamsa'],
    relatedChapterIds: ['ch-maurya-01'],
    mapPlaceIds: ['place-pataliputra', 'place-tosali'],
  },
  {
    id: 'ch-shunga-01',
    dynastyId: 'shunga',
    periodId: 'ancient',
    regionIds: ['north', 'east'],
    chapterNumber: 1,
    title: 'Vidisha, Bharhut & Indo-Greek Diplomacy under the Shungas',
    subtitle: 'Post-Mauryan epigraphy, Patanjali’s linguistic synthesis, and the Heliodorus Garuda Pillar',
    chronologySpan: 'c. 185 BCE – c. 73 BCE',
    readingMinutes: 15,
    status: 'Published',
    author: 'Editorial Board — Ancient South Asia Desk',
    lastReviewed: '2026-11-27',
    introduction:
      'Following the assassination of the last Mauryan emperor Brihadratha around 185 BCE by his commander-in-chief Pushyamitra Shunga, northern and central India entered a multipolar post-Mauryan age. Far from being a mere era of fragmentation, the Shunga century witnessed intense intellectual vitality—spanning Patanjali’s grammatical masterpiece, monumental narrative Buddhist sculpture at Bharhut and Sanchi, and remarkable religious-diplomatic exchange with Indo-Greek kingdoms.',
    sections: [
      {
        id: 'sec-shunga-polity',
        heading: 'Pushyamitra, Ayodhya Epigraphy & Northwestern Campaigns',
        paragraphs: [
          'The first-century BCE Ayodhya Stone Inscription of Dhanadeva directly confirms Pushyamitra Shunga’s historical title Senapati ("Commander-in-Chief") and records that he performed two Vedic Ashvamedha (horse) sacrifices—corroborated by Patanjali’s contemporaneous grammatical example in the Mahabhashya ("Iha Pushyamitram yajayamah" — "Here we sacrifice for Pushyamitra"). Rather than replicating centralized Mauryan governance, the Shungas presided over a looser network of royal capitals at Pataliputra and Vidisha (Malwa), with semi-autonomous regional rulers in Ayodhya, Kaushambi, and Mathura.',
          'Militarily, the Shungas confronted simultaneous challenges from northwestern Indo-Greek (Yavana) incursions—referenced in Patanjali’s remark that "the Yavana besieged Saketa and Madhyamika" and in Kalidasa’s later play Malavikagnimitram (recounting Prince Vasumitra’s defense of the sacrificial horse on the Sindhu River)—as well as southern Vidarbha conflicts and Kalinga’s resurgence under Kharavela.',
        ],
        citationIds: ['cit-heliodorus-vidisha', 'cit-upinder-maurya-art'],
      },
      {
        id: 'sec-shunga-heliodorus-art',
        heading: 'The Heliodorus Pillar & the Buddhist Art of Bharhut and Sanchi',
        paragraphs: [
          'Around 113 BCE at Besnagar (ancient Vidisha), an extraordinary Brahmi inscription was engraved on a monolithic Garuda Pillar erected by Heliodorus, son of Dion, a Greek citizen of Taxila serving as ambassador from Indo-Greek King Antialcidas to the Shunga court of King Kashiputra Bhagabhadra. Identifying himself explicitly as a Bhagavata (devotee of Vasudeva-Krishna), Heliodorus’s pillar offers irrefutable epigraphic proof of early Vaishnava Bhagavatism and deep Indo-Greek cultural integration.',
          'Equally significant is the material evidence of Shunga-era Buddhist art. Although later Buddhist texts such as the Ashokavadana portray Pushyamitra as a fierce persecutor of Buddhist monasteries, archaeological reality presents a far more complex picture: the great stone stupa railings (vedikas), narrative Jataka medallions, and donor inscriptions at Bharhut and the stone enlargement and carved gateways of Sanchi Stupa flourished precisely during the Shunga period, funded predominantly by merchant guilds, ivory carvers of Vidisha, monks, and laywomen.',
        ],
        pullQuote: {
          text: 'This Garuda-standard of Vasudeva, the God of gods, was erected here by the Bhagavata Heliodorus, the son of Dion, a man of Taxila, who came as ambassador from the Great King Antialcidas to King Kashiputra Bhagabhadra, the Savior.',
          attribution: 'Besnagar Garuda Pillar Inscription of Heliodorus (c. 113 BCE, Vidisha)',
        },
        citationIds: ['cit-heliodorus-vidisha', 'cit-upinder-maurya-art'],
      },
    ],
    keyPersonalities: [
      { name: 'Pushyamitra Shunga', role: 'Founder of the Shunga Dynasty (c. 185–149 BCE)' },
      { name: 'Patanjali', role: 'Author of the Mahabhashya on Panini’s Ashtadhyayi' },
      { name: 'Heliodorus', role: 'Indo-Greek envoy from Taxila who erected the Garuda Pillar at Vidisha' },
      { name: 'Bhagabhadra', role: 'Shunga monarch at Vidisha attested in the Heliodorus inscription' },
    ],
    keyDates: [
      { date: 'c. 185 BCE', event: 'Pushyamitra Shunga overthrows Brihadratha Maurya' },
      { date: 'c. 150 BCE', event: 'Composition of Patanjali’s Mahabhashya; Bharhut Stupa stone railings carved' },
      { date: 'c. 113 BCE', event: 'Heliodorus erects the Garuda Pillar at Besnagar (Vidisha)' },
      { date: 'c. 73 BCE', event: 'Minister Vasudeva Kanva deposes final Shunga king Devabhuti' },
    ],
    historicalEvidence: [
      { statement: 'The Besnagar Garuda Pillar inscription confirms diplomatic ties between Indo-Greek King Antialcidas and Shunga ruler Bhagabhadra.', epistemicStatus: 'Established Evidence', sourceId: 'src-heliodorus-pillar' },
      { statement: 'Bharhut inscription explicitly records construction "during the dominion of the Shungas" (Suganam raje).', epistemicStatus: 'Established Evidence', sourceId: 'src-upinder-singh' },
    ],
    historicalDebates: [
      {
        topic: 'Pushyamitra Shunga and Buddhist Persecution',
        perspectives: 'The Ashokavadana (composed centuries later) accuses Pushyamitra of destroying stupas from Pataliputra to Sialkot; historians like Romila Thapar and Upinder Singh weigh this literary charge against flourishing Shunga-era Buddhist patronage at Bharhut and Sanchi, suggesting any hostility may have been localized/political rather than universal sectarian eradication.',
        epistemicStatus: 'Disputed Claim',
      },
    ],
    citationIds: ['cit-heliodorus-vidisha', 'cit-upinder-maurya-art'],
    sourceIds: ['src-heliodorus-pillar', 'src-upinder-singh', 'src-hathigumpha'],
    relatedChapterIds: ['ch-maurya-04', 'ch-satavahana-01'],
    mapPlaceIds: ['place-pataliputra', 'place-ujjayini'],
  },
  {
    id: 'ch-satavahana-01',
    dynastyId: 'satavahana',
    periodId: 'ancient',
    regionIds: ['deccan', 'west', 'south'],
    chapterNumber: 1,
    title: 'Nanaghat, Nashik & the Indo-Roman Deccan Economy',
    subtitle: 'First trans-Deccan empire, royal women patrons, land-grant epigraphy, and monsoon commerce',
    chronologySpan: 'c. 1st Century BCE – c. 220 CE',
    readingMinutes: 16,
    status: 'Published',
    author: 'Editorial Board — Deccan & Peninsular Desk',
    lastReviewed: '2026-11-27',
    introduction:
      'Known in Puranic king-lists as the Andhras and in their own Prakrit inscriptions as the Satavahanas, this Deccan dynasty bridged northern and southern India for nearly three centuries. From their twin hubs at Pratishthana (Paithan) and Dhanyakataka (Amaravati), Satavahana rulers pioneered tax-exempt institutional land grants, presided over the zenith of Indo-Roman monsoon trade, and left behind some of antiquity’s most vivid epigraphic records authored by royal women.',
    sections: [
      {
        id: 'sec-satavahana-epigraphy',
        heading: 'Nanaghat & Nashik: Sovereignty, Metronymics & Royal Women',
        paragraphs: [
          'Carved into a mountain pass linking the Konkan coast to the Deccan plateau, Queen Naganika’s Nanaghat Cave Inscription (c. 1st century BCE) records the extensive Vedic sacrifices—including Ashvamedha and Rajasuya—performed jointly with her husband Satakarni I, along with lavish dakshina donations of cows, silver karshapanas, horses, and villages, while demonstrating Naganika’s own authority as regent for her minor sons.',
          'Over a century later, Queen Mother Gautami Balashri’s Nashik Cave III Prashasti celebrated the victories of her son Gautamiputra Satakarni (c. 106–130 CE), who shattered the Western Kshatrapa ruler Nahapana (confirmed independently by the massive Jogalthembi hoard of 13,250 Nahapana silver coins counterstruck by Gautamiputra). Satavahana kings regularly prefixed their mothers’ gotra names (Gautamiputra, Vasishthiputra, Madhariputra)—a custom reflecting polygyny and high matrilineal prestige in Deccan royal households.',
        ],
        citationIds: ['cit-satavahana-nashik', 'cit-upinder-maurya-art'],
      },
      {
        id: 'sec-satavahana-trade-grants',
        heading: 'Indo-Roman Monsoon Trade, Land Grants & Prakrit Culture',
        paragraphs: [
          'The anonymous first-century CE Greco-Egyptian mariner’s handbook, the Periplus of the Erythraean Sea, vividly portrays the booming ports of Barygaza (Bharuch), Suppara (Sopara), and Kalliena (Kalyan), connected across the Western Ghats passes to inland marts at Paithan (Paethana) and Tagara (Ter). Fine cotton muslins, onyx, carnelian beads, pepper, and ivory flowed westward in exchange for Roman gold and silver bullion, Mediterranean wine amphorae, and coral. Double-masted ship motifs struck on lead coins of Vasishthiputra Pulumavi and Yajna Sri Satakarni underscore active maritime links reaching Southeast Asia.',
          'Administratively, Satavahana inscriptions at Nashik and Karle provide the earliest epigraphic instances of royal land grants with fiscal and administrative immunities (forbidding royal troops or salt-officers from entering donated monastic villages)—a practice that later transformed early medieval agrarian structures. Meanwhile, although monarchs performed Vedic rituals, they and Deccan merchant guilds lavishly funded the great rock-cut Buddhist chaityas of Karle, Bhaja, and Nashik and the luminous white-limestone narrative reliefs of Amaravati Stupa. Culturally, King Hala is celebrated as compiler of the Gaha Sattasai, 700 earthy, lyrical verses in Maharashtri Prakrit.',
        ],
        citationIds: ['cit-periplus-trade', 'cit-satavahana-nashik'],
      },
    ],
    keyPersonalities: [
      { name: 'Gautamiputra Satakarni', role: 'Greatest Satavahana emperor; defeated Kshatrapa Nahapana', figureId: 'gautamiputra-satakarni' },
      { name: 'Queen Naganika', role: 'Regent and patron of the Nanaghat Pass inscription' },
      { name: 'Gautami Balashri', role: 'Queen Mother who commissioned the Nashik Prashasti' },
      { name: 'King Hala', role: 'Patron-compiler of the Maharashtri Prakrit anthology Gaha Sattasai' },
    ],
    keyDates: [
      { date: 'c. 1st Century BCE', event: 'Simuka and Satakarni I consolidate Deccan rule; Nanaghat inscription carved' },
      { date: 'c. 50–70 CE', event: 'Periplus of the Erythraean Sea documents booming Satavahana–Kshatrapa coastal trade' },
      { date: 'c. 124 CE', event: 'Gautamiputra Satakarni defeats Western Kshatrapa Nahapana (Jogalthembi coin hoard)' },
      { date: 'c. 220 CE', event: 'Dissolution of Satavahana hegemony into Ikshvaku, Abhira, and Vakataka polities' },
    ],
    historicalEvidence: [
      { statement: 'Jogalthembi coin hoard (over 13,000 silver coins of Nahapana restruck by Gautamiputra Satakarni) proves the Satavahana victory in western Deccan.', epistemicStatus: 'Established Evidence', sourceId: 'src-satavahana-inscriptions' },
      { statement: 'Periplus of the Erythraean Sea documents Paithan, Tagara, and Kalyan as prime inland and coastal trade centers.', epistemicStatus: 'Established Evidence', sourceId: 'src-periplus' },
    ],
    historicalDebates: [
      {
        topic: 'Early vs. Late Chronology of Satavahana Origins',
        perspectives: 'Puranic lists giving 450 years suggest an origin around c. 230–200 BCE, whereas shorter Purana recensions, paleography of Nanaghat, and numismatics lead most modern scholars (e.g., Ajay Mitra Shastri, Upinder Singh) to place Simuka’s rise in the first century BCE.',
        epistemicStatus: 'Uncertain Chronology',
      },
    ],
    citationIds: ['cit-satavahana-nashik', 'cit-periplus-trade'],
    sourceIds: ['src-satavahana-inscriptions', 'src-periplus', 'src-upinder-singh'],
    relatedChapterIds: ['ch-shunga-01', 'ch-kushana-01', 'ch-chalukya-01'],
    mapPlaceIds: ['place-ujjayini'],
  },
  {
    id: 'ch-kushana-01',
    dynastyId: 'kushana',
    periodId: 'ancient',
    regionIds: ['northwest', 'north'],
    chapterNumber: 1,
    title: 'The Rabatak Inscription & Kushana Silk Road Synthesis',
    subtitle: 'Kanishka I’s chronology, high-purity gold coinage, and the birth of Gandhara & Mathura Buddha iconography',
    chronologySpan: 'c. 30 CE – c. 375 CE',
    readingMinutes: 16,
    status: 'Published',
    author: 'Editorial Board — Ancient South Asia Desk',
    lastReviewed: '2026-11-27',
    introduction:
      'Descending from the Kushan (Guishuang) branch of the nomadic Yuezhi confederation of Central Asia, the Kushana emperors built a trans-continental realm stretching from the Oxus River in Bactria through Gandhara and Mathura down to Varanasi and Pataliputra. By linking overland Silk Road caravans with Indian Ocean harbors, the Kushanas catalyzed an unmatched synthesis of Indian, Iranian, Greek, and Central Asian art, religion, medicine, and monetary economics.',
    sections: [
      {
        id: 'sec-kushana-rabatak',
        heading: 'The 1993 Rabatak Breakthrough & Imperial Geography',
        paragraphs: [
          'For over a century, historians struggled to reconstruct the early Kushana genealogy and the precise eastern extent of Kanishka I’s empire. That puzzle was transformed in 1993 with the discovery of the 23-line Bactrian-language Rabatak Inscription in Baghlan Province, Afghanistan (deciphered by Nicholas Sims-Williams). In it, Kanishka I explicitly lists his three predecessors—great-grandfather Kujula Kadphises, grandfather Vima Taktu, and father Vima Kadphises—resolving the long-standing "Soter Megas" mystery.',
          'Equally dramatic is Rabatak’s geographical claim: Kanishka proclaimed his "Year One" era and extended sovereignty across northern India to Saketa (Ayodhya), Kaushambi, Pataliputra, and Sri-Champa (eastern Bihar). Administration functioned through provincial satraps (Mahakshatrapas and Kshatrapas such as Kharapallana and Vanaspara at Sarnath), reinforced by a royal dynastic cult expressed through devakula portrait sanctuaries excavated at Mat (near Mathura) and Surkh Kotal (Afghanistan).',
        ],
        pullQuote: {
          text: 'King Kanishka the Kushan, the righteous, the just, the autocrat, the god worthy of worship… has issued a Greek edict and then put it into the Aryan [Bactrian] language.',
          attribution: 'Rabatak Inscription of Kanishka I (c. 127 CE, Bactrian text)',
        },
        citationIds: ['cit-rabatak-kanishka', 'cit-periplus-trade'],
      },
      {
        id: 'sec-kushana-coinage-art',
        heading: 'Gold Dinara Monetization, Mahayana Buddhism & Dual Art Schools',
        paragraphs: [
          'Vima Kadphises introduced India’s first large-scale gold coinage (dinaras calibrated near the Roman aureus standard), minted alongside abundant copper currency that monetized everyday urban exchange across northern India. Remarkably, Kushana gold reverse dies display a cosmopolitan pantheon—Shiva (Oesho) with Nandi, Skanda-Kumara, the Buddha (Boddo), Iranian deities (Nana, Mithra, Mao, Ardoksho), and Greek Helios—reflecting pragmatic religious pluralism across a multi-ethnic empire.',
          'Under Kanishka I, who convened the Fourth Buddhist Council in Kashmir (associated with Sarvastivada treatises and rising Mahayana philosophy), Buddhist visual culture underwent a permanent revolution: the transition from earlier aniconic symbols to anthropomorphic stone images of the Buddha and Bodhisattvas. Two great regional ateliers flourished simultaneously—the Gandhara school (blue-grey schist, Greco-Roman drapery, wavy hair, Apollonian naturalism) and the Mathura school (mottled red Sikri sandstone, indigenous yaksha vitality, translucent drapery)—while Sanskrit intellectuals Ashvaghosha (Buddhacharita), Nagarjuna, and the physician Charaka transformed classical Indian thought.',
        ],
        citationIds: ['cit-rabatak-kanishka', 'cit-upinder-gupta-polity'],
      },
    ],
    keyPersonalities: [
      { name: 'Kujula Kadphises & Vima Kadphises', role: 'Unifier of the Yuezhi and introducer of Kushana gold coinage' },
      { name: 'Kanishka I', role: 'Greatest Kushana emperor; patron of Rabatak, Purushapura stupa, and Buddhist scholarship' },
      { name: 'Ashvaghosha', role: 'Poet-philosopher at Kanishka’s court; author of the Buddhacharita' },
    ],
    keyDates: [
      { date: 'c. 30–80 CE', event: 'Kujula Kadphises unites the Yuezhi tribes into the Kushan state' },
      { date: 'c. 100–127 CE', event: 'Vima Kadphises introduces high-purity gold dinaras across northern India' },
      { date: 'c. 127 CE', event: 'Accession of Kanishka I (widely favored by Harry Falk’s astronomical calibration, though 78 CE remains traditionally cited)' },
      { date: 'c. 230–375 CE', event: 'Sasanian pressure in Bactria and Gupta expansion reduce late Kushana rule' },
    ],
    historicalEvidence: [
      { statement: 'The 1993 Rabatak Inscription proves the four-generation genealogy Kujula Kadphises → Vima Taktu → Vima Kadphises → Kanishka I.', epistemicStatus: 'Established Evidence', sourceId: 'src-rabatak-inscription' },
      { statement: 'Mat (Mathura) royal devakula sculptures preserve the inscribed headless standing portrait of Kanishka wearing Central Asian tunic and heavy boots.', epistemicStatus: 'Established Evidence', sourceId: 'src-upinder-singh' },
    ],
    historicalDebates: [
      {
        topic: 'The Exact Starting Year of the Kanishka Era (78 CE vs. 127 CE)',
        perspectives: 'Traditional historiography equated Kanishka’s accession with the Shaka Era of 78 CE; however, Harry Falk’s 2001 analysis of the Yavanajataka alongside Bactrian-Sasanian synchronisms strongly favors 127 CE, now accepted by a majority of specialists.',
        epistemicStatus: 'Uncertain Chronology',
      },
    ],
    citationIds: ['cit-rabatak-kanishka', 'cit-periplus-trade', 'cit-upinder-gupta-polity'],
    sourceIds: ['src-rabatak-inscription', 'src-upinder-singh', 'src-periplus'],
    relatedChapterIds: ['ch-satavahana-01', 'ch-gupta-01'],
    mapPlaceIds: ['place-taxila', 'place-pataliputra'],
  },
];

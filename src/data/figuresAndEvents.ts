import type { HistoricalEvent, HistoricalFigure } from '../types/archive';

export const HISTORICAL_FIGURES: HistoricalFigure[] = [
  {
    id: 'chandragupta-maurya',
    fullName: 'Chandragupta Maurya',
    alternateNames: ['Sandrokottos (Greek sources)', 'Chandragupta', 'Vrishala (Mudrarakshasa)'],
    birthDate: 'c. 340 BCE (uncertain)',
    deathDate: 'c. 298 BCE (traditional c. 297 BCE)',
    dateUncertaintyNote:
      'Exact birth year is unattested; accession is anchored between c. 324 and 321 BCE through Greek synchronisms with Alexander’s withdrawal and Seleucus I.',
    reignOrActivePeriod: 'c. 322 BCE – c. 298 BCE',
    dynastyId: 'maurya',
    periodIds: ['ancient'],
    regionIds: ['north', 'northwest', 'west'],
    featured: true,
    status: 'Published',
    familyRelationships: [
      { relation: 'Mentor & Chief Strategist', name: 'Chanakya (Kautilya / Vishnugupta)', note: 'Attested in literary traditions across Buddhist, Jain, and Sanskrit texts.' },
      { relation: 'Son & Successor', name: 'Bindusara', note: 'Ruled c. 298–272 BCE.' },
      { relation: 'Grandson', name: 'Ashoka', note: 'Third Mauryan emperor.' },
      { relation: 'Diplomatic Marriage Alliance', name: 'Daughter of Seleucus I Nicator (debated)', note: 'Strabo & Appian refer to epigamia (right of intermarriage) in the c. 303 BCE treaty.' },
    ],
    biography: [
      'Chandragupta Maurya founded the Maurya Empire, uniting the Gangetic plains with the Indus basin and establishing the first pan-subcontinental empire in South Asian history. Classical Greek authors refer to him as Sandrokottos, noting that as a young man he met Alexander of Macedon in Punjab around 326 BCE before mobilizing northwestern forces to overthrow the Nanda monarchy in Magadha.',
      'Working closely with the strategist Chanakya, Chandragupta displaced Dhana Nanda at Pataliputra and expelled the remaining Macedonian satraps from the Indus valley. Around 305–303 BCE, he confronted Seleucus I Nicator, securing territories across eastern Afghanistan and Balochistan (Arachosia, Gedrosia, Paropamisadae, and Aria) in exchange for 500 war elephants and a diplomatic marriage agreement.',
    ],
    politicalActivities:
      'Consolidated centralized sovereignty over Magadha, northwestern India, Saurashtra (attested indirectly via Rudradaman’s Junagadh inscription naming Chandragupta’s provincial governor Pushyagupta), and western trade routes, establishing formal embassies with the Seleucid Empire.',
    militaryCampaigns:
      'Overthrow of Nanda rule in Magadha (c. 322 BCE), expulsion of Macedonian garrisons in Punjab and Sindh, and the victorious Seleucid–Mauryan War (c. 305–303 BCE).',
    administration:
      'Laid the institutional architecture of provincial viceroys, intelligence networks, imperial road systems (Uttarapatha), and state hydraulic engineering—most famously the construction of the Sudarshana Lake dam in Girnar by governor Pushyagupta.',
    culturalAndReligiousContributions:
      'Hosted Greek ambassador Megasthenes, whose lost Indica preserved the earliest detailed European account of Indian society and urban life. According to Digambara Jain traditions (Brihatkathakosha, Shravanabelagola inscriptions of later centuries), Chandragupta abdicated in favor of Bindusara, became a Jain ascetic under Acharya Bhadrabahu, and practiced sallekhana at Chandragiri Hill in Karnataka.',
    conflictingAccounts:
      'Origin accounts diverge sharply: Pali chronicles present him as a noble Moriya Kshatriya; Mudrarakshasa depicts him as low-born; Jain texts connect him to peacock-taming villages. Similarly, his late-life migration to Shravanabelagola is attested in Jain literary and late epigraphic sources (c. 7th century CE onward) rather than contemporary 3rd-century BCE records.',
    historicalSignificance:
      'Transformed South Asian political imagination by demonstrating that a single administrative state could integrate regions stretching from the Hindu Kush to the Deccan.',
    relatedEventIds: ['seleucid-mauryan-treaty'],
    sourceIds: ['src-indica-megasthenes', 'src-arthashastra', 'src-upinder-singh'],
  },
  {
    id: 'ashoka',
    fullName: 'Ashoka Maurya',
    alternateNames: ['Devanampriya Priyadarsi', 'Ashokavardhana', 'Chandashoka / Dhammashoka (later legends)'],
    birthDate: 'c. 304 BCE (approximate)',
    deathDate: 'c. 232 BCE',
    dateUncertaintyNote:
      'Epigraphic regnal years are counted from his consecration (abhisheka, c. 268 BCE), approximately four years after Bindusara’s death.',
    reignOrActivePeriod: 'c. 268 BCE – c. 232 BCE',
    dynastyId: 'maurya',
    periodIds: ['ancient'],
    regionIds: ['north', 'east', 'northwest', 'west', 'deccan'],
    featured: true,
    status: 'Published',
    familyRelationships: [
      { relation: 'Father', name: 'Bindusara' },
      { relation: 'Mother', name: 'Subhadrangi / Dharma (Buddhist texts)' },
      { relation: 'Queens', name: 'Devi (Vidisha), Asandhimitra, Karuvaki (attested in Queen’s Edict), Tishyarakshita' },
      { relation: 'Children', name: 'Tivara (epigraphically attested), Mahinda, Sanghamitta, Kunala' },
    ],
    biography: [
      'Ashoka, third emperor of the Mauryan dynasty, is the earliest South Asian ruler to speak directly to posterity through an empire-wide network of stone inscriptions. Having served as provincial viceroy at Ujjayini and Taxila during Bindusara’s reign, he secured the throne around 268 BCE following a disputed succession.',
      'In his eighth regnal year (c. 261 BCE), Ashoka waged a devastating war of conquest against Kalinga (modern Odisha and northern coastal Andhra). Major Rock Edict XIII records his profound remorse over the deaths, deportations, and suffering inflicted upon civilians and ascetics alike, marking a historic pivot toward Dhamma—a public ethic of non-violence, religious tolerance, and civic welfare.',
    ],
    politicalActivities:
      'Expanded direct royal communication through Major and Minor Rock Edicts and Pillar Edicts carved in Prakrit (Brahmi and Kharosthi), Greek, and Aramaic across Afghanistan, Pakistan, India, and Nepal. Dispatched diplomatic and Buddhist missions to Sri Lanka and five named Hellenistic monarchs.',
    militaryCampaigns:
      'Suppression of provincial unrest at Taxila as prince; the annexation of Kalinga (c. 261 BCE), after which he publicly abjured aggressive wars of expansion while maintaining firm state authority over frontier and forest populations.',
    administration:
      'Created the specialized cadre of Dhamma-mahamatras (13th regnal year) to oversee ethical welfare, prison reviews, charitable endowments, and inter-sectarian concord; mandated quinquennial inspection tours (anusamyana) by provincial officers; instituted medical facilities for humans and animals, roadside shade trees, and wells.',
    culturalAndReligiousContributions:
      'Personal conversion to lay Buddhism (upasaka) accompanied by explicit protection of Brahmanas, Ajivikas (Barabar Cave donations), Jains, and other sects (Rock Edict XII). Patronized early stupa architecture (Sanchi, Bharhut, Dharmarajika) and presided over the era of the Third Buddhist Council at Pataliputra.',
    conflictingAccounts:
      'Later Buddhist hagiographies (Ashokavadana) dramatize a sudden conversion from a cruel "Chandashoka" immediately after Kalinga, whereas Ashoka’s own Minor Rock Edict I indicates a gradual deepening of Buddhist commitment over more than two years.',
    historicalSignificance:
      'Pioneered ethical public governance and epigraphic transparency in world antiquity; James Prinsep’s 1837 decipherment of Brahmi restored Ashoka from textual legend to verifiable historical prominence.',
    relatedEventIds: ['kalinga-war', 'third-buddhist-council'],
    sourceIds: ['src-ashokan-edicts', 'src-thapar-ashoka', 'src-upinder-singh'],
  },
  {
    id: 'samudragupta',
    fullName: 'Samudragupta',
    alternateNames: ['Kaviraja (King of Poets)', 'Parakramanka', 'Sarva-rajochchhetta'],
    birthDate: 'c. 315 CE (approximate)',
    deathDate: 'c. 375 CE (approximate)',
    dateUncertaintyNote:
      'Reign dates are reconstructed between c. 335 and 375–380 CE based on Gupta Era inscriptions and the Eran/Allahabad epigraphs.',
    reignOrActivePeriod: 'c. 335 CE – c. 375 CE',
    dynastyId: 'gupta',
    periodIds: ['ancient'],
    regionIds: ['north', 'east', 'deccan', 'south'],
    featured: true,
    status: 'Published',
    familyRelationships: [
      { relation: 'Father', name: 'Chandragupta I' },
      { relation: 'Mother', name: 'Kumaradevi (Lichchhavi Princess)' },
      { relation: 'Queen', name: 'Dattadevi' },
      { relation: 'Sons', name: 'Chandragupta II (and possibly Ramagupta, debated)' },
    ],
    biography: [
      'Selected by Chandragupta I in open court as his worthiest successor, Samudragupta transformed the Gupta realm from a regional Gangetic kingdom into the paramount imperial power of fourth-century India. His military, diplomatic, and cultural achievements are documented in the celebrated Sanskrit Prayaga Prashasti composed by his minister and court poet Harishena and inscribed upon an older Ashokan pillar at Allahabad.',
      'Beyond battlefield prowess, Samudragupta cultivated an explicit ideal of the cultured monarch: his gold coins depict him not only with battle-axe and bow, but seated serenely playing the veena (lyre), corroborating Harishena’s praise of him as Kaviraja (King of Poets) and patron of Buddhist scholar Vasubandhu.',
    ],
    politicalActivities:
      'Crafted a sophisticated multi-tiered imperial geopolitics: direct annexation across nine northern kingdoms (Aryavarta), diplomatic reinstatement of twelve southern monarchs (Dakshinapatha, reaching Kanchipuram), tributary agreements with frontier states (Kamarupa, Samatata, Davaka, Nepala) and northern oligarchic republics (Malavas, Yaudheyas, Arjunayanas).',
    militaryCampaigns:
      'Two major northern campaigns eliminating Naga and Gangetic rivals; an ambitious southern expedition marching through Dakshina Kosala, Odisha, and coastal Andhra to Kanchi; performance of the Vedic Ashvamedha sacrifice commemorated on gold coinage.',
    administration:
      'Retained flexible administrative integration—direct bureaucracy in the Gangetic core paired with hereditary regional tributaries (samantas) along peripheral corridors—laying the blueprint for Gupta imperial stability.',
    culturalAndReligiousContributions:
      'Issued six distinct artistic gold coin types (Standard, Archer, Battle-axe, Ashvamedha, Tiger-slayer, and Lyrist); granted permission to King Meghavarna of Sri Lanka to construct a monastery and rest-house for Sinhalese pilgrims at Bodh Gaya.',
    conflictingAccounts:
      'The historicity of a brief reign by "Kacha" (attested on certain gold coins) remains debated: scholars argue over whether Kacha was an alternate epithet of Samudragupta or a rival brother defeated during accession.',
    historicalSignificance:
      'Architect of Gupta imperial supremacy whose Prayaga Prashasti remains the single richest political-geographical document of classical fourth-century India.',
    relatedEventIds: [],
    sourceIds: ['src-prayaga-prashasti', 'src-upinder-singh'],
  },
  {
    id: 'rajaraja-chola-i',
    fullName: 'Rajaraja Chola I',
    alternateNames: ['Arumolivarman', 'Mummudi Chola', 'Sivapadasekhara', 'Jayankonda'],
    birthDate: 'c. 947 CE',
    deathDate: '1014 CE',
    reignOrActivePeriod: '985 CE – 1014 CE',
    dynastyId: 'chola',
    periodIds: ['early-medieval'],
    regionIds: ['south', 'deccan'],
    featured: true,
    status: 'Published',
    familyRelationships: [
      { relation: 'Father', name: 'Sundara Chola (Parantaka II)' },
      { relation: 'Mother', name: 'Vanavan Mahadevi' },
      { relation: 'Elder Sister', name: 'Kundavai Pirattiyar (influential advisor and patron)' },
      { relation: 'Son & Successor', name: 'Rajendra Chola I (co-regent from 1012 CE)' },
    ],
    biography: [
      'Born Prince Arumolivarman, Rajaraja Chola I ascended the Thanjavur throne in 985 CE after a period of Chola vulnerability following the Rashtrakuta victory at Takkolam. Within three decades, he transformed the Kaveri kingdom into a disciplined imperial and maritime powerhouse stretching across southern India, northern Sri Lanka, and the Maldives.',
      'Rajaraja inaugurated the epigraphic convention of historical preambles (meykkirtti) preceding royal stone inscriptions, ordered a monumental empire-wide cadastral land survey in 1000 CE, and crowned his reign with the completion of the Rajarajesvaram (Brihadisvara) granite temple at Thanjavur around 1010 CE.',
    ],
    politicalActivities:
      'Reorganized administrative geography into standardized valanadus to streamline taxation and curb hereditary local chiefs; established a durable matrimonial alliance with the Eastern Chalukyas of Vengi.',
    militaryCampaigns:
      'Destroyed the Chera fleet at Kandalur Salai, subdued Pandya and Gangavadi territories, annexed northern Sri Lanka (establishing Polonnaruwa as provincial capital Jananathamangalam), and dispatched a naval expedition seizing the Maldives ("twelve thousand ancient islands").',
    administration:
      'Executed the great land revenue survey of 1000 CE measuring agrarian holdings down to minute fractions; audited temple treasuries and village accounts via royal officials while preserving autonomous sabhas and nagarams.',
    culturalAndReligiousContributions:
      'Commissioned the monumental Brihadisvara Temple (recorded in detail on its own plinth inscriptions listing staff, gold endowments, bronzes, and 400 temple dancers/musicians); supported Nambi Andar Nambi in recovering and compiling the Shaiva Tirumurai hymns; simultaneously endowed the Chudamani Buddhist Vihara at Nagapattinam for Srivijayan sailors.',
    historicalSignificance:
      'Set the institutional, architectural, and epigraphic high-water mark of early medieval South India and initiated Chola dominance across the Indian Ocean.',
    relatedEventIds: [],
    sourceIds: ['src-thanjavur-inscriptions', 'src-sastri-cholas', 'src-stein-peasant-state'],
  },
  {
    id: 'shivaji-maharaj',
    fullName: 'Chhatrapati Shivaji Maharaj',
    alternateNames: ['Shivaji Bhonsle', 'Chhatrapati', 'Shakakarta', 'Kshatriya Kulavatansa'],
    birthDate: '19 February 1630 CE (widely accepted; alternative 1627 CE noted in some older bakhars)',
    deathDate: '3 April 1680 CE',
    dateUncertaintyNote:
      'The Maharashtra Government official historical consensus (based on the Jedhe Shakavali and Shiva Bharat) dates his birth to Phalguna Vadya Tritiya, Shaka 1551 (19 February 1630 CE), though some older texts cite April 1627 CE.',
    reignOrActivePeriod: 'Active leadership c. 1645 – 1680 CE; Sovereign Chhatrapati 1674 – 1680 CE',
    dynastyId: 'maratha',
    periodIds: ['early-modern'],
    regionIds: ['deccan', 'west', 'south'],
    featured: true,
    status: 'Published',
    familyRelationships: [
      { relation: 'Father', name: 'Shahaji Bhonsle' },
      { relation: 'Mother', name: 'Jijabai (Rajmata)' },
      { relation: 'Sons', name: 'Sambhaji Maharaj (elder) & Rajaram I (younger)' },
      { relation: 'Primary Consorts', name: 'Saibai, Soyarabai, Putalabai (among others)' },
    ],
    biography: [
      'Born at Shivneri Fort in the Western Ghats, Chhatrapati Shivaji Maharaj founded the sovereign Maratha Empire (Swarajya) amidst the competing hegemonies of the Mughal Empire and the Adilshahi and Qutbshahi sultanates. Beginning as a teenager capturing hill forts around Pune, he forged a disciplined state anchored in terrain mastery, non-hereditary salaried governance, agrarian protection, and maritime defense.',
      'After dramatic confrontations including the defeat of Bijapuri general Afzal Khan at Pratapgad (1659), the surprise night raid on Mughal governor Shaista Khan in Pune (1663), the Treaty of Purandar (1665), and his legendary escape from Mughal detention in Agra (1666), Shivaji reclaimed his forts and was formally crowned sovereign Chhatrapati at Raigad Fort on 6 June 1674 CE.',
    ],
    politicalActivities:
      'Established the Ashtapradhan council of eight ministers, replaced hereditary jagir assignments with direct cash salaries, initiated the Rajyabhisheka era, and forged strategic southern alliances during his Dakshin Digvijaya (1677–1678 CE) through Golconda into Gingee and Vellore.',
    militaryCampaigns:
      'Capture of Torna, Rajgad, Javali, and Konkan forts; Battle of Pratapgad (1659); defense at Panhala and Pavan Khind (1660); raids on Surat (1664, 1670); Battle of Salher (1672, a major pitched-field victory over Mughal forces); and the Carnatic expedition (1677–78).',
    administration:
      'Instituted measured land surveys (Annaji Datto’s settlement), abolished arbitrary zamindari levies, enforced strict codes of military discipline protecting civilians and sacred spaces, built over 300 hill and coastal forts, and established an indigenous Maratha Navy with bases at Sindhudurg, Vijaydurg, and Kolaba.',
    culturalAndReligiousContributions:
      'Commissioned the Rajyavyavaharakosha to standardize Marathi-Sanskrit administrative language; patronized saints and scholars while upholding state protection for mosques, Sufi dargahs, and Hindu temples alike.',
    conflictingAccounts:
      'Contemporary Persian court chronicles (e.g., Khafi Khan) and Marathi bakhars (Sabhasad Bakhar) frame episodes such as the Pratapgad meeting with Afzal Khan from sharply opposing political lenses; historians cross-check both with Jedhe Shakavali entries and English East India Company factory letters.',
    historicalSignificance:
      'Pioneered modern Indian asymmetric warfare, secular-pragmatic civil administration, and indigenous naval strategy, creating a resilient polity that reshaped eighteenth-century South Asia.',
    relatedEventIds: ['treaty-of-purandar', 'coronation-of-shivaji'],
    sourceIds: ['src-sabhasad-bakhar', 'src-ajnapatra', 'src-sarkar-shivaji', 'src-gordon-marathas'],
  },
  {
    id: 'lachit-borphukan',
    fullName: 'Lachit Borphukan',
    alternateNames: ['Lachit (Seventh son of Momai Tamuli Borbarua)'],
    birthDate: '24 November 1622 CE',
    deathDate: '25 April 1672 CE',
    reignOrActivePeriod: 'Borphukan (Commander & Viceroy of Lower Assam), 1667 – 1672 CE',
    dynastyId: 'ahom',
    periodIds: ['early-modern'],
    regionIds: ['northeast'],
    featured: true,
    status: 'Published',
    familyRelationships: [
      { relation: 'Father', name: 'Momai Tamuli Borbarua (first Borbarua and architect of Paik reforms)' },
      { relation: 'Elder Brother', name: 'Laluksola Borphukan (later controversial viceroy)' },
      { relation: 'Dynastic Affiliation', name: 'Lan-Phima / Lukhurakhun Ahom noble clan' },
    ],
    biography: [
      'Lachit Borphukan was the celebrated commander-in-chief and Borphukan (viceroy of Lower Assam) of the Ahom Kingdom who led Assam’s decisive military recovery and strategic victory over the Mughal Empire at the Battle of Saraighat (1671 CE). Son of Momai Tamuli Borbarua—the renowned administrator who reorganized the Paik system under Pratap Singha—Lachit rose through disciplined court and military offices including Ghora Barua (Superintendent of Royal Horses) and Dola Kasharia Barua.',
      'Appointed Borphukan in 1667 CE by Swargadeo Chakradhwaj Singha to reverse the humiliating Treaty of Ghilajharighat (1663), Lachit swiftly recaptured Guwahati and fortified its riverine chokepoints. Facing a formidable Mughal imperial expedition commanded by Raja Ram Singh I of Amber, Lachit combined diplomatic delay, earthen rampart engineering (Amingaon/Alaboi/Guwahati), and supreme riverine naval tactics—personally entering the Brahmaputra battle despite severe illness to rally his fleet to victory.',
    ],
    politicalActivities:
      'Maintained tight strategic coordination with Prime Minister Atan Burhagohain, balancing diplomatic parleys with Ram Singh against relentless fortification preparations around Guwahati.',
    militaryCampaigns:
      'Recapture of Guwahati and Itakhuli (November 1667); Fabian defensive warfare against Ram Singh’s army (1669–1671); tactical recovery after the setback at the Battle of Alaboi (August 1669); and the decisive naval victory at the Battle of Saraighat (March 1671).',
    administration:
      'Enforced uncompromising military accountability and rapid earthen-rampart logistics across Lower Assam’s Paik contingents—encapsulated in the famous Buranji account of executing a negligent relative supervising the Amingaon rampart with the dictum that duty to the realm supersedes kinship.',
    culturalAndReligiousContributions:
      'Immortalized across Assamese Buranjis as the archetype of strategic restraint, civic duty, and multi-ethnic unity—leading Assamese, Tai-Ahom, Koch, Kachari, and local Muslim officers (such as Bagh Hazarika / Ismail Siddique in Assamese historical tradition) in common defense of the Brahmaputra Valley.',
    conflictingAccounts:
      'While the historicity of Lachit’s leadership and Saraighat victory is thoroughly corroborated by both Assamese Buranjis and Mughal akhbarat/Persian chronicles (Alamgirnama, Maasir-i-Alamgiri), certain popular episodes—such as the exact phrasing of his maternal-uncle execution anecdote and details regarding Bagh Hazarika—vary across later chronicle recensions and modern historiography.',
    historicalSignificance:
      'Secured the sovereignty of Assam and Northeast India against Mughal imperial expansion; today India’s National Defence Academy awards the Lachit Borphukan Gold Medal annually to its best cadet.',
    relatedEventIds: ['battle-of-saraighat'],
    sourceIds: ['src-buranjis', 'src-bhuyan-lachit', 'src-gait-assam'],
  },
  {
    id: 'chanakya',
    fullName: 'Chanakya (Kautilya / Vishnugupta)',
    alternateNames: ['Kautilya', 'Vishnugupta'],
    birthDate: 'c. 375 BCE (traditional estimate)',
    deathDate: 'c. 283 BCE (traditional estimate)',
    dateUncertaintyNote:
      'No contemporary Mauryan inscription mentions Chanakya; his career is known through Sanskrit, Buddhist, and Jain literary traditions and the political treatise Arthashastra.',
    reignOrActivePeriod: 'Late 4th – early 3rd century BCE',
    dynastyId: 'maurya',
    periodIds: ['ancient'],
    regionIds: ['northwest', 'north'],
    featured: false,
    status: 'Published',
    familyRelationships: [{ relation: 'Traditional Association', name: 'Scholar of Taxila; royal mentor to Chandragupta Maurya' }],
    biography: [
      'Remembered across Buddhist, Jain, and Brahmanical sources as the master strategist who orchestrated the downfall of Dhana Nanda and the elevation of Chandragupta Maurya, Chanakya is traditionally identified with Kautilya and Vishnugupta, author of the monumental Sanskrit treatise on statecraft, economic policy, and diplomacy—the Arthashastra.',
    ],
    politicalActivities:
      'Formulated the Saptanga theory (seven limbs of the state: ruler, ministers, territory/people, fort, treasury, army, allies) and the Mandala geopolitical theory of interstate relations.',
    militaryCampaigns:
      'Credited in dramatic and chronicle literature (Mudrarakshasa, Mahavamsa) with mobilizing frontier alliances and intelligence strategies against Nanda Magadha.',
    administration:
      'The Arthashastra details an extraordinary framework of fiscal accounting, agricultural colonization, trade regulation, espionage, judicial procedure, and disaster relief.',
    culturalAndReligiousContributions:
      'Rediscovery of the complete Arthashastra manuscript in Mysore by R. Shamasastry in 1905 revolutionized modern global understanding of ancient Indian political realism.',
    conflictingAccounts:
      'Statistical and philological studies (notably by Thomas Trautmann and Patrick Olivelle) demonstrate that while the core of the Arthashastra reflects Mauryan-era statecraft, the extant text underwent editorial compilation and revision between c. 100 BCE and c. 300 CE.',
    historicalSignificance:
      'Foundational theorist of South Asian political science, public economics, and realist diplomacy.',
    relatedEventIds: [],
    sourceIds: ['src-arthashastra', 'src-upinder-singh'],
  },
  {
    id: 'chaolung-sukaphaa',
    fullName: 'Chaolung Sukaphaa',
    alternateNames: ['Chao Lung Siu-Ka-Pha', 'Founder of Bor Asom'],
    birthDate: 'c. 1189 CE (Buranji tradition)',
    deathDate: '1268 CE',
    reignOrActivePeriod: '1228 CE – 1268 CE',
    dynastyId: 'ahom',
    periodIds: ['medieval'],
    regionIds: ['northeast'],
    featured: false,
    status: 'Published',
    familyRelationships: [
      { relation: 'Origin', name: 'Tai-Shan royal house of Mong Mao' },
      { relation: 'Son & Successor', name: 'Suteuphaa (1268–1281 CE)' },
    ],
    biography: [
      'Chaolung Sukaphaa led a disciplined migration across the Patkai mountains into the Upper Brahmaputra Valley in 1228 CE, laying the foundation of the Ahom Kingdom. Distinguished by remarkable statesmanship, he forbade plunder of indigenous Moran and Borahi villages, encouraged intermarriage, appointed local elites to state offices, and established the permanent royal capital at Charaideo in 1253 CE.',
    ],
    politicalActivities:
      'Initiated the Patra Mantri advisory tradition (Burhagohain and Borgohain) and instituted the Buranji record-keeping mandate directing royal scribes to document every significant event.',
    militaryCampaigns:
      'Subdued hostile frontier chiefs along the Patkai while prioritizing diplomatic conciliation within the Brahmaputra floodplain.',
    administration:
      'Introduced wet-rice reclamation techniques and cooperative village integration across Upper Assam.',
    culturalAndReligiousContributions:
      'Honored annually on 2 December (Asom Diwas / Sukaphaa Diwas) as the architect of composite Assamese identity.',
    historicalSignificance:
      'Founded a resilient multi-ethnic state that endured uninterrupted for 598 years.',
    relatedEventIds: ['ahom-founding-1228'],
    sourceIds: ['src-buranjis', 'src-gait-assam'],
  },
  {
    id: 'rajendra-chola-i',
    fullName: 'Rajendra Chola I',
    alternateNames: ['Madurantaka', 'Gangaikonda Chola', 'Kadaram Kondan', 'Pandita Chola'],
    birthDate: 'c. 971 CE',
    deathDate: '1044 CE',
    reignOrActivePeriod: '1014 CE – 1044 CE (co-regent from 1012 CE)',
    dynastyId: 'chola',
    periodIds: ['early-medieval'],
    regionIds: ['south', 'east'],
    featured: false,
    status: 'Published',
    familyRelationships: [
      { relation: 'Father', name: 'Rajaraja Chola I' },
      { relation: 'Mother', name: 'Tribhuvana Mahadevi (Vanavan Mahadevi)' },
      { relation: 'Sons', name: 'Rajadhiraja I, Rajendra II, Virarajendra' },
    ],
    biography: [
      'Son and co-regent of Rajaraja I, Rajendra Chola I carried Imperial Chola power to its widest territorial and maritime reach—completing the conquest of Sri Lanka, dispatching an overland expedition to the Ganges (c. 1022–1023), constructing the new imperial capital Gangaikonda Cholapuram, and launching the unprecedented 1025 CE blue-water naval campaign across the Bay of Bengal against Srivijaya.',
    ],
    politicalActivities:
      'Appointed royal sons as Chola-Pandya viceroys in Madurai; maintained diplomatic embassies with Song China and Khmer Emperor Suryavarman I.',
    militaryCampaigns:
      'Conquest of Anuradhapura/Ruhuna (1017 CE), Gangetic expedition defeating Mahipala I of Bengal, and the 1025 CE naval raid striking 14 ports across Sumatra and the Malay Peninsula.',
    administration:
      'Built the massive Cholagangam irrigation reservoir at Gangaikonda Cholapuram and expanded institutional support for merchant guilds.',
    culturalAndReligiousContributions:
      'Constructed the Brihadisvara Temple at Gangaikonda Cholapuram and endowed the renowned Vedic college at Ennayiram (340 students and 14 faculty supported by village revenue).',
    historicalSignificance:
      'Uniquely demonstrated South Asian trans-oceanic naval projection in the eleventh-century Indian Ocean.',
    relatedEventIds: ['chola-srivijaya-expedition'],
    sourceIds: ['src-sastri-cholas', 'src-thanjavur-inscriptions'],
  },
  {
    id: 'krishnadevaraya',
    fullName: 'Krishnadevaraya',
    alternateNames: ['Andhra Bhoja', 'Kannada Rajya Rama Ramana', 'Yavanarajya Sthapanacharya'],
    birthDate: '17 January 1471 CE (approximate)',
    deathDate: '1529 CE',
    reignOrActivePeriod: '1509 CE – 1529 CE',
    dynastyId: 'vijayanagara',
    periodIds: ['medieval', 'early-modern'],
    regionIds: ['deccan', 'south'],
    featured: false,
    status: 'Published',
    familyRelationships: [
      { relation: 'Father', name: 'Tuluva Narasa Nayaka' },
      { relation: 'Mother', name: 'Nagala Devi' },
      { relation: 'Son-in-Law', name: 'Aliya Rama Raya' },
    ],
    biography: [
      'Third ruler of the Tuluva dynasty, Krishnadevaraya presided over the political, military, and cultural zenith of the Vijayanagara Empire. Guided initially by his astute minister Saluva Timmarusu, he defeated the Bahmani successor forces, humbled the Gajapatis of Odisha, captured Raichur (1520), and fostered a golden age of Telugu, Kannada, Sanskrit, and Tamil arts.',
    ],
    politicalActivities:
      'Authored the Telugu political classic Amuktamalyada, advocating maritime trade protection, fair agrarian taxation, and equitable diplomacy; secured Arabian horse imports through treaties with Portuguese Goa.',
    militaryCampaigns:
      'Victories at Diwani (1509), Udayagiri and Kondavidu against the Gajapatis (1513–1517), and the decisive Battle of Raichur (1520) against Ismail Adil Shah of Bijapur.',
    administration:
      'Expanded irrigation tanks around Hampi (Nagalapura), toured provinces personally to redress grievances, and abolished oppressive marriage taxes.',
    culturalAndReligiousContributions:
      'Patronized the Ashtadiggajas poets, enlarged the Hazara Rama, Vittala, and Virupaksha temples at Hampi, and donated lavishly to Tirupati, Srisailam, and Kalahasti.',
    historicalSignificance:
      'Remembered by both indigenous inscriptions and Portuguese eyewitness Domingo Paes as one of the most accomplished statesmen of early modern South Asia.',
    relatedEventIds: [],
    sourceIds: ['src-paes-nuniz', 'src-amuktamalyada', 'src-stein-vijayanagara'],
  },
  {
    id: 'gautamiputra-satakarni',
    fullName: 'Gautamiputra Satakarni',
    alternateNames: ['Ekabamhana', 'Tri-Samudra-Toya-Pitavahana'],
    birthDate: 'Late 1st Century CE (exact year unrecorded)',
    deathDate: 'c. 130 CE',
    dateUncertaintyNote: 'Reign dates are reconstructed from Nashik/Karle regnal years and numismatic synchronism with Kshatrapa Nahapana.',
    reignOrActivePeriod: 'c. 106 CE – 130 CE',
    dynastyId: 'satavahana',
    periodIds: ['ancient'],
    regionIds: ['deccan', 'west'],
    featured: false,
    status: 'Published',
    familyRelationships: [
      { relation: 'Mother', name: 'Gautami Balashri', note: 'Commissioned the famous Nashik Cave III prashasti' },
      { relation: 'Son', name: 'Vasishthiputra Pulumavi', note: 'Succeeded him and expanded Andhra-coast holdings' },
    ],
    biography: [
      'The preeminent ruler of the Satavahana dynasty, Gautamiputra Satakarni restored Deccan sovereignty after Western Kshatrapa incursions, defeating King Nahapana of the Kshaharata line around 124 CE—dramatically corroborated by the Jogalthembi hoard of over 13,000 restruck silver coins.',
    ],
    politicalActivities:
      'Reasserted Satavahana authority across Maharashtra, Malwa, Vidarbha, and coastal Konkan; issued early land-grant charters with fiscal immunities to Buddhist monastic orders.',
    militaryCampaigns:
      'Decisive defeat of Kshaharata Kshatrapa Nahapana (c. 124 CE) and recovery of western ports vital to Indo-Roman monsoon commerce.',
    administration:
      'Maintained district governors (amatyas) at Govardhana (Nashik) and Mamala (Karle) while balancing Vedic ritual legitimation with pluralistic monastic patronage.',
    culturalAndReligiousContributions:
      'Endowed Buddhist cave monasteries at Nashik and Karle while celebrated in Gautami Balashri’s inscription as upholder of dharma and protector of artisans and peasantry.',
    historicalSignificance:
      'Anchored the classic Deccan imperial synthesis uniting agrarian inland corridors with Arabian Sea maritime trade.',
    relatedEventIds: [],
    sourceIds: ['src-satavahana-inscriptions', 'src-periplus', 'src-upinder-singh'],
  },
  {
    id: 'pulakeshin-ii',
    fullName: 'Pulakeshin II',
    alternateNames: ['Ereya', 'Satyashraya', 'Parameshvara'],
    birthDate: 'Late 6th Century CE',
    deathDate: '642 CE',
    reignOrActivePeriod: 'c. 610 CE – 642 CE',
    dynastyId: 'chalukya',
    periodIds: ['early-medieval'],
    regionIds: ['deccan', 'west', 'south'],
    featured: false,
    status: 'Published',
    familyRelationships: [
      { relation: 'Father', name: 'Kirtivarman I' },
      { relation: 'Brother', name: 'Kubja Vishnuvardhana', note: 'Founder of the Eastern Chalukya line at Vengi' },
      { relation: 'Son', name: 'Vikramaditya I', note: 'Restored Chalukya sovereignty after 642 CE' },
    ],
    biography: [
      'Most celebrated sovereign of the Early Western Chalukyas of Vatapi (Badami), Pulakeshin II consolidated the entire Deccan plateau from the Arabian Sea to the Bay of Bengal and famously checked Emperor Harshavardhana’s southward advance along the Narmada River.',
    ],
    politicalActivities:
      'Established the Eastern Chalukya collateral kingdom at Vengi and exchanged formal diplomatic embassies with Sasanian Persia (Khusrau II).',
    militaryCampaigns:
      'Defeated Harshavardhana on the Narmada (c. 618–630 CE), subdued Kadambas, Western Gangas, and Vishnukundins, and waged intense campaigns against Pallava kings Mahendravarman I and Narasimhavarman I.',
    administration:
      'Administered the "Three Maharashtrakas" (99,000 villages attested in Aihole) through royal governors and guild-integrated town assemblies.',
    culturalAndReligiousContributions:
      'Patronized Jain court poet Ravikirti (author of the 634 CE Aihole Prashasti) alongside Hindu temple builders at Aihole and Badami; warmly praised by Chinese traveler Xuanzang.',
    historicalSignificance:
      'Fixed the Narmada as the strategic frontier between northern and peninsular Indian imperial spheres during the seventh century.',
    relatedEventIds: [],
    sourceIds: ['src-aihole-prashasti', 'src-upinder-singh', 'src-sastri-cholas'],
  },
  {
    id: 'akbar',
    fullName: 'Akbar (Jalal-ud-Din Muhammad Akbar)',
    alternateNames: ['Akbar-i-Azam'],
    birthDate: '15 October 1542 CE (Umarkot)',
    deathDate: '27 October 1605 CE (Fatehpur Sikri / Agra)',
    reignOrActivePeriod: '1556 CE – 1605 CE',
    dynastyId: 'mughal',
    periodIds: ['early-modern'],
    regionIds: ['north', 'northwest', 'west', 'east', 'deccan'],
    featured: false,
    status: 'Published',
    familyRelationships: [
      { relation: 'Father', name: 'Humayun' },
      { relation: 'Mother', name: 'Hamida Banu Begum' },
      { relation: 'Son', name: 'Jahangir (Salim)' },
    ],
    biography: [
      'Ascending the throne at thirteen in 1556 CE, Akbar transformed a fragile Timurid foothold into a deeply institutionalized subcontinental empire through the Mansabdari bureaucracy, Raja Todar Mal’s Dahsala revenue survey, Rajput strategic alliances, and the state ethos of Sulh-i-Kul ("universal peace").',
    ],
    politicalActivities:
      'Abolished pilgrimage tax (1563) and jizya (1564); convened interfaith theological dialogues at Fatehpur Sikri’s Ibadat Khana among Hindu, Muslim, Jain, Parsi, and Jesuit scholars.',
    militaryCampaigns:
      'Second Battle of Panipat (1556), incorporation of Malwa, Gujarat, Bengal, Kabul, Kashmir, Sindh, and Berar; prolonged conflict with Sisodia Mewar (Chittor 1568, Haldighati 1576).',
    administration:
      'Organized imperial governance into twelve (later fifteen) subahs with separate executive (subahdar) and fiscal (diwan) officers to prevent unchecked provincial autocracy.',
    culturalAndReligiousContributions:
      'Founded Fatehpur Sikri; established the Maktab Khana translation bureau rendering the Mahabharata (Razmnama), Ramayana, and Lilavati into Persian; patronized musician Tansen and painter Daswanth.',
    historicalSignificance:
      'Laid the administrative, fiscal, and pluralistic institutional foundations that sustained northern Indian governance for two centuries.',
    relatedEventIds: [],
    sourceIds: ['src-ain-i-akbari', 'src-habib-mughal', 'src-chandra-medieval'],
  },
  {
    id: 'maharaja-ranjit-singh',
    fullName: 'Maharaja Ranjit Singh',
    alternateNames: ['Sher-e-Punjab (Lion of Punjab)', 'Sarkar-i-Wala'],
    birthDate: '13 November 1780 CE (Gujranwala)',
    deathDate: '27 June 1839 CE (Lahore)',
    reignOrActivePeriod: '1799 CE – 1839 CE',
    dynastyId: 'sikh-empire',
    periodIds: ['colonial'],
    regionIds: ['northwest'],
    featured: false,
    status: 'Published',
    familyRelationships: [
      { relation: 'Father', name: 'Maha Singh (Sukerchakia Misl chief)' },
      { relation: 'Mother', name: 'Raj Kaur' },
      { relation: 'Queen & Son', name: 'Maharani Jind Kaur & Maharaja Duleep Singh' },
    ],
    biography: [
      'Uniting the twelve confederate Sikh Misls after capturing Lahore in 1799 CE, Maharaja Ranjit Singh founded Sarkar-i-Khalsa—a formidable sovereign state spanning Punjab, Kashmir, Multan, Peshawar, and Ladakh that reversed centuries of Afghan northwestern incursions.',
    ],
    politicalActivities:
      'Signed the 1809 Treaty of Amritsar with the British East India Company; governed through a religiously impartial cabinet including Fakir Azizuddin and Diwan Dina Nath.',
    militaryCampaigns:
      'Victories at Attock (1813), Multan (1818), Shopian/Kashmir (1819), and Peshawar (1834); modernized infantry and artillery via the Fauj-i-Khas brigade.',
    administration:
      'Struck Nanakshahi coins in the names of the Sikh Gurus rather than his own; extended dharmarth charitable endowments equally across gurdwaras, temples, and mosques.',
    culturalAndReligiousContributions:
      'Funded the gold-plating and marble inlays of Sri Harmandir Sahib (Amritsar) and donated gold to Kashi Vishwanath Temple (Varanasi); chronicled daily in Sohan Lal Suri’s Umdat-ut-Tawarikh.',
    historicalSignificance:
      'Presided over the last major independent sovereign empire of India before full British colonial paramountcy and secured India’s Himalayan Ladakh frontier.',
    relatedEventIds: [],
    sourceIds: ['src-umdat-ut-tawarikh', 'src-grewal-sikhs'],
  },
  {
    id: 'br-ambedkar',
    fullName: 'Dr. Bhimrao Ramji Ambedkar',
    alternateNames: ['Babasaheb Ambedkar'],
    birthDate: '14 April 1891 CE (Mhow)',
    deathDate: '6 December 1956 CE (New Delhi)',
    reignOrActivePeriod: '1916 CE – 1956 CE (Chair, Constitution Drafting Committee 1947–1949)',
    dynastyId: 'maratha',
    periodIds: ['colonial', 'modern'],
    regionIds: ['west', 'north', 'deccan'],
    featured: false,
    status: 'Published',
    familyRelationships: [
      { relation: 'Father', name: 'Subedar Ramji Maloji Sakpal' },
      { relation: 'Mother', name: 'Bhimabai Sakpal' },
    ],
    biography: [
      'Jurist, economist, social reformer, and chief architect of the Constitution of India, Dr. B.R. Ambedkar earned doctorates from Columbia University and the London School of Economics while dedicating his public life to dismantling caste hierarchy and embedding constitutional liberty, equality, and fraternity into modern Indian democracy.',
    ],
    politicalActivities:
      'Led the Mahad Satyagraha (1927), represented depressed classes at the Round Table Conferences (1930–1932), negotiated the Poona Pact (1932), served as independent India’s first Law Minister, and chaired the Drafting Committee of the Constituent Assembly.',
    militaryCampaigns:
      'Not a military figure; led constitutional, civil-rights, and legislative reform movements.',
    administration:
      'Guided the drafting and clause-by-clause defense of the 1950 Constitution of India; his 1923 monograph The Problem of the Rupee informed the conceptual framework of the Reserve Bank of India (1935).',
    culturalAndReligiousContributions:
      'Authored Annihilation of Caste (1936), Who Were the Shudras?, and The Buddha and His Dhamma; led the historic 1956 Navayana Buddhist conversion at Deekshabhoomi, Nagpur.',
    historicalSignificance:
      'Framed the republican constitutional architecture, fundamental rights, and social justice jurisprudence of modern India.',
    relatedEventIds: ['indian-constitution-1950'],
    sourceIds: ['src-bandyopadhyay-plassey'],
  },
];

export const HISTORICAL_EVENTS: HistoricalEvent[] = [
  {
    id: 'seleucid-mauryan-treaty',
    title: 'Seleucid–Mauryan War & Diplomatic Treaty',
    category: 'Treaties',
    dateLabel: 'c. 305 – 303 BCE',
    yearSort: -303,
    approximateDate: true,
    location: 'Indus Basin & Eastern Afghanistan',
    placeId: 'place-taxila',
    regionIds: ['northwest'],
    periodId: 'ancient',
    dynastyIds: ['maurya'],
    figureIds: ['chandragupta-maurya'],
    chapterIds: ['ch-maurya-01', 'ch-maurya-02'],
    status: 'Published',
    background:
      'Following the Partition of Babylon after Alexander’s death, Seleucus I Nicator sought to reassert Macedonian authority over the eastern satrapies bordering the Indus.',
    causes: [
      'Chandragupta Maurya’s expulsion of Macedonian prefects from Punjab and Sindh.',
      'Seleucus I’s bid to reclaim Alexander’s easternmost provinces.',
    ],
    sequenceOfEvents: [
      'Seleucus crossed the Indus c. 305 BCE and encountered the formidable Mauryan military apparatus.',
      'No detailed battle narrative survives, but the resulting peace treaty (c. 303 BCE) clearly favored Mauryan territorial expansion.',
      'Seleucus ceded Arachosia (Kandahar), Gedrosia (Balochistan), Paropamisadae (Kabul valley), and parts of Aria to Chandragupta.',
      'Chandragupta provided 500 trained war elephants—which proved decisive for Seleucus at the Battle of Ipsus (301 BCE)—and established an epigamia marriage pact and permanent embassy.',
    ],
    consequences: [
      'Anchored the Mauryan northwestern frontier along the Hindu Kush for over a century.',
      'Brought Greek envoy Megasthenes to Pataliputra, yielding the Indica.',
      'Facilitated Greek and Aramaic bilingual epigraphy under Ashoka at Kandahar.',
    ],
    historicalSignificance:
      'Marked one of antiquity’s earliest parity diplomatic treaties between an Indian empire and a Mediterranean Hellenistic power.',
    epistemicStatus: 'Established Evidence',
    sourceIds: ['src-indica-megasthenes', 'src-upinder-singh'],
  },
  {
    id: 'kalinga-war',
    title: 'The Kalinga War',
    category: 'Battles and Wars',
    dateLabel: 'c. 261 BCE (Ashoka’s 8th Regnal Year)',
    yearSort: -261,
    approximateDate: true,
    location: 'Kalinga (Modern Odisha & Northern Coastal Andhra)',
    placeId: 'place-tosali',
    regionIds: ['east'],
    periodId: 'ancient',
    dynastyIds: ['maurya'],
    figureIds: ['ashoka'],
    chapterIds: ['ch-maurya-03'],
    status: 'Published',
    background:
      'Kalinga controlled vital eastern maritime ports and the coastal land corridor linking Magadha to peninsular South India, having asserted independence after the fall of the Nandas.',
    causes: [
      'Mauryan geopolitical ambition to secure Bay of Bengal commerce and southern land routes.',
      'Kalinga’s fiercely defended regional autonomy and strong military capability.',
    ],
    sequenceOfEvents: [
      'In his eighth regnal year (c. 261 BCE), Ashoka launched a full-scale imperial invasion of Kalinga.',
      'Major Rock Edict XIII records ferocious resistance resulting in 150,000 captives deported, 100,000 slain in combat, and many times more dying from subsequent famine and disease.',
      'Kalinga was annexed as an eastern province administered from Tosali (Dhauli) and Samapa (Jaugada).',
      'Rather than inscribing triumphalist propaganda in Kalinga, Ashoka replaced Rock Edict XIII locally with Separate Kalinga Edicts instructing officers to govern with impartiality and paternal care.',
    ],
    consequences: [
      'Triggered Ashoka’s publicly inscribed remorse and pivot from military conquest (bherighosha) to ethical persuasion (dhammaghosha).',
      'Accelerated imperial dissemination of Dhamma edicts and diplomatic missions across Asia and the Hellenistic world.',
    ],
    historicalSignificance:
      'Rare instance in ancient world history where a victorious emperor publicly inscribed the human toll of his own war in stone.',
    epistemicStatus: 'Established Evidence',
    sourceIds: ['src-ashokan-edicts', 'src-thapar-ashoka'],
  },
  {
    id: 'third-buddhist-council',
    title: 'Third Buddhist Council at Pataliputra',
    category: 'Religious Developments',
    dateLabel: 'c. 250 BCE',
    yearSort: -250,
    approximateDate: true,
    location: 'Asokarama, Pataliputra (Modern Patna)',
    placeId: 'place-pataliputra',
    regionIds: ['north'],
    periodId: 'ancient',
    dynastyIds: ['maurya'],
    figureIds: ['ashoka'],
    chapterIds: ['ch-maurya-03'],
    status: 'Published',
    background:
      'Increased royal patronage under Ashoka attracted unorthodox entrants into the Buddhist Sangha, generating doctrinal disputes and disruption of monastic uposatha observances.',
    causes: [
      'Doctrinal schisms within the rapidly expanding Buddhist monastic community.',
      'Imperial interest in maintaining Sangha discipline (corroborated by the Schism Edict at Sarnath, Sanchi, and Kaushambi).',
    ],
    sequenceOfEvents: [
      'According to Pali chronicles (Dipavamsa, Mahavamsa), Elder Moggaliputta Tissa presided over the council at Pataliputra under Ashoka’s patronage.',
      'Doctrinal positions were vetted and compiled into the Kathavatthu of the Abhidhamma Pitaka.',
      'Following the council, monastic missions were sent to Kashmir–Gandhara, Maharashtra, Suvarnabhumi, and Sri Lanka (led by Mahinda).',
    ],
    consequences: [
      'Codified the Theravada canonical tradition and catalyzed the international spread of Buddhism to Sri Lanka and Central Asia.',
    ],
    historicalSignificance:
      'Transforming Buddhism from a Gangetic Shramana movement into a pan-Asian religious civilization (note: historians observe the council is recorded in Pali chronicles rather than directly named in Ashokan edicts, though the Schism Edicts corroborate Ashoka’s concern for Sangha unity).',
    epistemicStatus: 'Scholarly Interpretation',
    sourceIds: ['src-ashokan-edicts', 'src-thapar-ashoka'],
  },
  {
    id: 'aryabhatiya-composition',
    title: 'Composition of the Aryabhatiya',
    category: 'Scientific Achievements',
    dateLabel: '499 CE (explicitly dated by author to age 23)',
    yearSort: 499,
    approximateDate: false,
    location: 'Kusumapura (Pataliputra region, Bihar)',
    placeId: 'place-pataliputra',
    regionIds: ['north'],
    periodId: 'ancient',
    dynastyIds: ['gupta'],
    figureIds: [],
    chapterIds: ['ch-gupta-03'],
    status: 'Published',
    background:
      'During the late Gupta period, mathematical astronomy (siddhanta) evolved beyond earlier ritual calendars into quantitative spherical geometry and computational algebra.',
    causes: [
      'Maturation of Sanskrit algorithmic versification and decimal place-value calculation.',
      'Need for accurate planetary ephemerides and eclipse prediction.',
    ],
    sequenceOfEvents: [
      'In 499 CE, 23-year-old astronomer-mathematician Aryabhata composed the 121-verse Aryabhatiya in four sections: Gitikapada, Ganitapada, Kalakriyapada, and Golapada.',
      'Calculated pi accurately to 3.1416 (62832/20000), formulated sine-difference tables (ardha-jya), and solved indeterminate linear equations (kuttaka).',
      'Proposed that the apparent westward motion of fixed stars results from Earth’s rotation on its axis, and explained solar and lunar eclipses strictly through Earth and Moon shadows rather than mythological Rahu.',
    ],
    consequences: [
      'Generated centuries of Sanskrit commentaries (Bhaskara I, Nilakantha Somayaji) and was translated into Arabic (Zij al-Arjabhar) in Abbasid Baghdad, influencing global mathematics.',
    ],
    historicalSignificance:
      'Foundational milestone of world mathematics, trigonometry, and observational astronomy.',
    epistemicStatus: 'Established Evidence',
    sourceIds: ['src-aryabhatiya', 'src-upinder-singh'],
  },
  {
    id: 'chola-srivijaya-expedition',
    title: 'Chola Naval Expedition to Srivijaya',
    category: 'Battles and Wars',
    dateLabel: '1025 CE',
    yearSort: 1025,
    approximateDate: false,
    location: 'Malacca Strait, Sumatra & Malay Peninsula (Palembang, Kadaram/Kedah)',
    placeId: 'place-nagapattinam',
    regionIds: ['south'],
    periodId: 'early-medieval',
    dynastyIds: ['chola'],
    figureIds: ['rajendra-chola-i'],
    chapterIds: ['ch-chola-03'],
    status: 'Published',
    background:
      'After decades of cordial ties (evidenced by the Leiden Copper Plates), maritime commercial rivalry escalated as Srivijaya sought to monopolize Strait of Malacca toll-gates between Indian Ocean merchant guilds and Song China.',
    causes: [
      'Srivijayan restrictions and levies on Tamil merchant guilds (Ayyavole, Manigramam) trading with Song China.',
      'Geopolitical competition over maritime prestige and Khmer diplomatic alignment.',
    ],
    sequenceOfEvents: [
      'Rajendra Chola I dispatched a large blue-water fleet from Nagapattinam across the Bay of Bengal using monsoon winds.',
      'As recorded in the Thanjavur inscription of 1030–31 CE, Chola forces struck Srivijaya’s capital (Palembang), captured King Sangrama Vijayottungavarman, and raided 13 additional strategic ports including Pannai, Malaiyur, Lamuri, and Kadaram (Kedah).',
      'Rather than establishing permanent direct colonial administration, the Cholas restored tributary commercial openness and returned with maritime prestige.',
    ],
    consequences: [
      'Weakened Srivijaya’s monopoly over the Malacca Strait and expanded Tamil merchant guild presence across Sumatra (Loboe Toewa inscription, 1088 CE) and Quanzhou in China.',
    ],
    historicalSignificance:
      'One of the boldest long-range naval expeditions in medieval world history.',
    epistemicStatus: 'Established Evidence',
    sourceIds: ['src-thanjavur-inscriptions', 'src-sastri-cholas'],
  },
  {
    id: 'ahom-founding-1228',
    title: 'Arrival of Chaolung Sukaphaa & Foundation of the Ahom Polity',
    category: 'Political Developments',
    dateLabel: '1228 CE (Capital at Charaideo established 1253 CE)',
    yearSort: 1228,
    approximateDate: false,
    location: 'Patkai Pass to Upper Brahmaputra Valley (Charaideo, Assam)',
    placeId: 'place-charaideo',
    regionIds: ['northeast'],
    periodId: 'medieval',
    dynastyIds: ['ahom'],
    figureIds: ['chaolung-sukaphaa'],
    chapterIds: ['ch-ahom-01'],
    status: 'Published',
    background:
      'Following the political fragmentation of ancient Kamarupa, Upper Assam comprised autonomous Moran, Borahi, Chutia, Kachari, and Baro-Bhuyan polities.',
    causes: [
      'Succession and territorial expansion dynamics within the Tai-Shan polity of Mong Mao.',
      'Search for fertile, sparsely reclaimed wet-rice floodplains west of the Patkai range.',
    ],
    sequenceOfEvents: [
      'Sukaphaa crossed the Patkai hills in 1228 CE with nobles, artisans, and warriors, keeping meticulous chronicle entries.',
      'Instead of displacing local populations, he pursued accommodation, intermarriage, and wet-rice agricultural reclamation alongside Moran and Borahi communities.',
      'After testing multiple riverine sites (Tipam, Habung, Simaluguri) for flood resilience, he consecrated Charaideo as the permanent capital in 1253 CE.',
    ],
    consequences: [
      'Inaugurated 598 years of uninterrupted Ahom governance and catalyzed the long-term ethnogenesis of modern Assamese society.',
    ],
    historicalSignificance:
      'Defines the historical transition of the Brahmaputra Valley into a unified, chronicle-documented medieval state.',
    epistemicStatus: 'Established Evidence',
    sourceIds: ['src-buranjis', 'src-gait-assam'],
  },
  {
    id: 'battle-of-talikota',
    title: 'Battle of Talikota (Rakshasa-Tangadi)',
    category: 'Battles and Wars',
    dateLabel: '23 January 1565 CE',
    yearSort: 1565,
    approximateDate: false,
    location: 'Near Rakkasagi & Tangadagi, north of Krishna River (Northern Karnataka)',
    placeId: 'place-hampi',
    regionIds: ['deccan', 'south'],
    periodId: 'early-modern',
    dynastyIds: ['vijayanagara', 'bahmani'],
    figureIds: [],
    chapterIds: ['ch-vjn-04'],
    status: 'Published',
    background:
      'For decades, Vijayanagara regent Aliya Rama Raya played the rival Deccan Sultanates (Bijapur, Ahmadnagar, Golconda, Bidar) against one another through shifting alliances and interventions.',
    causes: [
      'Resentment among Deccan sultans over Rama Raya’s assertive diplomatic interventions, particularly following the joint sack of Ahmadnagar.',
      'Strategic coalition cemented through matrimonial alliances among Bijapur, Ahmadnagar, Golconda, and Bidar.',
    ],
    sequenceOfEvents: [
      'The allied Deccan Sultanates crossed the Krishna River and engaged the large Vijayanagara army near Rakkasagi–Tangadagi on 23 January 1565.',
      'Initial Vijayanagara advances were halted by massed sultanate artillery (commanded by Chalabi Rumi Khan) and the decisive defection of two Muslim cavalry commanders (the Gilani brothers) inside Rama Raya’s army.',
      'The octogenarian Rama Raya was captured and executed, causing the imperial line to collapse.',
      'Tirumala evacuated the royal treasury southward to Penukonda while the undefended metropolis of Hampi was systematically plundered and abandoned.',
    ],
    consequences: [
      'Ended Hampi’s status as imperial capital; shifted Vijayanagara’s Aravidu court southward to Penukonda and Chandragiri.',
      'Accelerated the rise of autonomous Nayaka states in Madurai, Thanjavur, Ikkeri, and Mysore.',
    ],
    historicalSignificance:
      'Watershed geopolitical turning point of sixteenth-century peninsular India, though modern historiography stresses Vijayanagara survived another eighty years in the south rather than vanishing overnight.',
    epistemicStatus: 'Established Evidence',
    sourceIds: ['src-stein-vijayanagara', 'src-wagoner-sultan'],
  },
  {
    id: 'treaty-of-purandar',
    title: 'Treaty of Purandar',
    category: 'Treaties',
    dateLabel: '11 June 1665 CE',
    yearSort: 1665,
    approximateDate: false,
    location: 'Purandar Fort (near Pune, Maharashtra)',
    placeId: 'place-raigad',
    regionIds: ['deccan', 'west'],
    periodId: 'early-modern',
    dynastyIds: ['maratha', 'mughal'],
    figureIds: ['shivaji-maharaj'],
    chapterIds: ['ch-maratha-01'],
    status: 'Published',
    background:
      'Alarmed by Shivaji’s raid on Shaista Khan (1663) and sack of Surat (1664), Emperor Aurangzeb dispatched his premier Rajput general Mirza Raja Jai Singh I of Amber to subdue the Maratha state.',
    causes: [
      'Jai Singh’s meticulous diplomatic encirclement and heavy siege of Purandar Fort (defended heroically by Murarbaji Deshpande).',
      'Shivaji’s pragmatic calculation to preserve his core cadre and civilian population rather than risk total annihilation.',
    ],
    sequenceOfEvents: [
      'Following fierce fighting at Vajragad and Purandar, Shivaji entered negotiations with Jai Singh I on 11 June 1665.',
      'Shivaji agreed to cede 23 of his 35 forts to the Mughals, retaining 12 core forts including Rajgad and Torna.',
      'Sambhaji was granted a Mughal mansab of 5,000, while Shivaji was exempted from personal imperial court attendance initially, though Jai Singh later persuaded him to visit Agra in 1666.',
    ],
    consequences: [
      'Led directly to Shivaji’s fateful 1666 visit to Agra, house arrest, daring escape, and subsequent recovery of nearly all ceded forts by 1670.',
    ],
    historicalSignificance:
      'Demonstrates Shivaji’s strategic realism—accepting temporary tactical concessions to preserve long-term sovereign capacity.',
    epistemicStatus: 'Established Evidence',
    sourceIds: ['src-sabhasad-bakhar', 'src-sarkar-shivaji'],
  },
  {
    id: 'battle-of-saraighat',
    title: 'Battle of Saraighat',
    category: 'Resistance Movements',
    dateLabel: 'March 1671 CE',
    yearSort: 1671,
    approximateDate: false,
    location: 'Saraighat on the Brahmaputra River (Guwahati, Assam)',
    placeId: 'place-saraighat',
    regionIds: ['northeast'],
    periodId: 'early-modern',
    dynastyIds: ['ahom', 'mughal'],
    figureIds: ['lachit-borphukan'],
    chapterIds: ['ch-ahom-03'],
    status: 'Published',
    background:
      'Following Mir Jumla’s 1662–63 campaign and the Ahom recapture of Guwahati in 1667, Aurangzeb sent a massive imperial force under Raja Ram Singh I of Amber to reconquer Assam.',
    causes: [
      'Mughal determination to reassert imperial control over Guwahati and the Brahmaputra corridor.',
      'Ahom strategic decision to fight strictly on riverine and fortified terrain where Mughal cavalry was neutralized.',
    ],
    sequenceOfEvents: [
      'After two years of stalemate and the heavy Ahom land defeat at Alaboi (1669), Mughal forces attempted a decisive riverine assault through the narrow Saraighat gorge of the Brahmaputra in March 1671.',
      'Initially demoralized by the Mughal fleet’s advance while Lachit Borphukan lay severely ill, some Ahom boats began retreating toward Kajali.',
      'Rising from his sickbed, Lachit boarded his war-boat, commanded his troops to fight with him or throw him into the river, and led a converging triangular riverine counterattack using agile bachari war-boats and concealed riverbank artillery.',
      'The crowded Mughal navy was shattered, forcing Ram Singh to retreat westward to Rangamati.',
    ],
    consequences: [
      'Permanently halted Mughal ambitions to conquer Upper Assam; followed by final expulsion of Mughal forces from Guwahati at Itakhuli (1682 CE).',
    ],
    historicalSignificance:
      'A textbook triumph of terrain-adapted riverine warfare and strategic patience in early modern military history.',
    epistemicStatus: 'Established Evidence',
    sourceIds: ['src-buranjis', 'src-bhuyan-lachit', 'src-gait-assam'],
  },
  {
    id: 'coronation-of-shivaji',
    title: 'Coronation of Chhatrapati Shivaji Maharaj at Raigad',
    category: 'Cultural Events',
    dateLabel: '6 June 1674 CE',
    yearSort: 1674,
    approximateDate: false,
    location: 'Raigad Fort (Sahyadri Range, Maharashtra)',
    placeId: 'place-raigad',
    regionIds: ['deccan', 'west'],
    periodId: 'early-modern',
    dynastyIds: ['maratha'],
    figureIds: ['shivaji-maharaj'],
    chapterIds: ['ch-maratha-02'],
    status: 'Published',
    background:
      'Despite exercising de facto sovereignty for two decades, Shivaji lacked formal consecrated royal status recognized under classical Indic jurisprudence and interstate diplomacy.',
    causes: [
      'Need to assert legitimate sovereign status equal to the Mughal Emperor and Deccan Sultans rather than being dismissed as a rebel jagirdar.',
      'Institutionalization of Maratha administrative law, currency, and diplomatic treaty-making authority.',
    ],
    sequenceOfEvents: [
      'Presided over by renowned Varanasi scholar Gagabhatta on 6 June 1674 (Jyeshtha Shuddha Trayodashi, Shaka 1596) atop Raigad Fort.',
      'Attended by diplomats, scholars, ministers, and English East India Company envoy Henry Oxenden (whose diary provides an independent eyewitness record).',
      'Shivaji assumed the sovereign title Chhatrapati, inaugurated the Rajyabhisheka era, issued gold hon and copper shivarai coins, and formalized the Ashtapradhan council.',
    ],
    consequences: [
      'Legitimized Hindavi Swarajya as an independent sovereign state with formal diplomatic standing across India and European trading companies.',
    ],
    historicalSignificance:
      'Constitutional birth moment of the sovereign Maratha Empire.',
    epistemicStatus: 'Established Evidence',
    sourceIds: ['src-sabhasad-bakhar', 'src-sarkar-shivaji'],
  },
  {
    id: 'battle-of-plassey',
    title: 'Battle of Plassey',
    category: 'Battles and Wars',
    dateLabel: '23 June 1757 CE',
    yearSort: 1757,
    approximateDate: false,
    location: 'Palashi (Plassey), on the Bhagirathi River, Bengal',
    placeId: 'place-plassey',
    regionIds: ['east'],
    periodId: 'colonial',
    dynastyIds: ['mughal'],
    figureIds: [],
    chapterIds: [],
    status: 'Published',
    background:
      'Disputes over British East India Company abuse of duty-free dastak trading privileges and unauthorized fortification of Calcutta led Nawab Siraj-ud-Daulah to seize Fort William in 1756.',
    causes: [
      'Conflict between Bengali fiscal sovereignty and East India Company commercial militarization.',
      'Clandestine conspiracy engineered by Robert Clive with Mir Jafar, Jagat Seth banking house, and Omichund.',
    ],
    sequenceOfEvents: [
      'On 23 June 1757, Robert Clive’s ~3,000 troops met Siraj-ud-Daulah’s ~50,000-strong army near Palashi.',
      'While loyal commanders Mir Madan and Mohanlal fought fiercely, the bulk of the Nawab’s forces under Mir Jafar, Rai Durlabh, and Yar Lutuf Khan stood inactive per their secret agreement with Clive.',
      'After Mir Madan fell and monsoon rain soaked unprotected Bengali powder stores, Siraj-ud-Daulah’s lines collapsed; he was later captured and killed.',
    ],
    consequences: [
      'Installed Mir Jafar as client Nawab, opening Bengal’s vast treasury and revenue surplus to finance British East India Company military expansion across India.',
    ],
    historicalSignificance:
      'Pivotal transition transforming a European trading corporation into a territorial colonial ruler in South Asia.',
    epistemicStatus: 'Established Evidence',
    sourceIds: ['src-bandyopadhyay-plassey'],
  },
  {
    id: 'revolt-of-1857',
    title: 'The Great Uprising of 1857',
    category: 'Revolutions',
    dateLabel: '10 May 1857 – 1858 CE',
    yearSort: 1857,
    approximateDate: false,
    location: 'Meerut, Delhi, Awadh (Lucknow), Kanpur, Jhansi, Bihar (Arrah), and Central India',
    placeId: 'place-delhi',
    regionIds: ['north', 'east', 'west'],
    periodId: 'colonial',
    dynastyIds: ['mughal', 'maratha'],
    figureIds: [],
    chapterIds: [],
    status: 'Published',
    background:
      'A century of East India Company annexations (Doctrine of Lapse, annexation of Awadh in 1856), agrarian impoverishment, missionary anxieties, and sepoy grievances converged across northern and central India.',
    causes: [
      'Annexation of Awadh and dispossession of traditional landed talukdars and rulers (Jhansi, Satara, Nagpur).',
      'Peasant distress under rigid colonial revenue extraction and military pay/overseas service grievances.',
      'Immediate spark: greased Enfield rifle cartridges offending both Hindu and Muslim sepoys.',
    ],
    sequenceOfEvents: [
      'Mutiny erupted at Meerut on 10 May 1857; sepoys marched to Delhi and proclaimed elderly Mughal emperor Bahadur Shah Zafar as symbolic sovereign.',
      'Civil and military insurrections spread rapidly across Lucknow (Begum Hazrat Mahal), Kanpur (Nana Saheb, Tatya Tope), Jhansi (Rani Lakshmibai), and Bihar (Kunwar Singh).',
      'British forces recaptured Delhi in September 1857 and suppressed major resistance through 1858 with severe reprisals.',
    ],
    consequences: [
      'Government of India Act 1858 dissolved East India Company rule and transferred sovereignty directly to the British Crown.',
      'Reorganized the colonial army and ended formal annexations of remaining princely states.',
    ],
    historicalSignificance:
      'The most extensive anti-colonial armed uprising against nineteenth-century European imperialism anywhere in Asia.',
    epistemicStatus: 'Established Evidence',
    sourceIds: ['src-bandyopadhyay-plassey'],
  },
  {
    id: 'indian-independence-1947',
    title: 'Indian Independence & Constitutional Transition',
    category: 'Political Developments',
    dateLabel: '15 August 1947 CE',
    yearSort: 1947,
    approximateDate: false,
    location: 'New Delhi and across the Indian Subcontinent',
    placeId: 'place-delhi',
    regionIds: ['north', 'northwest', 'east', 'west', 'south', 'deccan', 'northeast'],
    periodId: 'modern',
    dynastyIds: [],
    figureIds: [],
    chapterIds: [],
    status: 'Published',
    background:
      'Decades of mass nationalist mobilization, civil disobedience, revolutionary resistance, World War II economic exhaustion of Britain, and the 1946 naval mutiny made continued colonial rule untenable.',
    causes: [
      'Sustained anti-colonial movement across diverse ideological streams.',
      'Breakdown of imperial military-administrative legitimacy after World War II and failure of Cabinet Mission federal negotiations.',
    ],
    sequenceOfEvents: [
      'Indian Independence Act passed by the British Parliament in July 1947 implementing the Mountbatten Plan.',
      'Midnight 14–15 August 1947: Sovereign transfer of power establishing independent India alongside the Partition creating Pakistan.',
      'Followed by rapid integration of princely states and enactment of the Constitution of India on 26 January 1950.',
    ],
    consequences: [
      'Established the world’s largest constitutional democracy grounded in universal adult franchise, alongside the profound human tragedy of Partition’s displacement and violence.',
    ],
    historicalSignificance:
      'Inaugurated modern democratic self-rule across South Asia and accelerated global decolonization across Asia and Africa.',
    epistemicStatus: 'Established Evidence',
    sourceIds: ['src-bandyopadhyay-plassey'],
  },
];

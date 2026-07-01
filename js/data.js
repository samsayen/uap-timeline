/* ============================================================
   The UAP Timeline — curated dataset
   Plain script (no module) so the app also works over file://.
   year: negative = BCE. Events are sorted by year at render time.
   wikipedia: English Wikipedia article title for the live summary
   fetch in the popover (optional).
   ============================================================ */

window.UAP_DATA = {

  eras: [
    { id: "ancient",         label: "Ancient Skies",              range: "Deep past – 500 CE" },
    { id: "premodern",       label: "Medieval & Early Modern",    range: "500 – 1800" },
    { id: "airship",         label: "Airships & Foo Fighters",    range: "1800 – 1946" },
    { id: "dawn",            label: "The Saucer Era Dawns",       range: "1947 – 1959" },
    { id: "contact-era",     label: "Contact & Close Encounters", range: "1960 – 1979" },
    { id: "wave",            label: "Waves & Cover-up Claims",    range: "1980 – 1999" },
    { id: "disclosure-era",  label: "The Road to Disclosure",     range: "2000 – 2016" },
    { id: "contemporary",    label: "The UAP Era",                range: "2017 – present" }
  ],

  categories: {
    ancient:    { label: "Ancient & Mythic",      cssVar: "--cat-ancient" },
    sighting:   { label: "Sightings & Waves",     cssVar: "--cat-sighting" },
    military:   { label: "Military Encounters",   cssVar: "--cat-military" },
    government: { label: "Government & Secrecy",  cssVar: "--cat-government" },
    contact:    { label: "Contact & Abduction",   cssVar: "--cat-contact" },
    science:    { label: "Science & SETI",        cssVar: "--cat-science" },
    culture:    { label: "Culture & Media",       cssVar: "--cat-culture" },
    disclosure: { label: "Disclosure Politics",   cssVar: "--cat-disclosure" }
  },

  events: [

    /* ================= ANCIENT SKIES ================= */

    {
      id: "sky-beings-rock-art",
      title: "Sky Beings in Rock Art",
      year: -8000, dateLabel: "Prehistory",
      era: "ancient", categories: ["ancient", "contact"],
      figures: ["Aboriginal Wandjina painters", "Sego Canyon artists"],
      summary: "Rock art around the world — the halo-headed Wandjina cloud spirits of Australia, the elongated figures of Sego Canyon, the 'Martian god' of Tassili n'Ajjer — depicts beings that came from the sky.",
      significance: "Ancient-astronaut enthusiasts read these figures as visitors; anthropologists read them as spirit beings from trance and myth. Either way, they show that beings descending from the sky is one of humanity's oldest and most universal images — the deep cultural soil in which every later alien narrative grows.",
      connections: ["anunnaki-sumer", "chariots-of-gods", "vallee-magonia"],
      wikipedia: "Wandjina",
      references: [
        { label: "Wandjina cloud spirits", url: "https://en.wikipedia.org/wiki/Wandjina" },
        { label: "Tassili n'Ajjer rock art", url: "https://en.wikipedia.org/wiki/Tassili_n%27Ajjer" }
      ]
    },

    {
      id: "anunnaki-sumer",
      title: "The Anunnaki of Sumer",
      year: -2100, dateLabel: "c. 2100 BCE",
      era: "ancient", categories: ["ancient"],
      figures: ["Sumerian scribes", "Zecharia Sitchin (interpreter)"],
      summary: "Mesopotamian tablets describe the Anunnaki, powerful deities who descended from the heavens and shaped humanity's fate — texts later reinterpreted by Zecharia Sitchin as records of alien genetic engineers.",
      significance: "The Anunnaki became the cornerstone of the modern ancient-astronaut mythos. Assyriologists reject Sitchin's translations wholesale, but the case shows how genuine ancient texts about sky-gods become raw material for 20th-century alien narratives — a pattern repeated across the whole timeline.",
      connections: ["sitchin-twelfth-planet", "chariots-of-gods", "sky-beings-rock-art"],
      wikipedia: "Anunnaki",
      references: [
        { label: "Anunnaki", url: "https://en.wikipedia.org/wiki/Anunnaki" },
        { label: "Zecharia Sitchin", url: "https://en.wikipedia.org/wiki/Zecharia_Sitchin" }
      ]
    },

    {
      id: "tulli-papyrus",
      title: "The Tulli Papyrus: Fiery Disks over Egypt",
      year: -1440, dateLabel: "c. 1440 BCE (alleged)",
      era: "ancient", categories: ["ancient", "sighting"],
      figures: ["Thutmose III (alleged)", "Alberto Tulli"],
      summary: "A disputed transcription attributed to the reign of Thutmose III describes 'circles of fire' appearing in the sky over Egypt for days before departing upward.",
      significance: "Often cited as the oldest written UFO report, the papyrus itself has never been produced and Egyptologists consider it a probable modern fabrication. It is the perfect early lesson in ufology's core problem: extraordinary documents whose chain of custody dissolves under scrutiny.",
      connections: ["ezekiel-wheel", "roman-sky-prodigies"],
      wikipedia: "Tulli_Papyrus",
      references: [
        { label: "Tulli Papyrus", url: "https://en.wikipedia.org/wiki/Tulli_Papyrus" }
      ]
    },

    {
      id: "ezekiel-wheel",
      title: "Ezekiel's Wheel",
      year: -593, dateLabel: "c. 593 BCE",
      era: "ancient", categories: ["ancient", "contact"],
      figures: ["Ezekiel"],
      summary: "By the river Chebar, the prophet Ezekiel saw a whirlwind, four living creatures, and gleaming wheels within wheels that moved without turning — a vision that has fascinated readers for 2,600 years.",
      significance: "Ezekiel's merkabah became the ur-text of biblical UFO interpretation: NASA engineer Josef Blumrich famously set out to debunk the spacecraft reading and instead wrote a book endorsing it. Theologians read a throne-vision of God; ufologists read a landing. The passage marks how the same sky experience supports radically different frames.",
      connections: ["fatima-1917", "vallee-magonia", "tulli-papyrus"],
      wikipedia: "Ezekiel",
      references: [
        { label: "Ezekiel's vision (Merkabah)", url: "https://en.wikipedia.org/wiki/Merkabah_mysticism" },
        { label: "Blumrich, The Spaceships of Ezekiel", url: "https://en.wikipedia.org/wiki/The_Spaceships_of_Ezekiel" }
      ]
    },

    {
      id: "vimana-epics",
      title: "Vimanas: Flying Palaces of the Epics",
      year: -400, dateLabel: "c. 400 BCE",
      era: "ancient", categories: ["ancient", "culture"],
      figures: ["Vyasa (trad.)", "Valmiki (trad.)"],
      summary: "The Ramayana and Mahabharata describe vimanas — flying palaces and chariots of the gods, including Ravana's Pushpaka that 'traveled everywhere at will.'",
      significance: "Vimanas are a staple of ancient-astronaut literature as supposed evidence of prehistoric aircraft. Sanskrit scholars see poetic celestial imagery, and the oft-cited 'Vaimanika Shastra' engineering text was shown to be a 20th-century composition. The vimana debate distills the clash between mythological and technological readings of scripture.",
      connections: ["chariots-of-gods", "anunnaki-sumer", "sky-beings-rock-art"],
      wikipedia: "Vimana",
      references: [
        { label: "Vimana", url: "https://en.wikipedia.org/wiki/Vimana" },
        { label: "Vaimanika Shastra", url: "https://en.wikipedia.org/wiki/Vaimanika_Shastra" }
      ]
    },

    {
      id: "roman-sky-prodigies",
      title: "Roman Prodigies: Ships & Shields in the Sky",
      year: -218, dateLabel: "218 BCE onward",
      era: "ancient", categories: ["ancient", "sighting"],
      figures: ["Livy", "Pliny the Elder", "Julius Obsequens"],
      summary: "Roman chroniclers soberly recorded phantom ships gleaming in the sky over Rome, round shields ('clipei') crossing the heavens, and armies seen battling in the clouds.",
      significance: "These prodigy lists are among the earliest systematically recorded aerial anomalies — noted by state officials because they mattered to public religion. Classicists read meteors, sundogs, and portent-psychology; ufologists read a pre-modern sighting catalog. Rome shows that careful record-keeping of strange skies is far older than 1947.",
      connections: ["nuremberg-1561", "tulli-papyrus", "kenneth-arnold"],
      wikipedia: "Julius_Obsequens",
      references: [
        { label: "Julius Obsequens, Book of Prodigies", url: "https://en.wikipedia.org/wiki/Julius_Obsequens" }
      ]
    },

    {
      id: "nazca-lines",
      title: "The Nazca Lines",
      year: -100, dateLabel: "c. 200 BCE – 500 CE",
      era: "ancient", categories: ["ancient", "culture"],
      figures: ["Nazca culture", "Maria Reiche", "Erich von Däniken (interpreter)"],
      summary: "Across the Peruvian desert, the Nazca etched hundreds of enormous geoglyphs — hummingbirds, monkeys, and ruler-straight lines running for miles — fully visible only from above.",
      significance: "Von Däniken made the lines famous as 'runways for the gods,' the flagship exhibit of ancient-astronaut theory. Archaeology ties them to water ritual and processional walking, but their scale and aerial legibility keep the question alive in popular imagination: who were they meant to be seen by?",
      connections: ["chariots-of-gods", "pumapunku", "sky-beings-rock-art"],
      wikipedia: "Nazca_lines",
      references: [
        { label: "Nazca Lines", url: "https://en.wikipedia.org/wiki/Nazca_lines" },
        { label: "Maria Reiche", url: "https://en.wikipedia.org/wiki/Maria_Reiche" }
      ]
    },

    {
      id: "pumapunku",
      title: "Puma Punku & the Precision-Cut Stones",
      year: 550, dateLabel: "c. 550 CE",
      era: "ancient", categories: ["ancient"],
      figures: ["Tiwanaku culture"],
      summary: "The H-blocks of Puma Punku in Bolivia — andesite cut with interior right angles and drill-straight grooves — are so precise that ancient-astronaut writers claim they required machine tools.",
      significance: "Puma Punku is the modern era's favorite 'impossible masonry' case. Archaeologists have replicated the techniques with stone and bronze tools and abrasives, but the site remains a touchstone in the debate over whether we underestimate ancient ingenuity — or ancient help.",
      connections: ["nazca-lines", "chariots-of-gods"],
      wikipedia: "Pumapunku",
      references: [
        { label: "Puma Punku", url: "https://en.wikipedia.org/wiki/Pumapunku" },
        { label: "Tiwanaku", url: "https://en.wikipedia.org/wiki/Tiwanaku" }
      ]
    },

    /* ================= MEDIEVAL & EARLY MODERN ================= */

    {
      id: "yoritsune-1235",
      title: "General Yoritsune's Dancing Lights",
      year: 1235, dateLabel: "1235",
      era: "premodern", categories: ["sighting", "military"],
      figures: ["Kujō Yoritsune", "Kamakura astronomers"],
      summary: "Mysterious lights swung and circled in the night sky over the camp of shogun Kujō Yoritsune in Japan. His advisers investigated and reassured him: 'It is only the wind making the stars sway.'",
      significance: "Often cited as history's first official UFO investigation — complete with history's first debunking. The episode is a miniature of everything that followed: a military commander, anomalous lights, a staff inquiry, and a mundane explanation that satisfies no one.",
      connections: ["project-sign", "condon-report", "roman-sky-prodigies"],
      wikipedia: "Kuj%C5%8D_Yoritsune",
      references: [
        { label: "Kujō Yoritsune", url: "https://en.wikipedia.org/wiki/Kuj%C5%8D_Yoritsune" }
      ]
    },

    {
      id: "columbus-light-1492",
      title: "Columbus and the Light on the Water",
      year: 1492, dateLabel: "October 11, 1492",
      era: "premodern", categories: ["sighting"],
      figures: ["Christopher Columbus", "Pedro Gutiérrez"],
      summary: "Hours before landfall in the New World, Columbus recorded a light 'like a little wax candle rising and falling' in the darkness ahead — seen by a second witness, then gone.",
      significance: "A minor mystery with maximal symbolism: an anomalous light on the eve of a world-changing contact between civilizations. Explanations range from torches ashore to bioluminescence, but ufology adopted the episode as an emblem — first contact stories, it suggests, always begin with an unexplained light.",
      connections: ["boston-lights-1639", "kenneth-arnold"],
      wikipedia: "Christopher_Columbus",
      references: [
        { label: "Columbus's journal, first voyage", url: "https://en.wikipedia.org/wiki/Voyages_of_Christopher_Columbus" }
      ]
    },

    {
      id: "nuremberg-1561",
      title: "The Nuremberg Celestial Spectacle",
      year: 1561, dateLabel: "April 14, 1561",
      era: "premodern", categories: ["sighting", "culture"],
      figures: ["Hans Glaser (broadsheet artist)"],
      summary: "At dawn, the citizens of Nuremberg reported the sky filled with spheres, crosses, rods, and two great arcs that appeared to battle one another before falling to earth 'as if all on fire.'",
      significance: "Preserved in a famous illustrated broadsheet, Nuremberg 1561 is the archetypal pre-modern mass sighting. Astronomers suggest a sun-dog display; Jung analyzed it as collective vision; ufologists see an aerial battle. It anchors the argument that strange skies long predate aviation and Cold War anxiety.",
      connections: ["basel-1566", "jung-flying-saucers", "belgian-wave"],
      wikipedia: "1561_celestial_phenomenon_over_Nuremberg",
      references: [
        { label: "1561 celestial phenomenon over Nuremberg", url: "https://en.wikipedia.org/wiki/1561_celestial_phenomenon_over_Nuremberg" }
      ]
    },

    {
      id: "basel-1566",
      title: "The Black Spheres of Basel",
      year: 1566, dateLabel: "July–August 1566",
      era: "premodern", categories: ["sighting", "culture"],
      figures: ["Samuel Coccius (chronicler)"],
      summary: "Five years after Nuremberg, a broadsheet from Basel described large black spheres wheeling before the sun at high speed, 'turning against each other as if fighting.'",
      significance: "Together with Nuremberg, Basel 1566 forms a pattern: religious-era mass sightings rendered in the visual language of portent and judgment. Whether atmospheric optics or something stranger, they document that whole towns can share an anomalous sky — a phenomenon that returns in Fatima, Phoenix, and Belgium.",
      connections: ["nuremberg-1561", "fatima-1917", "phoenix-lights"],
      wikipedia: "1566_celestial_phenomenon_over_Basel",
      references: [
        { label: "1566 celestial phenomenon over Basel", url: "https://en.wikipedia.org/wiki/1566_celestial_phenomenon_over_Basel" }
      ]
    },

    {
      id: "bruno-cosmic-pluralism",
      title: "Giordano Bruno: Infinite Worlds, Infinite Inhabitants",
      year: 1584, dateLabel: "1584",
      era: "premodern", categories: ["science", "culture"],
      figures: ["Giordano Bruno"],
      summary: "In 'On the Infinite Universe and Worlds,' Bruno argued that the stars are suns ringed by inhabited planets — part of the heresy case that led to his burning in 1600.",
      significance: "Bruno made extraterrestrial life a serious cosmological claim a full four centuries before exoplanets were confirmed. The idea that we share the universe stopped being myth and became a proposition science could eventually test — the intellectual root of SETI, the Drake equation, and astrobiology.",
      connections: ["plurality-of-worlds", "drake-equation", "kepler-exoplanets"],
      wikipedia: "Giordano_Bruno",
      references: [
        { label: "Giordano Bruno", url: "https://en.wikipedia.org/wiki/Giordano_Bruno" },
        { label: "Cosmic pluralism", url: "https://en.wikipedia.org/wiki/Cosmic_pluralism" }
      ]
    },

    {
      id: "boston-lights-1639",
      title: "The Great Light over the Muddy River",
      year: 1639, dateLabel: "1639",
      era: "premodern", categories: ["sighting"],
      figures: ["John Winthrop", "James Everell"],
      summary: "Governor John Winthrop's journal records that sober, discreet James Everell and two companions watched a great light over Boston's Muddy River dart 'swift as an arrow' between points for two to three hours.",
      significance: "America's first recorded UFO report, written down by the highest official in the colony with the witnesses' credibility carefully noted. Winthrop also recorded the detail that would echo for centuries: when the light vanished, the men found their boat mysteriously moved a mile upstream — arguably the first 'missing time' account.",
      connections: ["columbus-light-1492", "betty-barney-hill", "kenneth-arnold"],
      wikipedia: "John_Winthrop",
      references: [
        { label: "John Winthrop's journal", url: "https://en.wikipedia.org/wiki/John_Winthrop" }
      ]
    },

    {
      id: "plurality-of-worlds",
      title: "Conversations on the Plurality of Worlds",
      year: 1686, dateLabel: "1686",
      era: "premodern", categories: ["science", "culture"],
      figures: ["Bernard le Bovier de Fontenelle"],
      summary: "Fontenelle's best-selling dialogues charmed Enlightenment Europe with the idea that the Moon and planets are inhabited — making alien life polite dinner conversation.",
      significance: "The book normalized extraterrestrials for the educated public and stayed in print for a century. From Fontenelle through Kant and Herschel (who suspected a populated Sun), belief in inhabited worlds was the scientific mainstream — a reminder that the modern taboo on aliens is the historical anomaly, not the belief itself.",
      connections: ["bruno-cosmic-pluralism", "martian-canals", "great-moon-hoax"],
      wikipedia: "Conversations_on_the_Plurality_of_Worlds",
      references: [
        { label: "Conversations on the Plurality of Worlds", url: "https://en.wikipedia.org/wiki/Conversations_on_the_Plurality_of_Worlds" }
      ]
    },

    /* ================= AIRSHIPS & FOO FIGHTERS ================= */

    {
      id: "great-moon-hoax",
      title: "The Great Moon Hoax",
      year: 1835, dateLabel: "August 1835",
      era: "airship", categories: ["culture"],
      figures: ["Richard Adams Locke", "The New York Sun"],
      summary: "The New York Sun published six articles claiming Sir John Herschel had observed bat-winged humanoids, unicorns, and temples on the Moon. Circulation soared; the public largely believed it.",
      significance: "The first mass-media alien sensation proved that extraterrestrial news sells — and that the press could manufacture belief at scale. Every later cycle of saucer headlines, tabloid aliens, and viral UAP clips replays the dynamics the Sun discovered in 1835.",
      connections: ["welles-broadcast", "war-of-the-worlds", "plurality-of-worlds"],
      wikipedia: "Great_Moon_Hoax",
      references: [
        { label: "Great Moon Hoax", url: "https://en.wikipedia.org/wiki/Great_Moon_Hoax" }
      ]
    },

    {
      id: "martian-canals",
      title: "The Canals of Mars",
      year: 1877, dateLabel: "1877–1909",
      era: "airship", categories: ["science", "culture"],
      figures: ["Giovanni Schiaparelli", "Percival Lowell"],
      summary: "Schiaparelli mapped Martian 'canali'; Percival Lowell built an observatory to chart what he argued was a planet-wide irrigation network built by a dying civilization.",
      significance: "For three decades, respectable astronomy seriously entertained an inhabited Mars, embedding 'Martians' permanently in the cultural imagination. The canals proved to be an optical illusion — a foundational cautionary tale about pattern-seeking observers at the edge of instrumental resolution, cited in UFO debates ever since.",
      connections: ["war-of-the-worlds", "tesla-mars-signals", "plurality-of-worlds"],
      wikipedia: "Martian_canals",
      references: [
        { label: "Martian canals", url: "https://en.wikipedia.org/wiki/Martian_canals" },
        { label: "Percival Lowell", url: "https://en.wikipedia.org/wiki/Percival_Lowell" }
      ]
    },

    {
      id: "mystery-airships",
      title: "The Great Airship Wave",
      year: 1896, dateLabel: "1896–1897",
      era: "airship", categories: ["sighting", "culture"],
      figures: ["Thousands of witnesses across the U.S."],
      summary: "Years before powered flight, newspapers from California to the Midwest carried reports of cigar-shaped airships with brilliant searchlights — and occasional tales of encounters with their mysterious pilots.",
      significance: "The airship wave is ufology's Rosetta Stone: a continent-wide flap whose reported craft matched the technology of the imagination, not the sky. Researchers like Jacques Vallée point to it as evidence that the phenomenon — whatever it is — dresses itself in each era's expectations.",
      connections: ["aurora-texas", "vallee-magonia", "kenneth-arnold"],
      wikipedia: "Mystery_airship",
      references: [
        { label: "Mystery airship", url: "https://en.wikipedia.org/wiki/Mystery_airship" }
      ]
    },

    {
      id: "aurora-texas",
      title: "The Aurora, Texas Crash",
      year: 1897, dateLabel: "April 17, 1897",
      era: "airship", categories: ["sighting", "culture"],
      figures: ["S.E. Haydon (reporter)"],
      summary: "A newspaper dispatch claimed an airship struck a windmill in Aurora, Texas, and that its dead pilot — 'not an inhabitant of this world' — was buried in the local cemetery.",
      significance: "Fifty years before Roswell, Aurora established the crashed-saucer-and-buried-pilot template. Investigations point to a promotional tall tale for a dying town, yet the cemetery still draws pilgrims. The story shows how crash lore takes root in a community and never leaves.",
      connections: ["roswell", "mystery-airships"],
      wikipedia: "Aurora,_Texas,_UFO_incident",
      references: [
        { label: "Aurora, Texas, UFO incident", url: "https://en.wikipedia.org/wiki/Aurora,_Texas,_UFO_incident" }
      ]
    },

    {
      id: "war-of-the-worlds",
      title: "The War of the Worlds",
      year: 1898, dateLabel: "1898",
      era: "airship", categories: ["culture"],
      figures: ["H.G. Wells"],
      summary: "Wells's novel of a Martian invasion — tripods, heat-rays, and an empire humbled by microbes — invented the alien invasion genre in a single stroke.",
      significance: "Wells fused Lowell's dying Mars with imperial anxiety and gave the modern world its default script for extraterrestrial contact: they come, and they come hostile. Nearly every invasion story since, and much public fear around UAP, descends from this book.",
      connections: ["welles-broadcast", "martian-canals", "close-encounters-film"],
      wikipedia: "The_War_of_the_Worlds",
      references: [
        { label: "The War of the Worlds", url: "https://en.wikipedia.org/wiki/The_War_of_the_Worlds" }
      ]
    },

    {
      id: "tesla-mars-signals",
      title: "Tesla Hears Signals from Mars",
      year: 1899, dateLabel: "1899–1921",
      era: "airship", categories: ["science"],
      figures: ["Nikola Tesla", "Guglielmo Marconi"],
      summary: "At his Colorado Springs laboratory, Tesla detected rhythmic radio pulses he believed might be intelligent signals from Mars; Marconi later reported strange signals of his own.",
      significance: "The first claimed instrumental detection of extraterrestrial intelligence, by the era's greatest electrical minds. The signals were almost certainly natural, but the episode founded a lineage — from Tesla's receiver to Project Ozma to the Wow! signal — of listening to the sky and wondering who's transmitting.",
      connections: ["project-ozma", "wow-signal", "martian-canals"],
      wikipedia: "Nikola_Tesla",
      references: [
        { label: "Nikola Tesla", url: "https://en.wikipedia.org/wiki/Nikola_Tesla" }
      ]
    },

    {
      id: "fatima-1917",
      title: "Fatima: The Sun Dances",
      year: 1917, dateLabel: "October 13, 1917",
      era: "airship", categories: ["sighting", "contact"],
      figures: ["Lúcia Santos", "Jacinta & Francisco Marto", "~70,000 witnesses"],
      summary: "Before a crowd of tens of thousands near Fátima, Portugal, the sun appeared to spin, throw off colors, and plunge toward the earth — the climax of months of visions reported by three shepherd children.",
      significance: "The largest mass anomaly of the 20th century. The Church canonized it as miracle; Vallée and others re-read it as a UAP event mediated by religious expectation — a spinning disc, radiant beings, prophecy, and crowd-scale witness. Fatima sits precisely on the fault line between apparition and encounter.",
      connections: ["ezekiel-wheel", "vallee-magonia", "ariel-school"],
      wikipedia: "Miracle_of_the_Sun",
      references: [
        { label: "Miracle of the Sun", url: "https://en.wikipedia.org/wiki/Miracle_of_the_Sun" },
        { label: "Our Lady of Fátima", url: "https://en.wikipedia.org/wiki/Our_Lady_of_F%C3%A1tima" }
      ]
    },

    {
      id: "welles-broadcast",
      title: "Orson Welles Panics America",
      year: 1938, dateLabel: "October 30, 1938",
      era: "airship", categories: ["culture"],
      figures: ["Orson Welles", "Mercury Theatre on the Air"],
      summary: "Welles's radio adaptation of The War of the Worlds, staged as live news bulletins, convinced some listeners that Martians had actually landed in Grover's Mill, New Jersey.",
      significance: "The panic was exaggerated by newspapers, but the broadcast became the founding parable of alien-themed mass psychology — cited by the Robertson Panel in 1953 as a reason to debunk saucers before belief could destabilize the public. Government UFO secrecy has been justified by this ghost ever since.",
      connections: ["war-of-the-worlds", "robertson-panel", "great-moon-hoax"],
      wikipedia: "The_War_of_the_Worlds_(1938_radio_drama)",
      references: [
        { label: "The War of the Worlds (1938 radio drama)", url: "https://en.wikipedia.org/wiki/The_War_of_the_Worlds_(1938_radio_drama)" }
      ]
    },

    {
      id: "foo-fighters",
      title: "Foo Fighters over the War",
      year: 1944, dateLabel: "1944–1945",
      era: "airship", categories: ["military", "sighting"],
      figures: ["Allied & Axis aircrews", "415th Night Fighter Squadron"],
      summary: "Allied pilots over Europe and the Pacific reported glowing balls of light that paced their aircraft, executed impossible turns, and vanished — nicknamed 'foo fighters.' Each side suspected the other's secret weapon.",
      significance: "The first aerial anomalies reported en masse by trained military observers with instruments and gun cameras. Investigations found no enemy technology, and the reports fed directly into the postwar intelligence files that became Project Sign. The military UAP problem starts here, not at Roswell.",
      connections: ["ghost-rockets", "kenneth-arnold", "project-sign", "nimitz-tictac"],
      wikipedia: "Foo_fighter",
      references: [
        { label: "Foo fighter", url: "https://en.wikipedia.org/wiki/Foo_fighter" }
      ]
    },

    {
      id: "ghost-rockets",
      title: "The Scandinavian Ghost Rockets",
      year: 1946, dateLabel: "1946",
      era: "airship", categories: ["military", "sighting", "government"],
      figures: ["Swedish Defence Staff", "General James Doolittle"],
      summary: "Roughly 2,000 reports of rocket-like objects crossed Scandinavian skies in 1946, some seen to crash into lakes. Sweden censored reports; the U.S. sent intelligence officers; recovered 'debris' was never conclusive.",
      significance: "The first state-level UAP crisis. Suspicion fell on Soviet tests of captured V-2s, but Soviet archives later showed none were flying. A classified Swedish assessment concluded some objects were neither natural nor conventional — establishing the enduring official posture: seriously investigated, never explained, quietly filed.",
      connections: ["foo-fighters", "kenneth-arnold", "uap-task-force"],
      wikipedia: "Ghost_rockets",
      references: [
        { label: "Ghost rockets", url: "https://en.wikipedia.org/wiki/Ghost_rockets" }
      ]
    },

    /* ================= THE SAUCER ERA DAWNS ================= */

    {
      id: "kenneth-arnold",
      title: "Kenneth Arnold & the First Flying Saucers",
      year: 1947, dateLabel: "June 24, 1947",
      era: "dawn", categories: ["sighting", "culture"],
      figures: ["Kenneth Arnold"],
      summary: "Flying near Mount Rainier, businessman-pilot Kenneth Arnold watched nine crescent objects skip 'like a saucer would if you skipped it across water' at speeds he calculated above 1,200 mph.",
      significance: "A reporter's paraphrase coined 'flying saucer,' and within weeks hundreds of saucer reports swept the nation. Arnold's sighting is the Big Bang of modern ufology — the moment the ancient strange-sky experience acquired its modern name, shape, and Cold War urgency.",
      connections: ["roswell", "project-sign", "mystery-airships", "washington-flap"],
      wikipedia: "Kenneth_Arnold_UFO_sighting",
      references: [
        { label: "Kenneth Arnold UFO sighting", url: "https://en.wikipedia.org/wiki/Kenneth_Arnold_UFO_sighting" }
      ]
    },

    {
      id: "roswell",
      title: "Roswell",
      year: 1947, dateLabel: "July 1947",
      era: "dawn", categories: ["government", "military", "culture"],
      figures: ["Jesse Marcel", "Mac Brazel", "Gen. Roger Ramey"],
      summary: "The Roswell Army Air Field announced it had recovered a 'flying disc' from a ranch — then retracted it within hours: just a weather balloon. Decades later, witnesses and researchers resurrected the case as a crashed-craft cover-up.",
      significance: "The Air Force's 1990s admission that the debris came from Project Mogul, a secret nuclear-detection balloon train, confirmed there was a cover story — just not the one believers hoped. Roswell became the master myth of UFO secrecy: proof that governments lie about strange debris, and a template for every crash-retrieval claim since, up through the Grusch allegations.",
      connections: ["aurora-texas", "bob-lazar", "grusch-claims", "kenneth-arnold"],
      wikipedia: "Roswell_incident",
      references: [
        { label: "Roswell incident", url: "https://en.wikipedia.org/wiki/Roswell_incident" },
        { label: "Project Mogul", url: "https://en.wikipedia.org/wiki/Project_Mogul" }
      ]
    },

    {
      id: "project-sign",
      title: "Project Sign & the Estimate of the Situation",
      year: 1948, dateLabel: "1948",
      era: "dawn", categories: ["government", "military"],
      figures: ["Capt. Robert Sneider", "Gen. Hoyt Vandenberg"],
      summary: "The Air Force's first official UFO study reportedly concluded, in a top-secret 'Estimate of the Situation,' that flying saucers were most likely interplanetary. General Vandenberg rejected the estimate; copies were ordered burned.",
      significance: "According to Blue Book insiders including Edward Ruppelt, the extraterrestrial hypothesis reached the Pentagon's top echelon in 1948 and was killed by fiat, not analysis. Whether or not the document survives, the episode set the pattern: internal seriousness, external dismissal.",
      connections: ["project-blue-book", "robertson-panel", "kenneth-arnold", "yoritsune-1235"],
      wikipedia: "Project_Sign",
      references: [
        { label: "Project Sign", url: "https://en.wikipedia.org/wiki/Project_Sign" },
        { label: "Edward J. Ruppelt", url: "https://en.wikipedia.org/wiki/Edward_J._Ruppelt" }
      ]
    },

    {
      id: "mantell",
      title: "The Death of Captain Mantell",
      year: 1948, dateLabel: "January 7, 1948",
      era: "dawn", categories: ["military", "sighting"],
      figures: ["Capt. Thomas Mantell"],
      summary: "Kentucky Air National Guard pilot Thomas Mantell died chasing a huge metallic object to 25,000 feet without oxygen — the first fatality in pursuit of a UFO. The object was likely a then-secret Skyhook balloon.",
      significance: "Mantell's death electrified the public — saucers could kill — and taught the Air Force that secrecy about one program (Skyhook) could inflame mystery around another (saucers). The case remains the canonical example of a tragic misidentification amplified by classification.",
      connections: ["project-sign", "levelland", "roswell"],
      wikipedia: "Mantell_UFO_incident",
      references: [
        { label: "Mantell UFO incident", url: "https://en.wikipedia.org/wiki/Mantell_UFO_incident" }
      ]
    },

    {
      id: "keyhoe-flying-saucers",
      title: "Keyhoe: 'The Flying Saucers Are Real'",
      year: 1950, dateLabel: "1950",
      era: "dawn", categories: ["culture", "government"],
      figures: ["Maj. Donald Keyhoe"],
      summary: "Retired Marine aviator Donald Keyhoe, drawing on Pentagon sources, argued in a bestselling book that saucers were interplanetary and the Air Force knew it — launching the cover-up genre.",
      significance: "Keyhoe invented respectable ufology: military credentials, insider sourcing, and the claim that the government hides what it knows. As head of NICAP he pushed for congressional hearings for two decades — the direct ancestor of today's disclosure movement.",
      connections: ["project-blue-book", "disclosure-project", "nyt-aatip"],
      wikipedia: "Donald_Keyhoe",
      references: [
        { label: "Donald Keyhoe", url: "https://en.wikipedia.org/wiki/Donald_Keyhoe" },
        { label: "NICAP", url: "https://en.wikipedia.org/wiki/National_Investigations_Committee_On_Aerial_Phenomena" }
      ]
    },

    {
      id: "fermi-paradox",
      title: "Fermi Asks: 'Where Is Everybody?'",
      year: 1950, dateLabel: "Summer 1950",
      era: "dawn", categories: ["science"],
      figures: ["Enrico Fermi", "Edward Teller", "Herbert York"],
      summary: "Over lunch at Los Alamos — after joking about recent saucer headlines — Enrico Fermi posed the question that still frames the field: if the galaxy should be full of civilizations, where is everybody?",
      significance: "The Fermi paradox turned alien life from speculation into a quantitative puzzle. Every position on this timeline is an answer to Fermi: they're extinct, they're silent, they're impossible — or, as ufologists reply, they're already here and the paradox dissolves.",
      connections: ["drake-equation", "wow-signal", "oumuamua"],
      wikipedia: "Fermi_paradox",
      references: [
        { label: "Fermi paradox", url: "https://en.wikipedia.org/wiki/Fermi_paradox" }
      ]
    },

    {
      id: "lubbock-lights",
      title: "The Lubbock Lights",
      year: 1951, dateLabel: "August–September 1951",
      era: "dawn", categories: ["sighting", "science"],
      figures: ["Texas Tech professors", "Carl Hart Jr."],
      summary: "V-formations of blue-green lights crossed Lubbock, Texas, night after night — witnessed by a group of Texas Tech science professors and photographed by a student.",
      significance: "The professorial witnesses and Hart's photographs made Lubbock the era's most scientifically credentialed sighting. Blue Book's explanations (birds reflecting streetlights) never convinced the professors themselves, cementing a recurring dynamic: the official answer satisfies everyone except the people who saw it.",
      connections: ["washington-flap", "project-blue-book", "phoenix-lights"],
      wikipedia: "Lubbock_Lights",
      references: [
        { label: "Lubbock Lights", url: "https://en.wikipedia.org/wiki/Lubbock_Lights" }
      ]
    },

    {
      id: "washington-flap",
      title: "Saucers over Washington",
      year: 1952, dateLabel: "July 1952",
      era: "dawn", categories: ["sighting", "military", "government"],
      figures: ["National Airport radar crews", "Air Force interceptor pilots"],
      summary: "On consecutive weekends, unknown targets swarmed radar scopes over Washington D.C., paced airliners, and outran scrambled F-94 jets — front-page news that prompted the largest Air Force press conference since WWII.",
      significance: "Unknowns over the capital, tracked on multiple radars and seen visually, forced the government's hand: the temperature-inversion explanation was rushed out, and the CIA quietly convened the Robertson Panel to get the UFO problem under control. The 1952 flap is the high-water mark of the phenomenon's Cold War threat status.",
      connections: ["robertson-panel", "project-blue-book", "nimitz-tictac", "lubbock-lights"],
      wikipedia: "1952_Washington,_D.C._UFO_incident",
      references: [
        { label: "1952 Washington, D.C. UFO incident", url: "https://en.wikipedia.org/wiki/1952_Washington,_D.C._UFO_incident" }
      ]
    },

    {
      id: "project-blue-book",
      title: "Project Blue Book",
      year: 1952, dateLabel: "1952–1969",
      era: "dawn", categories: ["government", "military"],
      figures: ["Capt. Edward Ruppelt", "J. Allen Hynek (consultant)"],
      summary: "The Air Force's long-running public UFO investigation collected 12,618 reports over 17 years. 701 remain officially unidentified.",
      significance: "Blue Book was both a real investigation and, increasingly, a public-relations valve — explaining away what it could and deflecting what it couldn't. Its greatest legacy was accidental: converting its own scientific consultant, astronomer J. Allen Hynek, from debunker to the phenomenon's most influential scientific advocate.",
      connections: ["project-sign", "swamp-gas-hynek", "condon-report", "blue-book-closes"],
      wikipedia: "Project_Blue_Book",
      references: [
        { label: "Project Blue Book", url: "https://en.wikipedia.org/wiki/Project_Blue_Book" }
      ]
    },

    {
      id: "adamski-contactees",
      title: "Adamski & the Contactees",
      year: 1952, dateLabel: "November 1952",
      era: "dawn", categories: ["contact", "culture"],
      figures: ["George Adamski", "Orthon the Venusian"],
      summary: "George Adamski claimed a desert meeting with Orthon, a benevolent long-haired Venusian worried about nuclear weapons — launching the contactee movement, complete with saucer photos and bestselling books.",
      significance: "The contactees embarrassed serious researchers but built the enduring folk religion of ufology: space brothers, cosmic warnings, chosen messengers. Their nuclear-anxiety gospel and their debunked photographs both foreshadow later, harder-edged versions of the same themes — from Malmstrom's missiles to leaked Navy videos.",
      connections: ["betty-barney-hill", "malmstrom-1967", "communion-strieber"],
      wikipedia: "George_Adamski",
      references: [
        { label: "George Adamski", url: "https://en.wikipedia.org/wiki/George_Adamski" },
        { label: "Contactee", url: "https://en.wikipedia.org/wiki/Contactee" }
      ]
    },

    {
      id: "robertson-panel",
      title: "The Robertson Panel: Debunking as Policy",
      year: 1953, dateLabel: "January 1953",
      era: "dawn", categories: ["government"],
      figures: ["H.P. Robertson", "CIA Office of Scientific Intelligence"],
      summary: "A CIA-convened panel of scientists spent four days reviewing the best UFO cases and concluded the phenomenon itself was no threat — but public interest in it was. It recommended a systematic debunking campaign.",
      significance: "Declassified decades later, the panel's report is the documented origin of official UFO ridicule: media monitoring, debunking through mass media, even keeping an eye on civilian UFO groups. The stigma that silenced pilots and scientists for fifty years was not accidental — it was policy.",
      connections: ["welles-broadcast", "project-blue-book", "nyt-aatip", "washington-flap"],
      wikipedia: "Robertson_Panel",
      references: [
        { label: "Robertson Panel", url: "https://en.wikipedia.org/wiki/Robertson_Panel" }
      ]
    },

    {
      id: "kelly-hopkinsville",
      title: "The Kelly–Hopkinsville Goblins",
      year: 1955, dateLabel: "August 21, 1955",
      era: "dawn", categories: ["contact", "sighting"],
      figures: ["Sutton family", "Billy Ray Taylor"],
      summary: "Two rural Kentucky families spent a night in armed siege against small, silver, big-eared beings that floated, absorbed gunfire, and kept coming back — then drove to the police station en masse to report it.",
      significance: "Investigators found terrified, sober witnesses and no evidence of hoax; skeptics proposed territorial great horned owls. The case gave folklore its 'little green men' and remains a benchmark of the high-strangeness encounter: absurd, consistent, multiply witnessed, and unresolved.",
      connections: ["pascagoula", "adamski-contactees", "varginha"],
      wikipedia: "Kelly%E2%80%93Hopkinsville_encounter",
      references: [
        { label: "Kelly–Hopkinsville encounter", url: "https://en.wikipedia.org/wiki/Kelly%E2%80%93Hopkinsville_encounter" }
      ]
    },

    {
      id: "levelland",
      title: "Levelland: The Car-Stopping Lights",
      year: 1957, dateLabel: "November 2–3, 1957",
      era: "dawn", categories: ["sighting"],
      figures: ["Sheriff Weir Clem", "multiple independent drivers"],
      summary: "Across one night near Levelland, Texas, at least a dozen independent witnesses reported a glowing egg-shaped object that stalled their car engines and killed their headlights, which revived once it departed.",
      significance: "Levelland introduced reproducible-seeming physical effects — electromagnetic interference from multiple unconnected witnesses within hours. Blue Book blamed ball lightning after minimal investigation; the case became Exhibit A for critics arguing official inquiries were designed not to find anything.",
      connections: ["lubbock-lights", "trans-en-provence", "cash-landrum"],
      wikipedia: "Levelland_UFO_case",
      references: [
        { label: "Levelland UFO case", url: "https://en.wikipedia.org/wiki/Levelland_UFO_case" }
      ]
    },

    {
      id: "jung-flying-saucers",
      title: "Jung: Flying Saucers as Modern Myth",
      year: 1958, dateLabel: "1958",
      era: "dawn", categories: ["culture", "science"],
      figures: ["Carl Gustav Jung"],
      summary: "In 'Flying Saucers: A Modern Myth of Things Seen in the Skies,' Jung analyzed the saucer as a mandala projected onto the atomic-age sky — while carefully noting that radar returns suggested something physical too.",
      significance: "The century's great psychologist took UFOs seriously on two levels at once: as a living myth revealing the modern psyche's hunger for wholeness, and as a possible physical anomaly. His both/and framing — psyche and physics entangled — anticipates today's most sophisticated takes on the phenomenon.",
      connections: ["nuremberg-1561", "vallee-magonia", "communion-strieber"],
      wikipedia: "Carl_Jung",
      references: [
        { label: "Flying Saucers: A Modern Myth (Jung)", url: "https://en.wikipedia.org/wiki/Flying_Saucers:_A_Modern_Myth_of_Things_Seen_in_the_Skies" }
      ]
    },

    {
      id: "father-gill-1959",
      title: "Father Gill and the Waving Occupants",
      year: 1959, dateLabel: "June 1959",
      era: "dawn", categories: ["contact", "sighting"],
      figures: ["Rev. William Booth Gill", "37 mission witnesses"],
      summary: "In Papua New Guinea, Anglican missionary William Gill and 37 members of his mission watched humanoid figures moving atop a hovering disc on successive evenings. When the witnesses waved, the figures waved back.",
      significance: "Signed witness statements from three dozen people, led by an educated clergyman skeptical of saucers, made this the classic mass occupant sighting. Hynek considered it among the most compelling cases on record; skeptics strained to fit Venus and planet-glare to a crowd exchanging waves with it.",
      connections: ["kelly-hopkinsville", "westall-1966", "ariel-school"],
      references: [
        { label: "Father Gill sighting (case summary)", url: "https://en.wikipedia.org/wiki/UFO_sightings_in_Papua_New_Guinea" }
      ]
    },

    /* ================= CONTACT & CLOSE ENCOUNTERS ================= */

    {
      id: "project-ozma",
      title: "Project Ozma: SETI Begins",
      year: 1960, dateLabel: "1960",
      era: "contact-era", categories: ["science"],
      figures: ["Frank Drake"],
      summary: "At Green Bank, Frank Drake pointed an 85-foot radio telescope at two nearby sun-like stars and listened for artificial signals — the first modern SETI experiment.",
      significance: "Ozma split the alien question in two: respectable science would listen across light-years, while sightings in the sky stayed taboo. That divorce between SETI and ufology defined the field for sixty years — and is only now being reconsidered as UAP studies re-enter the academy.",
      connections: ["drake-equation", "tesla-mars-signals", "wow-signal", "galileo-project"],
      wikipedia: "Project_Ozma",
      references: [
        { label: "Project Ozma", url: "https://en.wikipedia.org/wiki/Project_Ozma" }
      ]
    },

    {
      id: "drake-equation",
      title: "The Drake Equation",
      year: 1961, dateLabel: "1961",
      era: "contact-era", categories: ["science"],
      figures: ["Frank Drake", "Carl Sagan", "Green Bank conference"],
      summary: "To structure the first SETI meeting, Frank Drake wrote an equation estimating the number of communicating civilizations in the galaxy — seven factors, most of them then unknown.",
      significance: "The Drake equation made alien intelligence a legitimate research program: each factor became a field of study, and several (star formation, planet frequency) have since been measured. It remains the shared language in which scientists argue about whether anyone is out there.",
      connections: ["fermi-paradox", "project-ozma", "kepler-exoplanets", "bruno-cosmic-pluralism"],
      wikipedia: "Drake_equation",
      references: [
        { label: "Drake equation", url: "https://en.wikipedia.org/wiki/Drake_equation" }
      ]
    },

    {
      id: "betty-barney-hill",
      title: "Betty & Barney Hill: The First Abduction",
      year: 1961, dateLabel: "September 19–20, 1961",
      era: "contact-era", categories: ["contact"],
      figures: ["Betty Hill", "Barney Hill", "Dr. Benjamin Simon"],
      summary: "Driving home through the White Mountains, the Hills experienced a close encounter followed by two hours of missing time. Under separate hypnosis, both recalled being taken aboard a craft and medically examined by gray-skinned beings.",
      significance: "The Hills — an interracial couple of civic standing, with a star map and a dress that resisted analysis — established the entire abduction template: missing time, hypnotic recall, medical examination, and star-origin claims. Every later abduction account, and every critique of hypnosis-based memory, traces back to this New Hampshire night.",
      connections: ["boston-lights-1639", "pascagoula", "travis-walton", "john-mack"],
      wikipedia: "Barney_and_Betty_Hill_incident",
      references: [
        { label: "Barney and Betty Hill incident", url: "https://en.wikipedia.org/wiki/Barney_and_Betty_Hill_incident" },
        { label: "The Interrupted Journey (Fuller)", url: "https://en.wikipedia.org/wiki/The_Interrupted_Journey" }
      ]
    },

    {
      id: "socorro-zamora",
      title: "Socorro: Officer Zamora's Landed Craft",
      year: 1964, dateLabel: "April 24, 1964",
      era: "contact-era", categories: ["sighting"],
      figures: ["Officer Lonnie Zamora", "FBI agent Arthur Byrnes"],
      summary: "Chasing a speeder outside Socorro, New Mexico, patrolman Lonnie Zamora instead found an egg-shaped craft on the ground with two small figures beside it. It roared into the sky, leaving landing-gear impressions and burning brush.",
      significance: "A police officer of unimpeachable reputation, physical traces documented within hours, and an FBI agent on scene — Socorro became Blue Book's most troubling unexplained case, one Hynek personally vouched for. Hoax theories involving student pranksters persist but have never dislodged it from the top tier of the evidence.",
      connections: ["levelland", "falcon-lake-1967", "trans-en-provence"],
      wikipedia: "Lonnie_Zamora_incident",
      references: [
        { label: "Lonnie Zamora incident", url: "https://en.wikipedia.org/wiki/Lonnie_Zamora_incident" }
      ]
    },

    {
      id: "exeter-1965",
      title: "The Exeter Incident",
      year: 1965, dateLabel: "September 3, 1965",
      era: "contact-era", categories: ["sighting", "military"],
      figures: ["Norman Muscarello", "Officers Eugene Bertrand & David Hunt"],
      summary: "A huge object with pulsing red lights harried a hitchhiking teenager and then two responding police officers in Exeter, New Hampshire — near Pease Air Force Base, whose B-47s were aloft that night.",
      significance: "The Pentagon's shifting explanations (a training exercise that had ended, then 'stars twinkling') collapsed publicly when journalist John Fuller documented the case, and the Air Force eventually conceded it was unexplained. Exeter helped push Congress toward the 1966 hearings that produced the Condon study.",
      connections: ["condon-report", "swamp-gas-hynek", "socorro-zamora"],
      wikipedia: "Exeter_incident",
      references: [
        { label: "Exeter incident", url: "https://en.wikipedia.org/wiki/Exeter_incident" },
        { label: "Incident at Exeter (Fuller)", url: "https://en.wikipedia.org/wiki/John_G._Fuller" }
      ]
    },

    {
      id: "westall-1966",
      title: "Westall: The Schoolyard Saucer",
      year: 1966, dateLabel: "April 6, 1966",
      era: "contact-era", categories: ["sighting"],
      figures: ["~200 students & staff, Westall High School"],
      summary: "In suburban Melbourne, some 200 students and teachers watched a silver disc descend behind pines, rest in a paddock, and depart at speed — after which witnesses describe authorities discouraging discussion.",
      significance: "Australia's premier mass sighting, kept alive by the witnesses themselves, who still hold reunions. Westall prefigures Ariel School: children as mass witnesses, adult authority as suppressor, and memory that stays stable across half a century — a data set psychology has barely engaged.",
      connections: ["ariel-school", "father-gill-1959", "phoenix-lights"],
      wikipedia: "Westall_UFO",
      references: [
        { label: "Westall UFO", url: "https://en.wikipedia.org/wiki/Westall_UFO" }
      ]
    },

    {
      id: "swamp-gas-hynek",
      title: "'Swamp Gas' and Hynek's Conversion",
      year: 1966, dateLabel: "March 1966",
      era: "contact-era", categories: ["government", "science"],
      figures: ["J. Allen Hynek", "Rep. Gerald Ford"],
      summary: "Pressed to explain Michigan sightings witnessed by dozens, Blue Book consultant J. Allen Hynek offered 'swamp gas' — and was ridiculed nationwide. House Minority Leader Gerald Ford demanded congressional hearings.",
      significance: "The debacle radicalized Hynek, who spent the rest of his life building a scientific ufology — the close-encounter classification, CUFOS, and the argument that the reports of credible witnesses constitute genuine scientific data. Official dismissal had manufactured its own most formidable critic.",
      connections: ["project-blue-book", "hynek-close-encounters", "exeter-1965", "condon-report"],
      wikipedia: "J._Allen_Hynek",
      references: [
        { label: "J. Allen Hynek", url: "https://en.wikipedia.org/wiki/J._Allen_Hynek" }
      ]
    },

    {
      id: "malmstrom-1967",
      title: "Malmstrom: UFOs & Shutdown Missiles",
      year: 1967, dateLabel: "March 16, 1967",
      era: "contact-era", categories: ["military", "government"],
      figures: ["Capt. Robert Salas", "Col. Frederick Meiwald"],
      summary: "As security teams reported a glowing red object over Malmstrom AFB's launch facilities, ten Minuteman nuclear missiles dropped offline in rapid succession. Launch officer Robert Salas went public decades later.",
      significance: "The nuclear-UAP connection is ufology's most consequential thread: dozens of veterans describe objects monitoring — and sometimes disabling — strategic weapons at sites from Malmstrom to Soviet Ukraine. If accurate, the phenomenon's interest in humanity's deadliest technology is the strongest argument that it is not ours.",
      connections: ["rendlesham", "washington-flap", "adamski-contactees", "grusch-claims"],
      wikipedia: "Malmstrom_Air_Force_Base",
      references: [
        { label: "Malmstrom Air Force Base", url: "https://en.wikipedia.org/wiki/Malmstrom_Air_Force_Base" },
        { label: "UFOs and Nukes (Hastings)", url: "https://en.wikipedia.org/wiki/Robert_Hastings_(ufologist)" }
      ]
    },

    {
      id: "falcon-lake-1967",
      title: "Falcon Lake: Canada's Burn-Grid Case",
      year: 1967, dateLabel: "May 20, 1967",
      era: "contact-era", categories: ["contact", "sighting"],
      figures: ["Stefan Michalak"],
      summary: "Prospector Stefan Michalak approached a landed disc in Manitoba; a blast of hot gas from a vent grid set his clothes alight and left a lattice of first-degree burns on his chest that recurred for months.",
      significance: "Canada's most-documented UFO case: hospital records, radiation checks of the site, and RCMP/RCAF investigation that ended unexplained. The geometric burn pattern remains among the phenomenon's most concrete physiological evidence — honored on a Royal Canadian Mint coin in 2018.",
      connections: ["socorro-zamora", "cash-landrum", "trans-en-provence"],
      wikipedia: "Falcon_Lake_incident",
      references: [
        { label: "Falcon Lake incident", url: "https://en.wikipedia.org/wiki/Falcon_Lake_incident" }
      ]
    },

    {
      id: "condon-report",
      title: "The Condon Report Closes the Books",
      year: 1968, dateLabel: "1968",
      era: "contact-era", categories: ["government", "science"],
      figures: ["Edward Condon", "University of Colorado team"],
      summary: "The Air Force-funded Colorado study concluded further UFO research was scientifically unjustified — even though roughly 30% of its own case studies ended unexplained, including some 'that defy explanation.'",
      significance: "Condon's summary — which critics note contradicts the report's own case data — gave officialdom what it needed: scientific cover to close Blue Book and end public inquiry for half a century. The gap between the report's conclusions and contents remains the central exhibit in the case that the question was closed, not answered.",
      connections: ["project-blue-book", "blue-book-closes", "sturrock-panel", "exeter-1965"],
      wikipedia: "Condon_Committee",
      references: [
        { label: "Condon Committee", url: "https://en.wikipedia.org/wiki/Condon_Committee" }
      ]
    },

    {
      id: "chariots-of-gods",
      title: "Chariots of the Gods?",
      year: 1968, dateLabel: "1968",
      era: "contact-era", categories: ["culture", "ancient"],
      figures: ["Erich von Däniken"],
      summary: "Von Däniken's global bestseller argued that ancient monuments and scriptures record visits by extraterrestrial 'gods' — selling tens of millions of copies and spawning an entire genre.",
      significance: "Scholars have catalogued its errors exhaustively, yet the book permanently installed the ancient-astronaut idea in popular culture, from 'Ancient Aliens' to Hollywood. It also raised a fair question beneath the hyperbole: how would a prehistoric culture actually have recorded a genuine visitation?",
      connections: ["anunnaki-sumer", "nazca-lines", "vimana-epics", "sitchin-twelfth-planet"],
      wikipedia: "Chariots_of_the_Gods%3F",
      references: [
        { label: "Chariots of the Gods?", url: "https://en.wikipedia.org/wiki/Chariots_of_the_Gods%3F" }
      ]
    },

    {
      id: "vallee-magonia",
      title: "Vallée's Passport to Magonia",
      year: 1969, dateLabel: "1969",
      era: "contact-era", categories: ["science", "culture", "ancient"],
      figures: ["Jacques Vallée"],
      summary: "Astronomer-computer scientist Jacques Vallée catalogued a century of landing cases beside centuries of fairy lore and found the same structure: little beings, stolen time, absurd theater — suggesting one phenomenon wearing many masks.",
      significance: "Magonia broke ufology's extraterrestrial monopoly. Vallée's control-system hypothesis — a phenomenon that manipulates human belief across ages, less like visitors than like an intelligence co-evolving with our myths — remains the most influential alternative to the nuts-and-bolts ET hypothesis, and inspired the French scientist in Spielberg's Close Encounters.",
      connections: ["mystery-airships", "fatima-1917", "jung-flying-saucers", "close-encounters-film"],
      wikipedia: "Jacques_Vall%C3%A9e",
      references: [
        { label: "Jacques Vallée", url: "https://en.wikipedia.org/wiki/Jacques_Vall%C3%A9e" },
        { label: "Passport to Magonia", url: "https://en.wikipedia.org/wiki/Passport_to_Magonia" }
      ]
    },

    {
      id: "blue-book-closes",
      title: "Project Blue Book Shuts Down",
      year: 1969, dateLabel: "December 1969",
      era: "contact-era", categories: ["government"],
      figures: ["Air Force Secretary Robert Seamans"],
      summary: "Citing Condon, the Air Force terminated Project Blue Book: no UFO had ever threatened national security or represented technology beyond present-day science. Officially, the U.S. government was out of the UFO business.",
      significance: "For fifty years, 'the Air Force investigated and found nothing' was the government's complete public answer — until AATIP's exposure in 2017 revealed the investigating had quietly continued. The 1969 closure defined the era of official silence that the current UAP push exists to reverse.",
      connections: ["condon-report", "nyt-aatip", "uap-task-force"],
      wikipedia: "Project_Blue_Book",
      references: [
        { label: "Project Blue Book", url: "https://en.wikipedia.org/wiki/Project_Blue_Book" }
      ]
    },

    {
      id: "hynek-close-encounters",
      title: "Hynek Defines the Close Encounter",
      year: 1972, dateLabel: "1972",
      era: "contact-era", categories: ["science"],
      figures: ["J. Allen Hynek"],
      summary: "In 'The UFO Experience,' Hynek introduced his classification system — nocturnal lights through close encounters of the first, second, and third kinds — and argued the residue of unexplained cases deserved science's attention.",
      significance: "Hynek gave the field its taxonomy, its vocabulary, and its scientific manifesto. His central point still stands as the best argument for UAP research: the question is not whether every report is real, but why a stubborn residue of high-quality reports refuses to dissolve under analysis.",
      connections: ["swamp-gas-hynek", "close-encounters-film", "sturrock-panel"],
      wikipedia: "Close_encounter",
      references: [
        { label: "Close encounter classification", url: "https://en.wikipedia.org/wiki/Close_encounter" },
        { label: "The UFO Experience", url: "https://en.wikipedia.org/wiki/The_UFO_Experience" }
      ]
    },

    {
      id: "pascagoula",
      title: "The Pascagoula Abduction",
      year: 1973, dateLabel: "October 11, 1973",
      era: "contact-era", categories: ["contact"],
      figures: ["Charles Hickson", "Calvin Parker"],
      summary: "Fishing on the Pascagoula River, Hickson and Parker described being floated aboard a craft by robotic, carrot-skinned entities and examined by a scanning eye. A secret police recording caught them, alone, still terrified and consistent.",
      significance: "The covert tape — made when the sheriff left the men alone expecting them to break character — is the case's calling card: no audience, same story, raw fear. Both men passed polygraphs and held their account for life, Parker only fully re-engaging with it in his final years. It anchors the 1973 national wave.",
      connections: ["betty-barney-hill", "travis-walton", "kelly-hopkinsville"],
      wikipedia: "Pascagoula_Abduction",
      references: [
        { label: "Pascagoula Abduction", url: "https://en.wikipedia.org/wiki/Pascagoula_Abduction" }
      ]
    },

    {
      id: "travis-walton",
      title: "The Travis Walton Case",
      year: 1975, dateLabel: "November 5, 1975",
      era: "contact-era", categories: ["contact"],
      figures: ["Travis Walton", "Mike Rogers logging crew"],
      summary: "An Arizona logging crew watched a beam from a hovering disc knock Travis Walton off his feet; they fled, and Walton was missing for five days before reappearing, disoriented, with memories of alien and human-like figures.",
      significance: "A missing person case with six eyewitnesses to the taking — most of whom passed polygraphs while under suspicion of murder — Walton's is the only abduction that began as a police matter. Filmed as 'Fire in the Sky,' it remains the most externally corroborated abduction claim, and the most fiercely contested.",
      connections: ["pascagoula", "betty-barney-hill", "communion-strieber"],
      wikipedia: "Travis_Walton_UFO_incident",
      references: [
        { label: "Travis Walton UFO incident", url: "https://en.wikipedia.org/wiki/Travis_Walton_UFO_incident" },
        { label: "Fire in the Sky (1993)", url: "https://en.wikipedia.org/wiki/Fire_in_the_Sky" }
      ]
    },

    {
      id: "sitchin-twelfth-planet",
      title: "Sitchin's Twelfth Planet",
      year: 1976, dateLabel: "1976",
      era: "contact-era", categories: ["culture", "ancient"],
      figures: ["Zecharia Sitchin"],
      summary: "Sitchin's 'The 12th Planet' claimed Sumerian texts describe Nibiru, a planet on a 3,600-year orbit, whose Anunnaki inhabitants genetically engineered humanity as a labor force.",
      significance: "Though Assyriologists reject his translations and astronomers his orbital mechanics, Sitchin built the most complete alternative human origin story of the 20th century. Nibiru now lives on in doomsday subcultures — a case study in how a single author's misreadings can become durable modern mythology.",
      connections: ["anunnaki-sumer", "chariots-of-gods"],
      wikipedia: "Zecharia_Sitchin",
      references: [
        { label: "Zecharia Sitchin", url: "https://en.wikipedia.org/wiki/Zecharia_Sitchin" }
      ]
    },

    {
      id: "tehran-1976",
      title: "The Tehran Dogfight",
      year: 1976, dateLabel: "September 19, 1976",
      era: "contact-era", categories: ["military"],
      figures: ["Maj. Parviz Jafari", "Iranian Air Force"],
      summary: "Two Iranian F-4 Phantoms intercepted a brilliant object over Tehran; as pilots attempted to engage, weapons systems and instrumentation failed, recovering only when they broke off.",
      significance: "A four-page U.S. Defense Intelligence Agency assessment called it 'a classic which meets all the criteria necessary for a valid study of the UFO phenomenon' — official language rarely seen. Jafari, later a general, testified publicly in 2007, making Tehran the archetype of the military encounter with electromagnetic effects.",
      connections: ["malmstrom-1967", "nimitz-tictac", "jal-1628"],
      wikipedia: "1976_Tehran_UFO_incident",
      references: [
        { label: "1976 Tehran UFO incident", url: "https://en.wikipedia.org/wiki/1976_Tehran_UFO_incident" }
      ]
    },

    {
      id: "wow-signal",
      title: "The Wow! Signal",
      year: 1977, dateLabel: "August 15, 1977",
      era: "contact-era", categories: ["science"],
      figures: ["Jerry Ehman", "Big Ear radio telescope"],
      summary: "Ohio State's Big Ear telescope recorded a 72-second narrowband burst from Sagittarius so strong that astronomer Jerry Ehman circled the printout and wrote 'Wow!' It has never repeated.",
      significance: "Still SETI's best candidate signal: at the hydrogen-line frequency an engineer would choose, from empty sky, never satisfactorily explained despite decades of follow-up. The Wow! signal is the scientific establishment's own one-off anomaly — a reminder that non-repeatability haunts every corner of this subject.",
      connections: ["project-ozma", "tesla-mars-signals", "oumuamua", "fermi-paradox"],
      wikipedia: "Wow!_signal",
      references: [
        { label: "Wow! signal", url: "https://en.wikipedia.org/wiki/Wow!_signal" }
      ]
    },

    {
      id: "close-encounters-film",
      title: "Close Encounters of the Third Kind",
      year: 1977, dateLabel: "1977",
      era: "contact-era", categories: ["culture"],
      figures: ["Steven Spielberg", "J. Allen Hynek (consultant)", "François Truffaut"],
      summary: "Spielberg's epic — titled from Hynek's classification, with Hynek consulting and cameoing, and Truffaut playing a Vallée-inspired researcher — reimagined contact as transcendent rather than terrifying.",
      significance: "The film converted ufology's own scientists into cultural iconography and swung the public image of aliens from invaders to initiators. Together with E.T., it built the benevolent-contact narrative that contactees had preached and Hollywood now delivered at planetary scale.",
      connections: ["hynek-close-encounters", "vallee-magonia", "war-of-the-worlds", "x-files"],
      wikipedia: "Close_Encounters_of_the_Third_Kind",
      references: [
        { label: "Close Encounters of the Third Kind", url: "https://en.wikipedia.org/wiki/Close_Encounters_of_the_Third_Kind" }
      ]
    },

    {
      id: "voyager-record",
      title: "The Voyager Golden Record",
      year: 1977, dateLabel: "1977",
      era: "contact-era", categories: ["science", "culture"],
      figures: ["Carl Sagan", "Ann Druyan", "Frank Drake"],
      summary: "Bolted to both Voyager probes, a gold-plated record carries Earth's greetings, music, and images into interstellar space — humanity's first deliberate message to whoever finds it.",
      significance: "The Golden Record inverted the entire question: instead of asking whether they visit us, humanity became the visitor, the anomalous object entering someone else's sky. It stands as the era's most hopeful statement that contact is worth initiating — and its assumptions still shape METI debates today.",
      connections: ["drake-equation", "oumuamua", "project-ozma"],
      wikipedia: "Voyager_Golden_Record",
      references: [
        { label: "Voyager Golden Record", url: "https://en.wikipedia.org/wiki/Voyager_Golden_Record" }
      ]
    },

    {
      id: "valentich",
      title: "The Disappearance of Frederick Valentich",
      year: 1978, dateLabel: "October 21, 1978",
      era: "contact-era", categories: ["sighting"],
      figures: ["Frederick Valentich", "Melbourne Flight Service"],
      summary: "Over Bass Strait, 20-year-old pilot Frederick Valentich radioed that an unknown craft with green lights was orbiting above him — 'It's not an aircraft' — followed by metallic scraping sounds, then silence. Neither he nor his Cessna was ever found.",
      significance: "The transcript of a pilot describing an unknown object in the minutes before vanishing is unique in aviation history. Disorientation and spatial illusion remain the sober explanation, but Valentich became the phenomenon's darkest data point: the case where the witness never came back.",
      connections: ["mantell", "jal-1628", "westall-1966"],
      wikipedia: "Disappearance_of_Frederick_Valentich",
      references: [
        { label: "Disappearance of Frederick Valentich", url: "https://en.wikipedia.org/wiki/Disappearance_of_Frederick_Valentich" }
      ]
    },

    /* ================= WAVES & COVER-UP CLAIMS ================= */

    {
      id: "rendlesham",
      title: "Rendlesham Forest: Britain's Roswell",
      year: 1980, dateLabel: "December 26–28, 1980",
      era: "wave", categories: ["military", "sighting"],
      figures: ["Lt. Col. Charles Halt", "Sgt. Jim Penniston", "A1C John Burroughs"],
      summary: "Over two nights beside the RAF Bentwaters–Woodbridge nuclear-armed base complex, U.S. Air Force security personnel tracked lights and a metallic triangular craft through Rendlesham Forest. Deputy base commander Halt recorded his pursuit live on cassette.",
      significance: "Multiple military witnesses, a contemporaneous official memo, a real-time audio recording, and claimed radiation readings at the landing site make Rendlesham the best-documented military UAP ground encounter. Witnesses Burroughs and Penniston later received veterans' care for injuries attributed to the event — an implicit official acknowledgment that something happened.",
      connections: ["malmstrom-1967", "roswell", "belgian-wave", "nimitz-tictac"],
      wikipedia: "Rendlesham_Forest_incident",
      references: [
        { label: "Rendlesham Forest incident", url: "https://en.wikipedia.org/wiki/Rendlesham_Forest_incident" },
        { label: "The Halt memo", url: "https://en.wikipedia.org/wiki/Rendlesham_Forest_incident#Halt_memo" }
      ]
    },

    {
      id: "cash-landrum",
      title: "Cash–Landrum: The Radiation Case",
      year: 1980, dateLabel: "December 29, 1980",
      era: "wave", categories: ["sighting", "government"],
      figures: ["Betty Cash", "Vickie Landrum", "Colby Landrum"],
      summary: "On a Texas road, two women and a boy encountered a diamond-shaped object venting flame, escorted by nearly two dozen Chinook-type helicopters. All three developed radiation-sickness-like symptoms; Betty Cash was repeatedly hospitalized.",
      significance: "The medical records are real and severe, the helicopters imply a human operation, and every military branch denied flying that night — leaving a lawsuit dismissed for want of a defendant. Cash–Landrum is the strongest case that some 'UAP' encounters may involve classified human technology, with citizens as collateral damage.",
      connections: ["falcon-lake-1967", "rendlesham", "levelland"],
      wikipedia: "Cash%E2%80%93Landrum_incident",
      references: [
        { label: "Cash–Landrum incident", url: "https://en.wikipedia.org/wiki/Cash%E2%80%93Landrum_incident" }
      ]
    },

    {
      id: "trans-en-provence",
      title: "Trans-en-Provence: Physical Trace Analyzed",
      year: 1981, dateLabel: "January 8, 1981",
      era: "wave", categories: ["sighting", "science"],
      figures: ["Renato Nicolaï", "GEPAN investigators"],
      summary: "A farmer watched a lead-gray disc land briefly in his garden near Trans-en-Provence, France. GEPAN, the French space agency's UFO unit, collected soil and plant samples within 48 hours.",
      significance: "Laboratory analysis found the ground had been heated and compressed and nearby alfalfa showed chlorophyll degradation — making this the most rigorously analyzed physical-trace case on record, investigated by a government space agency. France's continuous official study of UAP (GEPAN to GEIPAN) is the institutional path the U.S. abandoned in 1969.",
      connections: ["socorro-zamora", "levelland", "cometa-report"],
      wikipedia: "Trans-en-Provence_case",
      references: [
        { label: "Trans-en-Provence case", url: "https://en.wikipedia.org/wiki/Trans-en-Provence_case" },
        { label: "GEIPAN", url: "https://en.wikipedia.org/wiki/GEIPAN" }
      ]
    },

    {
      id: "hudson-valley",
      title: "The Hudson Valley Boomerang",
      year: 1983, dateLabel: "1982–1986",
      era: "wave", categories: ["sighting"],
      figures: ["Thousands of witnesses", "J. Allen Hynek & Philip Imbrogno (investigators)"],
      summary: "Over several years, thousands of New Yorkers — including engineers and police — reported a silent, building-sized boomerang of lights drifting over the Hudson Valley at low altitude.",
      significance: "Partially explained by stunt pilots flying in formation, yet many reports describe silence, hovering, and scale no Cessna formation matches. Hudson Valley marks the arrival of the 'big silent triangle' era of sightings that would define Belgium and Phoenix — and the enduring puzzle of flap psychology feeding on real stimuli.",
      connections: ["belgian-wave", "phoenix-lights", "westall-1966"],
      references: [
        { label: "Night Siege (Hynek, Imbrogno & Pratt)", url: "https://en.wikipedia.org/wiki/J._Allen_Hynek" }
      ]
    },

    {
      id: "jal-1628",
      title: "JAL 1628 over Alaska",
      year: 1986, dateLabel: "November 17, 1986",
      era: "wave", categories: ["sighting", "government"],
      figures: ["Capt. Kenju Terauchi", "FAA's John Callahan"],
      summary: "A Japan Air Lines 747 cargo crew tracked enormous lights and a 'mothership' twice the size of an aircraft carrier across Alaskan airspace for over half an hour, with intermittent radar correlation from the ground.",
      significance: "FAA division chief John Callahan later said CIA officials seized the data and told the FAA the meeting never happened — while veteran captain Terauchi was grounded for speaking publicly. JAL 1628 crystallized the aviation-world dilemma: senior pilots see things their careers cannot survive reporting, a stigma the 2020s reforms explicitly target.",
      connections: ["tehran-1976", "valentich", "nyt-aatip", "ohare-2006"],
      wikipedia: "Japan_Air_Lines_Cargo_Flight_1628_incident",
      references: [
        { label: "JAL Cargo Flight 1628 incident", url: "https://en.wikipedia.org/wiki/Japan_Air_Lines_Cargo_Flight_1628_incident" }
      ]
    },

    {
      id: "communion-strieber",
      title: "Communion & the Face of the Gray",
      year: 1987, dateLabel: "1987",
      era: "wave", categories: ["contact", "culture"],
      figures: ["Whitley Strieber", "Budd Hopkins"],
      summary: "Novelist Whitley Strieber's account of intrusions by 'visitors' — he refused to call them aliens — topped bestseller lists, its cover painting fixing the almond-eyed Gray as the face of the phenomenon.",
      significance: "Communion mainstreamed the abduction experience and, with Budd Hopkins's casework, shifted its center of gravity from craft to bedroom, from sighting to intimate violation. Strieber's own interpretive agnosticism — visitors as possibly psychic, interdimensional, or stranger — kept the high-strangeness reading alive inside a mass-market phenomenon.",
      connections: ["betty-barney-hill", "john-mack", "travis-walton", "jung-flying-saucers"],
      wikipedia: "Communion_(book)",
      references: [
        { label: "Communion (book)", url: "https://en.wikipedia.org/wiki/Communion_(book)" },
        { label: "Budd Hopkins", url: "https://en.wikipedia.org/wiki/Budd_Hopkins" }
      ]
    },

    {
      id: "belgian-wave",
      title: "The Belgian Triangle Wave",
      year: 1989, dateLabel: "1989–1990",
      era: "wave", categories: ["sighting", "military"],
      figures: ["Belgian Air Force", "Col. Wilfried De Brouwer", "SOBEPS investigators"],
      summary: "Thousands of Belgians, including gendarmes, reported a silent low-flying triangle of lights; on the night of March 30–31, 1990, Belgian F-16s achieved radar locks on targets that accelerated beyond any known aircraft.",
      significance: "Unique in the annals: an air force cooperated openly with civilian investigators and its chief of operations publicly confirmed the unknowns. The F-16 radar data remains debated (possible atmospheric returns), but Belgium set the transparency benchmark against which the American posture of denial was measured.",
      connections: ["hudson-valley", "phoenix-lights", "rendlesham", "cometa-report"],
      wikipedia: "Belgian_UFO_wave",
      references: [
        { label: "Belgian UFO wave", url: "https://en.wikipedia.org/wiki/Belgian_UFO_wave" }
      ]
    },

    {
      id: "bob-lazar",
      title: "Bob Lazar & Area 51",
      year: 1989, dateLabel: "November 1989",
      era: "wave", categories: ["government", "culture"],
      figures: ["Bob Lazar", "George Knapp"],
      summary: "On Las Vegas television, physicist-claimant Bob Lazar said he had reverse-engineered alien craft powered by 'element 115' at S-4, a facility near Groom Lake — making 'Area 51' a household name.",
      significance: "Lazar's credentials dissolve under scrutiny and his physics has not held up, yet his story fixed the crash-retrieval/reverse-engineering narrative in the culture — the exact claim structure that resurfaced, minus Lazar, in the 2023 Grusch allegations. Area 51's real secrecy (stealth programs) gave the legend its indestructible shell.",
      connections: ["roswell", "grusch-claims", "x-files"],
      wikipedia: "Bob_Lazar",
      references: [
        { label: "Bob Lazar", url: "https://en.wikipedia.org/wiki/Bob_Lazar" },
        { label: "Area 51", url: "https://en.wikipedia.org/wiki/Area_51" }
      ]
    },

    {
      id: "x-files",
      title: "The X-Files: 'The Truth Is Out There'",
      year: 1993, dateLabel: "1993–2002",
      era: "wave", categories: ["culture"],
      figures: ["Chris Carter", "David Duchovny", "Gillian Anderson"],
      summary: "Mulder and Scully turned UFO cover-up lore — Roswell, abductions, men in black, black-budget conspiracies — into one of the defining television series of the decade.",
      significance: "The X-Files did for the 1990s what Close Encounters did for the 1970s: it set the public's emotional relationship to the subject, fusing belief and institutional distrust into a single catchphrase. When actual Pentagon UFO programs surfaced in 2017, the culture already had the interpretive framework — this show built it.",
      connections: ["close-encounters-film", "bob-lazar", "nyt-aatip"],
      wikipedia: "The_X-Files",
      references: [
        { label: "The X-Files", url: "https://en.wikipedia.org/wiki/The_X-Files" }
      ]
    },

    {
      id: "john-mack",
      title: "John Mack: Harvard Takes Abduction Seriously",
      year: 1994, dateLabel: "1994",
      era: "wave", categories: ["contact", "science"],
      figures: ["John E. Mack"],
      summary: "Pulitzer-winning Harvard psychiatrist John Mack published 'Abduction,' concluding after hundreds of hours with experiencers that they were not mentally ill and that their experiences were, in some sense he refused to prematurely define, real.",
      significance: "Harvard convened an unprecedented committee to investigate Mack — and ultimately reaffirmed his academic freedom. Mack reframed abduction from psychopathology to anomalous experience worthy of study, and his ontological humility ('the phenomenon may not be fully either literal or psychological') remains the most defensible scholarly position on experiencer testimony.",
      connections: ["betty-barney-hill", "communion-strieber", "ariel-school"],
      wikipedia: "John_E._Mack",
      references: [
        { label: "John E. Mack", url: "https://en.wikipedia.org/wiki/John_E._Mack" }
      ]
    },

    {
      id: "ariel-school",
      title: "The Ariel School Encounter",
      year: 1994, dateLabel: "September 16, 1994",
      era: "wave", categories: ["contact", "sighting"],
      figures: ["62 schoolchildren, Ruwa, Zimbabwe", "John Mack (investigator)"],
      summary: "At morning break, some 62 children at Ariel School in Zimbabwe reported a landed craft and dark-suited beings with large eyes at the edge of the schoolyard — several receiving what they described as telepathic images of environmental catastrophe.",
      significance: "Interviewed on camera within days by BBC journalists and later by John Mack, the children gave consistent accounts that most have maintained into adulthood. Ariel is the strongest mass close-encounter case of the modern era, and its ecological 'message' theme links the contactee tradition to the age of climate anxiety.",
      connections: ["westall-1966", "father-gill-1959", "john-mack", "fatima-1917"],
      wikipedia: "Ariel_School_UFO_incident",
      references: [
        { label: "Ariel School UFO incident", url: "https://en.wikipedia.org/wiki/Ariel_School_UFO_incident" },
        { label: "Ariel Phenomenon (2022 film)", url: "https://en.wikipedia.org/wiki/Ariel_Phenomenon" }
      ]
    },

    {
      id: "varginha",
      title: "The Varginha Incident",
      year: 1996, dateLabel: "January 20, 1996",
      era: "wave", categories: ["contact", "government"],
      figures: ["Three young women in Varginha", "Brazilian military (alleged)"],
      summary: "In Varginha, Brazil, three young women reported a creature with oily brown skin, red eyes, and horn-like ridges crouching by a wall; local lore holds that the military captured one or more beings and sealed the case.",
      significance: "Brazil's most famous case triggered a congressional inquiry and decades of military stonewalling, with a 2022 documentary reviving witness testimony including from military personnel. Whether folkloric panic or genuine retrieval, Varginha shows the crash-and-capture narrative is global — and that official opacity feeds it everywhere identically.",
      connections: ["roswell", "kelly-hopkinsville", "grusch-claims"],
      wikipedia: "Varginha_UFO_incident",
      references: [
        { label: "Varginha UFO incident", url: "https://en.wikipedia.org/wiki/Varginha_UFO_incident" }
      ]
    },

    {
      id: "phoenix-lights",
      title: "The Phoenix Lights",
      year: 1997, dateLabel: "March 13, 1997",
      era: "wave", categories: ["sighting", "government"],
      figures: ["Thousands of witnesses", "Gov. Fife Symington"],
      summary: "Thousands across Arizona watched a mile-wide V of lights drift silently over Phoenix; a second event later that evening was attributed to military flares. Governor Fife Symington mocked the sightings with a costumed alien — then admitted a decade later that he'd seen the craft himself.",
      significance: "The largest U.S. mass sighting of the modern era, split between an explained flare drop and an unexplained silent giant. Symington's reversal — governor, Air Force veteran, witness, ridiculer, then confessor — is the whole sociology of the taboo compressed into one man.",
      connections: ["belgian-wave", "hudson-valley", "basel-1566", "lubbock-lights"],
      wikipedia: "Phoenix_Lights",
      references: [
        { label: "Phoenix Lights", url: "https://en.wikipedia.org/wiki/Phoenix_Lights" }
      ]
    },

    {
      id: "sturrock-panel",
      title: "The Sturrock Panel Reopens the Question",
      year: 1998, dateLabel: "1998",
      era: "wave", categories: ["science"],
      figures: ["Peter Sturrock", "Laurance Rockefeller (sponsor)"],
      summary: "A panel of physical scientists convened by Stanford's Peter Sturrock reviewed UFO physical evidence and concluded — contra Condon — that some cases involve unexplained physical phenomena meriting continued study.",
      significance: "The first mainstream scientific review in thirty years to break with the Condon verdict, quietly published in a peer-reviewed journal. It didn't move institutions at the time, but it laid the intellectual groundwork for the post-2017 re-engagement of academia with UAP.",
      connections: ["condon-report", "hynek-close-encounters", "galileo-project", "nasa-uap-study"],
      wikipedia: "Peter_A._Sturrock",
      references: [
        { label: "Peter A. Sturrock", url: "https://en.wikipedia.org/wiki/Peter_A._Sturrock" }
      ]
    },

    {
      id: "cometa-report",
      title: "France's COMETA Report",
      year: 1999, dateLabel: "1999",
      era: "wave", categories: ["government", "military"],
      figures: ["Gen. Denis Letty", "French generals & defense officials"],
      summary: "A private study by senior French generals, admirals, and defense scientists concluded that a small residue of UAP cases is best explained by the extraterrestrial hypothesis — and criticized U.S. secrecy on the subject.",
      significance: "COMETA remains the highest-ranking group of defense officials anywhere to publicly endorse the ET hypothesis as most probable for the hard cases. Delivered to the French prime minister, it stands as the continental counterpoint to Anglo-American official agnosticism.",
      connections: ["trans-en-provence", "belgian-wave", "odni-report", "disclosure-project"],
      wikipedia: "COMETA_report",
      references: [
        { label: "COMETA report", url: "https://en.wikipedia.org/wiki/COMETA" }
      ]
    },

    /* ================= THE ROAD TO DISCLOSURE ================= */

    {
      id: "disclosure-project",
      title: "The Disclosure Project Press Conference",
      year: 2001, dateLabel: "May 9, 2001",
      era: "disclosure-era", categories: ["disclosure"],
      figures: ["Steven Greer", "~20 military & government witnesses"],
      summary: "At the National Press Club, Steven Greer presented some twenty military, intelligence, and aviation witnesses testifying to UFO encounters and secret programs, demanding congressional hearings.",
      significance: "Whatever one makes of Greer's later trajectory, the 2001 event created the modern disclosure playbook: credentialed insiders, testimony under implied oath, demands for hearings and amnesty for whistleblowers. Twenty-two years later, that exact script played out — inside an actual congressional hearing room.",
      connections: ["keyhoe-flying-saucers", "grusch-claims", "july-2023-hearing"],
      wikipedia: "Steven_M._Greer",
      references: [
        { label: "Steven M. Greer", url: "https://en.wikipedia.org/wiki/Steven_M._Greer" }
      ]
    },

    {
      id: "nimitz-tictac",
      title: "The Nimitz 'Tic Tac' Encounter",
      year: 2004, dateLabel: "November 14, 2004",
      era: "disclosure-era", categories: ["military", "sighting"],
      figures: ["Cmdr. David Fravor", "Lt. Cmdr. Alex Dietrich", "USS Princeton radar crews"],
      summary: "After the cruiser Princeton tracked objects dropping from 80,000 feet in seconds, F/A-18 pilots David Fravor and Alex Dietrich visually engaged a smooth white 'Tic Tac' that mirrored their maneuvers and vanished — reacquired moments later 60 miles away.",
      significance: "Radar, infrared video, and four aviator eyewitnesses across multiple platforms made the Nimitz encounter the defining UAP case of the 21st century — the centerpiece of the 2017 revelations and congressional testimony. Its five observables (instant acceleration, no control surfaces, no exhaust) now frame the entire government inquiry.",
      connections: ["washington-flap", "tehran-1976", "nyt-aatip", "navy-confirms"],
      wikipedia: "Pentagon_UFO_videos",
      references: [
        { label: "Pentagon UFO videos", url: "https://en.wikipedia.org/wiki/Pentagon_UFO_videos" },
        { label: "USS Nimitz (CVN-68)", url: "https://en.wikipedia.org/wiki/USS_Nimitz" }
      ]
    },

    {
      id: "ohare-2006",
      title: "The O'Hare Airport Saucer",
      year: 2006, dateLabel: "November 7, 2006",
      era: "disclosure-era", categories: ["sighting"],
      figures: ["United Airlines ground crews & pilots"],
      summary: "A dozen United Airlines employees, including pilots, watched a metallic disc hover over Gate C17 at Chicago O'Hare before it shot upward, punching a crisp hole through the cloud deck.",
      significance: "The FAA declined to investigate — no radar return, therefore no event — even as veteran aviation professionals insisted on what they saw over one of the world's busiest airports. O'Hare became the emblematic case for aviation-safety framing of UAP: whatever it was, something unidentified was in terminal airspace and nobody was responsible for finding out.",
      connections: ["jal-1628", "stephenville", "uap-task-force"],
      wikipedia: "2006_O'Hare_International_Airport_UFO_sighting",
      references: [
        { label: "2006 O'Hare UFO sighting", url: "https://en.wikipedia.org/wiki/2006_O%27Hare_International_Airport_UFO_sighting" }
      ]
    },

    {
      id: "aatip-founded",
      title: "AAWSAP/AATIP: The Secret Program",
      year: 2007, dateLabel: "2007–2012",
      era: "disclosure-era", categories: ["government"],
      figures: ["Sen. Harry Reid", "Robert Bigelow", "Luis Elizondo"],
      summary: "At Senator Harry Reid's instigation, $22 million in black-budget funding created a Pentagon program studying UAP — including advanced aerospace threat analysis and, via Bigelow's BAASS, stranger material from Skinwalker Ranch.",
      significance: "Its exposure in 2017 proved the government had never really stopped studying UFOs after 1969 — falsifying five decades of official denial in a single news cycle. AATIP is the hinge of the modern era: a secret program whose unveiling, not whose findings, changed everything.",
      connections: ["blue-book-closes", "nyt-aatip", "uap-task-force", "stephenville"],
      wikipedia: "Advanced_Aerospace_Threat_Identification_Program",
      references: [
        { label: "AATIP", url: "https://en.wikipedia.org/wiki/Advanced_Aerospace_Threat_Identification_Program" },
        { label: "Skinwalker Ranch", url: "https://en.wikipedia.org/wiki/Skinwalker_Ranch" }
      ]
    },

    {
      id: "stephenville",
      title: "The Stephenville Lights",
      year: 2008, dateLabel: "January 8, 2008",
      era: "disclosure-era", categories: ["sighting", "military"],
      figures: ["Steve Allen", "dozens of Erath County witnesses"],
      summary: "Dozens of Texans, including a pilot and law officers, reported enormous silent lights near Stephenville; the Air Force first denied, then admitted, that F-16s were flying in the area that night.",
      significance: "Civilian radar analysis obtained via FOIA showed an unknown, transponder-less track heading toward the Crawford ranch airspace of then-President Bush. Stephenville demonstrated what citizen FOIA work could extract — and how initial official denials corrode trust even when partially corrected.",
      connections: ["ohare-2006", "phoenix-lights", "aatip-founded"],
      references: [
        { label: "Stephenville, Texas", url: "https://en.wikipedia.org/wiki/Stephenville,_Texas" }
      ]
    },

    {
      id: "kepler-exoplanets",
      title: "Kepler & the Exoplanet Revolution",
      year: 2009, dateLabel: "2009–2018",
      era: "disclosure-era", categories: ["science"],
      figures: ["NASA Kepler team", "William Borucki"],
      summary: "The Kepler space telescope discovered thousands of planets around other stars, establishing that planets outnumber stars and that billions of potentially habitable worlds exist in our galaxy alone.",
      significance: "Kepler transformed the Drake equation's guesses into measurements and made 'where would they even come from?' an obsolete objection. The statistical certainty of abundant habitable real estate quietly shifted scientific priors — making both SETI and, eventually, serious UAP inquiry more respectable.",
      connections: ["drake-equation", "bruno-cosmic-pluralism", "tabbys-star", "oumuamua"],
      wikipedia: "Kepler_space_telescope",
      references: [
        { label: "Kepler space telescope", url: "https://en.wikipedia.org/wiki/Kepler_space_telescope" }
      ]
    },

    {
      id: "tabbys-star",
      title: "Tabby's Star & the Megastructure Debate",
      year: 2015, dateLabel: "2015",
      era: "disclosure-era", categories: ["science"],
      figures: ["Tabetha Boyajian", "Jason Wright", "Planet Hunters volunteers"],
      summary: "Citizen scientists flagged KIC 8462852, a star with bizarre irregular dimming; astronomers seriously floated — and published — the possibility of an alien megastructure before dust emerged as the leading explanation.",
      significance: "For a moment, 'aliens' appeared as a testable hypothesis in the professional literature, and the sky didn't fall. Tabby's Star marked a generational loosening of the taboo inside astronomy — the same shift that would let Avi Loeb argue an interstellar object might be artificial two years later.",
      connections: ["kepler-exoplanets", "oumuamua", "wow-signal"],
      wikipedia: "Tabby's_Star",
      references: [
        { label: "Tabby's Star", url: "https://en.wikipedia.org/wiki/Tabby%27s_Star" }
      ]
    },

    /* ================= THE UAP ERA ================= */

    {
      id: "oumuamua",
      title: "'Oumuamua: The Interstellar Visitor",
      year: 2017, dateLabel: "October 2017",
      era: "contemporary", categories: ["science"],
      figures: ["Robert Weryk", "Avi Loeb"],
      summary: "The first confirmed interstellar object swept through the solar system: cigar-or-pancake shaped, tumbling, and accelerating slightly in a way sunlight pressure on a rock shouldn't produce. Harvard's Avi Loeb argued a light-sail artifact should be on the table.",
      significance: "'Oumuamua moved the alien-artifact question from tabloids to Nature and split astronomy over how weird a natural object can be. It legitimized searching the solar system itself for technosignatures — the founding premise of the Galileo Project — and made 'we'd know if something came through' permanently untrue: something did, and we barely caught it leaving.",
      connections: ["fermi-paradox", "tabbys-star", "galileo-project", "3i-atlas"],
      wikipedia: "%CA%BBOumuamua",
      references: [
        { label: "'Oumuamua", url: "https://en.wikipedia.org/wiki/%CA%BBOumuamua" },
        { label: "Extraterrestrial (Loeb)", url: "https://en.wikipedia.org/wiki/Avi_Loeb" }
      ]
    },

    {
      id: "nyt-aatip",
      title: "The New York Times Breaks AATIP",
      year: 2017, dateLabel: "December 16, 2017",
      era: "contemporary", categories: ["disclosure", "government", "culture"],
      figures: ["Leslie Kean", "Ralph Blumenthal", "Helene Cooper", "Luis Elizondo"],
      summary: "'Glowing Auras and Black Money': the Times revealed the Pentagon's secret UAP program and published the FLIR and GIMBAL Navy videos, with program insider Luis Elizondo resigning to force the issue.",
      significance: "The single most consequential UFO story ever printed. It ended the ridicule regime the Robertson Panel had engineered in 1953: overnight, senators, admirals, and news anchors could discuss UAP without career suicide. Everything since — task forces, laws, hearings — flows from this article.",
      connections: ["aatip-founded", "robertson-panel", "nimitz-tictac", "navy-confirms"],
      wikipedia: "Luis_Elizondo",
      references: [
        { label: "Luis Elizondo", url: "https://en.wikipedia.org/wiki/Luis_Elizondo" },
        { label: "Leslie Kean", url: "https://en.wikipedia.org/wiki/Leslie_Kean" }
      ]
    },

    {
      id: "navy-confirms",
      title: "The Navy Confirms: The Videos Are Real",
      year: 2019, dateLabel: "2019–2020",
      era: "contemporary", categories: ["government", "military"],
      figures: ["U.S. Navy", "Pentagon spokespersons"],
      summary: "The Navy officially confirmed the FLIR, GIMBAL, and GOFAST videos depict 'unidentified aerial phenomena,' issued new pilot reporting procedures, and in April 2020 the Pentagon formally released the videos.",
      significance: "The U.S. military's on-record statement that it films things it cannot identify — and wants pilots to report them without stigma — reversed seventy years of institutional posture. 'UAP' replaced 'UFO' as the official term, deliberately shedding the ridicule encrusted on the old acronym.",
      connections: ["nimitz-tictac", "nyt-aatip", "uap-task-force", "jal-1628"],
      wikipedia: "Pentagon_UFO_videos",
      references: [
        { label: "Pentagon UFO videos", url: "https://en.wikipedia.org/wiki/Pentagon_UFO_videos" }
      ]
    },

    {
      id: "uap-task-force",
      title: "The UAP Task Force",
      year: 2020, dateLabel: "August 2020",
      era: "contemporary", categories: ["government", "military"],
      figures: ["Deputy SecDef David Norquist", "Office of Naval Intelligence"],
      summary: "The Pentagon formally established the Unidentified Aerial Phenomena Task Force under Naval Intelligence to detect, analyze, and catalog UAP incursions into military airspace.",
      significance: "For the first time since Blue Book closed in 1969, the U.S. government had an official, acknowledged UAP investigation — this time framed around flight safety and national security rather than saucer folklore. The task force's classified briefings primed Congress for everything that followed.",
      connections: ["blue-book-closes", "navy-confirms", "odni-report", "aaro-established", "ghost-rockets"],
      wikipedia: "Unidentified_Aerial_Phenomena_Task_Force",
      references: [
        { label: "UAP Task Force", url: "https://en.wikipedia.org/wiki/Unidentified_Aerial_Phenomena_Task_Force" }
      ]
    },

    {
      id: "odni-report",
      title: "The ODNI Preliminary Assessment",
      year: 2021, dateLabel: "June 25, 2021",
      era: "contemporary", categories: ["government", "disclosure"],
      figures: ["Office of the Director of National Intelligence"],
      summary: "Congress's mandated report examined 144 military UAP reports since 2004: one was explained (a deflating balloon); 143 were not. Eighteen showed 'unusual flight characteristics.' The report ruled nothing in and nothing out.",
      significance: "The first unclassified U.S. intelligence assessment of UAP in half a century officially retired the 'it's all misidentification' position: the government told Congress, in writing, that it cannot explain most of what its own sensors record. Careful, hedged, and revolutionary in its very existence.",
      connections: ["uap-task-force", "cometa-report", "aaro-established", "july-2023-hearing"],
      wikipedia: "Unidentified_Aerial_Phenomena_Task_Force",
      references: [
        { label: "ODNI Preliminary Assessment (2021)", url: "https://www.dni.gov/files/ODNI/documents/assessments/Prelimary-Assessment-UAP-20210625.pdf" }
      ]
    },

    {
      id: "galileo-project",
      title: "The Galileo Project",
      year: 2021, dateLabel: "July 2021",
      era: "contemporary", categories: ["science"],
      figures: ["Avi Loeb", "Harvard-based research team"],
      summary: "Avi Loeb launched a privately funded Harvard program to bring UAP and interstellar-object study into rigorous astronomy: purpose-built all-sky observatories, calibrated instruments, and open data instead of anecdote.",
      significance: "The Galileo Project is the first university-based observational UAP program since the Condon era — an explicit attempt to replace witness testimony with instrument-grade data. Whatever it finds or fails to find, it re-established the principle Hynek and Sturrock fought for: the sky anomaly is a legitimate object of science.",
      connections: ["sturrock-panel", "oumuamua", "project-ozma", "nasa-uap-study"],
      wikipedia: "Galileo_Project",
      references: [
        { label: "Galileo Project", url: "https://en.wikipedia.org/wiki/Galileo_Project" }
      ]
    },

    {
      id: "aaro-established",
      title: "AARO: A Permanent UAP Office",
      year: 2022, dateLabel: "July 2022",
      era: "contemporary", categories: ["government"],
      figures: ["Sean Kirkpatrick", "Congress (NDAA mandate)"],
      summary: "Congress created the All-domain Anomaly Resolution Office — a permanent Pentagon office covering air, sea, and space anomalies, with a secure whistleblower reporting channel mandated by law.",
      significance: "AARO institutionalized UAP investigation with statutory teeth: annual public reports, historical-record review, and legal protection for insiders. It also became the establishment's counterweight — its 2024 historical review found no evidence of crash-retrieval programs, setting up the ongoing collision between official findings and whistleblower claims.",
      connections: ["uap-task-force", "grusch-claims", "aaro-historical-report", "may-2022-hearing"],
      wikipedia: "All-domain_Anomaly_Resolution_Office",
      references: [
        { label: "All-domain Anomaly Resolution Office", url: "https://en.wikipedia.org/wiki/All-domain_Anomaly_Resolution_Office" }
      ]
    },

    {
      id: "may-2022-hearing",
      title: "Congress Holds Its First UAP Hearing in 50 Years",
      year: 2022, dateLabel: "May 17, 2022",
      era: "contemporary", categories: ["disclosure", "government"],
      figures: ["Rep. André Carson", "Ronald Moultrie", "Scott Bray"],
      summary: "The House Intelligence subcommittee held the first open congressional UAP hearing since 1966, with Pentagon officials showing sensor footage and acknowledging a database grown to 400 reports.",
      significance: "The hearing normalized UAP as routine congressional oversight rather than fringe spectacle. Its cautious officials and unsatisfied congressmen established the dynamic of the decade: legislators pushing an intelligence bureaucracy they suspect of holding back — with the public watching on C-SPAN.",
      connections: ["swamp-gas-hynek", "aaro-established", "july-2023-hearing"],
      references: [
        { label: "2022 UAP hearing coverage", url: "https://en.wikipedia.org/wiki/Unidentified_flying_object" }
      ]
    },

    {
      id: "grusch-claims",
      title: "The Grusch Allegations",
      year: 2023, dateLabel: "June 2023",
      era: "contemporary", categories: ["disclosure", "government"],
      figures: ["David Grusch", "Charles McCullough III (counsel)"],
      summary: "Decorated intelligence officer David Grusch, a former UAP Task Force liaison, alleged under whistleblower protection that the U.S. operates hidden crash-retrieval and reverse-engineering programs — including recovered 'non-human' craft and biologics — kept from congressional oversight.",
      significance: "Grusch put Roswell-shaped claims into the formal machinery of the state: an ICIG complaint deemed 'credible and urgent,' sworn congressional testimony, and legislation drafted in response. Either a decorated officer was systematically misled inside classified channels, or the biggest secret in history has a paper trail. Both possibilities are extraordinary.",
      connections: ["roswell", "bob-lazar", "varginha", "july-2023-hearing", "uap-disclosure-act"],
      wikipedia: "David_Grusch",
      references: [
        { label: "David Grusch", url: "https://en.wikipedia.org/wiki/David_Grusch" }
      ]
    },

    {
      id: "july-2023-hearing",
      title: "The Whistleblower Hearing",
      year: 2023, dateLabel: "July 26, 2023",
      era: "contemporary", categories: ["disclosure", "military"],
      figures: ["David Grusch", "Cmdr. David Fravor", "Lt. Ryan Graves"],
      summary: "Before a packed House Oversight subcommittee, Fravor recounted the Tic Tac, Graves described routine UAP encounters endangering aircrews, and Grusch repeated his crash-retrieval allegations under oath — bipartisan members demanding answers.",
      significance: "The spectacle Donald Keyhoe demanded in 1950 finally happened: military officers testifying about UFOs under oath, live to the world. The hearing shifted the burden of proof rhetoric — congressmen now ask the Pentagon to disprove secret programs — and made UAP one of the few genuinely bipartisan causes in a fractured Washington.",
      connections: ["grusch-claims", "nimitz-tictac", "disclosure-project", "nov-2024-hearing"],
      wikipedia: "David_Grusch",
      references: [
        { label: "July 2023 UAP hearing", url: "https://en.wikipedia.org/wiki/David_Grusch" }
      ]
    },

    {
      id: "nasa-uap-study",
      title: "NASA's Independent UAP Study",
      year: 2023, dateLabel: "September 2023",
      era: "contemporary", categories: ["science", "government"],
      figures: ["David Spergel", "NASA independent study team"],
      summary: "NASA's blue-ribbon panel found no evidence UAP are extraterrestrial but declared the phenomenon worthy of serious scientific study, faulting poor data and stigma — and NASA appointed a director of UAP research.",
      significance: "The world's premier space agency formally adopted the Hynek position: unknowns exist, the data is bad, science should fix that. NASA's imprimatur completed UAP's journey from career-ending taboo to line item — the institutional inverse of the agency's own decades of distancing.",
      connections: ["sturrock-panel", "galileo-project", "odni-report"],
      wikipedia: "NASA",
      references: [
        { label: "NASA UAP independent study", url: "https://science.nasa.gov/uap/" }
      ]
    },

    {
      id: "uap-disclosure-act",
      title: "The UAP Disclosure Act",
      year: 2023, dateLabel: "December 2023",
      era: "contemporary", categories: ["disclosure", "government"],
      figures: ["Sen. Chuck Schumer", "Sen. Mike Rounds"],
      summary: "Schumer and Rounds introduced legislation modeled on the JFK Records Act: a presidential review board, eminent domain over any recovered 'non-human intelligence' material, and presumption of disclosure. The final NDAA passed it gutted — records collection survived; the review board and eminent domain did not.",
      significance: "The Senate's top Democrat put 'non-human intelligence' and 'legacy programs' into proposed federal statute — language inconceivable a decade earlier. The amendment's quiet defeat, attributed to defense-committee resistance, convinced disclosure advocates that whatever the truth, someone found the full bill worth killing.",
      connections: ["grusch-claims", "roswell", "nov-2024-hearing", "aaro-historical-report"],
      wikipedia: "UAP_Disclosure_Act",
      references: [
        { label: "UAP Disclosure Act", url: "https://en.wikipedia.org/wiki/UAP_Disclosure_Act" }
      ]
    },

    {
      id: "aaro-historical-report",
      title: "AARO's Historical Review Says No",
      year: 2024, dateLabel: "March 2024",
      era: "contemporary", categories: ["government"],
      figures: ["Sean Kirkpatrick", "AARO analysts"],
      summary: "AARO's congressionally mandated historical review concluded it found no verifiable evidence of extraterrestrial technology or hidden crash-retrieval programs — attributing claims to misidentified classified projects and circular storytelling.",
      significance: "The official rebuttal to Grusch: the government's own anomaly office declaring the legacy-program narrative unfounded. Critics noted interview gaps and the report's own errata; supporters called it overdue hygiene. The stalemate it created — sworn whistleblowers versus official review — is the current state of the question.",
      connections: ["aaro-established", "grusch-claims", "roswell", "condon-report"],
      wikipedia: "All-domain_Anomaly_Resolution_Office",
      references: [
        { label: "AARO Historical Record Report", url: "https://www.aaro.mil/" }
      ]
    },

    {
      id: "nov-2024-hearing",
      title: "'Exposing the Truth': The 2024 Hearings",
      year: 2024, dateLabel: "November 13, 2024",
      era: "contemporary", categories: ["disclosure"],
      figures: ["Luis Elizondo", "Tim Gallaudet", "Michael Shellenberger"],
      summary: "A joint House hearing heard Elizondo testify under oath that secret UAP crash-retrieval programs exist, and journalists describe an alleged 'Immaculate Constellation' compartment for hiding UAP imagery from Congress.",
      significance: "The second wave of hearings escalated from 'do unknowns exist?' to naming alleged programs on the record. With each cycle the claims grow more specific and the official denials more institutional — a ratchet that must eventually resolve into either documentation or discredit.",
      connections: ["july-2023-hearing", "uap-disclosure-act", "nj-drone-flap"],
      references: [
        { label: "November 2024 UAP hearing", url: "https://oversight.house.gov/" }
      ]
    },

    {
      id: "nj-drone-flap",
      title: "The New Jersey Drone Flap",
      year: 2024, dateLabel: "November–December 2024",
      era: "contemporary", categories: ["sighting", "government"],
      figures: ["Thousands of East Coast witnesses", "FBI, DHS, FAA"],
      summary: "Weeks of reported car-sized drones over New Jersey and neighboring states — including near military sites — produced thousands of reports, congressional demands, and a federal response that satisfied no one before officials attributed the wave largely to misidentified aircraft and authorized drones.",
      significance: "A live demonstration of the whole timeline's dynamics compressed into one news cycle: genuine unknowns, mass misidentification, official statements distrusted by default, and a public now primed to see anomaly. Whatever flew over New Jersey, the flap proved the UAP question is no longer fringe — it's civic infrastructure that creaks under load.",
      connections: ["mystery-airships", "phoenix-lights", "nov-2024-hearing", "washington-flap"],
      references: [
        { label: "2024 East Coast drone sightings", url: "https://en.wikipedia.org/wiki/2024_United_States_drone_sightings" }
      ]
    },

    {
      id: "3i-atlas",
      title: "3I/ATLAS: The Interstellar Visitors Keep Coming",
      year: 2025, dateLabel: "July 2025",
      era: "contemporary", categories: ["science"],
      figures: ["ATLAS survey", "Avi Loeb (commentary)"],
      summary: "The third confirmed interstellar object, comet 3I/ATLAS, swept through the solar system — larger and faster than 'Oumuamua or Borisov, with Avi Loeb again publicly weighing anomalies while most astronomers catalogued a natural comet.",
      significance: "Three interstellar visitors in eight years established that objects from other star systems routinely transit our own — and that upcoming surveys like the Vera Rubin Observatory will find them constantly. The infrastructure to examine such objects for artificiality is now being built; the question 'natural or made?' will be asked of real targets, on cadence, from here on.",
      connections: ["oumuamua", "galileo-project", "voyager-record"],
      wikipedia: "3I%2FATLAS",
      references: [
        { label: "3I/ATLAS", url: "https://en.wikipedia.org/wiki/3I/ATLAS" }
      ]
    },

    {
      id: "unfinished-question",
      title: "The Unfinished Question",
      year: 2026, dateLabel: "2026 —",
      era: "contemporary", categories: ["disclosure", "science"],
      figures: ["Everyone who looks up"],
      summary: "Hearings continue, observatories come online, whistleblowers and skeptics contest the record, and sensors multiply in the sky. Eight decades after Kenneth Arnold — and millennia after the first painted sky-beings — the question stands open.",
      significance: "Every era on this timeline believed it was on the verge of the answer. Perhaps the phenomenon is misperception and myth all the way down; perhaps it is visitors; perhaps, as Vallée and Jung suspected, it is something that refuses those categories. What has genuinely changed is this: for the first time, instruments, institutions, and law are all pointed at the question at once. The story is unfinished — but it is finally being written in the open.",
      connections: ["kenneth-arnold", "sky-beings-rock-art", "vallee-magonia", "galileo-project", "grusch-claims"],
      references: [
        { label: "Unidentified flying object", url: "https://en.wikipedia.org/wiki/Unidentified_flying_object" },
        { label: "UAP (disambiguation of the modern term)", url: "https://en.wikipedia.org/wiki/Unidentified_anomalous_phenomenon" }
      ]
    }

  ]
};

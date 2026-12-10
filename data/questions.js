/* CTET Paper II mock, Social Science stream: 150 original questions in booklet order.
 * Q1–30 CDP · Q31–70 SST content (History, Geography, Social & Political Life) · Q71–90 SST pedagogy
 * Q91–120 English (Language I) · Q121–150 Hindi (Language II).
 * Written for this site from the official syllabus and the patterns of recent papers; no question is copied.
 * answer = option number (1–4). Used by the Practice tabs (assets/js/app.js) and the mock (mock/mock.js). */
(function () {
  'use strict';
  const L = [];
  const q = (subject, topic, text, options, answer, why, extra) => {
    L.push(Object.assign({ no: L.length + 1, subject, topic, q: text, options, answer, why }, extra || {}));
  };

  const passages = {
    en1: {
      title: 'Passage I: read and answer questions 91–99',
      text: `For centuries, villages in the dry western parts of India survived summers that would have defeated most communities. Their secret was not a great river or a canal but a careful habit of catching every drop of rain. Rooftops sloped towards underground tanks, fields were edged with low earthen walls, and step-wells descended in elegant tiers to reach water that lay far below the surface. These structures were not merely practical; they were meeting places where women gathered, travellers rested and festivals were celebrated.

With the arrival of piped water and electric pumps, many of these systems fell into neglect. Tanks were filled with rubbish, and step-wells became dumping grounds. For a while, nobody seemed to mind. Then the borewells began to run dry, each year a little deeper, a little sooner.

In one such village, a group of schoolchildren decided to map every old tank and well they could find. They interviewed their grandparents, measured depths with ropes and recorded what they learnt in a notebook that soon became famous in the district. Their findings persuaded the panchayat to clean two step-wells before the monsoon. When the rains came, the wells filled for the first time in twenty years.

The children's notebook did not contain any new technology. It contained memory, patience and the conviction that the past might hold answers the present had forgotten.`,
    },
    en2: {
      title: 'Poem: read and answer questions 100–105',
      poem: true,
      text: `The Old Banyan

At the edge of the village the old banyan stands,
Its roots dropping down like slow, patient hands;
It has sheltered the cattle, the wanderer, the bride,
And kept every secret the children confide.

The storms have come shouting and torn at its crown,
But the banyan just listens and never bows down;
The axe-men have measured it, coveting wood,
Yet the village has risen to guard it for good.

So when you are weary and lost in the heat,
Go sit in its shadow and rest your tired feet;
For the tree that gives freely and asks for no pay
Has a lesson to teach us, if we'd only stay.`,
    },
    hi1: {
      title: 'गद्यांश I: पढ़कर प्रश्न 121–129 के उत्तर दीजिए',
      lang: 'hi',
      text: `हमारे गाँव के सरकारी विद्यालय में पहले कोई पुस्तकालय नहीं था। पाठ्यपुस्तकों के अलावा बच्चों के हाथ में शायद ही कोई किताब आती थी। नई अध्यापिका सुधा जी ने यह कमी पहचानी। उन्होंने अपने वेतन से कुछ कहानी की किताबें खरीदीं और कक्षा के एक कोने में लकड़ी की पुरानी अलमारी रख दी। शुरू में बच्चे किताबें छूने से भी झिझकते थे, मानो वे कोई कीमती वस्तु हों जिन्हें खराब करने पर डाँट पड़ेगी।

सुधा जी ने नियम बनाया कि किताब फटने पर कोई सज़ा नहीं मिलेगी, बल्कि सब मिलकर उसे जोड़ेंगे। धीरे-धीरे बच्चे किताबें घर ले जाने लगे। कई बच्चे अपने छोटे भाई-बहनों और दादी-नानी को कहानियाँ पढ़कर सुनाने लगे। जिन घरों में कभी अख़बार तक नहीं आता था, वहाँ शाम को कहानियों पर चर्चा होने लगी।

एक वर्ष बाद गाँव वालों ने स्वयं आगे आकर पंचायत भवन का एक कमरा पुस्तकालय के लिए दे दिया। अब वहाँ बच्चों के साथ बड़े भी पढ़ने आते हैं। सुधा जी कहती हैं कि पढ़ने की आदत डाँट से नहीं, विश्वास और आनंद से पनपती है।`,
    },
    hi2: {
      title: 'गद्यांश II: पढ़कर प्रश्न 130–135 के उत्तर दीजिए',
      lang: 'hi',
      text: `खेल केवल समय बिताने का साधन नहीं है। खेलते समय बच्चा नियम बनाना, उन्हें मानना, हार को स्वीकार करना और दूसरों के साथ मिलकर लक्ष्य तक पहुँचना सीखता है। गली में खेले जाने वाले खेल, जैसे गिल्ली-डंडा, कबड्डी या पिट्ठू, बिना किसी महँगे सामान के बच्चों को चुस्त और सामाजिक बनाते हैं।

आजकल बहुत-से बच्चे अपना खाली समय स्क्रीन के सामने बिताते हैं। इससे उनकी आँखों और शरीर पर ही नहीं, आपसी मेल-जोल पर भी असर पड़ता है। विद्यालयों को चाहिए कि वे खेल को पढ़ाई का विरोधी न मानकर उसका सहयोगी मानें, क्योंकि स्वस्थ शरीर में ही सजग मन निवास करता है।`,
    },
  };

  // ------------------------------------------------------------ Part I: CDP (1–30)
  q('CDP', 'Piaget', "A 13-year-old argues, “If all the forests near our town disappeared, our rainfall might drop, because…” and then checks each step of her argument in her head. In Piaget's terms she is using",
    ['transductive reasoning', 'hypothetico-deductive reasoning', 'centration', 'symbolic play'], 2,
    "Forming a hypothesis and testing it mentally is hypothetico-deductive reasoning, the hallmark of the formal operational stage (11+). Centration and transductive reasoning belong to the pre-operational stage.");
  q('CDP', 'Piaget', "Which criticism of Piaget's theory is most often made by socio-cultural theorists?",
    ['He overstated the role of culture in learning.', 'He ignored biological maturation.', 'He gave too little weight to culture and social interaction.', 'He saw children as passive receivers of knowledge.'], 3,
    "Vygotsky and others argued that Piaget underplayed the social and cultural context of development. Piaget did stress maturation, and he saw children as active, not passive.");
  q('CDP', 'Vygotsky', "According to Vygotsky, teaching is most productive when it targets tasks that a learner",
    ['can already do independently', 'cannot do even with help', 'has memorised well', 'can do with guidance but not yet alone'], 4,
    "That gap, between what a child can do alone and with help, is the Zone of Proximal Development (ZPD). Teaching inside it moves development forward.");
  q('CDP', 'Vygotsky', "Riya cannot frame a hypothesis for her project. Her teacher asks a few guiding questions and, as Riya improves, gradually stops prompting. This is",
    ['scaffolding', 'assimilation', 'operant conditioning', 'functional fixedness'], 1,
    "Scaffolding is temporary support matched to the learner's need and withdrawn as she becomes able, working within her ZPD.");
  q('CDP', 'Language & thought', "A child mutters the steps aloud to herself while solving a puzzle. Vygotsky would see this as",
    ['a sign of cognitive delay', 'attention-seeking behaviour', 'private speech that helps her guide her thinking', 'egocentrism that should be stopped'], 3,
    "For Vygotsky, private speech is a tool for self-regulation that later becomes inner speech. Piaget called it egocentric speech; Vygotsky valued it.");
  q('CDP', 'Kohlberg', "“I return borrowed books on time because good students keep their word and my teacher will think well of me.” This reasoning belongs to Kohlberg's",
    ['punishment and obedience orientation', 'good boy–good girl orientation', 'social contract orientation', 'universal ethical principle orientation'], 2,
    "Wanting approval and to be seen as 'good' is stage 3 (interpersonal accord) at the conventional level.");
  q('CDP', 'Kohlberg', "Carol Gilligan criticised Kohlberg's theory of moral development mainly because it",
    ['was based on experiments with animals', 'ignored the reasoning of adolescents', 'focused only on punishment', 'was built on male participants and neglected an ethic of care'], 4,
    "Gilligan argued that Kohlberg's sample and justice-based stages were male-biased, and proposed an ethics of care.");
  q('CDP', 'Heredity & environment', "Two cousins with similar family backgrounds differ widely in vocabulary; one grew up surrounded by books and conversation. This best shows that",
    ['heredity alone decides development', 'development is a matter of chance', 'heredity and environment interact to shape development', 'environment has no effect after age five'], 3,
    "Heredity sets potential; the environment decides how much of it is realised. The modern view is that the two interact.");
  q('CDP', 'Principles of development', "Development proceeds from the centre of the body outwards: children control their arms before their fingers. This principle is called",
    ['cephalocaudal', 'proximodistal', 'differentiation', 'canalisation'], 2,
    "Proximodistal means 'near to far' from the body's centre. Cephalocaudal is head to toe.");
  q('CDP', 'Socialization', "In early adolescence, the influence of which agent of socialization usually rises the most?",
    ['The peer group', 'Grandparents', 'Neighbours', 'Government institutions'], 1,
    "Peers matter far more in adolescence than in early childhood, although the family remains important.");
  q('CDP', 'Multiple intelligences', "Neha scores low in written tests but builds excellent models and leads her team well. A teacher who follows Howard Gardner would",
    ['label her a slow learner', 'give her only extra writing drills', 'compare her with toppers to motivate her', 'recognise her bodily-kinaesthetic and interpersonal strengths and build on them'], 4,
    "Gardner's theory treats intelligence as multiple. Teachers should identify and use each child's strengths, not judge by one kind of test.");
  q('CDP', 'Intelligence', "Which statement reflects a critical perspective on intelligence testing?",
    ['An IQ score captures a child’s full potential.', 'IQ tests can be culturally biased and measure only a narrow set of abilities.', 'Intelligence is fixed at birth.', 'Only logical-mathematical ability is true intelligence.'], 2,
    "IQ tests reflect the culture of their makers and leave out many abilities. Intelligence is multi-dimensional and can be developed.");
  q('CDP', 'Language & thought', "“Children are born with an innate capacity for language, a Language Acquisition Device.” Whose view is this?",
    ['Noam Chomsky', 'B. F. Skinner', 'Ivan Pavlov', 'Albert Bandura'], 1,
    "Chomsky proposed the LAD and universal grammar. Skinner explained language through imitation and reinforcement.");
  q('CDP', 'Gender', "A textbook picture shows only men as doctors and only women as nurses. The teacher should",
    ['skip the page', 'tell students this reflects natural abilities', 'use it to discuss and question gender stereotypes', 'ask girls to choose nursing'], 3,
    "Gender roles are socially constructed. Teachers should help learners notice and question stereotypes, not reinforce them.");
  q('CDP', 'Assessment', "Students keep a learning log: “What did I learn? What confused me? What will I do next?” This mainly supports",
    ['assessment of learning', 'norm-referenced testing', 'assessment as learning', 'summative grading'], 3,
    "When learners monitor their own learning and plan next steps, assessment becomes a tool for metacognition: assessment as learning.");
  q('CDP', 'Assessment', "A student's work is judged against a fixed set of learning outcomes, not against classmates. This is",
    ['criterion-referenced assessment', 'norm-referenced assessment', 'a percentile ranking', 'a speed test'], 1,
    "Criterion-referenced assessment compares performance with a standard. Norm-referenced assessment compares a student with the average of others.");
  q('CDP', 'Assessment', "The National Education Policy 2020 recommends that school assessment should move towards",
    ['annual examinations that test recall', 'ranking schools by average marks', 'board examination marks alone', 'regular, formative, competency-based assessment'], 4,
    "NEP 2020 calls for regular formative assessment that tests higher-order skills, with a holistic progress card including self- and peer-assessment.");
  q('CDP', 'Questioning', "Which question best promotes higher-order thinking in a Class 8 lesson on elections?",
    ['In which year were the first general elections held?', 'What is the full form of EVM?', 'What could happen to a democracy if most people stopped voting? Explain.', 'Name three national political parties.'], 3,
    "An open-ended 'what could happen, explain' question needs analysis and evaluation. The others test recall.");
  q('CDP', 'Inclusive education', "Inclusive education is best described as",
    ['separate special schools for children with disabilities', 'all children learning together, with the school adapting teaching, support and assessment', 'admitting children with disabilities but teaching them in a separate room', 'giving easier exams only to some children'], 2,
    "Inclusion means one classroom for all, with adaptations in strategies, goals, support and assessment. Separate rooms or schools are segregation.");
  q('CDP', 'Learning disabilities', "Reversing letters such as b and d, slow reading and difficulty linking sounds to letters are signs of",
    ['dyscalculia', 'dysgraphia', 'dyspraxia', 'dyslexia'], 4,
    "Dyslexia is a reading disability rooted in phonological processing. Dysgraphia affects writing; dyscalculia, numbers; dyspraxia, motor coordination.");
  q('CDP', 'Inclusive education', "For a student with low vision, the most suitable support is",
    ['large-print material, good lighting and oral description', 'a seat at the back of the class', 'exemption from all reading', 'instructions written only on the board'], 1,
    "Adapt materials (large print, contrast, audio) and the environment. Exemption or a back seat would exclude the child.");
  q('CDP', 'Gifted learners', "A creative student keeps finishing tasks early and asks unusual questions. The teacher should",
    ['give her more of the same worksheets', 'ask her to stay quiet', 'move her to the last bench', 'offer open-ended enrichment tasks'], 4,
    "Gifted and creative learners need enrichment: deeper, open-ended challenges, not more repetition.");
  q('CDP', 'Diverse learners', "A first-generation learner from a tribal community uses words from her home language in class. The teacher should",
    ['forbid the home language in school', 'use her home language as a bridge to the school language', 'send her straight to a remedial group', 'lower expectations from her'], 2,
    "NCF 2005 treats children's languages as a resource. Building on them helps learning; banning them pushes children out.");
  q('CDP', 'Errors and alternative conceptions', "Many students write that heavier objects always fall faster. The teacher should treat this as",
    ['carelessness to be punished', 'proof that they cannot learn science', 'an alternative conception that shows their thinking and needs to be addressed', 'something to ignore'], 3,
    "Errors and misconceptions reveal how children think. The teacher should create situations that challenge the idea so they can revise it.");
  q('CDP', 'Why children fail', "Which is the most likely reason many children 'fail' in school?",
    ['Teaching that is rote-based and disconnected from their lives', 'Children are lazy by nature', 'Children from poor families lack intelligence', 'There are too many activities in class'], 1,
    "CTET's view: school failure is mostly systemic (rote teaching, unfamiliar language, fear), not a deficit in the child.");
  q('CDP', 'Problem solving', "Solving an unfamiliar puzzle by 'working backwards from the goal' is an example of",
    ['an algorithm', 'a heuristic', 'functional fixedness', 'rote learning'], 2,
    "A heuristic is a rule of thumb that often works. An algorithm is a step-by-step procedure that always gives the answer.");
  q('CDP', 'Types of knowledge', "Knowing how to measure the area of a room and actually doing it is mainly",
    ['declarative knowledge', 'episodic memory', 'intrinsic motivation', 'procedural knowledge'], 4,
    "Procedural knowledge is knowing how (skills and processes). Declarative knowledge is knowing that (facts).");
  q('CDP', 'Motivation', "Which classroom practice is most likely to build intrinsic motivation?",
    ['Offering a choice of topics and meaningful, challenging tasks', 'Giving stars to the fastest finishers', 'Announcing rank lists every week', 'Punishing incomplete homework'], 1,
    "Intrinsic motivation grows from interest, choice and meaningful challenge. Stars, ranks and punishment are extrinsic.");
  q('CDP', 'Cognition & emotion', "A student freezes during oral questions because he fears being laughed at. This shows that",
    ['emotions do not affect learning', 'oral questions should never be asked', 'anxiety can block thinking, so a safe classroom matters', 'the student lacks intelligence'], 3,
    "Cognition and emotion are linked. Fear and anxiety interfere with learning; belonging and safety support it.");
  q('CDP', 'How children learn', "Which statement about learning is NOT correct?",
    ['Learners build new knowledge on what they already know.', 'Social interaction hinders learning.', 'Meaningful learning happens through real-life tasks.', 'Learners differ in pace and style.'], 2,
    "Learning is a social activity: discussion and collaboration help it. The other three statements are correct.");

  // ------------------------------------------------------------ Part III: Social Studies content (31–70)
  q('HIS', 'First farmers', "Pit-houses, dug into the ground with steps leading into them, have been found at",
    ['Mehrgarh', 'Burzahom', 'Inamgaon', 'Hallur'], 2,
    "Burzahom in Kashmir had pit-houses. Mehrgarh had square and rectangular houses.");
  q('HIS', 'Harappan cities', "Which pair is correctly matched?",
    ['Kalibangan – dockyard', 'Dholavira – Great Bath', 'Lothal – dockyard', 'Mohenjodaro – fire altars only'], 3,
    "Lothal had a dockyard. The Great Bath is at Mohenjodaro, and fire altars were found at Kalibangan and Lothal.");
  q('HIS', 'Sangam age', "According to the Sangam poems, the 'muvendar' were",
    ['three Mauryan ministers', 'three merchant guilds of Madurai', 'three Satavahana kings', 'the Cholas, Cheras and Pandyas'], 4,
    "Muvendar means 'three chiefs': the Cholas, Cheras and Pandyas. Each had two centres of power, one inland and one on the coast.");
  q('HIS', 'Chronology', "Arrange in chronological order, earliest first: A. Composition of the Rigveda begins  B. Harappan cities flourish  C. Ashoka's inscriptions  D. Mahajanapadas emerge",
    ['A, B, C, D', 'B, A, D, C', 'B, D, A, C', 'A, B, D, C'], 2,
    "Harappan cities (about 4700 years ago) → Rigveda (about 3500) → mahajanapadas (about 2500) → Ashoka (about 2300).");
  q('HIS', 'The Buddha', "Which statement about the Buddha is NOT correct?",
    ['He gave his first sermon at Sarnath.', 'He taught in Prakrit, the language of ordinary people.', 'He belonged to the Sakya gana.', 'He attained enlightenment at Kusinara.'], 4,
    "He attained enlightenment at Bodh Gaya and passed away at Kusinara.");
  q('HIS', 'Cholas', "In Chola villages, the 'sabha' was",
    ['an assembly of brahmin landholders in brahmadeya villages', 'a guild of merchants', 'the royal court at Thanjavur', 'a council of temple dancers'], 1,
    "The sabha managed brahmadeya villages through subcommittees; the Uttaramerur inscription lists its membership rules. The ur was the assembly of non-brahmin villages.");
  q('HIS', 'Delhi Sultans', "Assertion (A): Minhaj-i Siraj thought Raziyya was less fit to rule.  Reason (R): Chroniclers of the time believed the social order should rest on birthright and gender distinctions.",
    ['A is true but R is false.', 'Both A and R are true, and R is the correct explanation of A.', 'Both A and R are true, but R is not the correct explanation of A.', 'A is false but R is true.'], 2,
    "Writers of tawarikh held that an ideal order rested on birthright and gender distinctions, which is why Minhaj-i Siraj objected to a queen.");
  q('HIS', 'Mughals', "The idea of 'sulh-i kul' promoted by Akbar meant",
    ['a tax on pilgrims', 'a new system of land measurement', 'universal peace and tolerance towards all faiths', 'conquest of the Deccan'], 3,
    "Sulh-i kul ('universal peace') shaped Akbar's governance and was followed by Jahangir and Shah Jahan.");
  q('HIS', 'Marathas', "'Chauth', collected by the Marathas, was",
    ['25 per cent of the land revenue claimed by zamindars', 'a tax on salt', 'a tax on pilgrims', '9–10 per cent paid to the head revenue collector'], 1,
    "Chauth was 25 per cent of land revenue; sardeshmukhi was 9–10 per cent paid to the head revenue collector in the Deccan.");
  q('HIS', 'Company power', "Which of the following is true of Tipu Sultan?",
    ['He accepted the subsidiary alliance.', 'He won the Battle of Plassey.', 'He died during the revolt of 1857.', 'He stopped the export of sandalwood, pepper and cardamom through the ports of his kingdom.'], 4,
    "In 1785 Tipu stopped these exports and stopped local merchants trading with the Company. He was killed defending Seringapatam in 1799.");
  q('HIS', '1857', "Match the leader with the centre of the 1857 revolt: a. Nana Saheb  b. Kunwar Singh  c. Begum Hazrat Mahal  d. Bakht Khan — i. Lucknow  ii. Arrah  iii. Kanpur  iv. a soldier from Bareilly who led the rebels in Delhi",
    ['a-iii, b-ii, c-i, d-iv', 'a-ii, b-iii, c-iv, d-i', 'a-i, b-ii, c-iii, d-iv', 'a-iii, b-iv, c-i, d-ii'], 1,
    "Nana Saheb led at Kanpur, Kunwar Singh at Arrah (Bihar), Begum Hazrat Mahal at Lucknow, and Bakht Khan, from Bareilly, took command in Delhi.");
  q('HIS', 'Reformers', "Which pair is INCORRECTLY matched?",
    ['Jyotirao Phule – Satyashodhak Samaj', 'Dayanand Saraswati – Arya Samaj', 'Ghasidas – Self-Respect Movement', 'Pandita Ramabai – widows’ home at Poona'], 3,
    "Ghasidas founded the Satnami movement. The Self-Respect Movement was led by E. V. Ramaswamy Naicker (Periyar).");
  q('HIS', 'India after independence', "Which statement about India after independence is correct?",
    ['The first general elections were held in 1950.', 'The state of Andhra was formed in 1953 after Potti Sriramulu’s fast.', 'Linguistic states were never created.', 'Telangana was carved out of Karnataka.'], 2,
    "Sriramulu died after a 58-day fast in 1952 and Andhra was formed on 1 October 1953. The first elections were in 1951–52; Telangana came out of Andhra Pradesh in 2014.");
  q('GEO', 'Longitude and time', "When it is 12 noon at Greenwich, what is the local time at 75° E?",
    ['5:00 PM', '7:00 AM', '6:00 PM', '3:00 PM'], 1,
    "1° = 4 minutes, so 75° = 300 minutes = 5 hours ahead (east of Greenwich): 5 PM.");
  q('GEO', 'Atmosphere', "Which layer of the atmosphere contains the ozone layer and is ideal for flying aeroplanes?",
    ['Troposphere', 'Mesosphere', 'Stratosphere', 'Exosphere'], 3,
    "The stratosphere is almost free of clouds and weather. Weather happens in the troposphere; meteorites burn up in the mesosphere.");
  q('GEO', 'Motions of the earth', "On 21 June, which of the following is true?",
    ['The sun shines vertically over the Tropic of Capricorn.', 'The northern hemisphere has its longest day.', 'Day and night are equal all over the world.', 'It is summer in the southern hemisphere.'], 2,
    "21 June is the summer solstice: the sun is over the Tropic of Cancer, so the northern hemisphere has its longest day and the south has winter.");
  q('GEO', 'Rocks', "Under great heat and pressure, limestone changes into",
    ['slate', 'granite', 'basalt', 'marble'], 4,
    "Limestone becomes marble and clay becomes slate: both are metamorphic rocks. Granite and basalt are igneous.");
  q('GEO', 'Natural vegetation', "Which vegetation is found on the west and south-west margins of continents and is known for citrus fruits?",
    ['Mediterranean vegetation', 'Coniferous forest', 'Tropical evergreen forest', 'Tundra'], 1,
    "Mediterranean regions have dry summers and rainy winters; they are called the 'orchards of the world'.");
  q('GEO', 'Resources', "Statement A: All resources have economic value.  Statement B: Technology can turn a substance into a resource.",
    ['Only A is true.', 'Only B is true.', 'Both A and B are true.', 'Both A and B are false.'], 2,
    "Time and technology turn substances into resources, but not all resources have economic value (a beautiful landscape is a resource too).");
  q('GEO', 'Ladakh', "Which statements about Ladakh are correct?  A. It is a cold desert.  B. It lies in the rain shadow of the Himalayas.  C. It receives heavy monsoon rainfall.  D. Monasteries such as Hemis attract tourists.",
    ['A, B and D', 'A and C', 'B, C and D', 'A, B, C and D'], 1,
    "Ladakh is a cold desert with very little rain because the Himalayas block the monsoon. Gompas, treks and festivals draw tourists.");
  q('GEO', 'Work of rivers', "A waterfall usually forms when a river",
    ['enters the sea', 'flows slowly over flat plains', 'flows over hard rock that is followed by softer rock, which wears away faster', 'splits into distributaries'], 3,
    "The softer rock erodes faster, creating a steep drop below the band of hard rock.");
  q('GEO', 'Agriculture', "Match the crop with its climate: a. Jute  b. Tea  c. Wheat  d. Coffee — i. moderate temperature and rainfall  ii. high temperature and heavy rainfall  iii. warm, wet climate and well-drained soil  iv. cool climate, well-distributed rainfall, gentle slopes",
    ['a-iv, b-ii, c-iii, d-i', 'a-ii, b-i, c-iv, d-iii', 'a-iii, b-iv, c-i, d-ii', 'a-ii, b-iv, c-i, d-iii'], 4,
    "Jute: hot and very wet. Tea: cool with plenty of rain on slopes. Wheat: moderate. Coffee: warm and wet with good drainage.");
  q('GEO', 'Agriculture', "Viticulture refers to",
    ['rearing silkworms', 'breeding fish', 'cultivating grapes', 'growing flowers for sale'], 3,
    "Viticulture is grape growing. Sericulture is silkworm rearing, pisciculture is fish breeding, and horticulture covers fruits, vegetables and flowers.");
  q('GEO', 'Indian rivers', "Which pair of rivers flows westward into the Arabian Sea and forms estuaries rather than deltas?",
    ['Godavari and Krishna', 'Narmada and Tapi', 'Mahanadi and Kaveri', 'Ganga and Brahmaputra'], 2,
    "The Narmada and Tapi flow west through rift valleys and form estuaries. The east-flowing rivers form deltas.");
  q('GEO', 'Seasons of India', "During the retreating monsoon (October–November)",
    ['winds blow from the sea towards the land over most of India', 'the monsoon first reaches Kerala', 'winds move from the land towards the sea, and Tamil Nadu gets rain', 'the hot, dry loo blows across the plains'], 3,
    "In the retreating monsoon season the winds move back from land to sea, bringing rain to the Tamil Nadu and Andhra coasts.");
  q('GEO', 'Air pressure', "Which statement about air pressure is correct?",
    ['Air moves from low-pressure areas to high-pressure areas.', 'Air pressure increases with height.', 'High pressure always brings storms.', 'Low pressure is associated with cloudy skies and wet weather.'], 4,
    "Air moves from high to low pressure, and pressure falls with height. Low pressure means rising air, clouds and rain; high pressure means clear skies.");
  q('SPL', 'Panchayati Raj', "Who are the members of the Gram Sabha?",
    ['Only the elected ward members', 'All adults living in the panchayat area whose names are on the voters’ list', 'Only the Sarpanch and the Secretary', 'Officials appointed by the state government'], 2,
    "Every adult voter of the area is a member of the Gram Sabha, which approves plans and beneficiary lists and keeps the Gram Panchayat accountable.");
  q('SPL', 'Panchayati Raj', "Which sequence correctly moves from the village to the district?",
    ['Gram Panchayat – Gram Sabha – Zila Parishad – Panchayat Samiti', 'Panchayat Samiti – Gram Panchayat – Gram Sabha – Zila Parishad', 'Gram Sabha – Gram Panchayat – Panchayat Samiti – Zila Parishad', 'Gram Sabha – Panchayat Samiti – Gram Panchayat – Zila Parishad'], 3,
    "Gram Sabha (all voters) → Gram Panchayat (elected body) → Panchayat Samiti (block) → Zila Parishad (district).");
  q('SPL', 'Urban local government', "Which of the following is NOT a function of a Municipal Corporation?",
    ['Running schools and hospitals', 'Maintaining parks', 'Collecting garbage', 'Making laws on criminal matters'], 4,
    "Municipal bodies provide civic services. Laws are made by Parliament and state legislatures.");
  q('SPL', 'Markets', "Arrange the chain of markets: A. retailer  B. producer  C. consumer  D. wholesaler",
    ['B, D, A, C', 'D, B, A, C', 'B, A, D, C', 'A, B, D, C'], 1,
    "Producer → wholesaler → retailer → consumer.");
  q('SPL', 'Democracy', "In a representative democracy like India, citizens",
    ['vote on every law themselves', 'participate indirectly by electing representatives', 'can vote only if they are educated', 'cannot hold the government accountable'], 2,
    "Citizens choose representatives through universal adult franchise; the government is accountable to them.");
  q('SPL', 'Judiciary', "As the courts have interpreted it, which of these most directly violates the right to life under Article 21?",
    ['A shop raising its prices', 'A school changing its timetable', 'A factory polluting the river that supplies a town’s drinking water', 'A citizen choosing not to vote'], 3,
    "The courts have read Article 21 to include the right to clean water and a pollution-free environment.");
  q('SPL', 'Criminal justice', "Which is a right of every arrested person?",
    ['To be held for a week before seeing a magistrate', 'To be produced before a magistrate within 24 hours', 'To be refused a lawyer', 'To be arrested without being told why'], 2,
    "Article 22 and the D. K. Basu guidelines: told the grounds of arrest, produced before a magistrate within 24 hours, a lawyer, and a relative informed.");
  q('SPL', 'Marginalisation', "The Scheduled Castes and Scheduled Tribes (Prevention of Atrocities) Act was passed in",
    ['1950', '1976', '2005', '1989'], 4,
    "The 1989 Act protects Dalits and Adivasis from humiliation and violence.");
  q('SPL', 'Constitution', "Which feature ensures that the legislature and the executive do not interfere in the work of the judiciary?",
    ['Federalism', 'Universal adult franchise', 'Separation of powers', 'Directive Principles of State Policy'], 3,
    "Separation of powers keeps the three organs independent, and the judiciary independent of the other two.");
  q('SPL', 'Secularism', "Which is an example of the Indian State intervening in religion to protect equality?",
    ['Abolishing untouchability', 'Declaring a state religion', 'Funding the festivals of only one religion', 'Stopping people from praying at home'], 1,
    "Indian secularism keeps a principled distance from religion but intervenes against practices like untouchability or child marriage.");
  q('SPL', 'Gender and media', "Which advertisement breaks a gender stereotype?",
    ['A mother serving breakfast in a cereal advertisement', 'A father cooking dinner for the family in a spice advertisement', 'A girl applying make-up in a cosmetics advertisement', 'A boy playing cricket in an advertisement for bats'], 2,
    "Showing a man doing cooking, usually seen as 'women's work', challenges the stereotype; the others repeat it.");
  q('SPL', 'Media', "In a democracy, the media should:  A. give balanced information  B. present the advertisers’ point of view as news  C. discuss the views of all sections of society",
    ['A and B', 'B and C', 'A and C', 'A, B and C'], 3,
    "A free media informs citizens with balance and covers all voices. Presenting advertisers' views as news is a distortion.");
  q('SPL', 'Social justice', "Which of the following does NOT promote social justice?",
    ['Minimum wages laws', 'Reservation in education for disadvantaged groups', 'A ban on child labour', 'Allowing employers to pay women less for the same work'], 4,
    "Equal pay for equal work is a principle of social justice. The other three protect the weaker sections.");
  q('SPL', 'Struggles for equality', "The Tawa Matsya Sangh in Madhya Pradesh struggled for",
    ['fishing rights for people displaced by the Tawa dam', 'electricity for factories', 'a new railway line', 'rights to run tourist boats'], 1,
    "The displaced forest dwellers organised and won the right to fish in the Tawa reservoir in the 1990s.");

  // ------------------------------------------------------------ Part III: Social Studies pedagogy (71–90)
  q('SSP', 'Nature of social science', "Teaching social science is best described as",
    ['a process of transmitting facts', 'coaching for memorisation', 'a professional activity that needs planning and reflection', 'a personal activity'], 3,
    "Teaching is a professional activity: planning, choosing methods, reflecting. It is not transmission or coaching for recall.");
  q('SSP', 'Nature of social science', "NCF 2005 prefers the term 'social science' to 'social studies' mainly to",
    ['reduce the syllabus', 'stress that the subject has its own scientific methods of inquiry', 'remove history from school', 'make the subject optional'], 2,
    "Social science uses evidence, reasoning and multiple perspectives, like other sciences, while keeping its normative concerns.");
  q('SSP', 'Classroom processes', "The best way to begin the theme 'Markets around us' in Class 7 is to",
    ['dictate the definition of a market', 'ask students to read the chapter silently', 'show a list of famous markets of the world', 'have students interview a local shopkeeper and share what they learn'], 4,
    "Starting from learners' own surroundings and real people makes the concept meaningful and builds inquiry skills.");
  q('SSP', 'Sources', "Which is a primary source for studying women's lives in nineteenth-century Bengal?",
    ['Rashsundari Devi’s autobiography Amar Jiban', 'A recent textbook chapter on social reform', 'An encyclopaedia article written in 2010', 'A documentary made in 2015'], 1,
    "A primary source is created at the time by someone involved. Later books, articles and films are secondary sources.");
  q('SSP', 'Classroom processes', "To help students compare the Gandhara and Mathura styles of Buddha images, the most effective method is",
    ['dictating notes on both styles', 'a visit to a museum to observe actual sculptures', 'memorising the dates of the Kushanas', 'a quiz on the names of sculptors'], 2,
    "Direct observation of real objects lets learners compare features themselves.");
  q('SSP', 'Classroom processes', "The main purpose of a classroom debate on 'Should plastic bags be banned?' is to",
    ['find a winner', 'encourage participation, reasoning with evidence and listening to other views', 'finish the syllabus quickly', 'test memory'], 2,
    "Debates build involvement, argument from evidence and respect for other views, not competition for its own sake.");
  q('SSP', 'Sensitive issues', "While discussing caste discrimination in class, the teacher should mainly",
    ['avoid the topic to prevent conflict', 'allow only the teacher’s view to be expressed', 'build trust so that students can share experiences and listen respectfully', 'ask students from affected groups to stay silent'], 3,
    "A climate of trust where everyone speaks and listens lets learners engage with real experiences; differences of opinion are handled, not suppressed.");
  q('SSP', 'Critical thinking', "Which question develops critical thinking in a lesson on the Rowlatt Act?",
    ['In which year was the Rowlatt Act passed?', 'Who was the Viceroy at that time?', 'Name the place of the 1919 massacre.', 'Why might people protest against a law that allowed detention without trial?'], 4,
    "A 'why' question asks learners to reason about rights and justice. The others ask for recall.");
  q('SSP', 'Evaluation', "“Name the head of a Gram Panchayat.” This question tests the learner's ability to",
    ['remember', 'analyse', 'evaluate', 'create'], 1,
    "It asks for a fact: the lowest level (remembering) in Bloom's revised taxonomy.");
  q('SSP', 'Enquiry', "Students want to find out why a nearby pond dried up. The correct sequence of inquiry is",
    ['conclusion, data, question, hypothesis', 'question, hypothesis, data collection, analysis, conclusion', 'data, conclusion, question, hypothesis', 'hypothesis, conclusion, question, data'], 2,
    "Inquiry begins with a question and a hypothesis, collects evidence, analyses it and then concludes.");
  q('SSP', 'Project work', "While assessing a group project on 'water use in our locality', the teacher should consider:  A. how the topic was chosen and framed  B. how information was collected  C. the presentation and replies to follow-up questions  D. only the neatness of the chart",
    ['A, B and C', 'Only D', 'A and D', 'B and D'], 1,
    "Project assessment covers the whole process and the learners' understanding, not just how the product looks.");
  q('SSP', 'Evaluation', "Assessment in social science should mainly check whether learners can",
    ['reproduce textbook answers word for word', 'write quickly', 'apply their understanding to new and real-life situations', 'memorise maps'], 3,
    "Good assessment tests understanding and its application, not retention of facts.");
  q('SSP', 'Evaluation', "Statement I: Paper-pencil tests are the only valid way to assess learners.  Statement II: Assessment is a continuous process that uses many methods.",
    ['Both statements are false.', 'Statement I is true but Statement II is false.', 'Statement I is false but Statement II is true.', 'Both statements are true.'], 3,
    "Assessment uses observation, projects, oral work, portfolios and more; it is continuous. Paper-pencil tests are only one tool.");
  q('SSP', 'Teaching aids', "Using a globe and a torch in a darkened room, a teacher can best demonstrate",
    ['the distribution of minerals', 'the population of countries', 'types of soil', 'day and night caused by rotation'], 4,
    "Turning the globe in front of the light shows the circle of illumination and day and night.");
  q('SSP', 'Problems of teaching', "Which is a common problem in the teaching of social science?",
    ['Too many field trips', 'Treating it as a collection of facts and dates to memorise', 'Students asking too many questions', 'Using local examples'], 2,
    "Rote memorisation makes the subject seem dull and useless. Questions, field trips and local examples are strengths.");
  q('SSP', 'Classroom processes', "While teaching 'Iron smelters and factory owners' in history, which geography theme can be linked most naturally?",
    ['Mineral and power resources, and industries', 'Inside our earth', 'Air', 'Water'], 1,
    "Iron ore, coal and the steel industry connect the history chapter with resources and industries in geography.");
  q('SSP', 'Diversity', "To address the diversity of students in a social science class, the teacher should",
    ['use examples only from the majority culture', 'avoid discussing differences', 'include examples from many cultures and invite students to share their experiences', 'group students by religion'], 3,
    "Bringing in many cultures and learners' own experiences values diversity and makes learning inclusive.");
  q('SSP', 'Classroom processes', "Introducing current affairs in a social science class mainly helps students to",
    ['memorise headlines', 'connect classroom learning with life and analyse issues', 'enjoy sensational news', 'prepare only for quizzes'], 2,
    "Current affairs link school learning to life outside and build analysis and critical evaluation.");
  q('SSP', 'Evaluation', "End-text questions in NCERT social science books mainly encourage learners to",
    ['copy definitions from the chapter', 'memorise dates', 'skip reading the chapter', 'explain ideas in their own words and relate them to what they learnt earlier'], 4,
    "End-text questions ask learners to explain, debate and connect concepts rather than reproduce text.");
  q('SSP', 'Classroom processes', "Values such as democracy and equality are best taught by",
    ['making them part of everyday classroom practice, such as fair turns and shared decisions', 'memorising their definitions', 'displaying slogans on the walls', 'setting an essay test on them'], 1,
    "Learners absorb democratic values by experiencing them in how the class is run.");

  // ------------------------------------------------------------ Part IV: English, Language I (91–120)
  const E1 = { passage: 'en1' };
  const E2 = { passage: 'en2' };
  q('ENG', 'Comprehension', "According to the passage, the villages survived dry summers mainly because they",
    ['depended on large rivers', 'built canals from distant lakes', 'carefully collected and stored rainwater', 'received heavy rainfall every year'], 3,
    "'Their secret was … a careful habit of catching every drop of rain.'", E1);
  q('ENG', 'Comprehension', "The step-wells were 'not merely practical' because they",
    ['were very deep', 'also served as social and cultural meeting places', 'were built by kings', 'supplied piped water'], 2,
    "The passage says they were places where women gathered, travellers rested and festivals were celebrated.", E1);
  q('ENG', 'Comprehension', "Why did the traditional water systems fall into neglect?",
    ['Piped water and electric pumps made them seem unnecessary.', 'Rainfall increased.', 'The government banned them.', 'Children damaged them.'], 1,
    "'With the arrival of piped water and electric pumps, many of these systems fell into neglect.'", E1);
  q('ENG', 'Inference', "'Each year a little deeper, a little sooner' suggests that",
    ['the borewells were producing more water', 'villagers were digging fewer wells', 'the monsoon was arriving earlier', 'the groundwater level was falling steadily'], 4,
    "Borewells running dry deeper and sooner each year means the water table was dropping.", E1);
  q('ENG', 'Comprehension', "Which of these did the children NOT do?",
    ['Interview their grandparents', 'Measure depths with ropes', 'Install electric pumps', 'Record their findings in a notebook'], 3,
    "The notebook 'did not contain any new technology'; the children mapped, interviewed, measured and recorded.", E1);
  q('ENG', 'Vocabulary', "The word 'conviction' in the last paragraph means",
    ['a legal punishment', 'a firm belief', 'a doubt', 'a discussion'], 2,
    "Here conviction means a strongly held belief that the past might hold answers.", E1);
  q('ENG', 'Vocabulary', "Which word is most nearly OPPOSITE in meaning to 'neglect'?",
    ['Ignore', 'Abandon', 'Disregard', 'Care'], 4,
    "Neglect means failing to look after something; care is its opposite. The other three are similar in meaning.", E1);
  q('ENG', 'Grammar', "In the sentence 'Their findings persuaded the panchayat to clean two step-wells', the word 'findings' is a",
    ['verb', 'adjective', 'noun', 'adverb'], 3,
    "'Findings' is the subject of the sentence, a plural noun.", E1);
  q('ENG', 'Inference', "The central idea of the passage is that",
    ['traditional knowledge, recovered with patience, can help solve present problems', 'modern technology is of no use in villages', 'children should not interfere in village matters', 'step-wells are dangerous places'], 1,
    "The last paragraph says the notebook held memory, patience and the belief that the past might hold forgotten answers.", E1);
  q('ENG', 'Poetry', "'Its roots dropping down like slow, patient hands' contains",
    ['a metaphor', 'a simile', 'an oxymoron', 'onomatopoeia'], 2,
    "The comparison uses 'like', which makes it a simile.", E2);
  q('ENG', 'Poetry', "'The storms have come shouting' is an example of",
    ['simile', 'hyperbole', 'personification', 'alliteration'], 3,
    "Storms are given a human action (shouting): personification.", E2);
  q('ENG', 'Poetry', "The rhyme scheme of the first stanza is",
    ['abab', 'abba', 'abcd', 'aabb'], 4,
    "stands/hands, bride/confide: the lines rhyme in pairs, aabb.", E2);
  q('ENG', 'Poetry', "Why has the village 'risen to guard it for good'?",
    ['The villagers wanted to sell the wood themselves.', 'The storms had damaged it.', 'The axe-men asked them for help.', 'The villagers valued the tree and protected it from being cut down.'], 4,
    "The axe-men wanted the wood, but the village protected the tree that had sheltered everyone.", E2);
  q('ENG', 'Vocabulary', "'The axe-men have measured it, coveting wood' means the axe-men",
    ['greedily wanted its wood', 'were afraid of the wood', 'were planting more trees', 'measured it for fun'], 1,
    "To covet is to want something greedily.", E2);
  q('ENG', 'Poetry', "The 'lesson' in the last line is most likely about",
    ['the danger of storms', 'the value of wood', 'giving generously without expecting anything in return', 'avoiding the summer heat'], 3,
    "'The tree that gives freely and asks for no pay' points to selfless giving.", E2);
  q('ENG', 'Acquisition', "Children pick up their home language naturally, without being taught its rules. This process is called",
    ['language learning', 'language acquisition', 'translation', 'memorisation'], 2,
    "Acquisition is subconscious and meaning-focused; learning is conscious and rule-focused.");
  q('ENG', 'Acquisition', "According to Stephen Krashen, learners acquire a new language best when",
    ['they are anxious about making mistakes', 'the input is far above their level', 'the classroom is relaxed and the input is comprehensible', 'they study grammar rules first'], 3,
    "Comprehensible input (i + 1) and a low affective filter (low anxiety) support acquisition.");
  q('ENG', 'Methods', "A teacher gives commands such as 'Stand up' and 'Touch your nose', and learners respond with actions. This is",
    ['the grammar-translation method', 'the audio-lingual method', 'the bilingual method', 'Total Physical Response'], 4,
    "TPR (James Asher) links language with physical action and lets learners listen before they speak.");
  q('ENG', 'Methods', "Which activity best fits communicative language teaching?",
    ['Pairs completing an information-gap task', 'Copying sentences from the board', 'Repeating a drill after the teacher', 'Translating a passage word for word'], 1,
    "CLT uses real communication: learners must exchange information to complete the task.");
  q('ENG', 'Grammar', "Grammar is best taught",
    ['in context, through meaningful use of language', 'as a list of rules before any reading', 'through translation alone', 'only to advanced learners'], 1,
    "Grammar serves communication, so it is learnt best in context, often inductively.");
  q('ENG', 'Reading', "Looking quickly through a newspaper to find the score of a cricket match is",
    ['skimming', 'scanning', 'intensive reading', 'extensive reading'], 2,
    "Scanning is searching for a specific detail; skimming is reading for the gist.");
  q('ENG', 'Reading', "Extensive reading mainly aims at",
    ['reading longer texts for pleasure and fluency', 'studying grammar in detail', 'translating texts', 'reading aloud with correct pronunciation'], 1,
    "Extensive reading builds fluency and the reading habit through a lot of enjoyable reading.");
  q('ENG', 'Errors', "A Class 6 learner writes, 'He goed to school.' The teacher should see this as",
    ['a careless mistake to be punished', 'a sign of a learning disability', 'proof of a poor home background', 'evidence that the learner is applying a rule and developing'], 4,
    "Overgeneralising the -ed rule shows active rule formation, a normal stage in language development.");
  q('ENG', 'Multilingualism', "In a multilingual classroom, children's home languages should be",
    ['used as a resource and a bridge to the new language', 'banned so that they learn English faster', 'used only during the lunch break', 'ignored'], 1,
    "NCF 2005 treats multilingualism as a resource with cognitive and social benefits.");
  q('ENG', 'Assessment', "Which is the best example of performance-based assessment in language?",
    ['A multiple-choice test on synonyms', 'Writing a letter to the panchayat about a broken handpump', 'Filling blanks with articles', 'Matching words with their meanings'], 2,
    "Performance-based assessment uses contextualised communicative tasks with a real purpose.");
  q('ENG', 'Assessment', "A test in which every seventh word of a passage is deleted and learners fill in the gaps is a",
    ['dictation', 'role play', 'cloze test', 'jigsaw task'], 3,
    "A cloze test deletes words at regular intervals to check overall comprehension.");
  q('ENG', 'Assessment', "Which activity assesses listening comprehension?",
    ['Reading a passage silently and answering questions', 'Copying from the board', 'Writing an essay', 'Listening to a story and answering questions about it'], 4,
    "The input must be heard, and the questions check what was understood.");
  q('ENG', 'Language variation', "A student says, 'Mujhe homework complete karna hai.' This is an example of",
    ['register', 'diglossia', 'dialect', 'code mixing'], 4,
    "Mixing English words into a Hindi sentence is code mixing, natural in multilingual settings.");
  q('ENG', 'Remedial teaching', "Remedial teaching should begin with",
    ['diagnosis of the specific difficulty', 'punishment', 'repeating the same lesson more loudly', 'a final examination'], 1,
    "Remediation follows diagnosis, so that help targets the actual difficulty.");
  q('ENG', 'Literature', "Poems in the English textbook are mainly meant for",
    ['teaching grammar rules', 'memorising word meanings', 'appreciation, enjoyment and personal response', 'translation practice'], 3,
    "Literary texts are for appreciation and enjoyment, not mainly for grammar or translation.");

  // ------------------------------------------------------------ Part V: Hindi, Language II (121–150)
  const HI = { lang: 'hi' };
  const H1 = { passage: 'hi1', lang: 'hi' };
  const H2 = { passage: 'hi2', lang: 'hi' };
  q('HIN', 'गद्यांश', "सुधा जी ने विद्यालय में कौन-सी कमी पहचानी?",
    ['शिक्षकों की कमी', 'पुस्तकालय और पढ़ने की सामग्री का अभाव', 'खेल के मैदान का अभाव', 'पाठ्यपुस्तकों की कमी'], 2,
    "गद्यांश के अनुसार विद्यालय में पुस्तकालय नहीं था और पाठ्यपुस्तकों के अलावा बच्चों को कोई किताब नहीं मिलती थी।", H1);
  q('HIN', 'गद्यांश', "शुरू में बच्चे किताबें छूने से क्यों झिझकते थे?",
    ['उन्हें पढ़ना नहीं आता था', 'किताबें बहुत भारी थीं', 'उन्हें डर था कि किताब खराब होने पर डाँट पड़ेगी', 'अलमारी हमेशा बंद रहती थी'], 3,
    "'मानो वे कोई कीमती वस्तु हों जिन्हें खराब करने पर डाँट पड़ेगी।'", H1);
  q('HIN', 'गद्यांश', "किताब फटने पर सज़ा न देने के नियम का मुख्य उद्देश्य क्या था?",
    ['किताबों को अलमारी में सुरक्षित रखना', 'बच्चों को सज़ा देना', 'किताबें बेचना', 'बच्चों का भय दूर कर पढ़ने के प्रति विश्वास जगाना'], 4,
    "नियम के बाद बच्चे बिना डर के किताबें घर ले जाने लगे।", H1);
  q('HIN', 'गद्यांश', "गद्यांश के अनुसार पढ़ने की आदत किससे पनपती है?",
    ['विश्वास और आनंद से', 'डाँट और कड़े अनुशासन से', 'परीक्षा के भय से', 'अधिक गृहकार्य से'], 1,
    "अंतिम वाक्य: 'पढ़ने की आदत डाँट से नहीं, विश्वास और आनंद से पनपती है।'", H1);
  q('HIN', 'शब्द-अर्थ', "'झिझकना' का अर्थ है",
    ['संकोच करना', 'दौड़ना', 'हँसना', 'झगड़ना'], 1,
    "झिझकना = संकोच करना, हिचकिचाना।", H1);
  q('HIN', 'शब्द-अर्थ', "'विश्वास' का विलोम शब्द है",
    ['भरोसा', 'आस्था', 'अविश्वास', 'निष्ठा'], 3,
    "'अ' उपसर्ग से विलोम बना: अविश्वास। बाकी तीनों समानार्थी हैं।", H1);
  q('HIN', 'व्याकरण', "'पुस्तकालय' (पुस्तक + आलय) में कौन-सी संधि है?",
    ['गुण संधि', 'वृद्धि संधि', 'यण संधि', 'दीर्घ संधि'], 4,
    "अ + आ = आ: यह दीर्घ स्वर संधि है।", H1);
  q('HIN', 'व्याकरण', "'धीरे-धीरे बच्चे किताबें घर ले जाने लगे।' इस वाक्य में 'धीरे-धीरे' है",
    ['संज्ञा', 'विशेषण', 'क्रियाविशेषण', 'सर्वनाम'], 3,
    "'धीरे-धीरे' क्रिया (ले जाने लगे) की रीति बताता है, इसलिए रीतिवाचक क्रियाविशेषण है।", H1);
  q('HIN', 'गद्यांश', "'गाँव वालों ने स्वयं आगे आकर पंचायत भवन का एक कमरा दे दिया।' इससे पता चलता है कि",
    ['गाँव वाले पुस्तकालय के विरोधी थे', 'पूरे समुदाय ने पुस्तकालय का महत्व स्वीकार कर लिया', 'पंचायत भवन खाली पड़ा था', 'सुधा जी ने कमरा खरीद लिया'], 2,
    "गाँव वालों का स्वयं आगे आना दिखाता है कि पुस्तकालय पूरे गाँव का बन गया।", H1);
  q('HIN', 'गद्यांश', "गद्यांश के अनुसार खेलते समय बच्चे क्या सीखते हैं?",
    ['केवल जीतना', 'महँगे सामान का उपयोग', 'पढ़ाई से बचना', 'नियम मानना, हार स्वीकारना और मिलकर काम करना'], 4,
    "गद्यांश में नियम बनाना-मानना, हार स्वीकार करना और मिलकर लक्ष्य तक पहुँचना बताया गया है।", H2);
  q('HIN', 'गद्यांश', "गली के खेलों की कौन-सी विशेषता बताई गई है?",
    ['वे महँगे सामान से खेले जाते हैं', 'वे बिना महँगे सामान के बच्चों को चुस्त और सामाजिक बनाते हैं', 'वे केवल विद्यालय में खेले जाते हैं', 'वे खतरनाक होते हैं'], 2,
    "'बिना किसी महँगे सामान के बच्चों को चुस्त और सामाजिक बनाते हैं।'", H2);
  q('HIN', 'गद्यांश', "स्क्रीन के सामने अधिक समय बिताने का कौन-सा प्रभाव गद्यांश में नहीं बताया गया है?",
    ['आँखों पर असर', 'शरीर पर असर', 'आपसी मेल-जोल पर असर', 'आर्थिक स्थिति पर असर'], 4,
    "गद्यांश में आँखों, शरीर और आपसी मेल-जोल पर असर की बात है; आर्थिक स्थिति का उल्लेख नहीं है।", H2);
  q('HIN', 'गद्यांश', "'स्वस्थ शरीर में ही सजग मन निवास करता है' का भाव है",
    ['शरीर और मन का स्वास्थ्य एक-दूसरे से जुड़ा है', 'केवल मन का ध्यान रखना चाहिए', 'खेल से मन कमज़ोर होता है', 'पढ़ाई से ही शरीर स्वस्थ होता है'], 1,
    "इसीलिए विद्यालयों को खेल को पढ़ाई का सहयोगी मानना चाहिए।", H2);
  q('HIN', 'व्याकरण', "'सामाजिक' शब्द में प्रत्यय है",
    ['सा', 'माज', 'इक', 'जिक'], 3,
    "समाज + इक = सामाजिक (प्रथम स्वर की वृद्धि के साथ)।", H2);
  q('HIN', 'व्याकरण', "'गिल्ली-डंडा' में कौन-सा समास है?",
    ['तत्पुरुष', 'द्वंद्व', 'द्विगु', 'बहुव्रीहि'], 2,
    "गिल्ली और डंडा: दोनों पद प्रधान हैं और 'और' से जुड़ते हैं, इसलिए द्वंद्व समास।", H2);
  q('HIN', 'भाषा अर्जन', "भाषा अर्जन के संदर्भ में कौन-सा कथन सही है?",
    ['यह औपचारिक कक्षा में नियम रटने से होता है', 'यह सहज और स्वाभाविक परिवेश में होता है', 'इसके लिए पहले व्याकरण का ज्ञान आवश्यक है', 'यह केवल वयस्कों में होता है'], 2,
    "अर्जन स्वाभाविक, अनौपचारिक और अर्थ-केंद्रित होता है; अधिगम औपचारिक और नियम-केंद्रित।", HI);
  q('HIN', 'भाषा अर्जन', "नोम चॉम्स्की के अनुसार",
    ['भाषा केवल अनुकरण और पुनर्बलन से सीखी जाती है', 'भाषा सीखना पूरी तरह पर्यावरण पर निर्भर है', 'बच्चों में भाषा सीखने की जन्मजात क्षमता होती है', 'भाषा का विचार से कोई संबंध नहीं है'], 3,
    "चॉम्स्की ने भाषा अर्जन यंत्र (LAD) और सार्वभौमिक व्याकरण की बात कही। अनुकरण और पुनर्बलन स्किनर का मत है।", HI);
  q('HIN', 'बहुभाषिकता', "बहुभाषी कक्षा में शिक्षक को चाहिए कि वह",
    ['बच्चों की घर की भाषाओं को संसाधन के रूप में उपयोग करे', 'केवल मानक हिंदी बोलने की अनुमति दे', 'बोलियों को गलत बताए', 'अंग्रेज़ी शब्दों का प्रयोग वर्जित करे'], 1,
    "NCF 2005 के अनुसार बहुभाषिकता एक संसाधन है; घर की भाषा नई भाषा तक पहुँचने का सेतु है।", HI);
  q('HIN', 'व्याकरण शिक्षण', "व्याकरण शिक्षण की किस विधि में पहले उदाहरण देकर फिर नियम निकलवाया जाता है?",
    ['निगमन विधि', 'आगमन विधि', 'अनुवाद विधि', 'व्याख्यान विधि'], 2,
    "आगमन विधि: उदाहरण से नियम की ओर; बच्चे स्वयं नियम खोजते हैं। निगमन विधि में पहले नियम आता है।", HI);
  q('HIN', 'पठन', "मौन पठन का मुख्य लाभ है",
    ['उच्चारण सुधरता है', 'कक्षा में शोर बढ़ता है', 'यह केवल छोटे बच्चों के लिए उपयोगी है', 'पढ़ने की गति और बोध बढ़ता है'], 4,
    "मौन पठन से अर्थ पर ध्यान रहता है, इसलिए गति और समझ दोनों बढ़ती हैं। उच्चारण सस्वर पठन से सुधरता है।", HI);
  q('HIN', 'पठन', "समाचार पत्र में केवल मौसम का पूर्वानुमान ढूँढ़कर पढ़ना कहलाता है",
    ['खोजपूर्ण पठन (स्कैनिंग)', 'सरसरी पठन (स्किमिंग)', 'विस्तृत पठन', 'सस्वर पठन'], 1,
    "किसी विशिष्ट जानकारी को ढूँढ़ना स्कैनिंग है; मुख्य भाव जानने के लिए सरसरी नज़र डालना स्किमिंग।", HI);
  q('HIN', 'त्रुटियाँ', "बच्चे लिखते समय वर्तनी की त्रुटियाँ करते हैं। शिक्षक को चाहिए कि वह",
    ['हर गलती पर अंक काटे', 'बच्चों को लिखने से रोके', 'त्रुटियों को सीखने का हिस्सा मानकर सही प्रयोग के अवसर दे', 'कक्षा के सामने उनकी गलतियाँ पढ़कर सुनाए'], 3,
    "त्रुटियाँ सीखने की प्रक्रिया का स्वाभाविक हिस्सा हैं; अपमान या दंड से बच्चे लिखना ही छोड़ देते हैं।", HI);
  q('HIN', 'साहित्य शिक्षण', "कविता शिक्षण का मुख्य उद्देश्य है",
    ['कविता रटवाना', 'कवि की जीवनी याद कराना', 'आनंद और रसानुभूति के साथ भाव समझना', 'केवल कठिन शब्दों के अर्थ लिखवाना'], 3,
    "कविता लय, भाव और कल्पना का आनंद लेने और उस पर प्रतिक्रिया देने के लिए है।", HI);
  q('HIN', 'आकलन', "पोर्टफोलियो का उपयोग किसलिए किया जाता है?",
    ['बच्चे के कार्यों के संग्रह से उसकी प्रगति देखने के लिए', 'केवल अंतिम परीक्षा के अंक रखने के लिए', 'बच्चों की आपस में तुलना करने के लिए', 'दंड देने के लिए'], 1,
    "पोर्टफोलियो समय के साथ बच्चे के कार्यों का संग्रह है, जो उसकी प्रगति दिखाता है।", HI);
  q('HIN', 'आकलन', "किसी पाठ में से हर सातवाँ शब्द हटाकर बच्चों से भरवाना कहलाता है",
    ['श्रुतलेख', 'क्लोज़ परीक्षण', 'अनुलेख', 'सुलेख'], 2,
    "क्लोज़ परीक्षण में निश्चित अंतराल पर शब्द हटाए जाते हैं; इससे समग्र बोध की जाँच होती है।", HI);
  q('HIN', 'सुनना', "सुनने के कौशल के आकलन के लिए उपयुक्त गतिविधि है",
    ['बच्चों से पाठ की नकल करवाना', 'निबंध लिखवाना', 'व्याकरण के नियम पूछना', 'कहानी सुनाकर उस पर प्रश्न पूछना'], 4,
    "सामग्री सुनी जाए और प्रश्न उसकी समझ जाँचें: यही सुनने का आकलन है।", HI);
  q('HIN', 'भाषा विकार', "डिस्लेक्सिया से प्रभावित बच्चे को मुख्य रूप से किसमें कठिनाई होती है?",
    ['चलने में', 'सुनने में', 'पढ़ने में', 'गणना करने में'], 3,
    "डिस्लेक्सिया पठन संबंधी अधिगम अक्षमता है। लिखने की कठिनाई डिस्ग्राफ़िया और गणना की डिस्कैलकुलिया है।", HI);
  q('HIN', 'शिक्षण सामग्री', "पाठ्यपुस्तक के संदर्भ में सही कथन है",
    ['पाठ्यपुस्तक ही एकमात्र साधन है', 'पाठ्यपुस्तक के बाहर कुछ नहीं पढ़ाना चाहिए', 'पाठ्यपुस्तक केवल परीक्षा के लिए है', 'पाठ्यपुस्तक कई साधनों में से एक है; बाल साहित्य, समाचार पत्र आदि भी उपयोगी हैं'], 4,
    "भाषा शिक्षण के लिए समृद्ध, विविध सामग्री चाहिए; पाठ्यपुस्तक उनमें से एक है।", HI);
  q('HIN', 'उपचारात्मक शिक्षण', "उपचारात्मक शिक्षण से पहले क्या आवश्यक है?",
    ['निदानात्मक परीक्षण', 'दंड', 'अभिभावकों से शिकायत', 'बच्चे को दूसरी कक्षा में भेजना'], 1,
    "पहले निदान से कठिनाई पहचानी जाती है, फिर उसी के अनुसार उपचारात्मक शिक्षण होता है।", HI);
  q('HIN', 'भाषा विविधता', "बच्चा कहता है, 'मुझे टिफ़िन खाना है, फिर ग्राउंड में जाना है।' यह उदाहरण है",
    ['अशुद्ध भाषा का', 'कोड मिश्रण का', 'भाषा विकार का', 'अनुवाद का'], 2,
    "एक ही वाक्य में हिंदी और अंग्रेज़ी शब्दों का प्रयोग कोड मिश्रण है, जो बहुभाषी परिवेश में स्वाभाविक है।", HI);

  window.CTET_MOCK = { version: 1, title: 'CTET Paper II mock (Social Science, English, Hindi)', minutes: 150, passages, questions: L };
})();

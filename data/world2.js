/* Part 6 — World 2: Grammar Kingdom.
   Tenses (All) is the first fully authored topic in this world. */
window.ENGLISH_QUEST_WORLD_2 = {
  id: "world2", number: 2, title: "The Grammar Kingdom", theme: "clock",
  description: "Build control over verb time, sentence patterns and grammar rules.",
  topics: [
    {
      id: "tenses", title: "Tenses — All 12 Forms", syllabusLabel: "Tenses (All)",
      status: "ready", estimatedMinutes: 35,
      objective: "Understand the 12 tense forms, their structures, uses and common signal words.",
      sections: [
        { heading: "1. What is tense?", english: "Tense tells us the time of an action or state: present, past or future. In school grammar, each time is commonly studied in four forms: simple, continuous, perfect and perfect continuous. This gives us twelve forms.", romanUrdu: "Tense humein batata hai ke action ya state present, past ya future mein hai. School grammar mein har time ki chaar forms parhi jati hain: simple, continuous, perfect aur perfect continuous. Is tarah 12 forms banti hain.", example: "I write (present); I wrote (past); I will write (future).", tip: "First identify the time, then identify whether the action is simple, in progress, completed, or continuing over a period." },
        { heading: "2. Present Simple", english: "Structure: Subject + base verb (add -s/-es with he, she, it or a singular name) + object. Use it for habits, routines, general truths and repeated actions. Negative: do/does + not + base verb. Question: Do/Does + subject + base verb?", romanUrdu: "Structure: Subject + verb ki base form; he, she, it ya singular name ke saath verb mein -s/-es. Isay habits, routine, general truths aur repeated actions ke liye use karte hain. Negative mein do/does not aur question mein Do/Does pehle aata hai.", example: "She reads every evening. / She does not read at night. / Does she read daily?", tip: "After does/does not, use the base verb: Does he play? not Does he plays?" },
        { heading: "3. Present Continuous", english: "Structure: Subject + am/is/are + verb-ing. Use it for an action happening now or around the present time, and sometimes for a planned near-future arrangement. Negative: am/is/are + not + verb-ing. Question: Am/Is/Are + subject + verb-ing?", romanUrdu: "Structure: Subject + am/is/are + verb-ing. Yeh abhi ya aaj kal jari action ke liye use hota hai. Kabhi qareebi future ke planned arrangement ke liye bhi aata hai.", example: "They are studying now. / I am not sleeping. / Is Ali coming?", tip: "Choose am with I, is with he/she/it, and are with you/we/they." },
        { heading: "4. Present Perfect", english: "Structure: Subject + has/have + past participle (third form). Use it for a past action connected to the present, a recent result, or life experience when the exact time is not stated. Negative: has/have + not + third form. Question: Has/Have + subject + third form?", romanUrdu: "Structure: Subject + has/have + verb ki third form. Yeh past action ko present se connect karta hai, recent result ya experience batata hai jab exact time na diya gaya ho.", example: "She has finished her work. / We have not visited Murree. / Have you eaten?", tip: "Use has with he/she/it and have with I/you/we/they. Do not use the second form after has/have." },
        { heading: "5. Present Perfect Continuous", english: "Structure: Subject + has/have + been + verb-ing. Use it for an action that began in the past and is still continuing, or has recently stopped with a visible result. Since gives a starting point; for gives a duration.", romanUrdu: "Structure: Subject + has/have + been + verb-ing. Yeh aisa action batata hai jo past mein shuru hua aur ab tak jari hai, ya abhi kuch dair pehle rukka hai aur us ka result nazar aa raha hai. Since starting point aur for duration batata hai.", example: "He has been reading for two hours. / I have been waiting since 8 a.m.", tip: "Since Monday (starting point); for three days (duration)." },
        { heading: "6. Past Simple", english: "Structure: Subject + past form (second form) + object. Use it for a completed action at a definite or understood past time. Negative: did not + base verb. Question: Did + subject + base verb?", romanUrdu: "Structure: Subject + verb ki second form. Yeh past mein mukammal ho chukay action ke liye hota hai. Negative mein did not aur question mein Did ke baad base form aati hai.", example: "They visited Lahore yesterday. / They did not visit Lahore. / Did they visit Lahore?", tip: "After did/did not, use the base form: Did she go? not Did she went?" },
        { heading: "7. Past Continuous", english: "Structure: Subject + was/were + verb-ing. Use it for an action in progress at a particular time in the past, or as a longer action interrupted by a shorter past action. Negative: was/were + not + verb-ing. Question: Was/Were + subject + verb-ing?", romanUrdu: "Structure: Subject + was/were + verb-ing. Yeh past ke kisi khaas waqt par jari action ya aise lambi action ke liye hota hai jise koi chhota action interrupt kare.", example: "I was reading at 9 p.m. / They were playing when it started to rain.", tip: "Use was with I/he/she/it and were with you/we/they." },
        { heading: "8. Past Perfect", english: "Structure: Subject + had + past participle (third form). Use it to show that one past action was completed before another past action or past time. The earlier action usually takes past perfect; the later action often takes past simple.", romanUrdu: "Structure: Subject + had + verb ki third form. Yeh batata hai ke past mein aik action doosray past action se pehle mukammal ho chuka tha. Pehle honay wala action aam tor par past perfect mein hota hai.", example: "The train had left before we reached the station.", tip: "Past perfect often clarifies which of two past events happened first." },
        { heading: "9. Past Perfect Continuous", english: "Structure: Subject + had been + verb-ing. Use it to emphasise the duration of an action that continued up to a particular point or event in the past. For and since may show the length or starting point.", romanUrdu: "Structure: Subject + had been + verb-ing. Yeh past ke kisi point ya event tak jari rehne wali action ki duration par zor deta hai. For duration aur since starting point batata hai.", example: "She had been practising for an hour before the coach arrived.", tip: "Use it when the length or ongoing nature before a past point matters." },
        { heading: "10. Future Simple", english: "Structure: Subject + will + base verb. Use it for predictions, decisions made at the moment of speaking, offers and promises. Negative: will not (won't) + base verb. Question: Will + subject + base verb?", romanUrdu: "Structure: Subject + will + base verb. Isay predictions, foran kiye gaye decisions, offers aur promises ke liye use karte hain. Negative mein will not aur question mein Will pehle aata hai.", example: "I will help you. / It will not rain today. / Will they join us?", tip: "After will, always use the base form: will go, will write." },
        { heading: "11. Future Continuous", english: "Structure: Subject + will be + verb-ing. Use it for an action that will be in progress at a particular time in the future. Negative: will not be + verb-ing. Question: Will + subject + be + verb-ing?", romanUrdu: "Structure: Subject + will be + verb-ing. Yeh future ke kisi khaas waqt par jari honay wali action batata hai.", example: "At 8 p.m. tomorrow, I will be studying.", tip: "Look for a future time at which the action will be in progress." },
        { heading: "12. Future Perfect", english: "Structure: Subject + will have + past participle. Use it for an action that will be completed before a particular future time or event. By often introduces the deadline.", romanUrdu: "Structure: Subject + will have + verb ki third form. Yeh aisa action batata hai jo future ke kisi khaas waqt ya event se pehle mukammal ho chuka hoga. By deadline batata hai.", example: "By Friday, we will have completed the project.", tip: "Remember: will have + third form, not will has or will had." },
        { heading: "13. Future Perfect Continuous", english: "Structure: Subject + will have been + verb-ing. Use it to emphasise how long an action will have continued by a particular future point. It is often used with for + duration.", romanUrdu: "Structure: Subject + will have been + verb-ing. Yeh future ke kisi point tak action kitni dair se jari hoga, is duration par zor deta hai.", example: "By June, he will have been working here for five years.", tip: "This form focuses on duration up to a future point." },
        { heading: "14. Quick comparison and common mistakes", english: "Simple focuses on a fact, habit or completed event; continuous focuses on an action in progress; perfect connects an earlier action to a reference time; perfect continuous emphasises duration. Avoid mixing verb forms: does + base, did + base, has/have/had + third form, and be + -ing for continuous forms.", romanUrdu: "Simple fact, habit ya completed event par; continuous jari action par; perfect pehle action ko reference time se connect karta hai; perfect continuous duration par zor deta hai. Forms mix na karo: does + base, did + base, has/have/had + third form, aur continuous mein be + ing.", example: "Correct: He does his work. / He did his work. / He has done his work. / He is doing his work.", tip: "Memorise the helping-verb pattern, then practise changing one sentence through all twelve forms." }
      ],
      summary: {
        english: [
          "Tense places an action or state in present, past or future time.",
          "Each time is studied in four forms: simple, continuous, perfect and perfect continuous.",
          "Present simple: base verb (s/es for he/she/it); present continuous: am/is/are + ing.",
          "Present perfect: has/have + third form; present perfect continuous: has/have been + ing.",
          "Past simple: second form; past continuous: was/were + ing.",
          "Past perfect: had + third form; past perfect continuous: had been + ing.",
          "Future simple: will + base; future continuous: will be + ing.",
          "Future perfect: will have + third form; future perfect continuous: will have been + ing.",
          "Use since for a starting point and for for a duration."
        ],
        romanUrdu: [
          "Tense action ya state ka waqt batata hai: present, past ya future.",
          "Har time ki chaar forms hoti hain: simple, continuous, perfect aur perfect continuous.",
          "Present simple: base verb (he/she/it ke saath s/es); present continuous: am/is/are + ing.",
          "Present perfect: has/have + third form; present perfect continuous: has/have been + ing.",
          "Past simple: second form; past continuous: was/were + ing.",
          "Past perfect: had + third form; past perfect continuous: had been + ing.",
          "Future simple: will + base; future continuous: will be + ing.",
          "Future perfect: will have + third form; future perfect continuous: will have been + ing.",
          "Since starting point aur for duration ke liye use hota hai."
        ]
      },
      vocabulary: [
        { word: "tense", meaning: "verb form that indicates time", urdu: "زمانہ" },
        { word: "continuous", meaning: "in progress", urdu: "جاری" },
        { word: "perfect", meaning: "completed in relation to a time", urdu: "مکمل" },
        { word: "duration", meaning: "the length of time something continues", urdu: "مدت" },
        { word: "base form", meaning: "the basic form of a verb", urdu: "فعل کی پہلی شکل" },
        { word: "past participle", meaning: "the third form of a verb", urdu: "فعل کی تیسری شکل" }
      ]
    },
    {
  "id": "conditional-sentences",
  "title": "Conditional Sentences",
  "syllabusLabel": "Conditional Sentences",
  "status": "ready",
  "estimatedMinutes": 25,
  "objective": "Understand conditional sentences, their clauses, four common types, punctuation and common transformations.",
  "sections": [
    {
      "heading": "1. What is a conditional sentence?",
      "english": "A conditional sentence expresses a condition and its possible result. It usually has two parts: the if-clause (condition) and the main clause (result). The order can change without changing the basic meaning.",
      "romanUrdu": "Conditional sentence kisi shart aur us ke mumkin result ko bayan karta hai. Is ke aam tor par do hissay hotay hain: if-clause yani shart, aur main clause yani nateeja. Dono clauses ki order badal sakti hai.",
      "example": "If it rains, we will stay indoors. / We will stay indoors if it rains.",
      "tip": "Find the condition first, then identify the result."
    },
    {
      "heading": "2. Zero Conditional",
      "english": "Structure: If + present simple, present simple. Use the zero conditional for general truths, facts, rules and results that are normally or always true.",
      "romanUrdu": "Structure: If + present simple, present simple. Zero conditional general truths, facts, rules aur aise results ke liye hota hai jo aam tor par ya hamesha sach hotay hain.",
      "example": "If you heat ice, it melts. / If water reaches 100°C at standard atmospheric pressure, it boils.",
      "tip": "Think: a general fact, not one particular future possibility."
    },
    {
      "heading": "3. First Conditional",
      "english": "Structure: If + present simple, will + base verb. Use it for a real or possible future condition and its likely result. The if-clause normally uses a present form, not will.",
      "romanUrdu": "Structure: If + present simple, will + base verb. Yeh real ya mumkin future condition aur us ke likely result ke liye use hota hai. If-clause mein aam tor par will nahi lagate.",
      "example": "If I finish my homework, I will watch the match.",
      "tip": "Correct: If she studies, she will pass. Avoid: If she will study, she will pass."
    },
    {
      "heading": "4. Second Conditional",
      "english": "Structure: If + past simple, would + base verb. Use it for imaginary, unlikely or unreal situations in the present or future. In formal or careful usage, were is often used with all subjects in the phrase 'If I were'.",
      "romanUrdu": "Structure: If + past simple, would + base verb. Yeh present ya future ki imaginary, unlikely ya unreal situation ke liye hota hai. 'If I were' ek mashhoor formal form hai jo tamam subjects ke saath aa sakti hai.",
      "example": "If I had more time, I would learn another language. / If I were you, I would apologise.",
      "tip": "The past form here shows distance from reality, not necessarily past time."
    },
    {
      "heading": "5. Third Conditional",
      "english": "Structure: If + past perfect, would have + past participle. Use it to imagine a different past and its result. It often expresses regret or an unreal past possibility.",
      "romanUrdu": "Structure: If + past perfect, would have + verb ki third form. Yeh past ki kisi aisi situation ka different result imagine karta hai jo asal mein nahi hua. Is mein regret ka pehlu bhi ho sakta hai.",
      "example": "If they had left earlier, they would have caught the bus.",
      "tip": "Remember the two parts: had + third form; would have + third form."
    },
    {
      "heading": "6. Mixed Conditional",
      "english": "A mixed conditional connects different times. A common pattern is If + past perfect, would + base verb: an unreal past condition has a present result. Another pattern can describe a present condition with a past result, depending on meaning.",
      "romanUrdu": "Mixed conditional mein condition aur result mukhtalif times se related hotay hain. Aam pattern If + past perfect, would + base verb hai: past ki unreal condition ka present result.",
      "example": "If I had gone to bed earlier, I would not be tired now.",
      "tip": "Check the time of the condition and the time of the result separately."
    },
    {
      "heading": "7. Punctuation and changing clause order",
      "english": "When the if-clause comes first, place a comma between it and the main clause: 'If you call me, I will answer.' When the main clause comes first, a comma is usually not needed: 'I will answer if you call me.'",
      "romanUrdu": "Jab if-clause pehle aaye to us ke baad comma lagate hain: 'If you call me, I will answer.' Jab main clause pehle aaye to aam tor par comma nahi lagta: 'I will answer if you call me.'",
      "example": "If the weather improves, we will play outside. / We will play outside if the weather improves.",
      "tip": "The comma depends on clause order, not on the conditional type."
    },
    {
      "heading": "8. Unless and common mistakes",
      "english": "Unless means 'if not'. It usually introduces a condition without adding another not in the same clause. Keep the verb pattern appropriate to the conditional type. Do not normally put will directly after if in a standard first conditional.",
      "romanUrdu": "Unless ka matlab 'if not' yani agar nahi hota hai. Aam tor par unless wali clause mein mazeed not nahi lagate. Conditional ki type ke mutabiq verb pattern sahi rakhein. First conditional mein if ke foran baad aam tor par will nahi lagate.",
      "example": "Unless you hurry, you will miss the bus. = If you do not hurry, you will miss the bus.",
      "tip": "Avoid double negatives such as 'Unless you don't hurry' when you mean 'If you don't hurry'."
    }
  ],
  "summary": {
    "english": [
      "A conditional sentence has a condition (if-clause) and a result (main clause).",
      "Zero: If + present simple, present simple — general facts.",
      "First: If + present simple, will + base verb — real future possibility.",
      "Second: If + past simple, would + base verb — imaginary or unlikely present/future.",
      "Third: If + past perfect, would have + past participle — unreal past.",
      "Mixed conditionals connect a condition and result from different times.",
      "Use a comma when the if-clause comes first; usually omit it when the main clause comes first.",
      "Unless usually means if not."
    ],
    "romanUrdu": [
      "Conditional sentence mein shart (if-clause) aur nateeja (main clause) hota hai.",
      "Zero: If + present simple, present simple — general facts.",
      "First: If + present simple, will + base verb — real future possibility.",
      "Second: If + past simple, would + base verb — imaginary ya unlikely present/future.",
      "Third: If + past perfect, would have + third form — unreal past.",
      "Mixed conditional mein condition aur result mukhtalif times se hotay hain.",
      "If-clause pehle ho to comma lagta hai; baad mein ho to aam tor par comma nahi lagta.",
      "Unless ka matlab aam tor par if not hota hai."
    ]
  },
  "vocabulary": [
    {
      "word": "condition",
      "meaning": "a requirement or situation that affects a result",
      "urdu": "شرط"
    },
    {
      "word": "result",
      "meaning": "what happens because of something",
      "urdu": "نتیجہ"
    },
    {
      "word": "imaginary",
      "meaning": "not real; created in the mind",
      "urdu": "خیالی"
    },
    {
      "word": "regret",
      "meaning": "sadness about something done or not done",
      "urdu": "افسوس"
    },
    {
      "word": "unless",
      "meaning": "if not",
      "urdu": "اگر نہیں"
    }
  ]
},
    {
  "id": "adverbs-types",
  "title": "Adverbs and Their Types",
  "syllabusLabel": "Adverb and its types",
  "status": "ready",
  "estimatedMinutes": 25,
  "objective": "Identify adverbs, understand what they modify, and classify common types with correct examples.",
  "sections": [
    {
      "heading": "1. What is an adverb?",
      "english": "An adverb is a word that modifies a verb, an adjective, or another adverb. It can tell us how, when, where, how often, or to what extent something happens. Many adverbs end in -ly, but not all do.",
      "romanUrdu": "Adverb woh word hai jo verb, adjective ya doosray adverb ke meaning mein izafa ya wazahat karta hai. Yeh batata hai ke kaam kaise, kab, kahan, kitni dafa ya kis had tak hota hai. Bohat se adverbs -ly par khatam hotay hain, lekin sab nahi.",
      "example": "She speaks softly. (softly modifies speaks) / It is very cold. (very modifies cold).",
      "tip": "Ask what word the adverb is describing or modifying."
    },
    {
      "heading": "2. Adverbs of Manner",
      "english": "Adverbs of manner tell us how an action is performed. They often answer the question 'How?' Many are formed by adding -ly to an adjective, but some have irregular or unchanged forms.",
      "romanUrdu": "Adverbs of manner batatay hain ke action kaise perform hua. Yeh aksar 'How?' yani 'kaise?' ka jawab detay hain. Kai adverbs adjective ke saath -ly laga kar bante hain, lekin kuch irregular hotay hain ya un ki form change nahi hoti.",
      "example": "The athlete ran quickly. / The child spoke politely. / The guests arrived late.",
      "tip": "Quickly tells how someone ran; politely tells how someone spoke."
    },
    {
      "heading": "3. Adverbs of Time",
      "english": "Adverbs of time tell us when an action happens or for how long. They answer questions such as 'When?' or 'How long?' They may appear at the beginning or end of a sentence, depending on emphasis.",
      "romanUrdu": "Adverbs of time batatay hain ke action kab hota hai ya kitni dair tak hota hai. Yeh 'When?' ya 'How long?' ka jawab detay hain. Emphasis ke mutabiq sentence ke start ya end mein aa saktay hain.",
      "example": "We will leave tomorrow. / She has already finished. / I waited for a while.",
      "tip": "Common examples include today, yesterday, soon, already, recently and later."
    },
    {
      "heading": "4. Adverbs of Place",
      "english": "Adverbs of place tell us where an action happens or in which direction it happens. They answer 'Where?' Some show position; others show movement or direction.",
      "romanUrdu": "Adverbs of place batatay hain ke action kahan ya kis direction mein hota hai. Yeh 'Where?' ka jawab detay hain. Kuch jagah aur position, jabke kuch movement ya direction show kartay hain.",
      "example": "Please come inside. / The children are playing outside. / He looked everywhere.",
      "tip": "Here, there, nearby, outside, upstairs and everywhere are common examples."
    },
    {
      "heading": "5. Adverbs of Frequency",
      "english": "Adverbs of frequency tell us how often an action happens. They may show definite frequency, such as daily, or indefinite frequency, such as often and rarely. Adverbs like always and usually generally come before the main verb, but after the verb 'be'.",
      "romanUrdu": "Adverbs of frequency batatay hain ke action kitni dafa hota hai. Definite frequency mein daily ya weekly, aur indefinite frequency mein often, rarely aur usually aatay hain. Always aur usually aam tor par main verb se pehle, lekin verb 'be' ke baad aatay hain.",
      "example": "She usually walks to school. / He is always punctual. / We visit our grandparents weekly.",
      "tip": "Correct: She often reads. / She is often late."
    },
    {
      "heading": "6. Adverbs of Degree",
      "english": "Adverbs of degree tell us the intensity or extent of an action, adjective or another adverb. They answer 'How much?' or 'To what extent?' Examples include very, too, quite, almost, extremely and enough.",
      "romanUrdu": "Adverbs of degree kisi action, adjective ya doosray adverb ki intensity ya had batatay hain. Yeh 'How much?' ya 'Kis had tak?' ka jawab detay hain. Misalain: very, too, quite, almost, extremely aur enough.",
      "example": "The test was extremely difficult. / I am quite ready. / The tea is too hot.",
      "tip": "Very and extremely increase degree; too often suggests more than is suitable."
    },
    {
      "heading": "7. Adverbs of Affirmation, Negation and Interrogative Adverbs",
      "english": "Adverbs of affirmation support or confirm an idea (certainly, surely). Adverbs of negation express denial or refusal (not, never). Interrogative adverbs introduce questions about manner, time, place or reason: how, when, where and why.",
      "romanUrdu": "Affirmation ke adverbs baat ki tasdeeq kartay hain, jaise certainly aur surely. Negation ke adverbs inkaar ya nafi dikhate hain, jaise not aur never. Interrogative adverbs sawal shuru kartay hain: how, when, where aur why.",
      "example": "She will certainly help. / I have never been there. / Why are you waiting?",
      "tip": "In a question, why asks reason, when asks time, where asks place and how asks manner."
    },
    {
      "heading": "8. Adjective or Adverb? Common forms and mistakes",
      "english": "An adjective usually modifies a noun or pronoun; an adverb often modifies a verb, adjective or another adverb. Do not add -ly automatically: fast, hard, late and early can be adverbs without -ly. Some -ly words, such as friendly and lovely, are adjectives. Avoid confusing hard with hardly and late with lately: they have different meanings.",
      "romanUrdu": "Adjective aam tor par noun ya pronoun ko describe karta hai; adverb verb, adjective ya doosray adverb ko modify karta hai. Har word ke saath -ly nahi lagta: fast, hard, late aur early adverbs bhi ho saktay hain. Friendly aur lovely -ly par khatam hotay hain lekin adjectives hain. Hard aur hardly, late aur lately ke meanings mukhtalif hain.",
      "example": "He works hard. (mehnat se) / He hardly works. (woh bohat kam kaam karta hai) / We arrived late. / I have not seen her lately.",
      "tip": "Check the meaning and the word being modified, not just the ending."
    }
  ],
  "summary": {
    "english": [
      "An adverb modifies a verb, adjective or another adverb.",
      "Adverbs of manner tell how; time tells when/how long; place tells where.",
      "Adverbs of frequency tell how often; degree tells how much or to what extent.",
      "Affirmation confirms; negation denies; interrogative adverbs ask how, when, where or why.",
      "Many adverbs end in -ly, but fast, hard, late and early can be adverbs without -ly.",
      "Friendly and lovely are adjectives, despite ending in -ly.",
      "Hard and hardly, and late and lately, have different meanings."
    ],
    "romanUrdu": [
      "Adverb verb, adjective ya doosray adverb ko modify karta hai.",
      "Manner batata hai kaise; time kab/kitni dair; place kahan.",
      "Frequency batata hai kitni dafa; degree batata hai kis had tak.",
      "Affirmation tasdeeq, negation nafi, aur interrogative adverbs sawal kartay hain.",
      "Bohat se adverbs -ly par khatam hotay hain, lekin fast, hard, late aur early bhi adverbs ho saktay hain.",
      "Friendly aur lovely -ly par khatam hotay hain magar adjectives hain.",
      "Hard/hardly aur late/lately ke meanings mukhtalif hain."
    ]
  },
  "vocabulary": [
    {
      "word": "modify",
      "meaning": "to change or add detail to the meaning of a word",
      "urdu": "ترمیم یا وضاحت کرنا"
    },
    {
      "word": "manner",
      "meaning": "the way an action is done",
      "urdu": "طریقہ"
    },
    {
      "word": "frequency",
      "meaning": "how often something happens",
      "urdu": "تکرار"
    },
    {
      "word": "degree",
      "meaning": "the level or extent of something",
      "urdu": "درجہ یا حد"
    },
    {
      "word": "affirmation",
      "meaning": "confirmation or agreement",
      "urdu": "تصدیق"
    },
    {
      "word": "negation",
      "meaning": "denial or making something negative",
      "urdu": "نفی"
    }
  ]
},
    {
      "id": "adjectives-types",
      "title": "Adjectives and Their Types",
      "syllabusLabel": "Adjectives and its types",
      "status": "ready",
      "estimatedMinutes": 30,
      "objective": "Recognise adjectives, classify their types, use degrees of comparison and avoid common adjective errors.",
      "sections": [
        {
          "heading": "1. What is an adjective?",
          "english": "An adjective is a word that describes a noun or pronoun, or gives more information about it. It may tell us what kind, how many, or which one. Adjectives usually answer questions such as What kind? How many? and Which one?",
          "romanUrdu": "Adjective woh word hai jo noun ya pronoun ki quality, quantity, number ya pehchan batata hai. Yeh aksar What kind? How many? ya Which one? ka jawab deta hai.",
          "example": "a beautiful garden; three books; this pen; She is clever.",
          "tip": "Find the noun first, then ask which word gives more information about it."
        },
        {
          "heading": "2. Adjectives of Quality (Descriptive)",
          "english": "An adjective of quality describes the kind, nature or quality of a person, place, animal or thing. It may describe colour, size, shape, condition, character or appearance.",
          "romanUrdu": "Adjective of quality kisi shakhs, jagah, janwar ya cheez ki sifat ya quality batata hai. Is mein colour, size, shape, condition aur character shamil ho saktay hain.",
          "example": "a brave soldier; a red bag; an honest student; a large house.",
          "tip": "Ask “What kind of noun?” Brave, red, honest and large are quality adjectives."
        },
        {
          "heading": "3. Adjectives of Quantity",
          "english": "An adjective of quantity tells how much of an uncountable noun is meant. It gives an amount, not an exact count. Common examples are some, much, little, enough and sufficient.",
          "romanUrdu": "Adjective of quantity uncountable noun ki miqdaar batata hai; exact ginti nahi. Some, much, little aur enough is ki examples hain.",
          "example": "There is little water in the bottle. / We have enough time.",
          "tip": "Use quantity with uncountable nouns such as water, sugar, milk and time."
        },
        {
          "heading": "4. Adjectives of Number (Numeral)",
          "english": "An adjective of number tells how many persons or things there are, or in what order they appear. Cardinal numbers show amount; ordinal numbers show position.",
          "romanUrdu": "Adjective of number batata hai kitni cheezen ya afraad hain ya un ki tartib kya hai. Cardinal numbers ginti aur ordinal numbers position batatay hain.",
          "example": "five students (cardinal); the second chapter (ordinal); many people; several ideas.",
          "tip": "Five answers “how many”; second answers “in what order”."
        },
        {
          "heading": "5. Demonstrative Adjectives",
          "english": "Demonstrative adjectives point out particular nouns. This and these refer to things near the speaker; that and those refer to things farther away. This/that are singular; these/those are plural.",
          "romanUrdu": "Demonstrative adjectives kisi khaas noun ki taraf ishara karte hain. This/these qareeb aur that/those door ke liye hotay hain. This/that singular aur these/those plural hain.",
          "example": "This book is mine. / Those birds are colourful.",
          "tip": "A demonstrative adjective is followed by a noun: “this book”."
        },
        {
          "heading": "6. Possessive Adjectives",
          "english": "Possessive adjectives show ownership or relationship. The common forms are my, your, his, her, its, our and their. They come before a noun.",
          "romanUrdu": "Possessive adjectives milkiyat ya talluq zahir karte hain: my, your, his, her, its, our, their. In ke baad noun aata hai.",
          "example": "Their house is nearby. / I forgot my notebook.",
          "tip": "Do not confuse possessive adjectives with possessive pronouns: “my book” but “the book is mine”."
        },
        {
          "heading": "7. Interrogative and Distributive Adjectives",
          "english": "Interrogative adjectives which, what and whose are used with nouns to ask questions. Distributive adjectives each, every, either and neither refer to members of a group one at a time or individually.",
          "romanUrdu": "Interrogative adjectives which, what aur whose noun ke saath sawal banatay hain. Distributive adjectives each, every, either aur neither group ke afraad ko alag alag ya individual taur par refer karte hain.",
          "example": "Which subject do you like? / Each student received a card. / Neither answer is correct.",
          "tip": "“Which” before a noun is interrogative; “which” alone can function as a pronoun."
        },
        {
          "heading": "8. Proper Adjectives",
          "english": "A proper adjective is formed from a proper noun and usually begins with a capital letter. It describes a noun by showing its connection with a particular person, place, nation or culture.",
          "romanUrdu": "Proper adjective kisi proper noun se banta hai aur aam tor par capital letter se shuru hota hai. Yeh kisi jagah, qaum ya culture se talluq batata hai.",
          "example": "Pakistani culture; Shakespearean drama; Chinese food.",
          "tip": "Remember the capital letter: Pakistan → Pakistani; Shakespeare → Shakespearean."
        },
        {
          "heading": "9. Degrees of Comparison",
          "english": "Adjectives have three degrees. Positive describes without comparison (tall); comparative compares two (taller); superlative compares one with a whole group (tallest). Short adjectives often take -er/-est; longer adjectives often use more/most.",
          "romanUrdu": "Adjective ki teen degrees hoti hain. Positive sirf sifat batata hai (tall), comparative do ka muqabla karta hai (taller), aur superlative group mein sab se zyada sifat batata hai (tallest). Chotay adjectives ke saath aksar -er/-est aur lambay adjectives ke saath more/most aata hai.",
          "example": "tall → taller → tallest; beautiful → more beautiful → most beautiful.",
          "tip": "Do not use double comparison: say “more beautiful”, not “more beautifuller”."
        },
        {
          "heading": "10. Irregular Comparison",
          "english": "Some adjectives form their comparative and superlative degrees irregularly. Their forms must be memorised because they do not follow the usual -er/-est pattern.",
          "romanUrdu": "Kuch adjectives ki comparative aur superlative forms irregular hoti hain. Inhein yaad karna hota hai kyun ke yeh aam -er/-est rule follow nahi kartin.",
          "example": "good → better → best; bad → worse → worst; little → less → least; far → farther/further → farthest/furthest.",
          "tip": "Memorise common irregular forms; never write “gooder” or “badder” in standard grammar."
        },
        {
          "heading": "11. Position and Order of Adjectives",
          "english": "Adjectives usually come before the noun they describe (a clever child), or after a linking verb (The child is clever). When several adjectives come together, a natural order is often opinion, size, age, shape, colour, origin, material and purpose.",
          "romanUrdu": "Adjective aam tor par noun se pehle aata hai (a clever child) ya linking verb ke baad (The child is clever). Kai adjectives hon to aam order opinion, size, age, shape, colour, origin, material aur purpose hota hai.",
          "example": "a lovely small old round brown Italian wooden table.",
          "tip": "Do not force too many adjectives into a sentence; use the natural order when needed."
        },
        {
          "heading": "12. Adjective or Adverb? Common Errors",
          "english": "An adjective describes a noun or pronoun; an adverb usually modifies a verb, adjective or another adverb. After linking verbs such as seem, look, feel and become, an adjective commonly describes the subject.",
          "romanUrdu": "Adjective noun ya pronoun ko describe karta hai; adverb aam tor par verb, adjective ya doosray adverb ko modify karta hai. Seem, look, feel aur become jaise linking verbs ke baad aksar adjective subject ko describe karta hai.",
          "example": "She is a careful driver. / She drives carefully. / The soup tastes good.",
          "tip": "Correct: “He feels bad” when describing his condition; “badly” usually describes how an action is done."
        }
      ],
      "summary": {
        "english": [
          "An adjective describes a noun or pronoun.",
          "Quality tells what kind; quantity tells how much; number tells how many or which order.",
          "Demonstrative adjectives point out nouns; possessive adjectives show ownership.",
          "Interrogative adjectives ask questions with nouns; distributive adjectives refer to members individually.",
          "Proper adjectives come from proper nouns and use capital letters.",
          "Positive, comparative and superlative are the three degrees of comparison.",
          "Some comparison forms are irregular: good/better/best and bad/worse/worst.",
          "Adjectives can appear before nouns or after linking verbs; distinguish them from adverbs."
        ],
        "romanUrdu": [
          "Adjective noun ya pronoun ki sifat ya mazeed maloomat batata hai.",
          "Quality kya qisam, quantity kitni miqdaar, aur number kitni tadaad ya tartib batata hai.",
          "Demonstrative ishara aur possessive milkiyat batata hai.",
          "Interrogative sawal aur distributive group ke afraad ko individual taur par show karta hai.",
          "Proper adjective proper noun se banta hai aur capital letter leta hai.",
          "Comparison ki teen degrees positive, comparative aur superlative hain.",
          "Irregular forms yaad karein: good/better/best aur bad/worse/worst.",
          "Adjective noun se pehle ya linking verb ke baad aa sakta hai; adverb se farq samjhein."
        ]
      },
      "vocabulary": [
        {
          "word": "quality",
          "meaning": "a feature or characteristic",
          "urdu": "خوبی / صفت"
        },
        {
          "word": "quantity",
          "meaning": "the amount of something",
          "urdu": "مقدار"
        },
        {
          "word": "demonstrative",
          "meaning": "pointing out a particular person or thing",
          "urdu": "اشاری"
        },
        {
          "word": "possessive",
          "meaning": "showing ownership",
          "urdu": "ملکیت ظاہر کرنے والا"
        },
        {
          "word": "comparative",
          "meaning": "a form used to compare two",
          "urdu": "تقابلی"
        },
        {
          "word": "superlative",
          "meaning": "a form showing the highest degree",
          "urdu": "اعلیٰ ترین"
        }
      ]
    },
    { id:"modal-verbs", title:"Modal Verbs", syllabusLabel:"Modal Verbs", status:"coming-soon" },
    { id:"transitional-devices", title:"Transitional Devices", syllabusLabel:"Transitional Devices", status:"coming-soon" },
    { id:"phrases", title:"Kinds of Phrases", syllabusLabel:"Kinds of Phrases", status:"coming-soon" },
    { id:"sentence-purpose", title:"Kinds of Sentences — Purpose", syllabusLabel:"Kinds of Sentences (According to Purpose)", status:"coming-soon" },
    { id:"active-passive", title:"Active and Passive Voice", syllabusLabel:"Active and Passive Voice", status:"coming-soon" },
    { id:"punctuation", title:"Punctuation", syllabusLabel:"Punctuation", status:"coming-soon" },
    { id:"gerunds-participles-infinitives", title:"Gerunds, Participles and Infinitives", syllabusLabel:"Gerunds, participles, Infinitives", status:"coming-soon" },
    { id:"conjunction-types", title:"Conjunction and Its Types", syllabusLabel:"Conjunction and its types", status:"coming-soon" },
    { id:"prepositions", title:"Prepositions", syllabusLabel:"Prepositions", status:"coming-soon" },
    { id:"sentence-structure", title:"Types of Sentences — Structure", syllabusLabel:"Types of Sentences (Structure)", status:"coming-soon" },
    { id:"correct-use-verbs", title:"Correct Use of Verbs", syllabusLabel:"Correct use of verb", status:"coming-soon" },
    { id:"narration", title:"Narration", syllabusLabel:"Narrations", status:"coming-soon" }
  ]
};
const existingWorld2Index = window.ENGLISH_QUEST_WORLDS.findIndex(world => world.id === "world2");
if (existingWorld2Index >= 0) window.ENGLISH_QUEST_WORLDS.splice(existingWorld2Index, 1, window.ENGLISH_QUEST_WORLD_2);
else window.ENGLISH_QUEST_WORLDS.push(window.ENGLISH_QUEST_WORLD_2);

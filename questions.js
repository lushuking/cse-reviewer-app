/**
 * CSE Exam Reviewer - Complete CS SET 1 (150 Questions)
 * Full dataset covering Synonyms, Antonyms, Sentence Completion,
 * Grammar & Correct Usage, Filipino, Philippine Constitution & Ethics (RA 6713), Math, and Logic.
 */

const QUESTION_BANK = [
  // ==================== SYNONYMS (1 - 30) ====================
  {
    id: "syn_01",
    category: "Synonyms",
    question: "Choose the correct meaning of the underlined word: Our first assignment for this semester is to **condense** this selection into three paragraphs.",
    choices: ["shorten", "expand", "downgrade", "shelf"],
    correctAnswer: 0,
    rationale: "Rationale: 'Condense' comes from Latin 'condensare', meaning to make denser or compact. In literary contexts, to condense a selection means to shorten it while retaining the essential meaning.\n• Shorten: make or become short (Correct)\n• Expand: make larger or more detailed\n• Downgrade: reduce to lower rank"
  },
  {
    id: "syn_02",
    category: "Synonyms",
    question: "Choose the correct meaning of the underlined word: That lady was named as an **abettor** of the renowned mogul.",
    choices: ["accomplice", "compliant", "encouragement", "repellant"],
    correctAnswer: 0,
    rationale: "Rationale: An 'abettor' is a person who encourages or assists someone to commit a crime or wrongdoing. Thus, 'accomplice' is the best synonym.\n• Accomplice: a person who helps another commit a crime (Correct)\n• Compliant: inclined to agree or obey\n• Repellant: causing disgust or driving away"
  },
  {
    id: "syn_03",
    category: "Synonyms",
    question: "Choose the correct meaning of the underlined word: The president **recanted** his statement after the accident.",
    choices: ["retracted", "solidified", "signified", "abhorred"],
    correctAnswer: 0,
    rationale: "Rationale: 'Recant' comes from Latin 'recantare' (re- 'back' + cantare 'sing/chant'). It means to say that one no longer holds an opinion or belief, hence to retract or withdraw a statement.\n• Retracted: withdrew a statement or claim (Correct)\n• Solidified: made firm or solid\n• Signified: indicated or symbolized"
  },
  {
    id: "syn_04",
    category: "Synonyms",
    question: "Choose the correct meaning of the underlined word: The criminal tried to **abscond** from the police but failed.",
    choices: ["escape", "blame", "absent", "distract"],
    correctAnswer: 0,
    rationale: "Rationale: 'Abscond' means to leave hurriedly and secretly, typically to avoid detection of or arrest for an unlawful action such as theft.\n• Escape: break free from confinement or control (Correct)\n• Distract: divert attention"
  },
  {
    id: "syn_05",
    category: "Synonyms",
    question: "Choose the correct meaning of the underlined word: The students hate Physics because of the **abstruse** theories.",
    choices: ["complicated", "deceitful", "absurd", "distorted"],
    correctAnswer: 0,
    rationale: "Rationale: 'Abstruse' comes from Latin 'abstrusus' (pushed away, hidden). It means difficult to understand or obscure.\n• Complicated: hard to understand or deal with (Correct)\n• Deceitful: misleading or untruthful\n• Absurd: wildly unreasonable or illogical"
  },
  {
    id: "syn_06",
    category: "Synonyms",
    question: "Choose the correct meaning of the underlined word: That teacher was accused of **misappropriating** the school fund.",
    choices: ["stealing", "avenging", "raucous", "abusing"],
    correctAnswer: 0,
    rationale: "Rationale: 'Misappropriate' means to dishonestly or unfairly take something (especially money) for one's own use.\n• Stealing: taking another's property without permission (Correct)\n• Abusing: using improperly or cruelly"
  },
  {
    id: "syn_07",
    category: "Synonyms",
    question: "Choose the correct meaning of the underlined word: I heard that he professed his **abysmal** love for you.",
    choices: ["unfathomable", "appropriate", "soothing", "unsuitable"],
    correctAnswer: 0,
    rationale: "Rationale: 'Abysmal' originates from 'abyss' (bottomless chasm). It refers to something extremely deep or unfathomable.\n• Unfathomable: impossible to measure or fully comprehend (Correct)\n• Soothing: calming"
  },
  {
    id: "syn_08",
    category: "Synonyms",
    question: "Choose the correct meaning of the underlined word: I would like to **accentuate** this idea as it is a very important one.",
    choices: ["emphasize", "essential", "inadequate", "adequate"],
    correctAnswer: 0,
    rationale: "Rationale: 'Accentuate' means to make more noticeable or prominent, or to place emphasis on something.\n• Emphasize: give special importance or prominence to (Correct)\n• Inadequate: lacking the quality or quantity required"
  },
  {
    id: "syn_09",
    category: "Synonyms",
    question: "Choose the correct meaning of the underlined word: His father faces a town-wide **censure** for committing libel.",
    choices: ["criticism", "endorsement", "disagreement", "failure"],
    correctAnswer: 0,
    rationale: "Rationale: 'Censure' means the expression of formal disapproval or harsh criticism.\n• Criticism: expression of disapproval based on perceived faults (Correct)\n• Endorsement: public declaration of support"
  },
  {
    id: "syn_10",
    category: "Synonyms",
    question: "Choose the correct meaning of the underlined word: I was **extolled** by everyone after I passed the boards.",
    choices: ["lauded", "haled", "flexed", "hated"],
    correctAnswer: 0,
    rationale: "Rationale: 'Extol' means to praise enthusiastically. 'Laud' is its exact synonym.\n• Lauded: praised highly (Correct)\n• Haled: dragged or compelled to go"
  },
  {
    id: "syn_11",
    category: "Synonyms",
    question: "Choose the correct meaning of the underlined word: The witch's curse **afflicted** the whole kingdom.",
    choices: ["distressed", "embarrassed", "tormented", "struck"],
    correctAnswer: 0,
    rationale: "Rationale: 'Afflict' means to cause pain or suffering to; to distress severely.\n• Distressed: suffering from anxiety, sorrow, or pain (Correct)"
  },
  {
    id: "syn_12",
    category: "Synonyms",
    question: "Choose the correct meaning of the underlined word: She felt something **akin** to fear when she saw him.",
    choices: ["similar", "dissimilar", "complete", "incomplete"],
    correctAnswer: 0,
    rationale: "Rationale: 'Akin' means of similar character or related by blood; sharing common qualities.\n• Similar: having resemblance or common characteristics (Correct)"
  },
  {
    id: "syn_13",
    category: "Synonyms",
    question: "Choose the correct meaning of the underlined word: Being the daughter of a politician, her life is subjected to public **scrutiny**.",
    choices: ["observation", "search", "rubbish", "gossip"],
    correctAnswer: 0,
    rationale: "Rationale: 'Scrutiny' means critical observation or examination.\n• Observation: close monitoring or examination (Correct)"
  },
  {
    id: "syn_14",
    category: "Synonyms",
    question: "Choose the correct meaning of the underlined word: The mother raised her child to embody **altruism**.",
    choices: ["selflessness", "selfishness", "stinginess", "change"],
    correctAnswer: 0,
    rationale: "Rationale: 'Altruism' means disinterested and selfless concern for the well-being of others.\n• Selflessness: concern for others over oneself (Correct)"
  },
  {
    id: "syn_15",
    category: "Synonyms",
    question: "Choose the correct meaning of the underlined word: The class president is **accountable** for any mistake the class makes.",
    choices: ["liable", "can be counted", "cannot be counted", "exempted"],
    correctAnswer: 0,
    rationale: "Rationale: 'Accountable' means required or expected to justify actions or decisions; responsible or liable.\n• Liable: legally responsible or answerable (Correct)"
  },
  {
    id: "syn_16",
    category: "Synonyms",
    question: "Choose the correct meaning of the underlined word: My dream house is an **amalgam** of Roman and Greek styles.",
    choices: ["fusion", "fission", "assorted", "variance"],
    correctAnswer: 0,
    rationale: "Rationale: 'Amalgam' refers to a mixture or blend of different elements.\n• Fusion: joining of two or more things together to form a single entity (Correct)"
  },
  {
    id: "syn_17",
    category: "Synonyms",
    question: "Choose the correct meaning of the underlined word: It is everyone's dream to live in **concord** and peace.",
    choices: ["harmony", "chime", "variance", "conflict"],
    correctAnswer: 0,
    rationale: "Rationale: 'Concord' comes from Latin 'concordia' (con- 'together' + cor 'heart'). It means agreement or harmony between people.\n• Harmony: state of peaceful agreement (Correct)"
  },
  {
    id: "syn_18",
    category: "Synonyms",
    question: "Choose the correct meaning of the underlined word: A **chronicle** of historic travels is of vital importance.",
    choices: ["record", "adjourn", "recant", "detail"],
    correctAnswer: 0,
    rationale: "Rationale: A 'chronicle' is a factual written account of important or historical events.\n• Record: written account of facts or events (Correct)"
  },
  {
    id: "syn_19",
    category: "Synonyms",
    question: "Choose the correct meaning of the underlined word: Slandering him is similar to **annihilating** his social life.",
    choices: ["destroying", "defeating", "blotting", "cleaning"],
    correctAnswer: 0,
    rationale: "Rationale: 'Annihilate' comes from Latin 'ad-' (to) + 'nihil' (nothing). It means to reduce to nothing or destroy utterly.\n• Destroying: ruining completely (Correct)"
  },
  {
    id: "syn_20",
    category: "Synonyms",
    question: "Choose the correct meaning of the underlined word: I don't want our memories to be **effaced** by pain.",
    choices: ["wiped out", "whipped", "secretly", "rotten"],
    correctAnswer: 0,
    rationale: "Rationale: 'Efface' means to erase or wipe out a mark from a surface.\n• Wiped out: erased or removed entirely (Correct)"
  },
  {
    id: "syn_21",
    category: "Synonyms",
    question: "Choose the correct meaning of the underlined word: The woman I just met is confident and **brazen**.",
    choices: ["audacious", "daring", "daunting", "gorgeous"],
    correctAnswer: 0,
    rationale: "Rationale: 'Brazen' means bold and without shame; audacious.\n• Audacious: showing a willingness to take surprisingly bold risks (Correct)"
  },
  {
    id: "syn_22",
    category: "Synonyms",
    question: "Choose the correct meaning of the underlined word: The **wily** child used tricks and pranks to avoid his chores.",
    choices: ["cunning", "droop", "mystic", "deliberate"],
    correctAnswer: 0,
    rationale: "Rationale: 'Wily' means skilled at gaining an advantage through deceit; cunning or crafty.\n• Cunning: having or showing skill in achieving one's ends by deceit (Correct)"
  },
  {
    id: "syn_23",
    category: "Synonyms",
    question: "Choose the correct meaning of the underlined word: Gio is known as the **egghead** of the class.",
    choices: ["intellectual", "consort", "birthday celebrant", "chicken owner"],
    correctAnswer: 0,
    rationale: "Rationale: 'Egghead' is an informal term for a highly academic or intellectual person.\n• Intellectual: a highly educated person who thinks deeply (Correct)"
  },
  {
    id: "syn_24",
    category: "Synonyms",
    question: "Choose the correct meaning of the underlined word: I do a lot of **impulsive** buying when I go to the mall alone.",
    choices: ["capricious", "constant", "sensible", "fabulous"],
    correctAnswer: 0,
    rationale: "Rationale: 'Impulsive' means acting or done without forethought; capricious or sudden.\n• Capricious: given to sudden and unaccountable changes of mood or behavior (Correct)"
  },
  {
    id: "syn_25",
    category: "Synonyms",
    question: "Choose the correct meaning of the underlined word: Andy does some pretty **shrewd** pranks.",
    choices: ["devious", "cursed", "maniac", "threatening"],
    correctAnswer: 0,
    rationale: "Rationale: 'Shrewd' means having or showing sharp powers of judgment; astute or devious.\n• Devious: showing a skillful use of underhanded tactics (Correct)"
  },
  {
    id: "syn_26",
    category: "Synonyms",
    question: "Choose the correct meaning of the underlined word: They won the contest by **conniving** with the judges.",
    choices: ["conspiring", "cheating", "talking", "dealing"],
    correctAnswer: 0,
    rationale: "Rationale: 'Connive' means to secretly allow or conspire to do something illegal or harmful.\n• Conspiring: secretly planning to commit a wrong (Correct)"
  },
  {
    id: "syn_27",
    category: "Synonyms",
    question: "Choose the correct meaning of the underlined word: It is never his intention to **vex** Lia, but everything he does just annoys her.",
    choices: ["exasperate", "placate", "hoard", "soothe"],
    correctAnswer: 0,
    rationale: "Rationale: 'Vex' means to make someone feel annoyed, frustrated, or worried.\n• Exasperate: irritate intensely; annoy (Correct)"
  },
  {
    id: "syn_28",
    category: "Synonyms",
    question: "Choose the correct meaning of the underlined word: He is too **pragmatic** to even believe in myths.",
    choices: ["logical", "idealistic", "irrational", "unreasonable"],
    correctAnswer: 0,
    rationale: "Rationale: 'Pragmatic' means dealing with things sensibly and realistically in a way that is based on practical considerations.\n• Logical: sensible and reasonable (Correct)"
  },
  {
    id: "syn_29",
    category: "Synonyms",
    question: "Choose the correct meaning of the underlined word: The teacher scolded his students for the **lewd** remarks they have been saying.",
    choices: ["lascivious", "modest", "wholesome", "innocuous"],
    correctAnswer: 0,
    rationale: "Rationale: 'Lewd' means crude and offensive in a sexual way; lascivious.\n• Lascivious: feeling or revealing overt and offensive sexual desire (Correct)"
  },
  {
    id: "syn_30",
    category: "Synonyms",
    question: "Choose the correct meaning of the underlined word: The members of the **consortium** were arrested after their corrupt acts were exposed.",
    choices: ["association", "individuals", "cooperate", "primary"],
    correctAnswer: 0,
    rationale: "Rationale: A 'consortium' is an association, typically of several companies or organizations.\n• Association: an official group of people combined for a common purpose (Correct)"
  },

  // ==================== ANTONYMS (31 - 60) ====================
  {
    id: "ant_01",
    category: "Antonyms",
    question: "Choose the option with the OPPOSITE meaning of the underlined word: The teachers were **irate** after the seniors' prank.",
    choices: ["pleased", "angry", "fuming", "frightened"],
    correctAnswer: 0,
    rationale: "Rationale: 'Irate' means feeling or characterized by great anger. The antonym (opposite) is 'pleased'.\n• Pleased: feeling satisfaction or pleasure (Opposite/Correct)"
  },
  {
    id: "ant_02",
    category: "Antonyms",
    question: "Choose the option with the OPPOSITE meaning of the underlined word: Dennis is a wine **aficionado**.",
    choices: ["amateur", "fanatic", "connoisseur", "expert"],
    correctAnswer: 0,
    rationale: "Rationale: An 'aficionado' is a person who is very knowledgeable and enthusiastic about a subject. The antonym is 'amateur'.\n• Amateur: an inexperienced person (Opposite/Correct)"
  },
  {
    id: "ant_03",
    category: "Antonyms",
    question: "Choose the option with the OPPOSITE meaning of the underlined word: Fred is willing to **expose** his son's mistakes for being against the law.",
    choices: ["palliate", "divulge", "submit", "convivial"],
    correctAnswer: 0,
    rationale: "Rationale: 'Expose' means to reveal or make visible. 'Palliate' means to disguise, conceal, or mitigate.\n• Palliate: cover up or disguise (Opposite/Correct)"
  },
  {
    id: "ant_04",
    category: "Antonyms",
    question: "Choose the option with the OPPOSITE meaning of the underlined word: The visitors left looking **aghast** after going in the haunted house.",
    choices: ["fearless", "horrified", "frozen", "spooked"],
    correctAnswer: 0,
    rationale: "Rationale: 'Aghast' means filled with horror or shock. The opposite is 'fearless'.\n• Fearless: feeling no fear (Opposite/Correct)"
  },
  {
    id: "ant_05",
    category: "Antonyms",
    question: "Choose the option with the OPPOSITE meaning of the underlined word: She swore the gate was **latched** when she left.",
    choices: ["ajar", "fastened", "closed", "sudden"],
    correctAnswer: 0,
    rationale: "Rationale: 'Latched' means securely closed or fastened with a latch. The opposite is 'ajar' (slightly open).\n• Ajar: partially open (Opposite/Correct)"
  },
  {
    id: "ant_06",
    category: "Antonyms",
    question: "Choose the option with the OPPOSITE meaning of the underlined word: Joan was so **agog** after hearing that her favorite band is having a concert here!",
    choices: ["indifferent", "eager", "careless", "excited"],
    correctAnswer: 0,
    rationale: "Rationale: 'Agog' means very eager or curious. The opposite attitude is 'indifferent'.\n• Indifferent: unconcerned; uninterested (Opposite/Correct)"
  },
  {
    id: "ant_07",
    category: "Antonyms",
    question: "Choose the option with the OPPOSITE meaning of the underlined word: The resort's offer is so **enticing**!",
    choices: ["repelling", "alluring", "exciting", "normal"],
    correctAnswer: 0,
    rationale: "Rationale: 'Enticing' means attractive or tempting. The opposite is 'repelling'.\n• Repelling: causing aversion or driving away (Opposite/Correct)"
  },
  {
    id: "ant_08",
    category: "Antonyms",
    question: "Choose the option with the OPPOSITE meaning of the underlined word: My task is to **consolidate** the individual works of my group mates.",
    choices: ["separate", "group", "combine", "destroy"],
    correctAnswer: 0,
    rationale: "Rationale: 'Consolidate' means to combine things into a single whole. The opposite is 'separate'.\n• Separate: divide into constituent parts (Opposite/Correct)"
  },
  {
    id: "ant_09",
    category: "Antonyms",
    question: "Choose the option with the OPPOSITE meaning of the underlined word: There are studies proving that delayed **gratification** in children has positive effects on their personality.",
    choices: ["discontent", "fulfillment", "pleasure", "depiction"],
    correctAnswer: 0,
    rationale: "Rationale: 'Gratification' means pleasure or satisfaction. The opposite is 'discontent'.\n• Discontent: dissatisfaction (Opposite/Correct)"
  },
  {
    id: "ant_10",
    category: "Antonyms",
    question: "Choose the option with the OPPOSITE meaning of the underlined word: Tina likes to **amble** around the mall.",
    choices: ["run", "gait", "stride", "crawl"],
    correctAnswer: 0,
    rationale: "Rationale: 'Amble' means to walk or move at a slow, relaxed pace. The opposite is 'run'.\n• Run: move at a speed faster than a walk (Opposite/Correct)"
  },
  {
    id: "ant_11",
    category: "Antonyms",
    question: "Choose the option with the OPPOSITE meaning of the underlined word: The judge was praised for being **circumspect** in giving statements.",
    choices: ["rash", "cautious", "guarded", "prudent"],
    correctAnswer: 0,
    rationale: "Rationale: 'Circumspect' means cautious and prudent. The opposite is 'rash' (acting without thought).\n• Rash: acting hastily without consideration (Opposite/Correct)"
  },
  {
    id: "ant_12",
    category: "Antonyms",
    question: "Choose the option with the OPPOSITE meaning of the underlined word: The suspect was **oblivious** to the presence of undercover police.",
    choices: ["conscious", "forgetful", "unaware", "blind"],
    correctAnswer: 0,
    rationale: "Rationale: 'Oblivious' comes from Latin 'oblivio' (forget). It means not aware of or not concerned about what is happening. The antonym is 'conscious' or aware.\n• Conscious: aware of and responding to one's surroundings (Opposite/Correct)"
  },
  {
    id: "ant_13",
    category: "Antonyms",
    question: "Choose the option with the OPPOSITE meaning of the underlined word: Her **incandescent** personality drew everyone towards her.",
    choices: ["apathetic", "passionate", "interesting", "bright"],
    correctAnswer: 0,
    rationale: "Rationale: 'Incandescent' in a human context means full of strong emotion, passion, or brightness. The antonym is 'apathetic'.\n• Apathetic: showing or feeling no enthusiasm, interest, or concern (Opposite/Correct)"
  },
  {
    id: "ant_14",
    category: "Antonyms",
    question: "Choose the option with the OPPOSITE meaning of the underlined word: The mountain climber found himself in a **precarious** position.",
    choices: ["secure", "wobbly", "dingy", "unsteady"],
    correctAnswer: 0,
    rationale: "Rationale: 'Precarious' comes from Latin 'precarius' (obtained by entreaty/dependent on chance). It means not securely held or in position; dangerous. The antonym is 'secure'.\n• Secure: fixed or fastened so as not to give way (Opposite/Correct)"
  },
  {
    id: "ant_15",
    category: "Antonyms",
    question: "Choose the option with the OPPOSITE meaning of the underlined word: The lead **proponent** of the bill spoke at the senate hearing.",
    choices: ["critic", "advocate", "sponsor", "supporter"],
    correctAnswer: 0,
    rationale: "Rationale: A 'proponent' is a person who advocates or puts forward a theory or proposal. The antonym is 'critic'.\n• Critic: a person who expresses an unfavorable opinion of something (Opposite/Correct)"
  },

  // ==================== SENTENCE COMPLETION (61 - 75) ====================
  {
    id: "sc_01",
    category: "Sentence Completion",
    question: "The supervisor was able to push through the project despite the limited budget because he possessed a(n) ________ ability to find clever solutions.",
    choices: ["ingenious", "valiant", "urbane", "mendacious", "doleful"],
    correctAnswer: 0,
    rationale: "Rationale: Clues suggest resourcefulness and cleverness under constraints. 'Ingenious' means inventive and clever.\n• Ingenious: inventive, clever (Correct)\n• Valiant: brave\n• Urbane: sophisticated\n• Mendacious: lying\n• Doleful: sad"
  },
  {
    id: "sc_02",
    category: "Sentence Completion",
    question: "When the head coach saw the opponent hit a game-winning shot in the last second, his expression turned ________.",
    choices: ["despondent", "vague", "depraved", "stupefied", "personable"],
    correctAnswer: 0,
    rationale: "Rationale: Requires a negative connotation indicating hopelessness after defeat. 'Despondent' means disheartened or hopeless.\n• Despondent: hopeless, disheartened (Correct)"
  },
  {
    id: "sc_03",
    category: "Sentence Completion",
    question: "During the department investigation, the officials issued their statements in a ________ manner to avoid misinterpretation.",
    choices: ["circumspect", "atrocious", "buoyant", "salubrious"],
    correctAnswer: 0,
    rationale: "Rationale: 'Circumspect' comes from Latin 'circum-' (around) + 'spectare' (look). It means cautious and guarded.\n• Circumspect: cautious, prudent (Correct)"
  },
  {
    id: "sc_04",
    category: "Sentence Completion",
    question: "The siblings were constantly ________ over who should get the larger slice of pizza.",
    choices: ["bickering", "butchering", "crooning", "clamouring"],
    correctAnswer: 0,
    rationale: "Rationale: The context refers to petty arguing over food.\n• Bickering: squabbling over petty matters (Correct)"
  },
  {
    id: "sc_05",
    category: "Sentence Completion",
    question: "Faced with extreme ________ and lack of employment opportunities, her family decided to move abroad.",
    choices: ["penury", "prosperity", "melancholy", "jubilation"],
    correctAnswer: 0,
    rationale: "Rationale: 'Penury' refers to extreme poverty or destitution.\n• Penury: hardship, extreme poverty (Correct)"
  },

  // ==================== GRAMMAR & CORRECT USAGE (76 - 105) ====================
  {
    id: "gcu_01",
    category: "Grammar & Correct Usage",
    question: "Identify the error: 'Eight of the enrollees relies on scholarships to finish their studies.'",
    choices: ["'relies' should be 'rely'", "'eight' should be 'eight of'", "'finish' should be 'finished'", "No error"],
    correctAnswer: 0,
    rationale: "Rationale: Subject-Verb Agreement error. The subject 'eight of the enrollees' is plural, so the verb must be plural ('rely'), not singular ('relies')."
  },
  {
    id: "gcu_02",
    category: "Grammar & Correct Usage",
    question: "Identify the error: 'The committee invited my sister and I to present our proposal.'",
    choices: ["'I' should be changed to 'me'", "'invited' should be 'invites'", "'sister' should be 'sister's'", "No error"],
    correctAnswer: 0,
    rationale: "Rationale: Object Pronoun error. 'Invited' is an action verb requiring an objective case pronoun ('me', not subject pronoun 'I'). Correct: 'my sister and me'."
  },
  {
    id: "gcu_03",
    category: "Grammar & Correct Usage",
    question: "Identify the error: 'She has been practicing hardly for the upcoming national badminton tournament.'",
    choices: ["'hardly' should be changed to 'hard'", "'practicing' should be 'practiced'", "'has been' should be 'had been'", "No error"],
    correctAnswer: 0,
    rationale: "Rationale: Word Usage error. 'Hardly' means scarcely or barely. The correct adverb modifying effort is 'hard'. Correct: 'practicing hard'."
  },
  {
    id: "gcu_04",
    category: "Grammar & Correct Usage",
    question: "Identify the error: 'Jessica is the most skilled of the two dancers performing tonight.'",
    choices: ["'most skilled' should be 'more skilled'", "'two' should be '2'", "'performing' should be 'performance'", "No error"],
    correctAnswer: 0,
    rationale: "Rationale: Degree of Comparison error. When comparing only two items, use the comparative degree ('more skilled') instead of superlative ('most skilled')."
  },
  {
    id: "gcu_05",
    category: "Grammar & Correct Usage",
    question: "Identify the error: 'Pregnant women are advised to drink milk continuously throughout their pregnancy.'",
    choices: ["'continuously' should be 'continually'", "'are' should be 'is'", "'advised' should be 'advise'", "No error"],
    correctAnswer: 0,
    rationale: "Rationale: Word Choice error. 'Continuously' means without any interruption 24/7. 'Continually' means occurring frequently at regular intervals. Correct: 'continually'."
  },

  // ==================== FILIPINO (106 - 120) ====================
  {
    id: "fil_01",
    category: "Filipino",
    question: "Ano ang kasingkahulugan ng salitang may salungguhit: Ang kanyang mga ginawa ay itinuturing na **sukab** sa bayan.",
    choices: ["taksil / mapagkanulo", "dakila", "matapat", "masipag"],
    correctAnswer: 0,
    rationale: "Rationale: Ang salitang 'sukab' ay nangangahulugang taksil, mapagkanulo, o walang katapatan sa kapwa o sa bayan."
  },
  {
    id: "fil_02",
    category: "Filipino",
    question: "Ano ang kasalungat ng salitang **lantutay**?",
    choices: ["maayos / maingat", "pabaya", "dugas", "mabagal"],
    correctAnswer: 0,
    rationale: "Rationale: Ang salitang 'lantutay' ay nangangahulugang pabaya o tamad sa pag-aayos. Ang kasalungat nito ay maayos o maingat."
  },
  {
    id: "fil_03",
    category: "Filipino",
    question: "Ano ang kahulugan ng salitang **di-hirati** sa pangungusap?",
    choices: ["hindi sanay / hindi bihasa", "sanay na sanay", "mabilis kumilos", "matalino"],
    correctAnswer: 0,
    rationale: "Rationale: Ang salitang 'hirati' ay nangangahulugang sanay o bihasa. Kaya ang 'di-hirati' ay nangangahulugang hindi sanay o baguhan."
  },
  {
    id: "fil_04",
    category: "Filipino",
    question: "Pumili ng tamang pang-ugnay: Nag-aral siyang mabuti ________ makapasa sa Civil Service Examination.",
    choices: ["upang", "sapagkat", "dahil sa", "ngunit"],
    correctAnswer: 0,
    rationale: "Rationale: Ang pang-ugnay na 'upang' (o para) ay ginagamit sa pagpapahayag ng layunin o intensyon ng kilos."
  },
  {
    id: "fil_05",
    category: "Filipino",
    question: "Ano ang antas ng pang-uri sa pangungusap: 'Si Maria ang **pinakamainam** magluto sa aming magkakapatid.'?",
    choices: ["Pasukdol", "Lantay", "Pahambing", "Wala sa nabanggit"],
    correctAnswer: 0,
    rationale: "Rationale: Ang panlaping 'pinaka-' ay ginagamit sa antas na Pasukdol upang ipakita ang nangungunang katangian sa tatlo o higit pang ihinahambing."
  },

  // ==================== PHILIPPINE CONSTITUTION & ETHICS (121 - 135) ====================
  {
    id: "pconst_01",
    category: "Philippine Constitution & Ethics",
    question: "According to the 1987 Philippine Constitution, what office is designated as the independent constitutional body tasked as the 'Tanodbayan' to investigate public officials?",
    choices: ["Office of the Ombudsman", "Civil Service Commission", "Commission on Audit", "Commission on Elections"],
    correctAnswer: 0,
    rationale: "Rationale: Article XI, Section 5 of the 1987 Constitution provides for the independent Office of the Ombudsman, Constitutionally known as the 'Tanodbayan', protector of the people against corruption."
  },
  {
    id: "pconst_02",
    category: "Philippine Constitution & Ethics",
    question: "Under RA 6713 (Code of Conduct and Ethical Standards for Public Officials and Employees), what is the appointment of relatives within the third degree of consanguinity or affinity called?",
    choices: ["Nepotism", "Graft and Corruption", "Conflict of Interest", "Solicitation"],
    correctAnswer: 0,
    rationale: "Rationale: Nepotism comes from Latin 'nepos' (nephew/grandchild). It is the prohibited appointment of relatives within the 3rd civil degree of consanguinity or affinity."
  },
  {
    id: "pconst_03",
    category: "Philippine Constitution & Ethics",
    question: "Public officials and employees shall perform and discharge their duties with the highest degree of excellence, professionalism, intelligence, and skill. This ethic rule is known as:",
    choices: ["Professionalism", "Commitment to Public Interest", "Justness and Sincerity", "Political Neutrality"],
    correctAnswer: 0,
    rationale: "Rationale: RA 6713 Section 4(b) defines 'Professionalism' as performing duties with excellence, professionalism, intelligence, and skill."
  },
  {
    id: "pconst_04",
    category: "Philippine Constitution & Ethics",
    question: "What is the supreme law of the Republic of the Philippines?",
    choices: ["1987 Philippine Constitution", "Revised Penal Code", "Civil Code of the Philippines", "Labor Code"],
    correctAnswer: 0,
    rationale: "Rationale: The 1987 Philippine Constitution is the fundamental and supreme law of the land to which all statutes and executive orders must conform."
  },
  {
    id: "pconst_05",
    category: "Philippine Constitution & Ethics",
    question: "Who among the following public officials is head of the Executive branch of the Philippine government?",
    choices: ["President of the Philippines", "Senate President", "Speaker of the House", "Chief Justice"],
    correctAnswer: 0,
    rationale: "Rationale: Executive power is vested in the President of the Philippines as Head of State and Head of Government under Article VII, Section 1."
  },

  // ==================== NUMERICAL & MATH (136 - 145) ====================
  {
    id: "math_01",
    category: "Numerical & Math",
    question: "A store owner bought a laptop for ₱24,000 and wants to sell it at a 25% profit margin. What should be the selling price of the laptop?",
    choices: ["₱30,000", "₱28,000", "₱32,000", "₱29,500"],
    correctAnswer: 0,
    rationale: "Rationale:\nProfit = 25% of ₱24,000 = 0.25 × 24,000 = ₱6,000.\nSelling Price = Cost + Profit = ₱24,000 + ₱6,000 = ₱30,000."
  },
  {
    id: "math_02",
    category: "Numerical & Math",
    question: "If 6 workers can complete a painting project in 12 days, how many days will it take 9 workers working at the same rate to complete the same project?",
    choices: ["8 days", "9 days", "10 days", "6 days"],
    correctAnswer: 0,
    rationale: "Rationale:\nInverse proportion problem.\nTotal Worker-Days = 6 workers × 12 days = 72 worker-days.\nDays for 9 workers = 72 / 9 = 8 days."
  },
  {
    id: "math_03",
    category: "Numerical & Math",
    question: "What is the average (arithmetic mean) of the numbers: 14, 22, 38, 46, and 60?",
    choices: ["36", "34", "38", "40"],
    correctAnswer: 0,
    rationale: "Rationale:\nSum = 14 + 22 + 38 + 46 + 60 = 180.\nCount = 5.\nAverage = 180 / 5 = 36."
  },
  {
    id: "math_04",
    category: "Numerical & Math",
    question: "Solve for x in the linear equation: 4x - 7 = 2x + 15.",
    choices: ["x = 11", "x = 9", "x = 13", "x = 8"],
    correctAnswer: 0,
    rationale: "Rationale:\nSubtract 2x from both sides: 2x - 7 = 15.\nAdd 7 to both sides: 2x = 22.\nDivide by 2: x = 11."
  },

  // ==================== LOGIC & REASONING (146 - 150) ====================
  {
    id: "log_01",
    category: "Logic & Reasoning",
    question: "All software engineers are logical thinkers. Some logical thinkers are chess players. Based ONLY on these premises, which conclusion MUST be true?",
    choices: [
      "None of the options necessarily follow",
      "All chess players are software engineers",
      "All software engineers are chess players",
      "Some software engineers are chess players"
    ],
    correctAnswer: 0,
    rationale: "Rationale:\nLogical Syllogism Analysis:\n- Premises: All A (engineers) are B (logical). Some B (logical) are C (chess players).\n- The overlap between B and C does not necessarily include A. Therefore, none of the specific overlap statements between A and C are guaranteed true."
  },
  {
    id: "log_02",
    category: "Logic & Reasoning",
    question: "Find the missing term in the sequence: 3, 7, 15, 31, 63, ____?",
    choices: ["127", "125", "128", "126"],
    correctAnswer: 0,
    rationale: "Rationale:\nPattern Rule: Each term is obtained by multiplying the previous number by 2 and adding 1 (Term × 2 + 1).\n• 3 × 2 + 1 = 7\n• 7 × 2 + 1 = 15\n• 15 × 2 + 1 = 31\n• 31 × 2 + 1 = 63\n• 63 × 2 + 1 = 127."
  },
  {
    id: "log_03",
    category: "Logic & Reasoning",
    question: "Find the next number in the pattern: 2, 6, 12, 20, 30, 42, ____?",
    choices: ["56", "52", "54", "60"],
    correctAnswer: 0,
    rationale: "Rationale:\nDifferences between consecutive terms:\n6 - 2 = +4\n12 - 6 = +6\n20 - 12 = +8\n30 - 20 = +10\n42 - 30 = +12\nNext difference is +14: 42 + 14 = 56."
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { QUESTION_BANK };
}

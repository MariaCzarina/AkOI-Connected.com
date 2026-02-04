//Element
const splashScreen = document.getElementById("splashScreen");
const bokbok = document.getElementById("bokbokEgg");
const mainMenuScreen = document.getElementById("mainMenu");
const mainMenuContent = document.getElementById("content");
const burgerMenuButton = document.getElementById("burgerMenu");
const burgerContent = document.getElementById("burgerContent");
const aboutMenu = document.getElementById("aboutMenu");
const aboutContent = document.getElementById("aboutContent");
const aboutBack = document.getElementById("backAbout");
const settingsMenu = document.getElementById("settings");
const settingsContent = document.getElementById("settingsContent");
const soundControl = document.getElementById("soundParam");
const settingsBack = document.getElementById("backSettings");
const loadingBar = document.getElementById("loadingBar");
const loadingScreen = document.getElementById("loadingScreen");
const playButton = document.getElementById("playButton");
const scoreFlip = document.getElementById("scoreFlip");
const quitButton = document.getElementById("quitButton");
const dialogueContainer = document.getElementById("dialogueContainer");
const dialogueBox = document.getElementById("dialogueBox");
const dialogueNextButton = document.getElementById("dialogueNext");
const dialogueCharacterOne = document.getElementById("characterContainer");
const cutscenePanelOne = document.getElementById("cutscenePanelOne");
const cutscenePanelTwo = document.getElementById("cutscenePanelTwo");
const cutscenePanelThree = document.getElementById("cutscenePanelThree");
const cutscenePanelFour = document.getElementById("cutscenePanelFour");
const cutscenePanelFive = document.getElementById("cutscenePanelFive");
const cutscenePanelSix = document.getElementById("cutscenePanelSix");
const cutscenePanelSeven = document.getElementById("cutscenePanelSeven");
const cutscenePanelEight = document.getElementById("cutscenePanelEight");
const cutscenePanelNine = document.getElementById("cutscenePanelNine");
const cutscenePanelTen = document.getElementById("cutscenePanelTen");
const cardFlipScreen = document.getElementById("cardFlipScreen");
const characterContainer = document.getElementById("characterContainer");
const dialogueMouthOpen = document.getElementById("mouthOpen");
const dialogueMouthClose = document.getElementById("mouthClose");
const mapContainer = document.getElementById("map");
const choiceDialogue = document.getElementById("choiceDialogue");
const choiceCharacterContainer = document.getElementById(
  "choicecharacterContainer",
);
const choiceMouthClose = document.getElementById("choicemouthClose");
const choiceMouthOpen = document.getElementById("choicemouthOpen");
const choicesContainer = document.getElementById("choices");
const pauseButton = document.getElementById("pauseButton");
const pauseResumeButton = document.getElementById("pausebutton1");
const pauseMenuButton = document.getElementById("pausebutton2");
const pauseScreen = document.getElementById("pauseContent");
const timerBar = document.getElementById("timerBar");
const timerContainer = document.getElementById("timerContainer");
const voicetimerBar = document.getElementById("voicetimerBar");
const voicetimerContainer = document.getElementById("voicetimerContainer");
const voicePlaybackButton = document.getElementById("playbackButton");
const voiceChallengeScreen = document.getElementById("voiceChallengeScreen");
const voiceChoices = document.getElementById("voiceChoices");
const choiceContainer = document.getElementById("choiceContainer");
const glossaryButton = document.getElementById("glossary");
const glossaryContent = document.getElementById("glossaryContent");
const glossaryBack = document.getElementById("backGlossary");
const glossaryPrev = document.getElementById("glossaryPrev");
const glossaryNext = document.getElementById("glossaryNext");
const glossaryLabel = document.getElementById("glossaryLabel");
const notifcationContainer = document.getElementById("notification");
const notifLogo = document.getElementById("notifLogo");
const notifText = document.getElementById("notifText");
const howtoplayScreen = document.getElementById("howtoplayscreen");
const howtoplayButton = document.getElementById("howtoplaybutton");
const howtoplayContent = document.getElementById("directions");
const gameResultScreen = document.getElementById("gameResultScreen");
const gameResultScore = document.getElementById("gameResultScore");
const gameResultGlossaryAdded = document.getElementById(
  "gameResultGlossaryAdded",
);
const gameResultContinueButton = document.getElementById("gameresultbutton");
const gameResultContent = document.getElementById("gameResultContent");
const flipCardsGlobalParent = document.getElementById("flipCardsGlobalParent");
const glossaryItems = [
  {
    Alumdom: {
      tagalog: "Naalala; ang pagkakaroon ng isang bagay sa isip o memorya.",
      english: "Remember; the act of recalling or keeping something in mind.",
    },
    Ayam: {
      tagalog:
        "Aso; isang alagang hayop na karaniwang matatagpuan sa mga tahanan.",
      english:
        "Dog; a domesticated animal commonly kept as a pet or for guarding.",
    },
    Tamsi: {
      tagalog:
        "Ibon; isang nilalang na may pakpak na karaniwang lumilipad sa himpapawid.",
      english:
        "Bird; a flying animal with feathers, typically found in nature.",
    },
    Pahuway: {
      tagalog:
        "Pahinga; mag-relax, huminto sa trabaho, o magpahinga upang makabawi ng enerhiya.",
      english:
        "Rest; to relax, stop working, or take a break to regain energy.",
    },
    Tubi: {
      tagalog:
        "Tubig; isang malinaw na likido na mahalaga para sa buhay at pag-hydrate.",
      english: "Water; a clear liquid essential for life and hydration.",
    },
    Pagkaon: {
      tagalog: "Pagkain; mga bagay na kinakain upang magbigay ng nutrisyon.",
      english:
        "Food; substances that are eaten to provide nutritional support.",
    },
    Balay: {
      tagalog: "Bahay; isang istruktura kung saan nakatira ang mga tao.",
      english: "House; a structure where people live.",
    },
    Baskog: {
      tagalog: "Malakas; matatag o may lakas na pisikal.",
      english: "Strong; having physical strength or robustness.",
    },
    Adlaw: {
      tagalog: "Araw; ang bituin na nagbibigay ng liwanag sa araw.",
      english: "Sun / Day; the star that provides light during the day.",
    },
    "Gab-i": {
      tagalog:
        "Gabi; ang panahon ng kadiliman sa pagitan ng paglubog at pagsikat ng araw.",
      english: "Night; the period of darkness between sunset and sunrise.",
    },
    Imnon: {
      tagalog: "Inumin; uminom ng mga likido.",
      english: "Drink; to consume liquids.",
    },
    Namit: {
      tagalog: "Masarap; masarap na lasa; masarap.",
      english: "Delicious; having a pleasant taste; tasty.",
    },
    Padayon: {
      tagalog: "Magpatuloy; magpatuloy, upang umusad nang pasulong.",
      english: "Continue; keep going, to move forward.",
    },
    Dayo: {
      tagalog: "Bisita; bagong dating, o isang tao mula sa ibang lugar.",
      english: "Visitor; newcomer, or someone from another place.",
    },
  },
  {
    Kalipay: {
      tagalog:
        "Saya; isang estado ng kaligayahan, kagalakan, o emosyonal na kasiyahan.",
      english: "Fun; a state of happiness, joy, or emotional delight.",
    },
    Uga: {
      tagalog: "Tuyo; isang bagay na tuyo o walang halumigmig.",
      english: "Dryness; describes something dry or free from moisture.",
    },
    Ibuyad: {
      tagalog:
        "Bilad; Isang paraan ng pagpapatuyo; ang paglalagay ng isang bagay sa ilalim ng araw upang matuyo ito nang natural.",
      english: "Hang; to place something under the sun to dry it naturally.",
    },
    Maligos: {
      tagalog:
        "Maligo; Magbanyo; ang pagligo o paglilinis ng sarili sa pamamagitan ng pagligo.",
      english: "To take a bath; to wash or clean oneself by taking a bath.",
    },
    Sudlay: {
      tagalog:
        "Suklay; isang kasangkapang pampaganda na ginagamit upang suklayin o ayusin ang buhok.",
      english: "Comb; a grooming tool used to comb or untangle hair.",
    },
    Mahigko: {
      tagalog:
        "Madumi; marumi; ginagamit upang ilarawan ang isang bagay na hindi malinis, magulo, o marumi.",
      english: "Filthy; used to describe something unclean, messy, or soiled.",
    },
    Paglaum: {
      tagalog:
        "Pag-asa; isang pakiramdam o pag-asa para sa isang bagay na mabuti.",
      english:
        "Hopefulness; a feeling or sense of hope or expectation for something good.",
    },
    Palangga: {
      tagalog:
        "Mahal; isang termino ng pagmamahal na tumutukoy sa isang tao na labis na minamahal o pinahahalagahan.",
      english:
        "Beloved; a term of endearment referring to someone who is deeply loved or cherished.",
    },
    Namon: {
      tagalog:
        "Namin; tayo; isang paraan ng pagtukoy sa sarili kasama ang ibang tao.",
      english: "Us; a way to refer to oneself together with another person(s).",
    },
    Diin: {
      tagalog:
        "Saan; isang karaniwang paraan upang tanungin ang isang tao kung saan sila nagmula.",
      english: "A common way to ask someone where they are from.",
    },
    Sayod: {
      tagalog:
        "Alam; pag-alam; nagpapahiwatig ng kaalaman o pagkaalam tungkol sa isang bagay.",
      english: "Knowing; showing or suggesting secret or insider knowledge.",
    },
    Bulig: {
      tagalog:
        "Tulong; magpadali para sa isang tao sa pamamagitan ng pag-aalok ng mga serbisyo o mapagkukunan.",
      english:
        "Help; make it easier for someone by offering services or resources.",
    },
  },
  {
    "Pilang tuig-ey ka?":
      "How old are you?; A question used to ask someone's age. This phrase is commonly used when getting to know someone.",
    "Hiin ka naka-istar it kato?":
      "Where do you live?; A question that asks where a person used to live in the past. It's used to learn about someone's previous residence or background",
    "Sa uno ka kag abot?":
      "When did you arrive?; A question asking when someone arrived or came. It's often used when checking on someone's arrivial on time or when they recently showed up",
    "Nasadyahan ba kamo sa inrong gala?":
      "Did you enjoy your trip?; A question asking is someone enjoyed their outing or trip. Used to ask if the group had fun during their activity or adventure.",
    "Kumusta ra kag inro byahe ngasing?":
      "How was the trip so far; A question asking how someone's trip or travel experience went. It's used to check if the journey was smooth, enjoyable, or tiring.",
    "Riin kag imo paboritong lugar nak ato napasyaran?":
      "Where was your favorite place you'd travelled to?; A question asking which place was someone's favorite among all the spots visited. It's used to know the part of the trip they enjoyed most.",
    "Kung mapili kat usang lugar nak imo ibalikan, ano kato":
      "If you wanted to pick a place you wanted to go back to, which is it?; A reflective question asking which place a person would choose to revisit if given the chance. It encourages sharing preferences or memorable experiences during the trip.",
    "Hanra ey baga kamo sa ato panghuling adventure?":
      "Are you ready for our last adventure?; A question asking if the group is ready for the final adventure or activity. Often used before starting the last part of an outing, challenge, or planned event.",
    "Kabug-at": "Heavy; describing something with substantial weight.",
    Niwang: {
      tagalog: "Payat; taong may kaunting timbang ng katawan.",
      english: "Skinny; someone with little body mass.",
    },
    Ngasing: {
      tagalog:
        "Ngayon; ngayon / araw na ito; na nagpapahiwatig ng kasalukuyang panahon.",
      english: "Now / today; indicating the present time.",
    },
    Karuyom: {
      tagalog:
        "Madilim; maitim / dilim; naglalarawan ng isang lugar na may kaunting liwanag.",
      english: "Dark / dim; describing an area with little light.",
    },
    Insulip: {
      tagalog:
        "Bukas; kinabukasan; tumutukoy sa araw pagkatapos ng araw na ito.",
      english: "Tomorrow; referring to the day after today.",
    },
    Hapros: {
      tagalog: "Masakit; pananakit ng katawan o paghihirap.",
      english: "Pain; physical discomfort or suffering.",
    },
  },
];
const cards = [
  document.getElementById("flipCard1"),
  document.getElementById("flipCard2"),
  document.getElementById("flipCard3"),
  document.getElementById("flipCard4"),
  document.getElementById("flipCard5"),
  document.getElementById("flipCard6"),
  document.getElementById("flipCard7"),
  document.getElementById("flipCard8"),
  document.getElementById("flipCard9"),
  document.getElementById("flipCard10"),
  document.getElementById("flipCard11"),
  document.getElementById("flipCard12"),
];
const choicesElements = [
  document.getElementById("choice1"),
  document.getElementById("choice2"),
  document.getElementById("choice3"),
];

const voiceChoiceElements = [
  document.getElementById("voiceChoicebutton1"),
  document.getElementById("voiceChoicebutton2"),
  document.getElementById("voiceChoicebutton3"),
];

const voicePlayBackFrames = [
  document.getElementById("playBackframe1"),
  document.getElementById("playBackframe2"),
  document.getElementById("playBackframe3"),
];

const runningFrames = [
  document.getElementById("frame1"),
  document.getElementById("frame2"),
  document.getElementById("frame3"),
];
const props = [
  document.getElementById("letterClose"),
  document.getElementById("letterOpen"),
  document.getElementById("phoneRinging"),
  document.getElementById("phoneAnswered"),
];

const pins = [
  document.getElementById("location1"),
  document.getElementById("location2"),
  document.getElementById("location3"),
  document.getElementById("location4"),
  document.getElementById("location5"),
  document.getElementById("location6"),
  document.getElementById("location7"),
];
const glossaryPages = [
  document.getElementById("dialect1"),
  document.getElementById("dialect2"),
  document.getElementById("dialect3"),
];
//Assets
const assets = {
  audios: [
    "assets/audios/audioChallenge/onhan/imnon.mp3",
    "assets/audios/audioChallenge/onhan/kaon.mp3",
    "assets/audios/audioChallenge/onhan/namit.mp3",
    "assets/audios/audioChallenge/onhan/pagkaon.mp3",
    "assets/audios/audioChallenge/onhan/tubi.mp3",
    "assets/audios/bgms/alcantara.mp3",
    "assets/audios/bgms/calatrava.mp3",
    "assets/audios/bgms/cardGame.mp3",
    "assets/audios/bgms/ferrol.mp3",
    "assets/audios/bgms/looc.mp3",
    "assets/audios/bgms/odiongan.mp3",
    "assets/audios/bgms/sanAgustin.mp3",
    "assets/audios/bgms/sanAndres.mp3",
    "assets/audios/bokbok.mp3",
    "assets/audios/correct.mp3",
    "assets/audios/house.mp3",
    "assets/audios/ocean.mp3",
    "assets/audios/openMail.mp3",
    "assets/audios/phoneRing.mp3",
    "assets/audios/toast.mp3",
  ],
  backgrounds: [
    "assets/backgrounds/abihouse.png",
    "assets/backgrounds/abihouseInside.png",
    "assets/backgrounds/alcantara.png",
    "assets/backgrounds/belAtPoint.png",
    "assets/backgrounds/bluehole.png",
    "assets/backgrounds/bonbon.png",
    "assets/backgrounds/calatrava.png",
    "assets/backgrounds/ferrol.png",
    "assets/backgrounds/longbeach.png",
    "assets/backgrounds/looc.png",
    "assets/backgrounds/oneCafe.png",
    "assets/backgrounds/odiongan.png",
    "assets/backgrounds/sailing.png",
    "assets/backgrounds/sanAgustin.png",
    "assets/backgrounds/sanAndres.png",
    "assets/backgrounds/trangkalan.png",
    "assets/backgrounds/vrunos.png",
  ],
  characterSprites: [
    "assets/characters/abigail/mouthClose.png",
    "assets/characters/abigail/mouthOpen.png",
    "assets/characters/cafe_staff/mouthClose.png",
    "assets/characters/cafe_staff/mouthOpen.png",
    "assets/characters/casey/mouthClose.png",
    "assets/characters/casey/mouthOpen.png",
    "assets/characters/cmon_kite/mouthClose.png",
    "assets/characters/cmon_kite/mouthOpen.png",
    "assets/characters/confident_kite/mouthClose.png",
    "assets/characters/confident_kite/mouthOpen.png",
    "assets/characters/crying_abigail/mouthClose.png",
    "assets/characters/crying_abigail/mouthOpen.png",
    "assets/characters/determined_kite/mouthClose.png",
    "assets/characters/determined_kite/mouthOpen.png",
    "assets/characters/elmer/mouthClose.png",
    "assets/characters/elmer/mouthOpen.png",
    "assets/characters/grace/mouthClose.png",
    "assets/characters/grace/mouthOpen.png",
    "assets/characters/kid/mouthClose.png",
    "assets/characters/kid/mouthOpen.png",
    "assets/characters/kite/mouthClose.png",
    "assets/characters/kite/mouthOpen.png",
    "assets/characters/laughing_kite/mouthClose.png",
    "assets/characters/laughing_kite/mouthOpen.png",
    "assets/characters/localwoman/mouthClose.png",
    "assets/characters/localwoman/mouthOpen.png",
    "assets/characters/lolaInda/mouthClose.png",
    "assets/characters/lolaInda/mouthOpen.png",
    "assets/characters/luh_abigail/mouthClose.png",
    "assets/characters/luh_abigail/mouthOpen.png",
    "assets/characters/melvin/mouthClose.png",
    "assets/characters/melvin/mouthOpen.png",
    "assets/characters/placeholder/mouthClose.png", //To remove
    "assets/characters/placeholder/mouthOpen.png", //To remove
    "assets/characters/smiling_abigail/mouthClose.png",
    "assets/characters/smiling_abigail/mouthOpen.png",
    "assets/characters/smug_abigail/mouthClose.png",
    "assets/characters/smug_abigail/mouthOpen.png",
    "assets/characters/unimpressed_abigail/mouthClose.png",
    "assets/characters/unimpressed_abigail/mouthOpen.png",
    "assets/characters/worried_abigail/mouthClose.png",
    "assets/characters/worried_abigail/mouthOpen.png",
    "assets/characters/yumieh/mouthClose.png",
    "assets/characters/yumieh/mouthOpen.png",
  ],
  screenElements: [
    "assets/elements/howtoplay/ini_memory_match.png",
    "assets/elements/howtoplay/ini_phrase_connection.png",
    "assets/elements/howtoplay/ini_voice_connection.png",
    "assets/elements/howtoplay/onhan_memory_match.png",
    "assets/elements/howtoplay/onhan_phrase_connection.png",
    "assets/elements/howtoplay/onhan_voice_connection.png",
    "assets/elements/runningAnim/abigail/1.png",
    "assets/elements/runningAnim/abigail/2.png",
    "assets/elements/runningAnim/abigail/3.png",
    "assets/elements/runningAnim/kite/1.png",
    "assets/elements/runningAnim/kite/2.png",
    "assets/elements/runningAnim/kite/3.png",
    "assets/elements/back_button.png",
    "assets/elements/boat.png",
    "assets/elements/borderbox.png",
    "assets/elements/card_back.png",
    "assets/elements/card_front.png",
    "assets/elements/envelope.png",
    "assets/elements/gameComplete.png",
    "assets/elements/glossary.png",
    "assets/elements/icon.png",
    "assets/elements/map.png",
    "assets/elements/next_button.png",
    "assets/elements/opened_envelope.png",
    "assets/elements/Pause_Button.png",
    "assets/elements/phoneAnswered.png",
    "assets/elements/phoneRinging.png",
    "assets/elements/pin.png",
    "assets/elements/play_button.png",
    "assets/elements/volplay.png",
    "assets/elements/vol1.png",
    "assets/elements/vol2.png",
    "assets/elements/vol3.png",
    "assets/elements/xButton.png",
  ],
};
//Character Expressions
const abigail = {
  def: "abigail",
  crying: "crying_abigail",
  luh: "luh_abigail",
  smiling: "smiling_abigail",
  smug: "smug_abigail",
  unimpressed: "unimpressed_abigail",
  worried: "worried_abigail",
};
const kite = {
  def: "kite",
  cmon: "cmon_kite",
  confident: "confident_kite",
  determined: "determined_kite",
  laughing: "laughing_kite",
};
//Debug
const debugScene = {
  ferrol: () => {
    playCutsceneFerrol();
    progressStatus = 0;
  },
  looc: () => {
    playCutsceneLooc();
    progressStatus = 2;
  },
  alcantara: () => {
    playCutsceneAlcantara();
    progressStatus = 3;
  },
  sanAgustin: () => {
    playCutsceneSanAgustin();
    progressStatus = 4;
  },
  calatrava: () => {
    playCutsceneCalatrava();
    progressStatus = 7;
  },
  sanAndres: () => {
    playCutsceneSanAndres();
    progressStatus = 8;
  },
  odiongan: () => {
    playCutSceneOdiongan();
    progressStatus = 9;
  },
};
//Cache
const imageCache = {};
const audioCache = {};

// Web Audio context (shared)
const audioCtx = new (window.AudioContext || window.AudioContext)();
const audioBuffers = {};
const activeSounds = {};

//Element State
let burgerPanel = true,
  aboutViewHidden = true,
  settingsViewHidden = true,
  glossaryViewHidden = true,
  isPaused = false,
  glossaryPage = 0,
  isAudioPlaying = false;

//Persistent Data
let isFinishBackStory = false;

//Event Listeners
let selectedDialect = 0;
const words = {
  onhanWords: ["Pahuway", "Tubi", "Pagkaon", "Balay", "Baskog", "Adlaw"],
  iniWords: ["Kalipay", "Uga", "Ibuyad", "Maligos", "Sudlay", "Mahigko"],
  asiWords: ["Kabug-At", "Niwang", "Ngasing", "Karuyom", "Insulip", "Hapros"],
};
const translations = {
  onhanTranslation: ["Pahinga", "Tubig", "Pagkain", "Bahay", "Malakas", "Araw"],
  iniTransalation: ["Masaya", "Tuyo", "Bilad", "Maligo", "Suklay", "Madumi"],
  asiTransalation: [
    "Mabigat",
    "Payat",
    "Ngayon",
    "Madilim",
    "Bukas",
    "Masakit",
  ],
};
const dialects = [words.onhanWords, words.iniWords, words.asiWords];
const translated = [
  translations.onhanTranslation,
  translations.iniTransalation,
  translations.asiTransalation,
];
cards.forEach((card) => {
  card.addEventListener("click", () => {
    cardwordCheck(card, dialects[selectedDialect], translated[selectedDialect]);
  });
});
pauseButton.addEventListener("click", () => {
  pauseGame();
});

bokbok.addEventListener("click", () => {
  playAudio("bokbok", false, false);
});
pauseResumeButton.addEventListener("click", () => {
  resumeGame();
});
pauseMenuButton.addEventListener("click", () => {
  mainMenuScreen.style.display = "flex";
  pauseScreen.style.display = "none";
});
burgerMenuButton.addEventListener("click", () => {
  if (burgerPanel == true) {
    burgerContent.style.marginLeft = "0px";
    burgerMenuButton.style.color = "#EECC88";
    burgerPanel = !burgerPanel;
  } else {
    burgerContent.style.marginLeft = "-210px";
    burgerMenuButton.style.color = "#983611";
    burgerPanel = !burgerPanel;
  }
});
glossaryPrev.addEventListener("click", () => {
  glossaryPage--;
  if (glossaryPage == -1) glossaryPage = 2;
  glossaryPages.forEach((page) => {
    page.style.display = "none";
  });
  glossaryPages[glossaryPage].style.display = "flex";
  switch (glossaryPage) {
    case 0: {
      glossaryLabel.innerText = "Onhan Glossary";
      break;
    }
    case 1: {
      glossaryLabel.innerText = "Ini Glossary";
      break;
    }
    case 2: {
      glossaryLabel.innerText = "Asi Glossary";
      break;
    }
  }
});
glossaryNext.addEventListener("click", () => {
  glossaryPage++;
  if (glossaryPage == 3) glossaryPage = 0;
  glossaryPages.forEach((page) => {
    page.style.display = "none";
  });
  glossaryPages[glossaryPage].style.display = "flex";
  switch (glossaryPage) {
    case 0: {
      glossaryLabel.innerText = "Onhan Glossary";
      break;
    }
    case 1: {
      glossaryLabel.innerText = "Ini Glossary";
      break;
    }
    case 2: {
      glossaryLabel.innerText = "Asi Glossary";
      break;
    }
  }
});

document.addEventListener("mousedown", (event) => {
  if (
    !burgerContent.contains(event.target) &&
    event.target !== burgerMenuButton
  ) {
    if (!burgerPanel) {
      burgerContent.style.marginLeft = "-210px";
      burgerMenuButton.style.color = "#983611";
      burgerPanel = true;
    }
  }
});
let isHolding = false;
// Desktop
dialogueBox.addEventListener("mousedown", () => {
  isHolding = true;
});
dialogueBox.addEventListener("mouseup", () => {
  isHolding = false;
});

// Mobile
dialogueBox.addEventListener("touchstart", () => {
  isHolding = true;
});
dialogueBox.addEventListener("touchend", () => {
  isHolding = false;
});

aboutMenu.addEventListener("click", () => {
  if (aboutViewHidden == true) {
    aboutContent.style.display = "flex";
    aboutViewHidden = false;
    burgerContent.style.marginLeft = "-210px";
    burgerMenuButton.style.color = "#983611";
    burgerPanel = !burgerPanel;
  }
});
aboutBack.addEventListener("click", () => {
  if (aboutViewHidden == false) {
    aboutContent.style.display = "none";
    aboutViewHidden = true;
  }
});
settingsMenu.addEventListener("click", () => {
  if (settingsViewHidden == true) {
    settingsContent.style.display = "flex";
    settingsViewHidden = false;
    burgerContent.style.marginLeft = "-210px";
    burgerMenuButton.style.color = "#983611";
    burgerPanel = !burgerPanel;
  }
});
settingsBack.addEventListener("click", () => {
  if (settingsViewHidden == false) {
    settingsContent.style.display = "none";
    settingsViewHidden = true;
  }
});
glossaryButton.addEventListener("click", () => {
  if (glossaryViewHidden == true) {
    glossaryContent.style.display = "flex";
    glossaryViewHidden = false;
    burgerContent.style.marginLeft = "-210px";
    burgerMenuButton.style.color = "#983611";
    burgerPanel = !burgerPanel;
  }
});
glossaryBack.addEventListener("click", () => {
  if (glossaryViewHidden == false) {
    glossaryContent.style.display = "none";
    glossaryViewHidden = true;
  }
});

howtoplayButton.addEventListener("click", () => {
  resumeGame();
  howtoplayScreen.style.display = "none";
});

playButton.onclick = async () => {
  if (isCreditsShown == true) {
    showMap(8);
    pauseButton.style.display = "flex";
    mainMenuScreen.style.display = "none";
    return;
  } else if (isPaused) {
    playButton.innerText = "PLAY";
    resumeGame();
    return;
  } else {
    mainMenuScreen.style.display = "none";
    await loading(() => {
      playCutsceneOne();
      pauseButton.style.display = "flex";
    });
  }
};

quitButton.addEventListener("click", () => {
  // Confirm exit
  const confirmExit = confirm("Are you sure you want to quit?");
  if (confirmExit) {
    // Option 1: Close the tab (only works if opened via JS)
    window.close();
    alert("Thanks for playing! Please close the tab manually.");
  }
});

pins[0].onclick = () => {
  playCutsceneFerrol();
  mapContainer.style.display = "none";
};
pins[1].onclick = () => {
  playCutsceneLooc();
  mapContainer.style.display = "none";
};
pins[2].onclick = () => {
  playCutsceneAlcantara();
  mapContainer.style.display = "none";
};
pins[3].onclick = () => {
  playCutsceneSanAgustin();
  mapContainer.style.display = "none";
};
pins[4].onclick = () => {
  playCutsceneCalatrava();
  mapContainer.style.display = "none";
};
pins[5].onclick = () => {
  playCutsceneSanAndres();
  mapContainer.style.display = "none";
};
pins[6].onclick = () => {
  playCutSceneOdiongan();
  mapContainer.style.display = "none";
};

// Add subtle "Long Press" text to all cutscenes
const cutscenePanels = [
  cutscenePanelOne,
  cutscenePanelTwo,
  cutscenePanelThree,
  cutscenePanelFour,
  cutscenePanelFive,
  cutscenePanelSix,
  cutscenePanelSeven,
  cutscenePanelEight,
  cutscenePanelNine,
  cutscenePanelTen,
];

cutscenePanels.forEach((panel) => {
  if (panel) {
    const hint = document.createElement("div");
    hint.innerText = "Long Press to Skip";
    hint.classList.add("subtleLongPress");
    panel.appendChild(hint);
  }
});

//Functions
function pauseGame() {
  isPaused = true;
  pauseScreen.style.display = "flex";
  pauseButton.style.display = "none";
  playButton.innerText = "RESUME";

  Object.entries(activeSounds).forEach(([name, sounds]) => {
    sounds.forEach((soundObj) => {
      const { source, buffer, startedAt, pausedAt } = soundObj;
      if (pausedAt === null) {
        const elapsed = audioCtx.currentTime - startedAt;
        soundObj.pausedAt = elapsed % buffer.duration;
        // Prevent stop() from triggering removal
        const oldOnEnded = source.onended;
        source.onended = null;

        try {
          source.stop();
        } catch {}

        // Restore handler so normal endings still work
        source.onended = oldOnEnded;
      }
    });
  });

  document.querySelectorAll(".pausable").forEach((el) => {
    el.style.animationPlayState = "paused";
  });
  pauseScreen.style.animationPlayState = "running";
}

function resumeGame() {
  pauseButton.style.display = "flex";
  mainMenuScreen.style.display = "none";
  isPaused = false;
  pauseScreen.style.display = "none";

  Object.entries(activeSounds).forEach(([name, sounds]) => {
    activeSounds[name] = sounds.filter((soundObj) => {
      // Resume ANY sound that was paused (looping or non-looping)
      if (soundObj.pausedAt !== null) {
        const { buffer, pausedAt, loop, gainNode } = soundObj;

        const newSource = audioCtx.createBufferSource();
        newSource.buffer = buffer;
        newSource.loop = loop;

        const newGain = audioCtx.createGain();
        newGain.gain.value = gainNode.gain.value;

        newSource.connect(newGain).connect(audioCtx.destination);
        newSource.start(0, pausedAt);

        // Update references
        soundObj.source = newSource;
        soundObj.gainNode = newGain;
        soundObj.startedAt = audioCtx.currentTime - pausedAt;
        soundObj.pausedAt = null;

        return true;
      }

      // Drop finished one-shot sounds
      return soundObj.loop;
    });
  });

  document.querySelectorAll("*").forEach((el) => {
    el.style.animationPlayState = "running";
  });
}
function loading(callback = () => {}, character = "abigail") {
  return new Promise((resolve) => {
    loadingScreen.style.display = "flex";
    loadingBar.style.width = "0%";
    loadingScreen.style.opacity = "1";

    // Running animation (keep your existing character animation)
    runningFrames.forEach((frame, index) => {
      frame.style.backgroundImage = `url(${(imageCache[`assets/elements/runningAnim/${character}/${index + 1}.png`] || { src: `./assets/elements/runningAnim/${character}/${index + 1}.png` }).src})`;
    });

    let frame = 0,
      isForward = true;
    const abiRunning = setInterval(() => {
      runningFrames.forEach((sprite) => (sprite.style.opacity = "0"));
      runningFrames[frame].style.opacity = "1";
      frame = isForward ? frame + 1 : frame - 1;
      if (frame >= runningFrames.length - 1) isForward = false;
      if (frame <= 0) isForward = true;
    }, 250);

    // NOTE: Use the same allAssets list as before (ensure variable names match)
    const allAssets = [
      ...assets.audios,
      ...assets.backgrounds,
      ...assets.characterSprites,
      ...assets.screenElements,
    ];

    let loadedCount = 0;
    const totalAssets = allAssets.length;

    function updateProgress() {
      loadedCount++;
      const progress = Math.round((loadedCount / totalAssets) * 100);
      loadingBar.style.width = `${progress}%`;

      if (loadedCount >= totalAssets) {
        clearInterval(abiRunning);
        setTimeout(() => {
          loadingScreen.style.opacity = "0";
          try {
            callback();
          } catch (e) {
            console.error("loading callback error", e);
          }
          // hide after fade out
          setTimeout(() => {
            loadingScreen.style.display = "none";
            resolve(); // <- Promise resolves here
          }, 300);
        }, 500);
      }
    }

    // preload all assets
    allAssets.forEach((src) => {
      if (src.endsWith(".mp3")) {
        fetch(src)
          .then((res) => res.arrayBuffer())
          .then((arrayBuffer) => audioCtx.decodeAudioData(arrayBuffer))
          .then((decoded) => {
            audioBuffers[src] = decoded; // store decoded buffer
            updateProgress();
          })
          .catch((err) => {
            console.error("Error loading audio", src, err);
            updateProgress();
          });
      } else {
        const img = new Image();
        img.src = src;
        img.onload = () => {
          imageCache[src] = img;
          updateProgress();
        };
        img.onerror = () => {
          updateProgress();
        };
      }
    });

    // Edge-case: if there are no assets, finish immediately
    if (totalAssets === 0) {
      clearInterval(abiRunning);
      loadingScreen.style.opacity = "0";
      try {
        callback();
      } catch (e) {}
      loadingScreen.style.display = "none";
      resolve();
    }
  });
}

(function () {
  assets[3].forEach((src) => {
    const img = new Image();
    img.src = src;
    img.onload = () => {
      imageCache[src] = img;
    };
  });
});
function dialogueStart(
  {
    text = "",
    container,
    durationInMs = 50,
    wordLimit = 35,
    characterFileName = "transparent",
  } = {},
  callback = () => {},
) {
  dialogueBox.style.display = "flex";

  if (characterFileName !== "transparent") {
    dialogueCharacterOne.style.display = "flex";
    const basePath = `assets/characters/${characterFileName}/`;
    dialogueMouthClose.style.backgroundImage = `url(${basePath}mouthClose.png)`;
    dialogueMouthOpen.style.backgroundImage = `url(${basePath}mouthOpen.png)`;
  } else {
    dialogueCharacterOne.style.display = "none";
  }

  const words = text.split(" ");
  const chunks = [];
  for (let i = 0; i < words.length; i += wordLimit) {
    chunks.push(words.slice(i, i + wordLimit).join(" "));
  }

  let chunkIndex = 0;

  function typeChunk() {
    let i = 0;
    let currentText = chunks[chunkIndex];
    if (chunkIndex > 0) currentText = "..." + currentText;
    if (chunkIndex < chunks.length - 1) currentText += "...";

    container.innerHTML = "";

    const type = setInterval(() => {
      if (isPaused) return;

      const char = currentText.charAt(i);

      if (isHolding) {
        container.innerHTML = currentText;
        forceMouthClose();
        clearInterval(type);
        nextChunk();
        return;
      }

      if (/[aeiouAEIOUáàâäãéèêëíìîïóòôöõúùûü]/.test(char)) {
        dialogueMouthOpen.style.opacity = "1";
        dialogueMouthClose.style.opacity = "0";
      } else {
        dialogueMouthOpen.style.opacity = "0";
        dialogueMouthClose.style.opacity = "1";
      }

      container.innerHTML += char;
      i++;
      if (i >= currentText.length) {
        clearInterval(type);
        forceMouthClose();
        nextChunk();
      }
    }, durationInMs);
  }
  function nextChunk() {
    chunkIndex++;
    if (chunkIndex < chunks.length) {
      setTimeout(typeChunk, 1200);
    } else {
      dialogueNextButton.style.display = "flex";
      callback();
    }
  }

  function forceMouthClose() {
    dialogueMouthOpen.style.opacity = "0";
    dialogueMouthClose.style.opacity = "1";
  }
  typeChunk();
}

function playDialogueSequence(
  dialogues,
  containerElement,
  characterFileName = "transparent",
  isflipped = false,
  duration = 50,
  limit = 35,
) {
  dialogueCharacterOne.style.animation = "none";
  characterContainer.classList.remove("flipped");
  if (isflipped) characterContainer.classList.add("flipped");

  void dialogueCharacterOne.offsetWidth;
  dialogueCharacterOne.style.animation =
    "pop-in ease 0.2s 1 forwards, character-idle ease 2s infinite";

  return new Promise((resolve) => {
    let index = 0;

    function run() {
      dialogueStart(
        {
          text: dialogues[index],
          container: containerElement,
          durationInMs: duration,
          wordLimit: limit,
          characterFileName,
        },
        () => {
          nextTrigger(() => {
            index++;
            if (index < dialogues.length) run();
            else {
              dialogueBox.style.display = "none";
              resolve();
            }
          });
        },
      );
    }

    run();
  });
}

function nextTrigger(callback) {
  function handler() {
    dialogueNextButton.style.display = "none";
    dialogueNextButton.removeEventListener("click", handler);
    callback();
  }
  dialogueNextButton.addEventListener("click", handler);
}
function choiceDialogueStart(
  {
    text = "",
    durationInMs = 50,
    wordLimit = 35,
    characterFileName = "transparent",
  } = {},
  callback = () => {},
) {
  if (characterFileName !== "transparent") {
    choiceCharacterContainer.style.display = "flex";
    const basePath = `assets/characters/${characterFileName}/`;
    choiceMouthClose.style.backgroundImage = `url(${basePath}mouthClose.png)`;
    choiceMouthOpen.style.backgroundImage = `url(${basePath}mouthOpen.png)`;
  } else {
    choiceCharacterContainer.style.display = "none";
  }

  const words = text.split(" ");
  const chunks = [];
  for (let i = 0; i < words.length; i += wordLimit) {
    chunks.push(words.slice(i, i + wordLimit).join(" "));
  }

  let chunkIndex = 0;

  function typeChunk() {
    let i = 0;
    let currentText = chunks[chunkIndex];
    if (chunkIndex > 0) currentText = "..." + currentText;
    if (chunkIndex < chunks.length - 1) currentText += "...";

    choiceDialogue.innerHTML = "";

    const type = setInterval(() => {
      if (isPaused) return;

      const char = currentText.charAt(i);

      // Vowel-based mouth animation
      if (/[aeiouAEIOUáàâäãéèêëíìîïóòôöõúùûü]/.test(char)) {
        choiceMouthOpen.style.opacity = "1";
        choiceMouthClose.style.opacity = "0";
      } else {
        choiceMouthOpen.style.opacity = "0";
        choiceMouthClose.style.opacity = "1";
      }

      choiceDialogue.innerHTML += char;
      i++;

      if (i >= currentText.length) {
        clearInterval(type);
        forceMouthClose();
        chunkIndex++;
        if (chunkIndex < chunks.length) {
          setTimeout(typeChunk, 1200);
        } else {
          callback();
        }
      }
    }, durationInMs);
  }

  function forceMouthClose() {
    choiceMouthOpen.style.opacity = "0";
    choiceMouthClose.style.opacity = "1";
  }

  typeChunk();
}

function playChoiceDialogueSequence(
  dialogues,
  characterFileName = "transparent",
  choices = ["Choice 1", "Choice 2", "Choice 3"],
  isFlipped = false,
  duration = 60,
  limit = 35,
) {
  choicesContainer.style.display = "flex";
  choiceCharacterContainer.style.animation = "none";
  choiceCharacterContainer.classList.remove("flipped");
  if (isFlipped) choiceCharacterContainer.classList.add("flipped");
  void choiceCharacterContainer.offsetWidth;
  choiceCharacterContainer.style.animation =
    "pop-in ease 0.2s 1 forwards,character-idle ease 2s infinite";
  return new Promise((resolve) => {
    let scoreReturn = 0;

    choicesContainer.style.display = "flex";
    choiceCharacterContainer.style.animation = "none";
    choiceCharacterContainer.classList.remove("flipped");
    if (isFlipped) choiceCharacterContainer.classList.add("flipped");
    void choiceCharacterContainer.offsetWidth;
    choiceCharacterContainer.style.animation =
      "pop-in ease 0.2s 1 forwards,character-idle ease 2s infinite";

    let index = 0;

    function runDialogue() {
      choiceDialogueStart(
        {
          text: dialogues[index],
          characterFileName,
          durationInMs: duration,
          wordLimit: limit,
        },
        () => {
          index++;

          if (index < dialogues.length) {
            runDialogue();
            return;
          }

          // prepare choices
          choicesElements.forEach((choice, i) => {
            choice.style.display = "flex";
            choice.innerHTML = choices[i] ?? "";
          });

          // hookup click handlers
          choicesElements.forEach((btn, idx) => {
            btn.onclick = () => {
              if (idx != 0) {
                btn.classList.add("wrong");
                btn.onclick = () => {};
              } else {
                btn.onclick = () => {};
                btn.classList.add("right");
                playAudio("correct", false, false);
              }
              scoreReturn += 100 * (time / 260);
              setTimeout(() => {
                btn.classList.remove("wrong");
                btn.classList.remove("right");
                clearInterval(timer);
                cleanupChoices();
                resolve({ selection: idx + 1, score: Math.floor(scoreReturn) }); // <= RETURN BOTH HERE
              }, 500);
            };
          });

          // shuffle choices visually
          for (let i = choicesElements.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [choicesElements[i], choicesElements[j]] = [
              choicesElements[j],
              choicesElements[i],
            ];
          }
          choicesElements.forEach((choice) =>
            choiceContainer.appendChild(choice),
          );

          // start timer
          let time = 260;
          timerContainer.style.display = "flex";
          timerBar.style.background = "lime";

          const timer = setInterval(() => {
            if (isPaused) return;

            if (time === 0) {
              clearInterval(timer);
              cleanupChoices();
              scoreReturn += 100 * (time / 260);
              resolve({ selection: 4, score: Math.floor(scoreReturn) }); // <= RETURN BOTH HERE
            }

            if ((time / 250) * 100 === 10) timerBar.style.background = "red";

            timerBar.style.width = `${(time / 250) * 100}%`;
            time--;
          }, 100);

          function cleanupChoices() {
            choicesElements.forEach(
              (choice) => (choice.style.display = "none"),
            );
            timerContainer.style.display = "none";
            choicesContainer.style.display = "none";
            timerBar.style.width = "0%";
          }
        },
      );
    }

    runDialogue();
  });
}

function useBackgroundImage(container, fileName = "transparent") {
  const path = `assets/backgrounds/${fileName}.png`;
  container.style.display = "flex";
  container.style.backgroundImage = `url(${(imageCache[path] || { src: path }).src})`;
}

function addTextToGlossary(page = 0, word, item, isMissing = true) {
  if (!isMissing || !item) return;

  playAudio("toast", false, false);

  const el = document.createElement("div");
  el.classList.add("glossary-item");

  el.innerHTML = `
    <strong>${word}</strong><br>
    <span class="glossary-tag"> ${item.tagalog}</span><br>
    <span class="glossary-eng"> ${item.english}</span>
  `;

  glossaryPages[page].appendChild(el);

  notifcationContainer.style.top = "20px";
  setTimeout(() => {
    notifcationContainer.style.top = "-150px";
  }, 3000);
}

function shuffleCards(arr = []) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function assignCardWords(dialect = [], translation = []) {
  const shuffledCards = shuffleCards(cards);

  for (let i = 0; i < 6; i++) {
    shuffledCards[i].querySelector(".card-back").innerText = translation[i];
    shuffledCards[i + 6].querySelector(".card-back").innerText = dialect[i];
  }
  let timeout = setTimeout(() => {
    cards.forEach((card) => {
      card.classList.toggle("flipped");
    });
    clearTimeout(timeout);
  }, 500);
  let timeout2 = setTimeout(() => {
    cards.forEach((card) => {
      card.classList.toggle("flipped");
    });
    clearTimeout(timeout2);
  }, 3500);
}

let flippedCards = [];
let busyChecking = false;
let flipCardScore = 0;
let flipwordsObtained = 0;
function cardwordCheck(card, dialect = [], translation = []) {
  if (
    card.classList.contains("lockedflipped") ||
    card.classList.contains("flipped") ||
    busyChecking
  )
    return;

  if (flippedCards.length >= 2) return;
  card.classList.add("flipped");
  flippedCards.push(card);
  if (flippedCards.length === 2) {
    busyChecking = true;

    const cardA = flippedCards[0];
    const cardB = flippedCards[1];

    const wordA = cardA.querySelector(".card-back").innerText.trim();
    const wordB = cardB.querySelector(".card-back").innerText.trim();

    const aInDialect = dialect.indexOf(wordA);
    const aInTranslation = translation.indexOf(wordA);
    const bInDialect = dialect.indexOf(wordB);
    const bInTranslation = translation.indexOf(wordB);

    const isMatch =
      (aInDialect !== -1 &&
        bInTranslation !== -1 &&
        aInDialect === bInTranslation) ||
      (bInDialect !== -1 &&
        aInTranslation !== -1 &&
        bInDialect === aInTranslation);
    if (isMatch) {
      flipwordsObtained++;
      cardA.classList.add("right");
      cardB.classList.add("right");
    } else {
      cardA.classList.add("wrong");
      cardB.classList.add("wrong");
    }
    setTimeout(() => {
      if (isMatch) {
        flipCardScore += 100;
        scoreFlip.innerText = flipCardScore;
        cardA.classList.add("lockedflipped");
        cardB.classList.add("lockedflipped");
        playAudio("correct", false, false);
        let amount =
          flipCardsGlobalParent.querySelectorAll(".lockedflipped").length;
        if (amount == 12) {
          if (selectedDialect == 0) {
            addTextToGlossary(
              0,
              "Pagkaon | ",
              glossaryItems[0].Pagkaon,
              progressStatus == 2,
            );
            addTextToGlossary(
              0,
              "Tubi/Tubig | ",
              glossaryItems[0]["Tubi / Tubig"],
              progressStatus == 2,
            );
            addTextToGlossary(
              0,
              "Balay | ",
              glossaryItems[0].Balay,
              progressStatus == 2,
            );
            addTextToGlossary(
              0,
              "Baskog | ",
              glossaryItems[0].Baskog,
              progressStatus == 2,
            );
            addTextToGlossary(
              0,
              "Adlaw | ",
              glossaryItems[0].Adlaw,
              progressStatus == 2,
            );
          } else if (selectedDialect == 1) {
            addTextToGlossary(
              1,
              "Kalipay | ",
              glossaryItems[1].Kalipay,
              progressStatus == 4,
            );
            addTextToGlossary(
              1,
              "Uga | ",
              glossaryItems[1].Uga,
              progressStatus == 4,
            );
            addTextToGlossary(
              1,
              "Ibuyad | ",
              glossaryItems[1].Ibuyad,
              progressStatus == 4,
            );
            addTextToGlossary(
              1,
              "Maligos | ",
              glossaryItems[1].Maligos,
              progressStatus == 4,
            );
            addTextToGlossary(
              1,
              "Sudlay | ",
              glossaryItems[1].Sudlay,
              progressStatus == 4,
            );
          } else if (selectedDialect == 2) {
            addTextToGlossary(
              2,
              "Kabug-At | ",
              glossaryItems[2]["Kabug-At"],
              progressStatus == 9,
            );
            addTextToGlossary(
              2,
              "Niwang | ",
              glossaryItems[2]["Niwang"],
              progressStatus == 9,
            );
            addTextToGlossary(
              2,
              "Ngasing | ",
              glossaryItems[2]["Ngasing"].Ibuyad,
              progressStatus == 9,
            );
            addTextToGlossary(
              2,
              "Insulip | ",
              glossaryItems[2]["Insulip"].Maligos,
              progressStatus == 9,
            );
            addTextToGlossary(
              2,
              "Karuyom | ",
              glossaryItems[2]["Karuyom"],
              progressStatus == 9,
            );
            addTextToGlossary(
              2,
              "Hapros | ",
              glossaryItems[2]["Hapros"].Sudlay,
              progressStatus == 9,
            );
          }
          setTimeout(async () => {
            await showGameResultScreen(flipCardScore, flipwordsObtained, () => {
              cardFlipScreen.style.display = "none";
            });
          }, 900);
        }
      } else {
        if (flipCardScore !== 0) flipCardScore -= 10;
        scoreFlip.innerText = flipCardScore;
        cardA.classList.remove("flipped");
        cardB.classList.remove("flipped");
      }
      cardA.classList.remove("right");
      cardB.classList.remove("right");
      cardA.classList.remove("wrong");
      cardB.classList.remove("wrong");
      flippedCards = [];
      busyChecking = false;
    }, 900);
  }
}
function showHowtoPlayScreen(name = "transparent", callback = () => {}) {
  pauseGame();
  pauseScreen.style.display = "none";
  const path = `assets/elements/howtoplay/${name}.png`;
  howtoplayScreen.style.display = "flex";
  howtoplayContent.style.backgroundImage = `url(${(imageCache[path] || { src: path }).src})`;
  callback();
}
function showGameResultScreen(
  scoreObtained = 0,
  wordsObtained = 0,
  callback = () => {},
) {
  return new Promise((resolve) => {
    gameResultScreen.style.display = "flex";
    gameResultScore.innerHTML = `Score: ${scoreObtained}`;
    gameResultGlossaryAdded.innerHTML = `Glossary Words Obtained: ${wordsObtained}`;
    gameResultContinueButton.addEventListener(
      "click",
      () => {
        gameResultScreen.style.display = "none";
        selectedDialect = 404;
        callback();
        resolve();
      },
      { once: true },
    );
  });
}

function showAudioChallenge(
  dialect = "",
  audioFileName = "",
  choices = ["Choice 1", "Choice 2", "Choice 3"],
) {
  voiceChallengeScreen.style.display = "flex";
  let scoreReturn = 0;
  let initial = false;
  voiceChoiceElements.forEach((choice) => {
    choice.style.display = "none";
    choice.style.color = "rgba(0,0,0,0)";
  });
  function init() {
    playAudio(`audioChallenge/${dialect}/${audioFileName}`, false, false);
    if (isAudioPlaying == true) return;
    let frame = 0;
    voicePlayBackFrames[0].style.backgroundImage =
      'url("../assets/elements/vol1.png")';
    voicePlaybackButton.classList.toggle("AudioPlaying");
    let interval1 = setInterval(() => {
      if (frame == 3) frame = 0;
      voicePlayBackFrames.forEach((frame) => {
        frame.style.display = "none";
      });
      voicePlayBackFrames[frame].style.display = "flex";
      frame++;
      if (isAudioPlaying == false) {
        voicePlayBackFrames[0].style.backgroundImage =
          'url("../assets/elements/volplay.png")';
        voicePlayBackFrames.forEach((frame) => {
          frame.style.display = "none";
        });
        voicePlayBackFrames[0].style.display = "flex";
        voicePlaybackButton.classList.toggle("AudioPlaying");
        clearInterval(interval1);
        initial = true;
      }
    }, 250);
    frame = 0;
  }
  return new Promise((resolve) => {
    init();

    // hookup click handlers
    voiceChoiceElements.forEach((btn, idx) => {
      btn.onclick = () => {
        if (idx != 0) {
          btn.onclick = () => {};
          btn.classList.add("wrong");
        } else {
          btn.classList.add("right");
          btn.onclick = () => {};
          playAudio("correct", false, false);
        }
        scoreReturn += 100 * (time / 260);
        setTimeout(() => {
          btn.classList.remove("wrong");
          btn.classList.remove("right");
          clearInterval(timer);
          cleanupChoices();
          resolve({ selection: idx + 1, score: Math.floor(scoreReturn) });
        }, 500);
      };
    });

    // this interval waits for the audio to finish one time
    let choiceShown = 0;
    const waitForInitialPlay = setInterval(() => {
      if (isAudioPlaying === false) {
        if (choiceShown <= voiceChoiceElements.length) {
          if (choiceShown == 0) {
            choiceShown = 1;
            voiceChoiceElements[0].style.display = "flex";
            voiceChoiceElements[0].innerHTML = choices[0] ?? "";
          } else if (choiceShown == 1) {
            choiceShown = 2;
            voiceChoiceElements[1].style.display = "flex";
            voiceChoiceElements[1].innerHTML = choices[1] ?? "";
          } else if (choiceShown == 2) {
            choiceShown = 3;
            voiceChoiceElements[2].style.display = "flex";
            voiceChoiceElements[2].innerHTML = choices[2] ?? "";
            // shuffle choices visually
            for (let i = voiceChoiceElements.length - 1; i > 0; i--) {
              const j = Math.floor(Math.random() * (i + 1));
              [voiceChoiceElements[i], voiceChoiceElements[j]] = [
                voiceChoiceElements[j],
                voiceChoiceElements[i],
              ];
            }
            voiceChoiceElements.forEach((choice) =>
              voiceChoices.appendChild(choice),
            );
            voiceChoiceElements.forEach(
              (choice) => (choice.style.color = "#983611"),
            );
            clearInterval(waitForInitialPlay);
          }
        }
      }
    }, 50);
    // start timer
    let time = 260;
    voicetimerContainer.style.display = "flex";
    voicetimerBar.style.background = "lime";

    const timer = setInterval(() => {
      if (isPaused || initial == false) return;

      if (time === 0) {
        clearInterval(timer);
        cleanupChoices();
        scoreReturn += 100 * (time / 260);
        resolve({ selection: 4, score: Math.floor(scoreReturn) }); // <= RETURN BOTH HERE
      }

      if ((time / 250) * 100 === 10) voicetimerBar.style.background = "red";

      voicetimerBar.style.width = `${(time / 250) * 100}%`;
      time--;
    }, 100);

    function cleanupChoices() {
      voiceChallengeScreen.style.display = "none";
      voicetimerBar.style.width = "0%";
    }

    voicePlaybackButton.onclick = () => {
      if (isAudioPlaying == true) return;
      voicePlayBackFrames[0].style.backgroundImage =
        'url("../assets/elements/vol1.png")';
      let frame;
      voicePlaybackButton.classList.toggle("AudioPlaying");
      let interval = setInterval(() => {
        if (frame == 3) frame = 0;
        voicePlayBackFrames.forEach((frame) => {
          frame.style.display = "none";
        });
        voicePlayBackFrames[frame].style.display = "flex";
        frame++;
        if (isAudioPlaying == false) {
          voicePlayBackFrames.forEach((frame) => {
            frame.style.display = "none";
          });
          voicePlayBackFrames[0].style.backgroundImage =
            'url("../assets/elements/volplay.png")';
          voicePlayBackFrames[0].style.display = "flex";
          voicePlaybackButton.classList.toggle("AudioPlaying");
          clearInterval(interval);
        }
      }, 250);
      frame = 0;
      playAudio(`audioChallenge/${dialect}/${audioFileName}`, false, false);
    };
  });
}
function cleanupFlipGame() {
  // Reset UI
  cardFlipScreen.style.display = "none";

  // Reset score + UI text
  flipCardScore = 0;
  flipwordsObtained = 0;
  scoreFlip.innerText = "0";

  // Reset logic state
  flippedCards = [];
  busyChecking = false;

  // Reset every card
  cards.forEach((card) => {
    card.classList.remove("flipped");
    card.classList.remove("lockedflipped");
    card.classList.remove("right");
    card.classList.remove("wrong");
    card.querySelector(".card-back").innerText = "";
  });
}
let isCreditsShown = false;
function showCredits() {
  return new Promise((resolve) => {
    playAudio("house", true, true);
    document.getElementById("cutscenePanelCredits").style.display = "flex";
    document
      .getElementById("creditContent")
      .addEventListener("animationend", () => {
        if (isCreditsShown) resolve();
        isCreditsShown = true;
        document.getElementById("cutscenePanelCredits").style.display = "none";
        mainMenuScreen.style.display = "flex";
        playButton.innerText = "PLAY";
        fadeOutAudio("house");
        resolve();
      });
  });
}
window.addEventListener("beforeunload", (e) => {
  e.preventDefault();
  e.returnValue = "";
});

settingsButton.addEventListener("click", () => {
  if (settingsViewHidden == true) {
    settingsContent.style.display = "flex";
    settingsViewHidden = false;
    burgerContent.style.marginLeft = "-210px";
    burgerMenuButton.style.color = "#983611";
    burgerPanel = !burgerPanel;
  }
});

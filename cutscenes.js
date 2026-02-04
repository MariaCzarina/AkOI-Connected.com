//Dialogues
const intro = "Matapos ang ilang taon ng paninirahan sa ibang bansa, sa wakas ay umuwi na si Abigail. Mula sa malamig na simoy ng hangin ng Sweden, siya'y nagbalik sa init ng Tablas, Romblon sa bayan ng kanyang ina. Isang lugar na puno ng alaala, at mga bagong pakikipagsapalaran na naghihintay tuklasin.";
const abigailSceneOne = [
    "Wow… nandito na rin ako sa wakas.",
    "Matagal-tagal na rin mula nung huli akong pumunta dito.",
    "Wala masiyadong pinagbago ang bahay… parang man lang huminto ang daloy ng oras.",
    "Even the wooden gate still creaks the same way.",
    "Parang andito pa rin si Mama…"
];
const callConversation = [
    "Hoy Abby! Finallyyyy! Nakarating ka na? Akala ko nawala ka na sa dagat ng Romblon, haha!",
    "Loko, kararating ko lang. Ang init! Grabe, sanay pa ako sa snow, tapos biglang ganito.",
    "Hahaha! Welcome home! Tara, kita tayo sa Children's Paradise. Puntahan na rin natin sina Mama at Papa, libre na rin kita ng ice cream kasi ganon ako ka-sweet.",
    "Luh.",
    "Pero bago 'yon…",
    "Bago ano?",
    "Iikot muna tayo! Ihahatid kita in style, gamit ang aking legendary orange Vespa!",
    "Hahaha! Orange pa talaga? Sige na nga, pero dapat safe driver ka ha. Ayoko ng sumemplang!",
    "Relax ka lang! Professional driver 'to… kahit hindi licensed. Joke!"
];
let progressStatus = 0;
async function loadAudioBuffer(path) {
    if (audioBuffers[path]) return audioBuffers[path]; // use preloaded
    const response = await fetch(path);
    const arrayBuffer = await response.arrayBuffer();
    const audioBuffer = await audioCtx.decodeAudioData(arrayBuffer);
    audioBuffers[path] = audioBuffer;
    return audioBuffer;
}

async function playAudio(audioFileName = "", loopAudio = false, fadeOut = false) {
    if (!audioFileName) return;

    const path = `assets/audios/${audioFileName}.mp3`;
    const buffer = await loadAudioBuffer(path);

    const source = audioCtx.createBufferSource();
    source.buffer = buffer;
    source.loop = loopAudio;

    const gainNode = audioCtx.createGain();
    gainNode.gain.value = soundControl.value;

    source.connect(gainNode).connect(audioCtx.destination);

    const startTime = audioCtx.currentTime;
    source.start();

    isAudioPlaying = true;

    if (!activeSounds[audioFileName]) activeSounds[audioFileName] = [];
    activeSounds[audioFileName].push({
        source,
        gainNode,
        startedAt: startTime,
        pausedAt: null,
        loop: loopAudio,
        buffer
    });

    source.onended = () => {
        if (loopAudio) return;

        if (activeSounds[audioFileName]) {
            activeSounds[audioFileName] = activeSounds[audioFileName].filter(s => s.source !== source);
            if (activeSounds[audioFileName].length === 0) {
                delete activeSounds[audioFileName];
            }
        }

        if (fadeOut) {
            const fadeDuration = 1.0;
            fadeOutAudio(audioFileName, fadeDuration * 1000);
        }

        isAudioPlaying = Object.keys(activeSounds).length > 0;
    };
}

function stopAudio(audioFileName = "") {
    if (audioFileName === "") return;
    isAudioPlaying = false;
    const sounds = activeSounds[audioFileName];
    if (sounds) {
        sounds.forEach(({ source }) => source.stop());
        delete activeSounds[audioFileName];
    }
}

function fadeOutAudio(audioFileName, fadeDuration = 500) {
    const sounds = activeSounds[audioFileName];
    isAudioPlaying=false;
    if (!sounds) return;

    sounds.forEach(({ gainNode, source }) => {
        const now = audioCtx.currentTime;
        gainNode.gain.linearRampToValueAtTime(0, now + fadeDuration / 1000);
        setTimeout(() => {
            source.stop();
        }, fadeDuration);
    });

    delete activeSounds[audioFileName];
}

async function playCutsceneOne() {
    useBackgroundImage(cutscenePanelOne,"sailing");
    playAudio("ocean",true);
    await playDialogueSequence([intro],dialogueContainer);
    playCutsceneTwo();
    fadeOutAudio("ocean");
    cutscenePanelOne.style.display = "none";
}

async function playCutsceneTwo() {
    useBackgroundImage(cutscenePanelTwo,"abihouse");
    playAudio("house",true,true);
    await playDialogueSequence(abigailSceneOne,dialogueContainer,abigail.def);
    useBackgroundImage(cutscenePanelTwo,"abihouseInside");
    await playDialogueSequence(["*Abigail notices an envelope with her name written on it. She slowly opens it and begins to read*"],dialogueContainer);
    await playDialogueSequence(["Eh, letter from Ma?"],dialogueContainer,abigail.def);
    playAudio("openMail",false,false);
    props[0].style.opacity = 1;
    let timeOut = setTimeout(()=> {
        props[1].style.opacity = 1;
        props[0].style.opacity = 0;
        clearTimeout(timeOut);
    },250);
    await playDialogueSequence(["Dearest Abigail, Kung binabasa mo ito, ibig sabihin wala na ako sa tabi mo. Pero gusto kong malaman mo na kahit saan ka mapunta, Romblon will always be your home. Dito ako unang natutong mangarap, dito rin kita unang pinangarap. Huwag mong kalimutan si Bokbok, ang ating alaga noon. He's more than just a bird, he's family. Bantayan mo siya, Abigail, gaya ng pagbabantay ko sa'yo noon. Love, Mama."],dialogueContainer,abigail.def);
    props[1].style.opacity = 0;
    await playDialogueSequence(["Salamat, Mama… I'll take care of everything. Promise."],dialogueContainer,abigail.crying)
    props[2].style.opacity = 1;
    playAudio("phoneRing", true, true);
    await playDialogueSequence(["*Abigail’s phone rings. She answers.*"], dialogueContainer);
    stopAudio("phoneRing");
    props[2].style.opacity = 0;
    props[3].style.opacity = 1;
    await playDialogueSequence(["Hoy Abby! Finallyyyy! Nakarating ka na? Akala ko nawala ka na sa dagat ng Romblon, haha!"],dialogueContainer,kite.def,true);
    await playDialogueSequence(["Loko, kararating ko lang. Ang init! Grabe, sanay pa ako sa snow, tapos biglang ganito."],dialogueContainer,abigail.smiling);
    await playDialogueSequence(["Hahaha! Welcome home! Tara, kita tayo sa Children's Paradise. Puntahan na rin natin sina Mama at Papa, libre na rin kita ng ice cream kasi ganon ako ka-sweet."],dialogueContainer,kite.laughing,true);
    await playDialogueSequence(["Luh."],dialogueContainer,abigail.luh);
    await playDialogueSequence(["Pero bago 'yon…"],dialogueContainer,kite.determined,true);
    await playDialogueSequence(["Iikot muna tayo! Ihahatid kita in style, gamit ang aking legendary orange Vespa!"],dialogueContainer,abigail.worried);
    await playDialogueSequence(["Hahaha! Orange pa talaga? Sige na nga, pero dapat safe driver ka ha. Ayoko ng sumemplang!"],dialogueContainer,kite.confident,true);
    await playDialogueSequence(["Relax ka lang! Professional driver 'to… kahit hindi licensed. Joke!"],dialogueContainer,kite.laughing,true);
    props[3].style.opacity = 0;
    await loading(() => {
        cutscenePanelTwo.style.display = "none";
        showMap(1);
    },kite.def);
    fadeOutAudio("house");
}

async function playCutsceneFerrol() {
    let scoreTotal = 0
    let wordsObtained = 0;
    playAudio("bgms/ferrol", true, true);
    showHowtoPlayScreen("onhan_phrase_connection");
    useBackgroundImage(cutscenePanelThree,"ferrol");
    await playDialogueSequence(["Uy, Kite… sigurado ka ba dito ang daan? Feeling ko kanina pa tayo paikot-ikot."], dialogueContainer, abigail.def);
    await playDialogueSequence(["Syempre! GPS ako eh—'Gwapong Pilipinong Scooterista'!"], dialogueContainer, kite.confident);
    await playDialogueSequence(["Ang corny! Gwapong ligaw-ligaw kamo! Sige nga, tanungin natin si Nanay oh."], dialogueContainer, abigail.smug);
    await playDialogueSequence(["Nay, papunta po kaming Ferrol. Tama po ba itong daan?"], dialogueContainer, abigail.def);
    await playDialogueSequence(["Ah, diretso lang kamo. Pahuway anay kamo, basi ginakapoy kamo sa biyahe."], dialogueContainer, "localwoman", true);
    await playDialogueSequence(["Uhhh, ano raw?"], dialogueContainer, abigail.def);
    await playDialogueSequence(["Oo nga pala, you can't understand our language. Weak naman hays."], dialogueContainer,kite.laughing);
    await playDialogueSequence(["Sorry ha, pero ano nga sabi niya?"], dialogueContainer, abigail.def);
    await playDialogueSequence(["Ang sabi niyaaa..."], dialogueContainer, kite.def, false, 100);
    let {selection, score} = await playChoiceDialogueSequence(["Ang sabi niya..."], kite.def, [
        "Diretso lang daw. Pero inaalok din niya na magpahinga muna tayo.",
        "Diretso lang daw at mabilis lang makarating.",
        "Huwag na daw tayo dumiretso kasi delikado."
    ],false,60,35);
    if(selection == 1) {
        wordsObtained++;
        addTextToGlossary(0,"Pahuway | ",glossaryItems[0].Pahuway,progressStatus==0);
        await playDialogueSequence(["Diretso lang daw. Pero inaalok din niya na magpahinga muna tayo."], dialogueContainer, abigail.def);
        await playDialogueSequence(["Yown, tama! Kaya pa?"], dialogueContainer, kite.laughing);
        await playDialogueSequence(["Keri! 'yon pala ibig-sabihin niya."], dialogueContainer, abigail.smiling);
    } else {
        score = 0;
        if(selection == 4) {
            await playDialogueSequence(["..."], dialogueContainer, abigail.worried, false, 500);
        }
        (selection == 2) ? await playDialogueSequence(["Diretso lang daw at mabilis lang makarating."], dialogueContainer, abigail.def) : await playDialogueSequence(["Huwag na daw tayo dumiretso kasi delikado."], dialogueContainer, abigail.def);
        await playDialogueSequence(["Hindi, Abby. Ang sabi niya pahuway anay kamo. Ang pahuway ay ibig sabihin 'pahinga.'"], dialogueContainer, kite.def);
    }
    scoreTotal+=score;
    await playDialogueSequence(["Naga-istar kamo diri, o dayo kamo?"], dialogueContainer, "localwoman", true);
    await playDialogueSequence(["Ready?"], dialogueContainer, kite.def);
    ({selection, score} = await playChoiceDialogueSequence(["Ang sabi niya..."], kite.def, [
        "Dito ba raw tayo nakatira o bisita lang tayo.",
        "Dito raw ba tayo pinanganak.",
        "May kamag-anak daw ba tayo dito."
    ],false,60,35));
    if(selection == 1) {
        wordsObtained++;
        addTextToGlossary(0,"Dayo | ", glossaryItems[0].Dayo,progressStatus==0);
        await playDialogueSequence(["Alrighhhhht. Ano sagot mo??"], dialogueContainer, kite.laughing);
        await playDialogueSequence(["Ah, bisita lang po nay. Dito kasi lumaki si Mama dati."], dialogueContainer, abigail.smiling);
    } else {
        score = 0;
        if(selection == 4) {
            await playDialogueSequence(["..."], dialogueContainer, abigail.worried, false, 500);
        }
        (selection == 2) ? await playDialogueSequence(["Dito raw ba tayo pinanganak."], dialogueContainer, abigail.def) : await playDialogueSequence(["May kamag-anak daw ba tayo dito."], dialogueContainer, abigail.def);
        await playDialogueSequence(["Hindi, Abby. Ang sinabi niya ay dayo kamo. Sa Onhan, dayo ibig sabihin bisita o outsider."], dialogueContainer, kite.def);
    }
    scoreTotal+=score;
    await playDialogueSequence(["Sige, padayon kamo sa paglibot. Indi kamo mahuya nga magpangayo it bulig kung bukon ninyo sayod ang dalan."], dialogueContainer, "localwoman", true);
    await playDialogueSequence(["Ready?"], dialogueContainer, kite.def);
    ({selection, score} = await playChoiceDialogueSequence(["Ang sabi niya..."], kite.def, [ 
        "Magpatuloy lang daw tayo sa paglilibot, at huwag mahihiyang magtanong kung maligaw.",
        "Mag-ingat daw tayo sa daan kasi mahirap.",
        "Umuwi na lang daw tayo at huwag maglibot."
    ],false,60,35));
    if(selection == 1) {
        wordsObtained++;
        addTextToGlossary(0,"Padayon | ", glossaryItems[0].Padayon,progressStatus==0);
        await playDialogueSequence(["Magpatuloy lang tayo sa paglilibot, at huwag mahihiyang magtanong kung maligaw."], dialogueContainer, abigail.def);
        await playDialogueSequence(["Nice g! Totoo bang 'di ka marunong mag bisaya?"], dialogueContainer, kite.laughing);
        await playDialogueSequence(["Loko, lucky guess lang. Pero wow, ang welcoming ng mga tao dito."], dialogueContainer, abigail.smiling);
    } else {
        score = 0;
        if(selection == 4) {
            await playDialogueSequence(["..."], dialogueContainer, abigail.worried, false, 500);
        }
        (selection == 2) ? await playDialogueSequence(["Mag-ingat daw tayo sa daan kasi mahirap."], dialogueContainer, abigail.def) : await playDialogueSequence(["Umuwi na lang daw tayo at huwag maglibot."], dialogueContainer, abigail.def);
        await playDialogueSequence(["Hindi, Abby. Ang sabi niya padayon kamo. Ang padayon ay 'ituloy' o 'magpatuloy.'"], dialogueContainer, kite.laughing);
    }
    scoreTotal+=score;
    await playDialogueSequence(["Ay, kita mo? Malapit na pala! Salamat, Nay!"], dialogueContainer, kite.laughing);
    await playDialogueSequence(["Oo nga... Malapit na nga..."], dialogueContainer, abigail.smiling);
    await playDialogueSequence(["Malapit na tayong mawala kung sayo lang ako nagtiwala."], dialogueContainer, abigail.smug);
    await playDialogueSequence(["Sorry na!"], dialogueContainer, kite.laughing);
    await playDialogueSequence(["Sigurado ka bang alam mo 'tong daan? Baka nagyaya ka ng roadtrip tapos di mo naman kabisado."], dialogueContainer, abigail.worried);
    await playDialogueSequence(["Ah hehe..."], dialogueContainer, kite.laughing, false, 100);
    await playDialogueSequence(["????"], dialogueContainer, abigail.worried);
    await playDialogueSequence(["Fine… 'di ko kabisado. Pero gusto ko talaga ikutin ang Tablas with you!"], dialogueContainer, kite.def);
    await playDialogueSequence(["Ikutin ang Tablas o maligaw?"], dialogueContainer, abigail.luh);
    await playDialogueSequence(["Both! Mas masaya 'pag may thrill!"], dialogueContainer, kite.laughing);
    await playDialogueSequence(["Hays. Andito na tayo. Where to next?"], dialogueContainer, abigail.unimpressed);
    await playDialogueSequence(["Do you know Bel-At point"], dialogueContainer, kite.def);
    await playDialogueSequence(["No?"], dialogueContainer, abigail.worried);
    await playDialogueSequence(["Ako rin! Taraa"], dialogueContainer, kite.laughing);
    await playDialogueSequence(["Bruvvvv..."], dialogueContainer, abigail.crying);
    await showGameResultScreen(scoreTotal, wordsObtained);
    await loading(() => {
        cutscenePanelThree.style.display = "none";
        if(progressStatus == 0) progressStatus++;
        playCutsceneFour();
    },abigail.def);
}
async function playCutsceneFour() {
    let scoreTotal = 0
    let wordsObtained = 0;
    useBackgroundImage(cutscenePanelFour,"belAtPoint");
    await playDialogueSequence(["Abigail and Kite finally reach Bel-At Point. The sea breeze brushes against their faces. A girl waves from a distance."], dialogueContainer);  
    await playDialogueSequence(["Abigail? Kite? Kamo talaga ya?!"],dialogueContainer, "casey", true);
    await playDialogueSequence(["Sabi niya… 'Kayo ba talaga 'yan?'"],dialogueContainer,kite.def);
    await playDialogueSequence(["Casey?... Ikaw ba 'yan?"],dialogueContainer,abigail.def);
    await playDialogueSequence(["Oo! Kamusta kamo? Naaalumdom kamo? Tung anom nga taon palang kita, gahampang kita it tumbang preso. "],dialogueContainer, "casey", true);
    await playDialogueSequence(["Uhhh..."],dialogueContainer,abigail.def);
    await playDialogueSequence(["Rightttttttttttt. Cas, hindi pala nakaka-intindi ng languwahe natin si Abi. Kwento ka lang! Ako bahala mag translate para kay Abi…"],dialogueContainer,kite.def);
    await playDialogueSequence(["Ah, amo ba? O sige."],dialogueContainer, "casey", true);
    await playDialogueSequence(["'Lam mo na Cous!"],dialogueContainer,kite.def);
    await playDialogueSequence(["Usbon ko hehe. Naaalumdom kamo? Tung anom nga taon palang kita, gahampang kita it tumbang preso."],dialogueContainer, "casey", true);
    let {selection, score} = await playChoiceDialogueSequence(["Ang sabi niya..."], abigail.def, [
        "Sabi niya, naaalala daw niya nung naglalaro tayo ng tumbang preso nung anim na taon tayo.",
        "Sabi niya, nag lalaro daw tayo ng tumbang preso nung nadapa ka.",
        "Sabi niya, lagi kang talo sa tumbang preso."
    ]);
    if(selection == 1) {
        wordsObtained++;
        addTextToGlossary(0,"Alumdom | ",glossaryItems[0].Alumdom,progressStatus==1);
        await playDialogueSequence(["Correct! Oo, Cas. Naalala namin 'yon ni Abi."], dialogueContainer, kite.def);
        await playDialogueSequence(["Ah, oo. Fun times hehe."], dialogueContainer, abigail.def);
    } else {
        score=0;
        if(selection == 4) await playDialogueSequence(["..."], dialogueContainer, abigail.worried, false, 500);
        await playDialogueSequence(["Haha, hindi 'yon ang sabi niya. Ang sinabi niya naaalala niya raw yung nag lalaro tayo ng tumbang preso!. Tandaan mo, Abby: alumdom ibig sabihin ay 'naalala.' at usbon ay 'ulitin'."], dialogueContainer, kite.def);
        await playDialogueSequence(["Yon pala 'yon…"],dialogueContainer,abigail.def);
    }
    scoreTotal+=score;
    await playDialogueSequence(["Mhmm. Naaalumdom man ako sa imo ayam, Kite."],dialogueContainer, "casey", true);
    ({selection, score} = await playChoiceDialogueSequence(["Ang sabi niya..."], abigail.def, [
        "Sabi niya, naalala niya raw yung aso kong alaga.",
        "Sabi niya, naalala niya yung turtle kong alaga noon.",
        "Sabi niya, mayroon daw akong  palaka na nakalagay sa isang aquarium."
    ]));
    if(selection == 1) {
        wordsObtained++;
        addTextToGlossary(0,"Ayam | ",glossaryItems[0].Ayam,progressStatus==1);
        await playDialogueSequence(["Nice one, Abi! Ikaw, naalala mo ba yung ayam ko noon?"], dialogueContainer, kite.def);
        await playDialogueSequence(["Oo! It was black pug diba, si Knight?"], dialogueContainer, abigail.def);
        await playDialogueSequence(["Yassssss. The cutest!"], dialogueContainer, kite.def);
    } else {
        score=0;
        if(selection == 4) await playDialogueSequence(["..."], dialogueContainer, abigail.worried, false, 500);
        await playDialogueSequence(["Hindi, Abi. Ang sabi niya, ayam. Ibig sabihin, aso. Yun ang naalala niya."], dialogueContainer, kite.def);
        await playDialogueSequence(["Gets, gets."],dialogueContainer,abigail.def);
    }
    scoreTotal+=score;
    await playDialogueSequence(["Abigail, may tamsi ka man una, 'di ba?"],dialogueContainer, "casey", true);
    ({selection, score} = await playChoiceDialogueSequence(["Ang sabi niya..."], abigail.def, [
        "Sabi niya, dati raw may ibon ka.",
        "Sabi niya, dati raw may alaga ka, pero 'di niya maalala kung ano",
        "Sabi niya, dati raw kumakanta ka na parang ibon."
    ]));
    if(selection == 1) {
        wordsObtained++;
        addTextToGlossary(0,"Tamsi | ", glossaryItems[0].Tamsi,progressStatus==1);
        await playDialogueSequence(["Tomoh, naaalala pa pala ni Casey si Bokbok."], dialogueContainer, kite.def);
        await playDialogueSequence(["Ah, oo. Our family bird."], dialogueContainer, abigail.def);
    } else {
        score=0;
        if(selection == 4) await playDialogueSequence(["..."], dialogueContainer, abigail.worried, false, 500);
        await playDialogueSequence(["Medyo mali. Ang sinabi niya, tamsi — ibig sabihin, ibon. Naalala niya si Bobok, yung alaga mong ibon."], dialogueContainer, kite.def);
        await playDialogueSequence(["Tamsi ay ibon pala. Sige, got it."],dialogueContainer,abigail.def);
    }
    scoreTotal+=score;
    await playDialogueSequence(["Parang mini-language lesson na rin 'to 'no, Abi! HAHAHA."], dialogueContainer, kite.def);
    await playDialogueSequence(["Haha, oo nga. Ang saya pala matuto ng Onhan!"], dialogueContainer, abigail.def);
    await playDialogueSequence(["Importante guid nga indi ninyo paglimti kung diin kamo kag ang pinulongan."],dialogueContainer, "casey", true);
    await playDialogueSequence(["Sabi niya, huwag n'yong kalimutan ang lugar at ang wika."], dialogueContainer, kite.def);
    await playDialogueSequence(["Promise, hindi ko kakalimutan."], dialogueContainer, abigail.def);
    await playDialogueSequence(["The three share a quiet smile as the waves echo their laughter, memories, and the words of a language Abigail is only beginning to rediscover."], dialogueContainer);
    await showGameResultScreen(scoreTotal, wordsObtained);
    await loading(() => {
        fadeOutAudio("bgms/ferrol");
        if(progressStatus == 1) progressStatus++;
        cutscenePanelFour.style.display = "none";
        showMap(2);
    },abigail.def);
}

async function playCutsceneLooc() {
    playAudio("bgms/looc", true, true);
    showHowtoPlayScreen("onhan_memory_match");
    useBackgroundImage(cutscenePanelFive, "looc");
    await playDialogueSequence(["After their nostalgic encounter with Casey at Bel-At Point, Abigail and Kite make their way to Looc. Here, they visit Auntie Grace and meet their cheerful little nephew, Melvin. Inside the small wooden house, laughter fills the air as Melvin excitedly brings out a set of cards. Notes: house background for this scene."], dialogueContainer);
    await playDialogueSequence(["Ate Abi! Kuyat Kite! Dali, maghampang kita it baraha!"],dialogueContainer, "melvin", true);
    await playDialogueSequence(["He said laro raw tayo ng cards hahaha."], dialogueContainer, kite.def);
    await playDialogueSequence(["Go. Anong laro ba 'yan?."], dialogueContainer, abigail.smiling);
    await playDialogueSequence(["I guess it's a memory matching cards where you have to match the right words to their respective meanings."], dialogueContainer, kite.def);
    await playDialogueSequence(["Yeah!"],dialogueContainer, "melvin", true);
    await playDialogueSequence(["Ohh. Ngayon ko lang narinig 'yan. Sige, let's play!"], dialogueContainer, abigail.def);
    await playDialogueSequence(["Ready ka na, Abi? Baka talunin ka ng pamangkin natin HAHAHA."], dialogueContainer, kite.def);
    await loading(() => {
        fadeOutAudio("bgms/looc");
    });
    selectedDialect = 0;
    await playFlipGame(() => {
        useBackgroundImage(cutscenePanelFive,"looc");
    });
    playAudio("bgms/looc", true, true);
    if(progressStatus == 2) progressStatus++;
    await playDialogueSequence(["Grabe, nakaka-enjoy pala matuto habang naglalaro."], dialogueContainer, abigail.smiling);
    await playDialogueSequence(["Yan ang sinasabi ko sayo, Abby. Natuto ka na, natalo ka pa."], dialogueContainer, kite.confident);
    await playDialogueSequence(["Sus, puro ka lang naman yabang! Hindi ka nga nag laro."], dialogueContainer, abigail.unimpressed);  
    await playDialogueSequence(["Salamat gid, ate kag kuya! Karabuyaw gid nga makahampang kaw, ate Abi. Puro lamang bay kita video call kato, tapos si kuya Kite atong translator."],dialogueContainer, "melvin", true);
    await playDialogueSequence(["Sabi ni Melvs, masaya siyang makalaro ka sa wakas sa personal—dati puro video call lang tayo tapos ako translator haha!"], dialogueContainer, kite.laughing);
    await playDialogueSequence(["Oo nga, masaya rin ako, Mels!"], dialogueContainer, abigail.smiling);
    await playDialogueSequence(["Abigail? Ikaw na ba 'yan?"],dialogueContainer, "grace", true);
    await playDialogueSequence(["Tita Grace! Ako nga po 'to. Ang cute niyo pa rin!"], dialogueContainer, abigail.smiling);
    await playDialogueSequence(["Ngii"], dialogueContainer, kite.def);
    await playDialogueSequence(["Hahaha, kamusta ka na iha?"],dialogueContainer, "grace", true);
    await playDialogueSequence(["Kakauwi ko lang po kanina, sixteen years din po tayong hindi nag kita."], dialogueContainer, abigail.def);
    await playDialogueSequence(["At ayan, nilampaso ni Melvs sa card game kanina!"], dialogueContainer, kite.def);
    await playDialogueSequence(["Hoy!"], dialogueContainer, abigail.unimpressed);
    await playDialogueSequence(["Hahaha, saan naman kayo next?"],dialogueContainer, "grace", true);
    await playDialogueSequence(["Punta kami sa Alcantara, Tita; kakain sa café."], dialogueContainer, kite.def);
    await playDialogueSequence(["Mahilig po kasi sa thrill."], dialogueContainer, abigail.smug);
    await playDialogueSequence(["Hahaha, kabataan nga naman! Ingat kayo ha."],dialogueContainer, "grace", true);
    await playDialogueSequence(["Salamat po, tita! Bye!"],dialogueContainer,kite.def);
    await playDialogueSequence(["Bye Ate, Kuya!"],dialogueContainer, "melvin", true);
    await loading(() => {
        fadeOutAudio("bgms/looc");
        cutscenePanelFive.style.display = "none";
        showMap(3);
    });
}

async function playCutsceneAlcantara() {
    playAudio("bgms/alcantara", true, true);
    let scoreTotal = 0;
    let wordsObtained = 0;
    showHowtoPlayScreen("onhan_voice_connection");
    useBackgroundImage(cutscenePanelSix, "alcantara");
    await playDialogueSequence(["From Looc, Abigail and Kite ride off to Alcantara. Their next stop is ONE Café, a cozy spot known for its Matcha Latte and Nachos. But the catch? To order, they must first complete the café's fun tradition for first time comers: the Voice Challenge. "], dialogueContainer);
    useBackgroundImage(cutscenePanelSix, "oneCafe");
    await playDialogueSequence(["Welcome to ONE Café! Where the number one picks are here waiting to be chosen! But before getting your order, please read this…"],dialogueContainer,"cafe_staff",true);
    await playDialogueSequence(["*Points at the café board* Uh oh… may nakasulat, Abi. 'Complete the challenge before ordering."],dialogueContainer,kite.def);
    await playDialogueSequence(["Ano 'to, escape room café?"], dialogueContainer, abigail.smug);
    await playDialogueSequence(["Nope! Voice Challenge daw. Pero… may choices naman. Need mo lang piliin yung tamang sagot!"],dialogueContainer,kite.def);
    await playDialogueSequence(["Ano ba yan, kahit dito may exam?!"], dialogueContainer, abigail.worried);
    await playDialogueSequence(["Abi, ready ka na? Hindi tayo makakain ng Nachos hangga't hindi ka pumapasa sa Voice Challenge!"],dialogueContainer,kite.confident);
    await playDialogueSequence(["Ready!"], dialogueContainer, abigail.smiling);
    fadeOutAudio("bgms/alcantara");
    let {selection, score} = await showAudioChallenge("onhan","kaon" ,[
        "Kain",
        "Upo",
        "Araw"
    ]);
    if(selection == 1) {
        wordsObtained++;
        addTextToGlossary(0,"Kaon | ", glossaryItems[0].Kaon, progressStatus==3);
        await playDialogueSequence(["Sakto gid! Kaon means kain."],dialogueContainer,"cafe_staff",true);
    } else {
        score=0;
        if(selection == 4) await playDialogueSequence(["..."], dialogueContainer, abigail.worried, false, 500);
        await playDialogueSequence(["Hindi, Abi. Ang kaon ay 'Eat' sa ingles. Madali lang, diba?"], dialogueContainer, kite.def);
    }
    scoreTotal+=score;

    ({selection, score} = await showAudioChallenge("onhan","imnon" ,[
        "Inumin",
        "Tumakbo",
        "Matulog"
    ]));
    if(selection == 1) {
        wordsObtained++;
        addTextToGlossary(0,"Imnon | ", glossaryItems[0].Imnon, progressStatus==3);
        await playDialogueSequence(["Husto! Imnon is inumin."],dialogueContainer,"cafe_staff",true);
    } else {
        score=0;
        if(selection == 4) await playDialogueSequence(["..."], dialogueContainer, abigail.worried, false, 500);
        await playDialogueSequence(["Hindi, wrong ka diyannn. Kaya mo 'yan teh."], dialogueContainer, kite.def);
    }
    scoreTotal+=score;

    ({selection, score} = await showAudioChallenge("onhan","pagkaon" ,[
        "Pagkain",
        "Hangin",
        "Bata"
    ]));
    if(selection == 1) {
        wordsObtained++;
        addTextToGlossary(0,"Pagkaon | ", glossaryItems[0].Pagkaon, progressStatus==3);
        await playDialogueSequence(["Sakto gid, pagkaon is pagkain."],dialogueContainer,"cafe_staff",true);
    } else {
        score=0;
        if(selection == 4) await playDialogueSequence(["..."], dialogueContainer, abigail.worried, false, 500);
        await playDialogueSequence(["Malapit ka na. Tandaan mo: kung kaon = kumain, pagkaon = pagkain."], dialogueContainer, kite.def);
    }
    scoreTotal+=score;

    ({selection, score} = await showAudioChallenge("onhan","namit" ,[
        "Masarap",
        "Malungkot",
        "Mainit"
    ]));
    if(selection == 1) {
        wordsObtained++;
        addTextToGlossary(0,"Namit | ", glossaryItems[0].Namit, progressStatus==3);
        await playDialogueSequence(["Perfect para sa nachos natin! namit means masarap."],dialogueContainer,"cafe_staff",true);
    } else {
        score=0;
        if(selection == 4) await playDialogueSequence(["..."], dialogueContainer, abigail.worried, false, 500);
        await playDialogueSequence(["Hindi, Abby. Ang namit ay masarap. Kaya 'yan ang sasabihin mo pagkatapos kumain ng nachos!"], dialogueContainer, kite.def);
    }
    scoreTotal+=score;
    playAudio("bgms/alcantara", true, true);
    if (wordsObtained >= 0) {
        if(wordsObtained == 4) {
            await playDialogueSequence(["Congratulations!! Since nasagot niyo ng tama lahat, you get to have the Nachos and Matcha, for free!"],dialogueContainer,"cafe_staff",true);
        } else {
            await playDialogueSequence(["Congratulations!! Since merong nasagot kayong tama, you get to have the Matcha, for free!"],dialogueContainer,"cafe_staff",true);
        }
        await playDialogueSequence(["YOWNNNNNNNNNNN."], dialogueContainer, kite.laughing);
        await playDialogueSequence(["Abi and Kite went to sit in the corner of the café to eat their free reward for winning the challenge."], dialogueContainer);
        await playDialogueSequence(["GRABE ANG NAMITTTTTTTTTT!!"], dialogueContainer, kite.laughing, true);
        await playDialogueSequence(["Bakit parang ikaw pa yung dayo dito kung maka-react ka. Huwag ka masyadong maingay."], dialogueContainer, abigail.worried);
        await playDialogueSequence(["Ay sorry, sorry. Nadala lang ng damdamin, pero you agree diba! Masarap naman talaga yung Nachos nila, huwag mo i-deny!"], dialogueContainer, kite.laughing, true);
        await playDialogueSequence(["Oo na, hindi ko naman itatanggi. Mukhang paborito mo nga. Tsaka ang sarap din ng matcha, refreshing."], dialogueContainer, abigail.smug);
    } else if (wordsObtained == 0) {
        await playDialogueSequence(["Better luck next time po, sana nag enjoy kayo"],dialogueContainer,"cafe_staff",true);
        await playDialogueSequence(["Bilhin nalang natin ang Nachos at Matcha nila balita ko masarap daw 'yon"], dialogueContainer, kite.laughing, true);
        await playDialogueSequence(["Basta sagot mo."], dialogueContainer, abigail.smug);
        await playDialogueSequence(["Sige na nga"], dialogueContainer, kite.def, true);
    }
    await playDialogueSequence(["Saan tayo next?"], dialogueContainer, abigail.def);
    await playDialogueSequence(["SHAN AGHOTSIN."], dialogueContainer, kite.def, true);
    await playDialogueSequence(["Huh? Lunukin mo nga muna 'yan."], dialogueContainer, abigail.unimpressed);
    await playDialogueSequence(["*gulp* Sabi ko, SAN AGUSTINNNNN!"], dialogueContainer, kite.laughing, true);
    await playDialogueSequence(["Hay nakooo. Sige, g!"], dialogueContainer, abigail.smiling);
    await showGameResultScreen(scoreTotal, wordsObtained);
    await loading(() => {
        fadeOutAudio("bgms/alcantara");
        cutscenePanelSix.style.display = "none";
        if(progressStatus == 3) progressStatus++;
        showMap(4);
    });
}

async function playCutsceneSanAgustin() {
    playAudio("bgms/sanAgustin", true, true);
    showHowtoPlayScreen("ini_memory_match");
    useBackgroundImage(cutscenePanelSeven, "sanAgustin");
    await playDialogueSequence(["Kite and Abi arrived at San Agustin, looking for a place that Abi's mother once loved to visit."], dialogueContainer);
    await playDialogueSequence(["At last! San Agustin, Abi! Ang linaw ng tubig oh, parang salamin!"], dialogueContainer, kite.def, true);
    await playDialogueSequence(["Sabi ni Mama, dito raw niya natutunan lumangoy, some place called Bluehole?"], dialogueContainer, abigail.smiling);
    await playDialogueSequence(["*A fisherman waves from their small boat in the port, and introduces himself as Elmer*"], dialogueContainer);
    await playDialogueSequence(["Mga taga diin kamo? Halin ba kamo sa Odiongan?"], dialogueContainer, "elmer",true);
    await playDialogueSequence(["Opo, Manong. Hinahanap po namin ang Bluehole."], dialogueContainer, kite.def);
    await playDialogueSequence(["Aba! Maayo kay mayroong ako sa inro na istorya. Bago ina, kanam anay kita!"], dialogueContainer, "elmer",true);
    await playDialogueSequence(["Here we go again, Abi! Ready ka na ba?!"], dialogueContainer, kite.def);
    await playDialogueSequence(["Ano pa baaaaa."], dialogueContainer, abigail.smiling);
    await loading();
    await loading(() => {
        fadeOutAudio("bgms/sanAgustin");
    });
    selectedDialect = 1;
    await playFlipGame(() => {
        if(progressStatus == 4) progressStatus++;
        playAudio("bgms/sanAgustin", true, true);
    });
    await playDialogueSequence(["Katibay, kay na lipay ako sa indo nahimo, pwedi kona i-tudlo ang dayan. Deritso lang kamo sa karsada hanggang makaabot kamo sa Baranggay Kawayan, didto nindo makikita ang Bluehole."], dialogueContainer, "elmer",true);
    await playDialogueSequence(["Thank you mang Elmer! Ang sabi niya 'Ang galing! Dahil natuwa ako sa resulta, pwede ko na i-turo yung direksyon. Diretso niyo lang yung klasada hanggang sa makarating kayo sa Barangay Kawayan. Doon, makikita niyo na ang Bluehole.'"], dialogueContainer, kite.def);
    await playDialogueSequence(["Thank you, po mang Elmer."], dialogueContainer, abigail.smiling);
    await playDialogueSequence(["Kite and Abigail found the Blue Hole"], dialogueContainer);
    await playDialogueSequence(["Thank you, po mang Elmer."], dialogueContainer, abigail.def);
    
    useBackgroundImage(cutscenePanelSeven, "bluehole");
    await playDialogueSequence(["Wew! that was a long travel, pero worth it naman! Ang ganda ng Blue Hole!"], dialogueContainer, kite.def);
    await playDialogueSequence(["True, ang pretty. No wonder mom loved it here."], dialogueContainer, abigail.def);
    await playDialogueSequence(["Next desti?"], dialogueContainer, kite.def);
    await playDialogueSequence(["Next desti."], dialogueContainer, abigail.smiling);
    await loading(() => {
        showHowtoPlayScreen("ini_phrase_connection");  
    });
    let phraseConnectionScore = 0;
    let phraseWordsObtained = 0;
    await playDialogueSequence(["After Kite and Abi gazed at the wonders of Bluehole, they went for another ride and stopped by one of San Agustin's tourist spots they didn't get to stop over earlier, the Long Beach."], dialogueContainer);
    useBackgroundImage(cutscenePanelSeven, "longbeach");
    await playDialogueSequence(["Wow, Abi, ang lawak ng sands!"], dialogueContainer, kite.def);
    await playDialogueSequence(["Mama used to bring me here."], dialogueContainer, abigail.def);
    await playDialogueSequence(["An eldery woman approached them from the sides"], dialogueContainer);
    await playDialogueSequence(["Dayo kamo, kamo mga bata. Unga ka ba ni Liz?"], dialogueContainer, "lolaInda", true);
    await playDialogueSequence(["Kilala niyo po si tita?"], dialogueContainer, kite.def);
    await playDialogueSequence(["Kilala niyo si mama?"], dialogueContainer, abigail.luh);
    await playDialogueSequence(["Kilaya ko siya nung unga pa siya. Pero bago ko esturya, subuki anay amon hambay!"], dialogueContainer, "lolaInda", true);
    await playDialogueSequence(["Sabi niya raw si Tita nung bata pa siya, pero bago niya raw ikwento, try mo raw muna lingguwahe nila!"], dialogueContainer, kite.def);
    await playDialogueSequence(["Sige"], dialogueContainer, abigail.def);
    let {selection, score} = await playChoiceDialogueSequence(["Ang Paglaum ay..."], kite.def, [
        "Pag-asa",
        "Takot",
        "Galit"
    ]);
    if(selection == 1) {
        phraseWordsObtained++;
        addTextToGlossary(1,"Paglaum | ", glossaryItems[1].Paglaum, progressStatus==5);
        await playDialogueSequence(["Tama! Ang pag-asa in INI ay paglaum"],dialogueContainer,kite.def);
    } else {
        score=0;
        if(selection == 4) await playDialogueSequence(["..."], dialogueContainer, abigail.worried, false, 500);
        await playDialogueSequence(["Naalala mo sabi ni Lola Inda? Ang may paglaum, may dalan. Hope yun!"], dialogueContainer, kite.def);
    }
    phraseConnectionScore+=score;

    ({selection, score} = await playChoiceDialogueSequence(["Ang Kalipay ay..."], kite.def, [
        "Kaligayahan",
        "Kalungkutan",
        "Katakutan"
    ]));
    if(selection == 1) {
        await playDialogueSequence(["Kalipay… sounds like joy. Mama used that word before."],dialogueContainer,abigail.def);
        await playDialogueSequence(["Tama! ka diyan Abi"],dialogueContainer,kite.laughing);
    } else {
        score=0;
        if(selection == 4) await playDialogueSequence(["..."], dialogueContainer, abigail.worried, false, 500);
        await playDialogueSequence(["No Abi,It's something you'll feel kapag nakita mo crush mo!"], dialogueContainer, kite.def);
    }
    phraseConnectionScore+=score;

    ({selection, score} = await playChoiceDialogueSequence(["Ang Palangga ay..."], kite.def, [
        "Mahal",
        "Kaibigan",
        "Kaaway"
    ]));
    if(selection == 1) {
        phraseWordsObtained++;
        addTextToGlossary(1,"Palangga | ", glossaryItems[1].Palangga, progressStatus==5);
        await playDialogueSequence(["Tama, palangga is mahal. Pwede mo rin gamitin ito bilang tawag sa iyong mga mahal sa buhay. Katulad mo Abi, palangga ka gid ng imong Mama."],dialogueContainer,kite.def);
    } else {
        score=0;
        if(selection == 4) await playDialogueSequence(["..."], dialogueContainer, abigail.worried, false, 500);
        await playDialogueSequence(["Maliiiiii. Ano ang expensive in Tagalog?"], dialogueContainer, kite.def);
        await playDialogueSequence(["Ahhh, mahal..."],dialogueContainer,abigail.def);
        await playDialogueSequence(["Oo, mahal!"], dialogueContainer, kite.laughing);
        await playDialogueSequence(["Haluh to siya"],dialogueContainer,abigail.luh);
    }
    phraseConnectionScore+=score;
    await playDialogueSequence(["After succcessfully playing games with Lola Inda, she began telling Abi her mother's story."], dialogueContainer);
    await playDialogueSequence(["Imong mama dati gabisita pag summer sa San Andres nung unga pa sya. Ginakwento niya sa akon tong mga adlaw na naga eskwela pa sya nga ga pamasyar lang sya sa mga ginakadtoan ninda kaibahan ng iya maguyang. Permi gid ako nalipay sa iya kay tigo gid sya mga hawid ng mga sitwasyon"], dialogueContainer, "lolaInda", true);
    await playDialogueSequence(["Ang sabi ni Lola, nung bata pa raw si Tita, pumupunta sila rito tuwing summer vacation. Tita would tell her stories about her school days and how she tackled it like any adventures she went to with her parents! Sabi rin ni Lola, inaadmire niya yung pag handle ni Tita sa mga bagay bagay."], dialogueContainer, kite.def);
    await playDialogueSequence(["Mahilig talaga si Mama sa adventures, 'La."], dialogueContainer, abigail.smiling);
    await playDialogueSequence(["Now I know saan nag mana si Abi."], dialogueContainer, kite.def);
    await playDialogueSequence(["Oh, sha. Go on with your adventures, there's still a lot to tackle ahead."], dialogueContainer, "lolaInda", true);
    await playDialogueSequence(["Nice meeting you po 'La."], dialogueContainer, abigail.smiling);
    await playDialogueSequence(["Bye po"], dialogueContainer, kite.def);
    await showGameResultScreen(phraseConnectionScore, phraseWordsObtained);
    await loading(()=> {
        if(progressStatus == 5) progressStatus++;
        useBackgroundImage(voiceChallengeScreen, "trangkalan");
        useBackgroundImage(cutscenePanelSeven, "trangkalan");
        voiceChallengeScreen.style.display = "none";
        showHowtoPlayScreen("ini_voice_connection");
    })
    await playDialogueSequence(["After letting the waves of Long Beach hear the stories of Lola Inda, Kita and Abigail went to their next destination: the Trankalan Falls."], dialogueContainer);
    await playDialogueSequence(["Kite pause when he saw the bridge they need to cross seemed to be missing some of its pieces."], dialogueContainer);
    await playDialogueSequence(["Uy, Abi, parang kailangan natin 'tong ayusin para makatawid."], dialogueContainer, kite.def);
    await playDialogueSequence(["Ehh, ano gagawin?"], dialogueContainer, abigail.worried);
    await playDialogueSequence(["Ate! Kung gusto niyo makalampas, Sabta anay among INI phrases! Sunod namon kamo buligan!"], dialogueContainer, "kid", true);
    await playDialogueSequence(["Ang sabi niya, kung gusto raw natin makatawid, sagutan daw muna natin yung INI phrases na babanggitin nila. Tsaka nila tayo tutulungan."], dialogueContainer, kite.def);
    await playDialogueSequence(["Game!"], dialogueContainer, abigail.smiling);
    fadeOutAudio("bgms/sanAgustin");
    let voiceScore = 0;
    let voiceWordsObtained = 0;
    ({selection, score} = await showAudioChallenge("ini","mahal" ,[
        "Mahal ka namin",
        "Mahal ka niya",
        "Mahal kita"
    ]));
    if(selection == 1) {
        voiceWordsObtained++;
        addTextToGlossary(1,"Namon | ", glossaryItems[1].Namon, progressStatus==6);
        await playDialogueSequence(["Tama! Ang namin  sa INI ay namon, pero nakiki-mahal talaga kayo?!"],dialogueContainer,kite.def);
    } else {
        score=0;
        if(selection == 4) await playDialogueSequence(["..."], dialogueContainer, abigail.worried, false, 500);
        await playDialogueSequence(["Mahal isn't the word you need to guess!"], dialogueContainer, kite.def);
    }
    voiceScore+=score;

    ({selection, score} = await showAudioChallenge("ini","tagadiin" ,[
        "Taga-saan ka?",
        "Taga-ilaw ka?",
        "Taga-ipit ka?"
    ]));
    if(selection == 1) {
        voiceWordsObtained++;
        addTextToGlossary(1,"Diin | ", glossaryItems[1].Diin, progressStatus==6);
        await playDialogueSequence(["'Diin' sounds like 'saan'. So… taga-saan ka?"],dialogueContainer,abigail.def);
        await playDialogueSequence(["Correct ate!"], dialogueContainer, "kid", true);
    } else {
        score=0;
        if(selection == 4) await playDialogueSequence(["..."], dialogueContainer, abigail.worried, false, 500);
        await playDialogueSequence(["Mali Abi, ang sagot doon ay 'Taga-saan ka?'"], dialogueContainer, kite.def);
    }
    voiceScore+=score;

    ({selection, score} = await showAudioChallenge("ini","sayod" ,[
        "Hindi ko alam",
        "Hindi ko na kaya",
        "Hindi ko tanggap"
    ]));
    if(selection == 1) {
        voiceWordsObtained++;
        addTextToGlossary(1,"Sayod | ", glossaryItems[1].Sayod, progressStatus==6);
        await playDialogueSequence(["Hindi ko alam… is CORRECT!"],dialogueContainer,kite.def);
        await playDialogueSequence(["…is CORRECT!"],dialogueContainer,kite.def);
    } else {
        score=0;
        if(selection == 4) await playDialogueSequence(["..."], dialogueContainer, abigail.worried, false, 500);
        await playDialogueSequence(["Naur, hindi Hindi lang ang kailangan mo hulaan na word"], dialogueContainer, kite.def);
    }
    voiceScore+=score;

    ({selection, score} = await showAudioChallenge("ini","bulig" ,[
        "Napakalaking tulong mo",
        "Maraming salamat sa pag punta",
        "Balik kayo ulit!"
    ]));
    if(selection == 1) {
        voiceWordsObtained++;
        addTextToGlossary(1,"Bulig | ", glossaryItems[1].Bulig, progressStatus==6);
        await playDialogueSequence(["Ang ibig sabihin ng bulig ay tulong"],dialogueContainer,abigail.def);
        await playDialogueSequence(["Parang ako na malaki na ang nabulig sayo"],dialogueContainer,kite.laughing);
    } else {
        score=0;
        if(selection == 4) await playDialogueSequence(["..."], dialogueContainer, abigail.worried, false, 500);
        await playDialogueSequence(["Mali, ang bulig ay tulong tulad ng ginagawa ko ngayon."], dialogueContainer, kite.def);
    }
    voiceScore+=score;
    await showGameResultScreen(voiceScore, voiceWordsObtained);
    playAudio("bgms/sanAgustin")
    await playDialogueSequence(["Ang galing niyo po, Ate! Makakatawid na po kayo!"], dialogueContainer, "kid", true);
    await playDialogueSequence(["Wow, thank you!"],dialogueContainer,abigail.smiling);
    await playDialogueSequence(["See, Abi? Every right word builds a bridge."], dialogueContainer, kite.def);
    await playDialogueSequence(["Lahat ata ng situation may hugot ka eh. Pero true, every bridge leads closer to knowing the language of Tablas"],dialogueContainer,abigail.luh);
    await playDialogueSequence(["From the deep blue of Bluehole, roaring waves of the Long Beach, and the flowing bridge to Trankalan Falls, from San Agustin, Abigail learned not just new words, but the rhythm of her roots."], dialogueContainer);
    await loading(() => {
        fadeOutAudio("bgms/sanAgustin");
        cutscenePanelSeven.style.display = "none";
        if(progressStatus == 6) progressStatus++;
        showMap(5);
    });
}

async function playCutsceneCalatrava() {
    playAudio("bgms/calatrava", true, true);
    showHowtoPlayScreen("asi_phrase_connection");
    useBackgroundImage(cutscenePanelEight, "calatrava");
    await playDialogueSequence(["The next day, after their refreshing visit to San Agustin's go-to spots to unwind, Abi and Kite decided to try island hopping to one of Calatrava's known beaches, Lapus-Lapus Beach."],dialogueContainer);
    await playDialogueSequence(["YEAH HEH! Touch down at Lapus-Lapus Beach!"], dialogueContainer, kite.def);
    await playDialogueSequence(["Have you been here before?"],dialogueContainer,abigail.def);
    await playDialogueSequence(["Ah-huh! Once with my family and a friend! Speaking of, sabi niya nandito rin siya today."], dialogueContainer, kite.confident);
    await playDialogueSequence(["Sinong friend?"],dialogueContainer,abigail.worried);
    await playDialogueSequence(["KITEEEEEEEEEE! Long time no see!"], dialogueContainer, "reemus", true);
    await playDialogueSequence(["Reemus! Long time! Are you retaking cool shots?"], dialogueContainer, kite.laughing);
    await playDialogueSequence(["Yeah! Same 'ole. Sino siya? Jowa mo?"], dialogueContainer, "reemus", true);
    await playDialogueSequence(["NO! (sana)"], dialogueContainer, kite.laughing);
    await playDialogueSequence(["Ahahaha, wala pong ganon. Kaibigan niya ako."],dialogueContainer,abigail.smiling);
    await playDialogueSequence(["Aw, my bad, my bad. Baguhan ka ba rito?"], dialogueContainer, "reemus", true);
    await playDialogueSequence(["Yep!"],dialogueContainer,abigail.smiling);
    await playDialogueSequence(["Oh! Nagkaka-intindi ka ba ng ASI?"], dialogueContainer, "reemus", true);
    await playDialogueSequence(["Hindi, turuan mo nga Reemus HAHAHAHAHA."], dialogueContainer, kite.laughing);
    await playDialogueSequence(["G!"], dialogueContainer, "reemus", true);
    let phraseConnectionScore = 0;
    let phraseWordsObtained = 0;
    let {selection, score} = await playChoiceDialogueSequence(["Pilang tuig-ey ka?"], "reemus", [
        "Ilang taon ka na? ",
        "Kumain ka na, baby?",
        "Taga-saan ka?"
    ]);
    if(selection == 1) {
        phraseWordsObtained++;
        addTextToGlossary(2,"Pilang tuig-ey ka? | ", glossaryItems[2]["Pilang tuig-ey ka?"], progressStatus==7);
        await playDialogueSequence(["Tama! Ilang taon ibig-sabihin non."],dialogueContainer,"reemus");
        await playDialogueSequence(["Ah, I see. I'm 18."],dialogueContainer,abigail.def);
    } else {
        score=0;
        if(selection == 4) await playDialogueSequence(["..."], dialogueContainer, abigail.worried, false, 500);
        await playDialogueSequence(["Mali, I was asking, kung ilang taon ka na."], dialogueContainer, "reemus", true);
    }
    phraseConnectionScore+=score;

    ({selection, score} = await playChoiceDialogueSequence(["Hiin ka naka-istar it kato?"], "reemus", [
        "Saan ka nakatira dati?",
        "Matagal ka na ba rito?",
        "Ano paborito mong lugar?"
    ]));
    if(selection == 1) {
        phraseWordsObtained++;
        addTextToGlossary(2,"Hiin ka naka-istar it kato? | ", glossaryItems[2]["Hiin ka naka-istar it kato?"], progressStatus==7);
        await playDialogueSequence(["Yes! Tama, soooo… where?"], dialogueContainer, "reemus", true);
        await playDialogueSequence(["I grew up in Sweden."],dialogueContainer,abigail.def);
        await playDialogueSequence(["Oooh, you must like island hopping, too."], dialogueContainer, "reemus", true);
    } else {
        score=0;
        if(selection == 4) await playDialogueSequence(["..."], dialogueContainer, abigail.worried, false, 500); 
        await playDialogueSequence(["Wrong po. Ang ibig-sabihin ng hiin ka naka-istar it kato ay saan ka nakatira dati."], dialogueContainer, "reemus", true);
    }
    phraseConnectionScore+=score;

    ({selection, score} = await playChoiceDialogueSequence(["Sa uno ka kag abot?"], "reemus", [
        "Kailan ka lang dumating?",
        "Bakit ngayon ka lang?",
        "Gaano ka na katagal rito?"
    ]));
    if(selection == 1) {
        phraseWordsObtained++;
        addTextToGlossary(2,"Sa uno ka kag abot? | ", glossaryItems[2]["Sa uno ka kag abot?"], progressStatus==7);
        await playDialogueSequence(["Correct! Kailan ka lang dumating?"], dialogueContainer, "reemus", true);
        await playDialogueSequence(["This day lang din."],dialogueContainer,abigail.def);
    } else {
        score=0;
        if(selection == 4) await playDialogueSequence(["..."], dialogueContainer, abigail.worried, false, 500); 
        await playDialogueSequence(["Nooo, ibig-sabihin non, kailan ka lang dumating?"], dialogueContainer, "reemus", true);
    }
    phraseConnectionScore+=score;

    ({selection, score} = await playChoiceDialogueSequence(["Nasadyahan ba kamo sa inrong gala?"], "reemus", [
        "Natutuwa ba kayo sa gala niyo?",
        "Natutuwa ba kayo sa nangyayari ngayon?",
        "Napakalayo na ng narating niyo?"
    ]));
    if(selection == 1) {
        phraseWordsObtained++;
        addTextToGlossary(2,"Nasadyahan ba kamo sa inrong gala? | ", glossaryItems[2]["Nasadyahan ba kamo sa inrong gala?"], progressStatus==7);
        await playDialogueSequence(["Yes! Ang galing! Totoo bang dayuhan ka rito?"], dialogueContainer, "reemus", true);
        await playDialogueSequence(["Lucky guess? HAHAHA. And yes btw, nag i-enjoy kami."],dialogueContainer,abigail.smiling);
    } else {
        score=0;
        if(selection == 4) await playDialogueSequence(["..."], dialogueContainer, abigail.worried, false, 500); 
        await playDialogueSequence(["Nooo, ibig-sabihin non, natutuwa ba kayo sa gala niyo?"], dialogueContainer, "reemus", true);
    }
    phraseConnectionScore+=score;
    if(progressStatus == 7) progressStatus++;
    showGameResultScreen(phraseConnectionScore,phraseWordsObtained);
    await playDialogueSequence(["Napaka-bangis naman."], dialogueContainer, "reemus", true);
    await playDialogueSequence(["Grabe sa bangis. Thank you."],dialogueContainer,abigail.smiling);
    await playDialogueSequence(["Thanks for helping her learn some phrases in ASI, Reemus! We'll be going nowww. Ingat ka!"],dialogueContainer,kite.laughing);
    await playDialogueSequence(["No problem, dude. It's nice meeting you guys. Ingat kayo!"], dialogueContainer, "reemus", true);
    await playDialogueSequence(["Abi, Kite, and Reemus bid their goodbyes and went their separate ways for their own adventures."],dialogueContainer);
    await loading(() => {
        cutscenePanelEight.style.display = "none";
        fadeOutAudio("bgms/calatrava");
        if(progressStatus == 7) progressStatus++;
        showMap(6);
    });
}

async function playCutsceneSanAndres() {
    playAudio("bgms/sanAndres", true, true);
    showHowtoPlayScreen("asi_voice_connection");
    useBackgroundImage(cutscenePanelNine, "sanAndres");
    await playDialogueSequence(["After their island-hopping trip the day before, Kite and Abi headed toward San Andres, taking a break at a seaside spot to rest before continuing the long journey home."],dialogueContainer);
    await playDialogueSequence(["Wheeew, kapoy!"],dialogueContainer,kite.laughing);
    await playDialogueSequence(["Hmm. Ano salita nila rito?"],dialogueContainer,abigail.def);
    await playDialogueSequence(["Oh? Ah, ONHAN ang salita nila rito sa San Andres."],dialogueContainer,kite.def);
    await playDialogueSequence(["Ganon ba."],dialogueContainer,abigail.def);
    await playDialogueSequence(["Why? Expecting someone to teach you ASI here?"],dialogueContainer,kite.laughing);
    await playDialogueSequence(["Sanaaaa"],dialogueContainer,abigail.def);
    await playDialogueSequence(["WAHAHAHHAHHAHAHAHHAHH"],dialogueContainer,kite.laughing);
    await playDialogueSequence(["???"],dialogueContainer,abigail.worried);
    await playDialogueSequence(["Hahanap ka pa ng iba, eh nandito naman ako."],dialogueContainer,kite.laughing);
    await playDialogueSequence(["Yuck???"],dialogueContainer,abigail.smug);
    await playDialogueSequence(["Dali na! QUESTION NUMBER ONE!"],dialogueContainer,kite.laughing);
    let voiceScore = 0;
    let voiceWordsObtained = 0;
    fadeOutAudio("bgms/sanAndres");
    useBackgroundImage(voiceChallengeScreen, "sanAndres")
    let {selection, score} = await showAudioChallenge("asi","biyahe" ,[
        "Kamusta ang biyahe so far?",
        "Kamusta pakiramdam mo?",
        "Kamusta yung kinain natin kanina?"
    ]);
    if(selection == 1) {
        voiceWordsObtained++;
        addTextToGlossary(2,"Kumusta ra kag inro byahe ngasing? | ", glossaryItems[2]["Kumusta ra kag inro byahe ngasing?"], progressStatus==8);
        await playDialogueSequence(["Tama! So, kamusta nga ba?"],dialogueContainer,kite.def);
        await playDialogueSequence(["Thrilling!"],dialogueContainer,abigail.smiling);
    } else {
        score=0;
        if(selection == 4) await playDialogueSequence(["..."], dialogueContainer, abigail.worried, false, 500);
        await playDialogueSequence(["ER, ER! Wrong answer."], dialogueContainer, kite.def);
    }
    voiceScore+=score;

    ({selection, score} = await showAudioChallenge("asi","riin" ,[
        "Paborito mong lugar na napuntahan natin?",
        "Saang lugar paborito mo?",
        "Pinakapaborito mong stop over?"
    ]));
    if(selection == 1) {
        voiceWordsObtained++;
        addTextToGlossary(2,"Riin kag imo paboritong lugar nak ato napasyaran? | ", glossaryItems[2]["Riin kag imo paboritong lugar nak ato napasyaran?"], progressStatus==8);
        await playDialogueSequence(["Correct! Any favs?"],dialogueContainer,kite.def);
        await playDialogueSequence(["Ferrol!"], dialogueContainer, abigail.def, true);
    } else {
        score=0;
        if(selection == 4) await playDialogueSequence(["..."], dialogueContainer, abigail.worried, false, 500);
        await playDialogueSequence(["Hindi paborito ang clue!"], dialogueContainer, kite.def);
    }
    voiceScore+=score;

    ({selection, score} = await showAudioChallenge("asi","mapili" ,[
        "Kung may isa pang lugar na gusto mong balikan, ano 'yun?",
        "Kung may isang lugar na gusto mong tirhan, ano 'yon?",
        "Kung may lugar ka na pipiliin na babalik, balikan mo, ano 'yon?"
    ]));
    if(selection == 1) {
        voiceWordsObtained++;
        addTextToGlossary(2,"Kung mapili kat usang lugar nak imo ibalikan, ano kato? | ", glossaryItems[2]["Kung mapili kat usang lugar nak imo ibalikan, ano kato"], progressStatus==8);
        await playDialogueSequence(["Tama! Your answer?"],dialogueContainer,kite.def);
        await playDialogueSequence(["I'll still go back to our hometown, Odiongan. Doon lumaki si Mama."],dialogueContainer,abigail.def);
    } else {
        score=0;
        if(selection == 4) await playDialogueSequence(["..."], dialogueContainer, abigail.worried, false, 500);
        await playDialogueSequence(["WRONGGGG. Galingan mo Abs! Asi ka ahy."], dialogueContainer, kite.def);
    }
    voiceScore+=score;

    ({selection, score} = await showAudioChallenge("asi","hanra",[
        "Handa ka pa ba para sa isa pang huling adventure?",
        "Handa ka na ba umuwi pagkatapos ng huling nating adventure?",
        "Handa ka na ba tapusin adventure natin sa ngayon?"
    ]));
    if(selection == 1) {
        voiceWordsObtained++;
        addTextToGlossary(2,"Hanra ey baga kamo sa ato panghuling adventure? | ", glossaryItems[2]["Hanra ey baga kamo sa ato panghuling adventure?"], progressStatus==8);
        await playDialogueSequence(["Yes! Handa ka na ba?"],dialogueContainer,kite.def);
        await playDialogueSequence(["Oo, rated Kite HAHAHHAA"],dialogueContainer,abigail.smiling);
    } else {
        score=0;
        if(selection == 4) await playDialogueSequence(["..."], dialogueContainer, abigail.worried, false, 500);
        await playDialogueSequence(["Parang hindi ka pa handa, eh."], dialogueContainer, kite.def);
    }
    voiceScore+=score;
    await showGameResultScreen(voiceScore, voiceWordsObtained);
    playAudio("bgms/sanAndres", true ,true)
    await playDialogueSequence(["See, that wasn't so hard."],dialogueContainer,kite.laughing);
    await playDialogueSequence(["Oo na, salamat."],dialogueContainer,abigail.smiling);
    await playDialogueSequence(["Ready to go, fr?"],dialogueContainer,kite.def);
    await playDialogueSequence(["Let's."],dialogueContainer,abigail.smiling);
    await loading(() => {
        cutscenePanelEight.style.display = "none";
        fadeOutAudio("bgms/sanAndres");
        if(progressStatus == 8) progressStatus++;
        showMap(7);
    });
}

async function playCutSceneOdiongan() {
    playAudio("bgms/odiongan", true, true);
    showHowtoPlayScreen("asi_memory_match");
    useBackgroundImage(cutscenePanelTen, "odiongan");
    await playDialogueSequence(["The long drive through San Andres left Abi and Kite craving something sweet to eat and something cold to drink. So, Kite decided to take them to the one place he knew Abi would always want to return to"], dialogueContainer);
    await playDialogueSequence(["Welcome to Vruno's! Promise, worth it yung mga drinks nila and pastries nila dito, Abi. Choose whatever you like, treats' on me!"],dialogueContainer,kite.def);
    useBackgroundImage(cutscenePanelTen, "vrunos");
    await playDialogueSequence(["Talaga ba? Sige! Hmmm.. What about a banana berry and chocolate cake?"],dialogueContainer,abigail.smiling);
    await playDialogueSequence(["Alright!"],dialogueContainer,kite.def);
    await playDialogueSequence(["Kite?! Didn't expect to see you here. Kamusta?"],dialogueContainer,"yumieh", true);
    await playDialogueSequence(["Uy, Yums! Looking pretty as usual, ah. Ito! Kagagaling lang namin sa San Andres. Before that, nag Lapus-Lapus Beach kami nung isang araw!"],dialogueContainer,kite.def);
    await playDialogueSequence(["Lapus-Lapus Beach? Naks, sanaol nakakagala HAHAHA. Sino siya? Gf mo?"],dialogueContainer,"yumieh", true);
    await playDialogueSequence(["Right, where are my manners? Abi, si Yumieh pala, college friend ko. We met nung nag perform siya once sa Rave Party. Napaka-angas niya kumanta ng Still Into You ng Paramore! Yumieh, meet Abi, gf ko este childhood friend ko hehe."],dialogueContainer,kite.def);
    await playDialogueSequence(["Over naman sa info HAHAHA. Hi Abi! Nice meeting you."],dialogueContainer,"yumieh", true);
    await playDialogueSequence(["Hello"],dialogueContainer,abigail.smiling);
    await playDialogueSequence(["Ah since dito rin naman kayo mag iistay for a while. Can y'all help me with these flashcards I made for my students? Tinuturuan ko kasi sila ng ASI at Tagalog. Can you guess and match the correct translation sa flashcards, and tell me if okay siya?"],dialogueContainer,"yumieh", true);
    await playDialogueSequence(["You asked for the right people, Yums! Ready ka na, Abi?"],dialogueContainer,kite.def);
    await playDialogueSequence(["Ha?! S-sure?"],dialogueContainer,abigail.smiling);
    selectedDialect = 2;
    await loading(() => {
        fadeOutAudio("bgms/odiongan");
    });
    await playFlipGame(() => {
        playAudio("bgms/odiongan",true, true);
        if(progressStatus == 9) progressStatus++;
    });
    await playDialogueSequence(["Whew! Okay na siya, Yums! Maganda."],dialogueContainer,abigail.smiling);
    await playDialogueSequence(["Talaga?! Thank you so muchhh."],dialogueContainer,"yumieh", true);
    await playDialogueSequence(["Baka kaibigan ko 'yan, Yums!"],dialogueContainer,kite.confident);
    await playDialogueSequence(["Kaibigan o ka-ibigan? Mwehehe."],dialogueContainer,"yumieh", true);
    await playDialogueSequence(["H-Ha? Pinagsasabi mo 'tol."],dialogueContainer,kite.cmon);
    await playDialogueSequence(["Wala! HAHAHA thanks sa help, Abi! Mauna na ako ah. Tawag na ako ng asawa ko eh."],dialogueContainer,"yumieh", true);
    await playDialogueSequence(["Sigeeee!"],dialogueContainer,abigail.smiling);
    await playDialogueSequence(["Bye Yums!"],dialogueContainer,kite.def);
    useBackgroundImage(cutscenePanelTen, "abihouse");
    await playDialogueSequence(["Abi and Kite finally arrived home at Ligaya, Odiongan. Where Abi's home resides."], dialogueContainer);
    await playDialogueSequence(["Touch down sa balay ni Abi!"],dialogueContainer,kite.laughing);
    await playDialogueSequence(["Grabeng around Tablas 'yon! Ang saya! Ang dami ko rin natutunan!"],dialogueContainer,abigail.smiling);
    await playDialogueSequence(["WHAHAHHAHAH I'm so glad you enjoyed the trip, Abi! I'm happy you finally got to see what Tablas is like, experience the people of Romblon, and discover how beautiful and unique the languages are in each place."],dialogueContainer,kite.laughing);
    await playDialogueSequence(["True! It made me realize how important it is to keep speaking our language and stay connected to our roots. Thank you so much, Kite; I really appreciate you driving for the whole trip. This is definitely something I'll keep forever."],dialogueContainer,abigail.smiling);
    await playDialogueSequence(["You're very much welcome, Abigail. Well, Uwi na ako ah? See you around?"],dialogueContainer,kite.laughing);
    await playDialogueSequence(["See you!"],dialogueContainer,abigail.smiling);
    fadeOutAudio("bgms/odiongan");
    await loading(async () => {
        cutscenePanelTen.style.display = "none";
        await showCredits();
    });
}
async function playFlipGame(nextScene = () => {}) {
    cleanupFlipGame();
    assignCardWords(dialects[selectedDialect], translated[selectedDialect]);
    useBackgroundImage(cardFlipScreen);
    playAudio("bgms/cardGame", true, true);
    return new Promise((resolve) => {
        const observer = new MutationObserver(() => {
            if (gameResultScreen.style.display === "none" && selectedDialect === 404) {
                observer.disconnect();
                fadeOutAudio("bgms/cardGame");
                nextScene();
                resolve();
            }
        });

        observer.observe(gameResultScreen, { attributes: true, attributeFilter: ["style"] });
    });
}

function showMap(pinCount = 1, callback = () => {}) {
    mapContainer.style.display = "flex";
    mainMenuScreen.style.display = "none";
    if(pinCount == 8) {
        for(i = 0; i < pins.length; i++) {
            pins[i].style.filter = "drop-shadow(2px 2px 1px rgba(0, 0, 0, 0.6))";
            pins[i].style.display = "flex";
        }
        callback();
        return;
    }
    for(i = 0; i < pinCount; i++) {
        if(i != pinCount-1) pins[i].style.filter = "drop-shadow(2px 2px 1px rgba(0, 0, 0, 0.6)) grayscale(100%) brightness(1.75)";
        pins[i].style.display = "flex";
    }
    callback();
}
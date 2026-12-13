(() => {
    'use strict';

    const canvas = document.getElementById('game-canvas');
    const ctx = canvas.getContext('2d');
    const canvasWrap = document.getElementById('canvas-wrap');
    const overlay = document.getElementById('game-overlay');
    const toast = document.getElementById('toast');
    const keys = new Set();
    const chapters = [
        {name:'ЛАБОРАТОРИЯ', subtitle:'ПРОЛОГ · ДОСТУП ОТКРЫТ', icon:'⌘'},
        {name:'КВАНТОВЫЙ САД', subtitle:'СЛОЙ 02 · ЗАБЛОКИРОВАН', icon:'❋'},
        {name:'ГОРОД ТЕНЕЙ', subtitle:'СЛОЙ 03 · ЗАБЛОКИРОВАН', icon:'▧'},
        {name:'ЯДРО МАШИНЫ', subtitle:'СЛОЙ 04 · ЗАБЛОКИРОВАН', icon:'◈'},
        {name:'ДВЕ ЖИЗНИ', subtitle:'ФИНАЛ · ЗАБЛОКИРОВАН', icon:'∞'}
    ];
    const levels = [
      {
        kicker:'УРОВЕНЬ 01 / ЗНАКОМСТВО',
        chapterTitle:'Лаборатория. Сбой.',
        sectionLabel:'ПРОЛОГ',
        theme:'lab',
        intro:'Перед первым шлюзом машина оставила пустую чашу. В записи Эрвина сказано: «Она откликается только на настоящий вес».',
        title:'Не та коробка',
        objective:'Разбуди чашу у шлюза. Найди секрет.',
        story:'«Я не подопытный. Я построил эту коробку. И, кажется, сам в неё себя запер. Даже двери здесь помнят вес».',
        width: 2070,
        challengeTime: 60,
        floorY: 420,
        start: {x: 54, y: 382},
        exit: {x: 1975, y: 382},
        platforms: [
            {x:0,y:420,w:445,h:80},{x:520,y:420,w:485,h:80},{x:1085,y:420,w:365,h:80},{x:1515,y:420,w:555,h:80},
            {x:610,y:340,w:100,h:60},{x:905,y:330,w:105,h:70},{x:1120,y:340,w:100,h:60},{x:1680,y:330,w:110,h:70}
        ],
        barriers: [
            {x:280,y:0,w:34,h:420,type:'vent',blocks:['solid','liquid']},
            {x:470,y:0,w:22,h:420,type:'door',blocks:['solid','liquid','gas'],doorId:'mass'},
            {x:610,y:0,w:22,h:420,type:'squeeze',blocks:['solid','gas']},
            {x:805,y:0,w:36,h:420,type:'vent',blocks:['solid','liquid']},
            {x:1240,y:0,w:22,h:420,type:'squeeze',blocks:['solid','gas']},
            {x:1515,y:0,w:34,h:420,type:'vent',blocks:['solid','liquid']}
        ],
        hazards: [
            {x:950,y:395,w:28,h:25,phase:'solid'},
            {x:1390,y:395,w:30,h:25,phase:'solid'}
        ],
        checkpointX: 870,
        artifact: {x:1163,y:280},
        relays:[
            {id:'mass',x:420,y:402,phase:'solid',groundedOnly:true,radius:34,holdFrames:24,hint:'Чаша просит настоящий вес.'}
        ],
        exitHint:'Шлюз впереди всё ещё ждёт ответа.'
      },
      {
        kicker:'УРОВЕНЬ 02 / КВАНТОВЫЙ САД',
        chapterTitle:'Квантовый сад. Рост.',
        sectionLabel:'СЛОЙ',
        theme:'garden',
        intro:'На стебле вырезана последовательность: «Тяжёлое будит корень. Текучее находит ручей. Лёгкое касается пыльцы».',
        title:'Пыльца возможного',
        objective:'Восстанови три сигнала в правильном порядке.',
        story:'«Здесь каждый путь распускается сразу в нескольких вариантах. Корни, вода и пыльца помнят разный ритм».',
        width: 2180,
        challengeTime: 70,
        floorY: 420,
        start: {x: 54, y: 382},
        exit: {x: 2085, y: 382},
        platforms: [
            {x:0,y:420,w:405,h:80},{x:475,y:420,w:405,h:80},{x:950,y:420,w:390,h:80},{x:1430,y:420,w:750,h:80},
            {x:560,y:340,w:115,h:60},{x:805,y:330,w:105,h:70},{x:1085,y:340,w:115,h:60},
            {x:1330,y:320,w:105,h:90},{x:1710,y:330,w:120,h:80}
        ],
        barriers: [
            {x:300,y:0,w:34,h:420,type:'vent',blocks:['solid','liquid']},
            {x:445,y:0,w:22,h:420,type:'door',blocks:['solid','liquid','gas'],doorId:'root'},
            {x:570,y:0,w:22,h:420,type:'squeeze',blocks:['solid','gas']},
            {x:760,y:0,w:36,h:420,type:'vent',blocks:['solid','liquid']},
            {x:1040,y:0,w:22,h:420,type:'door',blocks:['solid','liquid','gas'],doorId:'stream'},
            {x:1110,y:0,w:22,h:420,type:'squeeze',blocks:['solid','gas']},
            {x:1530,y:0,w:34,h:420,type:'vent',blocks:['solid','liquid']},
            {x:1380,y:0,w:22,h:420,type:'door',blocks:['solid','liquid','gas'],doorId:'pollen'},
            {x:1810,y:0,w:22,h:420,type:'squeeze',blocks:['solid','gas']}
        ],
        hazards: [
            {x:970,y:395,w:28,h:25,phase:'solid'},
            {x:1600,y:395,w:30,h:25,phase:'solid'}
        ],
        checkpointX: 825,
        artifact: {x:1210,y:230},
        relays:[
            {id:'root',x:370,y:402,phase:'solid',groundedOnly:true,radius:34,holdFrames:24,hint:'Корень не поднимается без веса.'},
            {id:'stream',x:1000,y:404,phase:'liquid',groundedOnly:true,radius:34,holdFrames:24,hint:'Ручей отвечает только текучей форме.'},
            {id:'pollen',x:1260,y:230,phase:'gas',radius:38,holdFrames:24,hint:'Пыльца колышется выше земли.'}
        ],
        exitHint:'Сад не откроет выход, пока сигналы не прозвучат по порядку.'
      },
      {
        kicker:'УРОВЕНЬ 03 / ГОРОД ТЕНЕЙ',
        chapterTitle:'Город теней. Наблюдение.',
        sectionLabel:'СЛОЙ',
        theme:'city',
        intro:'Городской архив хранит три отметки: «Тяжесть гасит глаз. Течение проходит под ним. Воздух касается крыши».',
        title:'Город, который смотрит',
        objective:'Отключи дозор, доберись до стока и крыши.',
        story:'«У каждой тени здесь есть глаза. Я построил этот город, чтобы спрятаться от машины — и научил его искать меня».',
        width:2450,
        challengeTime:80,
        floorY:420,
        start:{x:54,y:382},
        exit:{x:2350,y:382},
        platforms:[
            {x:0,y:420,w:510,h:80},{x:510,y:420,w:400,h:80},{x:970,y:420,w:430,h:80},
            {x:1460,y:420,w:430,h:80},{x:1950,y:420,w:500,h:80},
            {x:575,y:320,w:125,h:60},{x:1050,y:320,w:120,h:60},
            {x:1600,y:320,w:130,h:60},{x:2070,y:320,w:125,h:60}
        ],
        barriers:[
            {x:275,y:0,w:34,h:420,type:'vent',blocks:['solid','liquid']},
            {x:500,y:0,w:22,h:420,type:'squeeze',blocks:['solid','gas']},
            {x:810,y:0,w:22,h:420,type:'door',blocks:['solid','liquid','gas'],doorId:'watch'},
            {x:850,y:0,w:36,h:420,type:'vent',blocks:['solid','liquid']},
            {x:1110,y:0,w:22,h:420,type:'squeeze',blocks:['solid','gas']},
            {x:1500,y:0,w:34,h:420,type:'vent',blocks:['solid','liquid']},
            {x:1780,y:0,w:22,h:420,type:'squeeze',blocks:['solid','gas']},
            {x:1420,y:0,w:22,h:420,type:'door',blocks:['solid','liquid','gas'],doorId:'drain'},
            {x:1940,y:0,w:22,h:420,type:'door',blocks:['solid','liquid','gas'],doorId:'roof'},
            {x:2075,y:0,w:34,h:420,type:'vent',blocks:['solid','liquid']}
        ],
        hazards:[
            {x:1000,y:395,w:28,h:25,phase:'solid'},
            {x:1660,y:395,w:30,h:25,phase:'solid'}
        ],
        observers:[
            {x:690,y:74,zone:{x:580,y:90,w:205,h:330},cycle:300,activeFrames:150,offset:0},
            {x:1285,y:72,zone:{x:1170,y:90,w:210,h:330},cycle:330,activeFrames:165,offset:115}
        ],
        checkpointX:740,
        artifact:{x:1870,y:205},
        relays:[
            {id:'watch',x:720,y:402,phase:'solid',groundedOnly:true,radius:34,holdFrames:24,hint:'Пластина ждёт тяжёлого шага.'},
            {id:'drain',x:1382,y:404,phase:'liquid',groundedOnly:true,radius:34,holdFrames:24,hint:'Сток отвечает на текучий сигнал.'},
            {id:'roof',x:1908,y:240,phase:'gas',radius:38,holdFrames:24,hint:'Последняя отметка выше улицы.'}
        ],
        exitHint:'Дозор ещё не отключён полностью.'
      },
      {
        kicker:'УРОВЕНЬ 04 / ЯДРО МАШИНЫ',
        chapterTitle:'Ядро машины. Импульс.',
        sectionLabel:'СЛОЙ',
        theme:'core',
        intro:'В ядре повторяется фраза: «Искра — вес — течение». Импульсные поля показывают, когда можно удержать каждый сигнал.',
        title:'Сердце на таймере',
        objective:'Поднимись на потоке газа, нажми плиту и проведи жидкость по каналу.',
        story:'«Ядро помнит каждое моё решение. Оно бьётся в такт двум версиям меня — и обе просят остаться».',
        width:2600,
        challengeTime:90,
        floorY:420,
        start:{x:54,y:382},
        exit:{x:2510,y:382},
        platforms:[
            {x:0,y:420,w:430,h:80},{x:495,y:420,w:430,h:80},{x:990,y:420,w:430,h:80},
            {x:1485,y:420,w:430,h:80},{x:1980,y:420,w:620,h:80},
            {x:555,y:320,w:110,h:60},{x:1070,y:320,w:115,h:60},
            {x:1570,y:320,w:115,h:60},{x:2075,y:320,w:120,h:60}
        ],
        barriers:[
            {x:300,y:0,w:34,h:420,type:'vent',blocks:['solid','liquid']},
            {x:580,y:0,w:22,h:420,type:'door',blocks:['solid','liquid','gas'],doorId:'spark'},
            {x:650,y:0,w:22,h:420,type:'squeeze',blocks:['solid','gas']},
            {x:950,y:0,w:34,h:420,type:'vent',blocks:['solid','liquid']},
            {x:1225,y:0,w:22,h:420,type:'door',blocks:['solid','liquid','gas'],doorId:'weight'},
            {x:1250,y:0,w:22,h:420,type:'squeeze',blocks:['solid','gas']},
            {x:1550,y:0,w:34,h:420,type:'vent',blocks:['solid','liquid']},
            {x:1850,y:0,w:22,h:420,type:'squeeze',blocks:['solid','gas']},
            {x:2130,y:0,w:22,h:420,type:'door',blocks:['solid','liquid','gas'],doorId:'current'},
            {x:2200,y:0,w:34,h:420,type:'vent',blocks:['solid','liquid']}
        ],
        hazards:[
            {x:430,y:0,w:25,h:420,phase:'gas',cycle:240,activeFrames:145,offset:0},
            {x:1085,y:0,w:25,h:420,phase:'gas',cycle:270,activeFrames:150,offset:105},
            {x:1665,y:0,w:25,h:420,phase:'gas',cycle:250,activeFrames:140,offset:175}
        ],
        fields:[
            {id:'updraft',x:480,y:125,w:100,h:175,phase:'gas',forceY:-.65,label:'ВОСХОДЯЩИЙ ПОТОК'},
            {id:'current',x:1985,y:376,w:130,h:44,phase:'liquid',forceX:.18,label:'ЖИДКОСТНОЙ КАНАЛ'}
        ],
        checkpointX:990,
        artifact:{x:2055,y:235},
        relays:[
            {id:'spark',x:520,y:205,phase:'gas',requiresField:'updraft',radius:38,holdFrames:24,hint:'Искра требует восходящего потока.'},
            {id:'weight',x:1200,y:402,phase:'solid',groundedOnly:true,radius:34,holdFrames:24,hint:'Второй сигнал требует веса.'},
            {id:'current',x:2050,y:404,phase:'liquid',requiresField:'current',groundedOnly:true,radius:34,holdFrames:24,hint:'Последний импульс — текучий.'}
        ],
        exitHint:'Ядро не примет ответ, пока не настроен весь ритм.'
      },
      {
        kicker:'УРОВЕНЬ 05 / ФИНАЛ',
        chapterTitle:'Две жизни. Выбор.',
        sectionLabel:'ФИНАЛ',
        theme:'ending',
        intro:'Последняя запись перевёрнута: «Сначала течение. Потом воздух. В конце останется только вес».',
        title:'Кто останется?',
        objective:'Собери эхо в обратном порядке и сделай выбор.',
        story:'«Я хотел вернуть прежнего себя. Но, может быть, цельность — не единственный способ быть настоящим».',
        width:2500,
        challengeTime:90,
        floorY:420,
        start:{x:54,y:382},
        exit:{x:2400,y:382},
        platforms:[
            {x:0,y:420,w:420,h:80},{x:480,y:420,w:430,h:80},{x:975,y:420,w:430,h:80},
            {x:1470,y:420,w:430,h:80},{x:1965,y:420,w:535,h:80},
            {x:535,y:320,w:115,h:60},{x:1035,y:320,w:120,h:60},
            {x:1535,y:320,w:120,h:60},{x:2025,y:320,w:120,h:60}
        ],
        barriers:[
            {x:290,y:0,w:34,h:420,type:'vent',blocks:['solid','liquid']},
            {x:610,y:0,w:22,h:420,type:'squeeze',blocks:['solid','gas']},
            {x:820,y:0,w:22,h:420,type:'door',blocks:['solid','liquid','gas'],doorId:'flow'},
            {x:900,y:0,w:34,h:420,type:'vent',blocks:['solid','liquid']},
            {x:1240,y:0,w:22,h:420,type:'squeeze',blocks:['solid','gas']},
            {x:1420,y:0,w:22,h:420,type:'door',blocks:['solid','liquid','gas'],doorId:'air'},
            {x:1540,y:0,w:34,h:420,type:'vent',blocks:['solid','liquid']},
            {x:1850,y:0,w:22,h:420,type:'squeeze',blocks:['solid','gas']},
            {x:2120,y:0,w:22,h:420,type:'door',blocks:['solid','liquid','gas'],doorId:'mass-final'},
            {x:2140,y:0,w:34,h:420,type:'vent',blocks:['solid','liquid']}
        ],
        hazards:[
            {x:1080,y:395,w:28,h:25,phase:'solid'},
            {x:1730,y:395,w:30,h:25,phase:'solid'}
        ],
        observers:[
            {x:2055,y:75,zone:{x:1920,y:90,w:195,h:330},cycle:280,activeFrames:140,offset:65}
        ],
        checkpointX:1470,
        artifact:{x:2200,y:175},
        relays:[
            {id:'flow',x:730,y:404,phase:'liquid',groundedOnly:true,radius:34,holdFrames:24,hint:'Первое эхо тянется по низкому руслу.'},
            {id:'air',x:1350,y:225,phase:'gas',radius:38,holdFrames:24,hint:'Второе эхо висит над разрывом.'},
            {id:'mass-final',x:2080,y:402,phase:'solid',groundedOnly:true,radius:34,holdFrames:24,hint:'Последний ответ должен иметь вес.'}
        ],
        exitHint:'Машина ждёт полного эха.',
        transitionText:'У машины больше нет чужого голоса. Осталось решить, какой ответ дать самому себе.'
      }
    ];
    let level = levels[0];

    const phaseOrder = ['solid','liquid','gas'];
    const phaseDetails = {
        solid: {name:'ТВЁРДОЕ', symbol:'■', width:28, height:38, color:'#ff7659'},
        liquid: {name:'ЖИДКОСТЬ', symbol:'≈', width:18, height:16, color:'#49d7d2'},
        gas: {name:'ГАЗ', symbol:'◌', width:18, height:18, color:'#b49cff'}
    };
    const settingsKey = 'quantum-lab-settings';
    const defaultBindings = {left:'KeyA',right:'KeyD',jump:'KeyW',phase:'Space'};
    const bindingNames = {left:'Влево',right:'Вправо',jump:'Прыжок',phase:'Смена формы'};
    const allowedBinding = /^(Key[A-Z]|Digit[0-9]|Space)$/;
    const reservedBindings = new Set(['KeyP','KeyR']);
    const canBind = (code) => allowedBinding.test(code) && !reservedBindings.has(code);
    function readSettings() {
        let saved = {};
        const value = localStorage.getItem(settingsKey);
        if (value) {
            try {
                saved = JSON.parse(value);
            } catch (error) {
                console.warn('Настройки игры повреждены и будут сброшены:', error);
            }
        }
        if (!saved || typeof saved !== 'object') saved = {};
        const bindings = {...defaultBindings};
        const used = new Set();
        const alternatives = ['KeyQ','KeyE','KeyJ','KeyK','KeyL','KeyU','KeyI','KeyO','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'];
        Object.keys(defaultBindings).forEach((action) => {
            const candidate = saved.bindings && saved.bindings[action];
            if (typeof candidate === 'string' && canBind(candidate) && !used.has(candidate)) {
                bindings[action] = candidate;
            } else if (used.has(bindings[action])) {
                const fallback = alternatives.find((code) => !used.has(code));
                if (fallback) bindings[action] = fallback;
            }
            used.add(bindings[action]);
        });
        return {
            difficulty: saved.difficulty === 'story' ? 'story' : 'standard',
            reduceMotion: typeof saved.reduceMotion === 'boolean'
                ? saved.reduceMotion
                : window.matchMedia('(prefers-reduced-motion: reduce)').matches,
            bindings
        };
    }
    const settings = readSettings();
    const readStarCount = (value) => Math.max(0, Math.min(3, Number(value) || 0));
    const legacyBestStars = readStarCount(localStorage.getItem('quantum-lab-stars'));
    const bestStarsByLevel = levels.map((_, index) => {
        const key = `quantum-lab-level-${index}-stars`;
        const savedStars = localStorage.getItem(key);
        const stars = savedStars === null ? (index === 0 ? legacyBestStars : 0) : readStarCount(savedStars);
        if (savedStars === null && index === 0 && stars > 0) localStorage.setItem(key, String(stars));
        return stars;
    });
    const savedUnlockedLevel = Number(localStorage.getItem('quantum-lab-unlocked-level'));
    let unlockedLevel = Math.max(legacyBestStars > 0 ? 1 : 0,
        Number.isInteger(savedUnlockedLevel) ? Math.min(levels.length - 1, Math.max(0, savedUnlockedLevel)) : 0);
    if (unlockedLevel > 0) localStorage.setItem('quantum-lab-unlocked-level', String(unlockedLevel));
    const challengeRecords = levels.map((_, index) => {
        const prefix = `quantum-lab-level-${index}-challenge-`;
        const time = Number(localStorage.getItem(`${prefix}time`));
        return {
            artifact: localStorage.getItem(`${prefix}artifact`) === 'true',
            clean: localStorage.getItem(`${prefix}clean`) === 'true',
            bestTime: Number.isFinite(time) && time > 0 ? time : null
        };
    });
    let currentLevelIndex = 0;
    let running = false;
    let paused = false;
    let overlayMode = 'start';
    let phase = 'solid';
    let previousTime = 0;
    let elapsed = 0;
    let cameraX = 0;
    let frame = 0;
    let toastUntil = 0;
    let soundOn = false;
    let audioContext;
    let player;
    let artifactCollected = false;
    let activatedRelays = new Set();
    let relayIndex = 0;
    let relayCharge = 0;
    let lastRelayHint = null;
    let hintIndex = 0;
    let lastProgressAt = 0;
    let checkpointReached = false;
    let bindingAction = null;
    let stars = [];

    function resetLevel() {
        running = false;
        paused = false;
        keys.clear();
        toast.textContent = '';
        toast.classList.remove('visible');
        phase = 'solid';
        elapsed = 0;
        frame = 0;
        cameraX = 0;
        artifactCollected = false;
        checkpointReached = false;
        activatedRelays = new Set();
        relayIndex = 0;
        relayCharge = 0;
        lastRelayHint = null;
        hintIndex = 0;
        lastProgressAt = 0;
        player = {
            x: level.start.x, y: level.start.y, w: phaseDetails.solid.width, h: phaseDetails.solid.height,
            vx: 0, vy: 0, facing: 1, grounded: false, coyote: 0, jumpBuffer: 0,
            lives: settings.difficulty === 'story' ? 5 : 3, deaths: 0, switches: 0, invulnerable: 0, checkpoint: {...level.start}
        };
        stars = Array.from({length: 100}, (_, i) => ({
            x: (i * 193 + i * i * 17) % level.width,
            y: 20 + (i * 73 + i * i * 11) % 310,
            r: i % 9 === 0 ? 1.4 : .6 + (i % 4) * .2,
            a: .22 + (i % 6) * .09
        }));
        document.getElementById('timer-value').textContent = '00:00';
        document.getElementById('star-preview').textContent = '☆☆☆';
        updateProgressUI();
        updateHintButton();
        document.getElementById('pause-button').textContent = 'Ⅱ';
        document.getElementById('ending-choices').hidden = true;
        document.getElementById('overlay-action').hidden = false;
        updatePhaseUI();
        updateLives();
        draw();
    }

    function buildChapterButtons() {
        const list = document.getElementById('chapter-list');
        list.innerHTML = '';
        chapters.forEach((chapter, index) => {
            const available = index < levels.length && index <= unlockedLevel;
            const selected = index === currentLevelIndex;
            const ending = localStorage.getItem('quantum-lab-ending');
            const completedEnding = index === levels.length - 1 && localStorage.getItem('quantum-lab-complete') === 'true';
            const subtitle = available && completedEnding
                ? `ФИНАЛ · ${ending === 'one' ? 'ЦЕЛЬНОСТЬ' : 'ДВЕ ЖИЗНИ'}`
                : available && index > 0
                ? `${index === levels.length - 1 ? 'ФИНАЛ' : `СЛОЙ 0${index + 1}`} · ДОСТУП ОТКРЫТ`
                : index >= levels.length ? 'СКОРО · В РАЗРАБОТКЕ' : chapter.subtitle;
            const button = document.createElement('button');
            button.className = `chapter-button${selected ? ' active' : ''}`;
            button.type = 'button';
            button.disabled = !available;
            button.setAttribute('aria-current', selected ? 'step' : 'false');
            button.setAttribute('aria-label', `${chapter.name}, ${subtitle}`);
            button.innerHTML = `<span class="chapter-icon" aria-hidden="true">${chapter.icon}</span><span class="chapter-copy"><strong>${chapter.name}</strong><small>${subtitle}</small></span><span class="chapter-check" aria-hidden="true">${selected ? '●' : available ? '›' : '⌑'}</span>`;
            if (available) button.addEventListener('click', () => loadLevel(index));
            list.appendChild(button);
        });
        document.getElementById('rail-status').textContent = `● ${unlockedLevel + 1} / 05 ОТКРЫТО`;
        document.getElementById('mission-index').textContent = `0${currentLevelIndex + 1}—05 · ЛУЧШИЙ РЕЗУЛЬТАТ ${bestStarsByLevel[currentLevelIndex]}/3`;
    }

    function keyLabel(code) {
        return ({Space:'SPACE',ArrowLeft:'←',ArrowRight:'→',ArrowUp:'↑',ArrowDown:'↓'})[code] ||
            code.replace(/^Key/, '').replace(/^Digit/, '');
    }

    function saveSettings() {
        localStorage.setItem(settingsKey, JSON.stringify(settings));
    }

    function updateControlLabels() {
        document.querySelectorAll('[data-key-label]').forEach((label) => {
            const action = label.dataset.keyLabel;
            label.textContent = keyLabel(settings.bindings[action]);
        });
        const overlayHint = document.getElementById('overlay-hint');
        overlayHint.textContent = `${keyLabel(settings.bindings.left)} / ${keyLabel(settings.bindings.right)} — ДВИЖЕНИЕ · ${keyLabel(settings.bindings.jump)} — ПРЫЖОК (ТВЁРДАЯ ФОРМА) · W / ↑ — ГАЗ ВВЕРХ · S / ↓ — ГАЗ ВНИЗ · ${keyLabel(settings.bindings.phase)} — ФОРМА`;
    }

    function renderBindingControls() {
        const grid = document.getElementById('key-bindings-grid');
        grid.textContent = '';
        Object.entries(bindingNames).forEach(([action, name]) => {
            const row = document.createElement('div');
            row.className = 'key-binding-row';
            const label = document.createElement('span');
            label.textContent = name;
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'key-binding-button';
            button.dataset.binding = action;
            button.textContent = bindingAction === action ? 'НАЖМИ КЛАВИШУ' : keyLabel(settings.bindings[action]);
            button.setAttribute('aria-label', `${name}: ${button.textContent}. Нажми, чтобы переназначить.`);
            button.addEventListener('click', () => {
                bindingAction = action;
                document.getElementById('settings-status').textContent = `Нажми клавишу для действия «${name.toLowerCase()}».`;
                renderBindingControls();
                grid.querySelector(`[data-binding="${action}"]`).focus();
            });
            row.append(label, button);
            grid.appendChild(row);
        });
    }

    function initializeSettings() {
        const dialog = document.getElementById('settings-dialog');
        const status = document.getElementById('settings-status');
        let resumeAfterSettings = false;
        const difficulty = document.getElementById('difficulty-select');
        const reduceMotion = document.getElementById('reduced-motion');
        difficulty.value = settings.difficulty;
        reduceMotion.checked = settings.reduceMotion;
        updateControlLabels();
        renderBindingControls();
        document.body.classList.toggle('reduce-motion', settings.reduceMotion);
        canvasWrap.classList.toggle('reduce-motion', settings.reduceMotion);
        document.getElementById('settings-open').addEventListener('click', () => {
            resumeAfterSettings = running && !paused;
            if (resumeAfterSettings) togglePause();
            dialog.showModal();
        });
        document.getElementById('settings-close').addEventListener('click', () => dialog.close());
        dialog.addEventListener('click', (event) => {
            if (event.target === dialog) dialog.close();
        });
        dialog.addEventListener('close', () => {
            bindingAction = null;
            renderBindingControls();
            if (resumeAfterSettings && paused) togglePause();
            resumeAfterSettings = false;
        });
        difficulty.addEventListener('change', () => {
            const previousMaximum = settings.difficulty === 'story' ? 5 : 3;
            settings.difficulty = difficulty.value === 'story' ? 'story' : 'standard';
            const nextMaximum = settings.difficulty === 'story' ? 5 : 3;
            if (player) {
                player.lives = nextMaximum > previousMaximum
                    ? Math.min(nextMaximum, player.lives + nextMaximum - previousMaximum)
                    : Math.min(nextMaximum, player.lives);
                updateLives();
            }
            saveSettings();
            status.textContent = settings.difficulty === 'story'
                ? 'Режим истории включён. Опасности дольше находятся в безопасном цикле.'
                : 'Обычная сложность включена.';
        });
        reduceMotion.addEventListener('change', () => {
            settings.reduceMotion = reduceMotion.checked;
            document.body.classList.toggle('reduce-motion', settings.reduceMotion);
            canvasWrap.classList.toggle('reduce-motion', settings.reduceMotion);
            saveSettings();
            status.textContent = settings.reduceMotion ? 'Движение фона замедлено, вспышки отключены.' : 'Анимация фона восстановлена.';
            draw();
        });
    }

    function captureBinding(event) {
        if (!bindingAction) return false;
        event.preventDefault();
        event.stopPropagation();
        if (!canBind(event.code)) {
            document.getElementById('settings-status').textContent = 'Выбери букву, цифру или пробел. P и R заняты паузой и перезапуском.';
            return true;
        }
        const conflict = Object.entries(settings.bindings).find(([action, code]) =>
            action !== bindingAction && code === event.code);
        if (conflict) {
            document.getElementById('settings-status').textContent =
                `Эта клавиша уже назначена: «${bindingNames[conflict[0]].toLowerCase()}».`;
            return true;
        }
        const action = bindingAction;
        settings.bindings[action] = event.code;
        bindingAction = null;
        saveSettings();
        updateControlLabels();
        renderBindingControls();
        document.getElementById('settings-status').textContent = 'Управление сохранено.';
        const bindingButton = document.querySelector(`[data-binding="${action}"]`);
        if (bindingButton) bindingButton.focus();
        return true;
    }

    function renderPostgamePanel() {
        const panel = document.getElementById('postgame-panel');
        panel.hidden = localStorage.getItem('quantum-lab-complete') !== 'true';
        if (panel.hidden) return;
        const summary = document.getElementById('challenge-summary');
        const replays = document.getElementById('challenge-replays');
        summary.textContent = '';
        replays.textContent = '';
        const totals = [
            {label:'АРТЕФАКТЫ', value:challengeRecords.filter((record) => record.artifact).length},
            {label:'БЕЗ ПОТЕРЬ', value:challengeRecords.filter((record) => record.clean).length},
            {label:'РЕКОРД ВРЕМЕНИ', value:challengeRecords.filter((record, index) =>
                record.bestTime !== null && record.bestTime <= levels[index].challengeTime).length}
        ];
        totals.forEach((item) => {
            const card = document.createElement('article');
            card.className = 'challenge-stat';
            const value = document.createElement('strong');
            value.textContent = `${item.value}/05`;
            const label = document.createElement('span');
            label.textContent = item.label;
            card.append(value, label);
            summary.appendChild(card);
        });
        levels.forEach((stage, index) => {
            const record = challengeRecords[index];
            const row = document.createElement('article');
            row.className = 'challenge-row';
            const copy = document.createElement('div');
            copy.className = 'challenge-row-copy';
            const title = document.createElement('strong');
            title.textContent = stage.title;
            const detail = document.createElement('span');
            detail.textContent = `Артефакт ${record.artifact ? '◆' : '◇'} · Без потерь ${record.clean ? '◆' : '◇'} · Время ${record.bestTime === null ? '—' : formatTime(record.bestTime)} / ≤${formatTime(stage.challengeTime)}`;
            copy.append(title, detail);
            const replay = document.createElement('button');
            replay.className = 'replay-button';
            replay.type = 'button';
            replay.textContent = 'ПОВТОРИТЬ';
            replay.disabled = index > unlockedLevel;
            replay.addEventListener('click', () => loadLevel(index, true));
            row.append(copy, replay);
            replays.appendChild(row);
        });
    }

    function saveChallengeResults(seconds) {
        const record = challengeRecords[currentLevelIndex];
        record.artifact = record.artifact || artifactCollected;
        record.clean = record.clean || player.deaths === 0;
        record.bestTime = record.bestTime === null ? seconds : Math.min(record.bestTime, seconds);
        const prefix = `quantum-lab-level-${currentLevelIndex}-challenge-`;
        localStorage.setItem(`${prefix}artifact`, String(record.artifact));
        localStorage.setItem(`${prefix}clean`, String(record.clean));
        localStorage.setItem(`${prefix}time`, String(record.bestTime));
    }

    function updateLevelPresentation() {
        document.getElementById('mission-title').textContent = level.chapterTitle;
        document.getElementById('chapter-progress').innerHTML = `${level.sectionLabel} <b>0${currentLevelIndex + 1}</b> / 05`;
        document.getElementById('level-kicker').textContent = level.kicker;
        document.getElementById('level-title').textContent = level.title;
        document.getElementById('objective-text').textContent = level.objective;
        document.getElementById('story-text').textContent = level.story;
        buildChapterButtons();
    }

    function loadLevel(index, startImmediately = false) {
        if (index < 0 || index >= levels.length || index > unlockedLevel) return;
        currentLevelIndex = index;
        level = levels[index];
        updateLevelPresentation();
        resetLevel();
        if (startImmediately) {
            overlayMode = 'playing';
            startLevel();
            return;
        }
        overlayMode = 'start';
        const stageLabel = index === 0 ? 'ПРОЛОГ'
            : index === levels.length - 1 ? 'ФИНАЛ' : `СЛОЙ 0${index + 1}`;
        setOverlay(
            `${chapters[index].name} · ${stageLabel}`,
            level.title,
            level.intro,
            'Начать уровень'
        );
        overlay.classList.remove('hidden');
    }

    function setOverlay(kicker, title, copy, action) {
        document.getElementById('overlay-kicker').textContent = kicker;
        document.getElementById('overlay-title').textContent = title;
        document.getElementById('overlay-copy').textContent = copy;
        document.getElementById('overlay-action').innerHTML = `${action} <span aria-hidden="true">→</span>`;
    }

    function startLevel() {
        overlay.classList.add('hidden');
        running = true;
        paused = false;
        previousTime = 0;
        requestAnimationFrame(loop);
    }

    function updatePhaseUI() {
        const detail = phaseDetails[phase];
        const status = document.getElementById('phase-status');
        status.classList.remove('is-solid', 'is-liquid', 'is-gas');
        status.classList.add(`is-${phase}`);
        document.getElementById('phase-name').textContent = detail.name;
        document.getElementById('phase-symbol').textContent = detail.symbol;
        document.getElementById('physics-symbol').textContent = detail.symbol;
        document.getElementById('physics-note').innerHTML = {
            solid: 'ТВЁРДОЕ <b>Прыгай и опирайся на платформы</b>',
            liquid: 'ЖИДКОСТЬ <b>Узкая форма · только движение по полу</b>',
            gas: 'ГАЗ <b>Летай во все стороны · проходи вентиляцию</b>'
        }[phase];
        const jumpControl = document.querySelector('[data-action="jump"]');
        jumpControl.disabled = phase !== 'solid';
        jumpControl.setAttribute('aria-label', phase === 'solid' ? 'Прыгнуть' : 'Прыжок доступен только в твёрдой форме');
        canvasWrap.dataset.phase = phase;
        canvasWrap.classList.remove('state-solid', 'state-liquid', 'state-gas');
        canvasWrap.classList.add(`state-${phase}`);
        document.querySelector('.phase-control').setAttribute('aria-label', `Переключить форму, сейчас ${detail.name.toLowerCase()}`);
    }

    function updateLives() {
        const maximum = settings.difficulty === 'story' ? 5 : 3;
        while (document.getElementById('life-counter').children.length < maximum) {
            const heart = document.createElement('span');
            heart.className = 'life-heart';
            heart.textContent = '♥';
            document.getElementById('life-counter').appendChild(heart);
        }
        while (document.getElementById('life-counter').children.length > maximum) {
            document.getElementById('life-counter').lastElementChild.remove();
        }
        document.querySelectorAll('.life-heart').forEach((heart, index) => {
            heart.classList.toggle('active', index < player.lives);
        });
        document.getElementById('life-counter').setAttribute('aria-label', `${player.lives} из ${maximum} жизней`);
    }

    function showToast(message, duration = 1550) {
        toast.textContent = message;
        toast.classList.add('visible');
        toastUntil = performance.now() + duration;
    }

    function currentHints() {
        const relay = level.relays && level.relays[relayIndex];
        if (!relay) return ['Все сигналы собраны. Доберись до выхода в твёрдой форме.'];
        const detail = {solid:'твёрдая',liquid:'жидкая',gas:'газообразная'}[relay.phase];
        const field = relay.requiresField && level.fields
            ? level.fields.find((item) => item.id === relay.requiresField)
            : null;
        return [
            `Для сигнала ${relayIndex + 1} нужна ${detail} форма.`,
            relay.hint || `Останься рядом с кольцом в форме «${phaseDetails[relay.phase].name.toLowerCase()}».`,
            field
                ? `Сначала найди поле «${field.label.toLowerCase()}», затем удерживай сигнал в его зоне.`
                : relay.groundedOnly
                ? 'Нужно коснуться кольца и оставаться на земле, пока сигнал не заполнится.'
                : 'Подойди к кольцу и удерживай нужную форму до завершения импульса.'
        ];
    }

    function updateHintButton() {
        const button = document.getElementById('hint-button');
        button.textContent = hintIndex ? `?${hintIndex}` : '?';
        button.setAttribute('aria-label', hintIndex ? `Показать подсказку ${hintIndex + 1}` : 'Показать подсказку');
    }

    function requestHint(automatic = false) {
        const hints = currentHints();
        const index = Math.min(hintIndex, hints.length - 1);
        showToast(`ПОДСКАЗКА ${index + 1}/${hints.length} · ${hints[index]}`, 3600);
        if (hintIndex < hints.length - 1) hintIndex += 1;
        updateHintButton();
        if (automatic) lastProgressAt = elapsed;
    }

    function updateProgressUI() {
        const total = level.relays ? level.relays.length : 0;
        const title = document.getElementById('progress-title');
        title.textContent = total ? 'СИГНАЛЫ' : 'АРТЕФАКТ';
        document.getElementById('progress-fill').style.width =
            `${total ? relayIndex / total * 100 : artifactCollected ? 100 : 0}%`;
        document.getElementById('progress-label').textContent = total
            ? `${relayIndex}/${total}${artifactCollected ? ' · ◆' : ''}`
            : artifactCollected ? 'НАЙДЕН' : 'НЕ НАЙДЕН';
    }

    function puzzleComplete() {
        return !level.relays || relayIndex >= level.relays.length;
    }

    function intersects(a, b) {
        return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
    }

    function activeBlocker(barrier, selectedPhase) {
        if (barrier.doorId && activatedRelays.has(barrier.doorId)) return false;
        return barrier.blocks.includes(selectedPhase);
    }

    function updateRelays(dt) {
        const relay = level.relays && level.relays[relayIndex];
        if (!relay) {
            relayCharge = 0;
            lastRelayHint = null;
            return;
        }
        const near = Math.hypot(
            player.x + player.w / 2 - relay.x,
            player.y + player.h / 2 - relay.y
        ) <= (relay.radius || 32);
        if (!near) {
            relayCharge = 0;
            lastRelayHint = null;
            return;
        }
        const requiredField = relay.requiresField && level.fields
            ? level.fields.find((field) => field.id === relay.requiresField)
            : null;
        const inRequiredField = !requiredField || intersects(player, requiredField);
        const valid = phase === relay.phase && (!relay.groundedOnly || player.grounded) && inRequiredField;
        if (!valid) {
            relayCharge = 0;
            if (phase !== relay.phase && lastRelayHint !== relay.id) {
                showToast(relay.hint);
                lastRelayHint = relay.id;
            } else if (phase === relay.phase && requiredField && !inRequiredField && lastRelayHint !== relay.id) {
                showToast(`НАЙДИ ПОЛЕ «${requiredField.label}»`);
                lastRelayHint = relay.id;
            }
            return;
        }
        lastRelayHint = null;
        relayCharge += dt;
        if (relayCharge < (relay.holdFrames || 24)) return;
        activatedRelays.add(relay.id);
        relayIndex += 1;
        relayCharge = 0;
        hintIndex = 0;
        lastProgressAt = elapsed;
        updateHintButton();
        updateProgressUI();
        showToast(`СИГНАЛ ${relayIndex}/${level.relays.length} ЗАФИКСИРОВАН`);
        if (soundOn) playTone(680, .12, 'sine');
    }

    function hazardIsActive(hazard) {
        if (!hazard.cycle) return true;
        const activeFrames = settings.difficulty === 'story' ? Math.floor(hazard.activeFrames * .65) : hazard.activeFrames;
        return (frame + (hazard.offset || 0)) % hazard.cycle < activeFrames;
    }

    function observerIsActive(observer) {
        const activeFrames = settings.difficulty === 'story' ? Math.floor(observer.activeFrames * .65) : observer.activeFrames;
        return (frame + (observer.offset || 0)) % observer.cycle < activeFrames;
    }

    function switchPhase() {
        if (!running || paused || !player) return;
        const nextPhase = phaseOrder[(phaseOrder.indexOf(phase) + 1) % phaseOrder.length];
        const nextShape = phaseDetails[nextPhase];
        const nextBox = {
            x: player.x + (player.w - nextShape.width) / 2,
            y: player.y + player.h - nextShape.height,
            w: nextShape.width,
            h: nextShape.height
        };
        const platformCollision = level.platforms.some((platform) =>
            intersects(nextBox, {x:platform.x,y:platform.y,w:platform.w,h:platform.h}));
        const barrierCollision = level.barriers.some((barrier) =>
            activeBlocker(barrier, nextPhase) && intersects(nextBox, barrier));
        const hazardCollision = level.hazards.some((hazard) =>
            hazard.phase === nextPhase && hazardIsActive(hazard) && intersects(nextBox, hazard));
        const observerCollision = nextPhase === 'gas' && level.observers && level.observers.some((observer) =>
            observerIsActive(observer) && intersects(nextBox, observer.zone));
        const trapped = platformCollision || barrierCollision || hazardCollision || observerCollision;
        if (trapped) {
            showToast(observerCollision ? 'ЛУЧ НАБЛЮДАТЕЛЯ АКТИВЕН' : 'СНАЧАЛА ВЫБЕРИСЬ ИЗ ПРЕПЯТСТВИЯ');
            return;
        }
        phase = nextPhase;
        player.x = nextBox.x;
        player.y = nextBox.y;
        player.w = nextBox.w;
        player.h = nextBox.h;
        player.vy = 0;
        player.grounded = false;
        player.switches += 1;
        updatePhaseUI();
        canvasWrap.classList.remove('phase-glitch');
        void canvasWrap.offsetWidth;
        if (!settings.reduceMotion) canvasWrap.classList.add('phase-glitch');
        playSwitchSound();
        draw();
    }

    function jump() {
        if (!running || paused || phase !== 'solid') {
            if (phase !== 'solid') showToast('ПРЫЖОК ДОСТУПЕН ТОЛЬКО В ТВЁРДОЙ ФОРМЕ');
            return;
        }
        player.jumpBuffer = 8;
    }

    function update(dt) {
        frame += dt;
        elapsed += dt / 60;
        const left = keys.has('ArrowLeft') || keys.has(settings.bindings.left);
        const right = keys.has('ArrowRight') || keys.has(settings.bindings.right);
        const horizontal = Number(right) - Number(left);
        const isGas = phase === 'gas';
        const up = keys.has('ArrowUp') || (isGas && keys.has('KeyW'));
        const down = keys.has('ArrowDown') || (isGas && keys.has('KeyS'));
        const vertical = Number(down) - Number(up);
        const previousX = player.x;
        const previousY = player.y;
        const previousBottom = player.y + player.h;
        const isSolid = phase === 'solid';
        const acceleration = phase === 'solid' ? .52 : phase === 'liquid' ? .32 : .26;
        const maxSpeed = phase === 'solid' ? 3.8 : phase === 'liquid' ? 3.1 : 4.2;

        if (horizontal) {
            player.vx += horizontal * acceleration * dt;
            player.facing = horizontal;
        } else {
            player.vx *= Math.pow(player.grounded && isSolid ? .78 : (phase === 'liquid' ? .86 : .97), dt);
        }
        player.vx = Math.max(-maxSpeed, Math.min(maxSpeed, player.vx));
        if (player.jumpBuffer > 0) player.jumpBuffer -= dt;
        if (player.grounded) player.coyote = 7;
        else player.coyote -= dt;
        if (player.jumpBuffer > 0 && player.coyote > 0 && isSolid) {
            player.vy = -10.4;
            player.grounded = false;
            player.coyote = 0;
            player.jumpBuffer = 0;
            if (soundOn) playTone(265, .07, 'triangle');
        }
        if (isGas) player.vy = vertical * 3.7;
        else player.vy = Math.min(player.vy + (isSolid ? .48 : .36) * dt, isSolid ? 11 : 8);
        if (level.fields) {
            level.fields.forEach((field) => {
                if (field.phase === phase && intersects(player, field)) {
                    player.vx += (field.forceX || 0) * dt;
                    player.vy += (field.forceY || 0) * dt;
                }
            });
        }
        player.vx = Math.max(-maxSpeed, Math.min(maxSpeed, player.vx));

        const obstacles = level.platforms.map((platform) => ({
            x:platform.x, y:platform.y, w:platform.w, h:platform.h
        })).concat(level.barriers.filter((barrier) => activeBlocker(barrier, phase)));
        player.x += player.vx * dt;
        player.x = Math.max(0, Math.min(level.width - player.w, player.x));
        for (const obstacle of obstacles) {
            if (!intersects(player, obstacle)) continue;
            if (player.vx > 0 && previousX + player.w <= obstacle.x) player.x = obstacle.x - player.w;
            else if (player.vx < 0 && previousX >= obstacle.x + obstacle.w) player.x = obstacle.x + obstacle.w;
            else player.x = previousX;
            player.vx = 0;
        }

        player.y += player.vy * dt;
        player.grounded = false;
        for (const obstacle of obstacles) {
            if (!intersects(player, obstacle)) continue;
            if (player.vy >= 0 && previousBottom <= obstacle.y + 3) {
                player.y = obstacle.y - player.h;
                player.vy = 0;
                player.grounded = true;
            } else if (player.vy < 0 && previousY >= obstacle.y + obstacle.h - 3) {
                player.y = obstacle.y + obstacle.h;
                player.vy = 0;
            } else {
                player.x = previousX;
                player.vx = 0;
            }
        }
        player.y = Math.max(0, player.y);

        if (player.x >= level.checkpointX && player.checkpoint.x < level.checkpointX) {
            player.checkpoint = {x:level.checkpointX,y:level.floorY - phaseDetails.solid.height};
            checkpointReached = true;
            lastProgressAt = elapsed;
            showToast('КОНТРОЛЬНАЯ ТОЧКА ЗАПИСАНА');
        }
        if (player.y > 570) {
            loseLife('ПРОВАЛ МЕЖДУ СОСТОЯНИЯМИ');
        }
        if (player.invulnerable <= 0) {
            const hazard = level.hazards.find((item) =>
                item.phase === phase && hazardIsActive(item) && intersects(player, item));
            if (hazard) loseLife(hazard.cycle ? 'ИМПУЛЬСНОЕ ПОЛЕ' : 'ЛАБОРАТОРНЫЙ РАЗРЯД');
            const observer = level.observers && level.observers.find((item) =>
                phase === 'gas' && observerIsActive(item) && intersects(player, item.zone));
            if (observer) loseLife('НАБЛЮДАТЕЛЬ КОЛЛАПСИРОВАЛ ГАЗ');
        }
        player.invulnerable = Math.max(0, player.invulnerable - dt / 60);

        updateRelays(dt);

        if (!artifactCollected && phase === 'gas' &&
            Math.hypot(player.x + player.w / 2 - level.artifact.x, player.y + player.h / 2 - level.artifact.y) < 23) {
            artifactCollected = true;
            lastProgressAt = elapsed;
            updateProgressUI();
            showToast('СЕКРЕТНЫЙ АРТЕФАКТ · ТОЛЬКО В ГАЗОВОЙ ФОРМЕ');
            if (soundOn) playTone(880, .18, 'sine');
        }

        if (player.deaths >= 2 && hintIndex === 0 && elapsed - lastProgressAt >= 5) requestHint(true);
        else if (elapsed - lastProgressAt >= 35) requestHint(true);

        const atExit = Math.hypot(player.x + player.w / 2 - level.exit.x, player.y + player.h / 2 - level.exit.y) < 44;
        if (atExit) {
            if (!puzzleComplete()) {
                if (!toast.classList.contains('visible')) showToast(level.exitHint || 'РЕЗОНАНС НЕ ЗАМКНУТ');
            } else if (phase === 'solid') completeLevel();
            else if (!toast.classList.contains('visible')) showToast('ВЫХОД ОТКРЫВАЕТСЯ В ТВЁРДОЙ ФОРМЕ');
        }

        cameraX += (Math.max(0, Math.min(level.width - 960, player.x - 250)) - cameraX) * Math.min(1, dt * .12);
        if (frame % 6 < dt) {
            document.getElementById('timer-value').textContent = formatTime(elapsed);
        }
        if (toast.classList.contains('visible') && performance.now() >= toastUntil) toast.classList.remove('visible');
    }

    function loseLife(message) {
        if (player.invulnerable > 0) return;
        player.deaths += 1;
        player.lives -= 1;
        player.x = player.checkpoint.x;
        player.y = player.checkpoint.y;
        player.w = phaseDetails.solid.width;
        player.h = phaseDetails.solid.height;
        player.vx = 0;
        player.vy = 0;
        player.grounded = false;
        player.invulnerable = settings.difficulty === 'story' ? 2 : 1.2;
        phase = 'solid';
        relayCharge = 0;
        lastRelayHint = null;
        updatePhaseUI();
        updateLives();
        showToast(`${message} · ВОЗВРАТ К ТОЧКЕ`);
        if (player.lives <= 0) {
            running = false;
            overlayMode = 'restart';
            setOverlay('КОГЕРЕНТНОСТЬ ПОТЕРЯНА', 'Эрвин распался.', 'Машина отбрасывает тебя к началу эксперимента. Попробуй другую последовательность состояний.', 'Начать заново');
            overlay.classList.remove('hidden');
        }
    }

    function completeLevel() {
        if (!running) return;
        running = false;
        const nextLevelIndex = currentLevelIndex + 1;
        const hasNextLevel = nextLevelIndex < levels.length;
        const earnedStars = 1 + Number(player.deaths === 0) + Number(artifactCollected);
        bestStarsByLevel[currentLevelIndex] = Math.max(bestStarsByLevel[currentLevelIndex], earnedStars);
        localStorage.setItem(`quantum-lab-level-${currentLevelIndex}-stars`, String(bestStarsByLevel[currentLevelIndex]));
        localStorage.setItem('quantum-lab-stars', String(Math.max(...bestStarsByLevel)));
        if (hasNextLevel) {
            unlockedLevel = Math.max(unlockedLevel, nextLevelIndex);
            localStorage.setItem('quantum-lab-unlocked-level', String(unlockedLevel));
        }
        document.getElementById('star-preview').textContent = `${earnedStars >= 1 ? '★' : '☆'}${earnedStars >= 2 ? '★' : '☆'}${earnedStars >= 3 ? '★' : '☆'}`;
        buildChapterButtons();
        const seconds = Math.max(1, Math.round(elapsed));
        saveChallengeResults(seconds);
        renderPostgamePanel();
        if (hasNextLevel) {
            overlayMode = 'next';
            const nextName = chapters[nextLevelIndex].name.toLowerCase();
            const transition = level.transitionText ||
                `Переход открыт. За дверью начинается новый слой: ${nextName}.`;
            setOverlay(
                currentLevelIndex === 0 ? 'ЛАБОРАТОРИЯ ПРОЙДЕНА' : `СЛОЙ 0${currentLevelIndex + 1} ПРОЙДЕН`,
                `${'★'.repeat(earnedStars)}${'☆'.repeat(3-earnedStars)} · ${seconds} СЕК`,
                transition,
                `Войти: ${nextName}`
            );
        } else {
            overlayMode = 'ending-choice';
            setOverlay(
                'ФИНАЛ · ВЫБОР ЭРВИНА',
                `${'★'.repeat(earnedStars)}${'☆'.repeat(3-earnedStars)} · ${seconds} СЕК`,
                'Машина больше не решит за тебя. Эрвин может закрепить одно состояние — или принять обе жизни. Какой путь станет его настоящим?',
                ''
            );
            document.getElementById('overlay-action').hidden = true;
            document.getElementById('ending-choices').hidden = false;
        }
        overlay.classList.remove('hidden');
        if (soundOn) playTone(620, .24, 'sine');
    }

    function chooseEnding(ending) {
        const oneLife = ending === 'one';
        localStorage.setItem('quantum-lab-ending', ending);
        localStorage.setItem('quantum-lab-complete', 'true');
        overlayMode = 'new-run';
        document.getElementById('ending-choices').hidden = true;
        document.getElementById('overlay-action').hidden = false;
        buildChapterButtons();
        renderPostgamePanel();
        setOverlay(
            oneLife ? 'ФИНАЛ · ЦЕЛЬНОСТЬ' : 'ФИНАЛ · ДВЕ ЖИЗНИ',
            oneLife ? 'Одна жизнь. Один выбор.' : 'Два состояния. Один Эрвин.',
            oneLife
                ? 'Эрвин фиксирует себя в твёрдой форме и останавливает машину. Он снова один — но впервые выбор принадлежит ему.'
                : 'Эрвин оставляет машину открытой и учится жить между формами. Он больше не пытается стать прежним: обе жизни теперь его.',
            'Пройти историю заново'
        );
    }

    function formatTime(seconds) {
        const whole = Math.floor(seconds);
        return `${String(Math.floor(whole / 60)).padStart(2,'0')}:${String(whole % 60).padStart(2,'0')}`;
    }

    function drawBackground() {
        const palette = {
            lab:{top:'#121923',bottom:'#080b12'},
            garden:{top:'#102522',bottom:'#07110f'},
            city:{top:'#111a2b',bottom:'#080b13'},
            core:{top:'#211335',bottom:'#090813'},
            ending:{top:'#241621',bottom:'#090a12'}
        }[level.theme];
        const background = ctx.createLinearGradient(0, 0, 0, 500);
        background.addColorStop(0, palette.top);
        background.addColorStop(1, palette.bottom);
        ctx.fillStyle = background;
        ctx.fillRect(0, 0, 960, 500);
        const glow = ctx.createRadialGradient(660 - cameraX * .08, 115, 5, 660 - cameraX * .08, 115, 310);
        const phaseGlow = {solid:'rgba(255,118,89,.09)',liquid:'rgba(73,215,210,.13)',gas:'rgba(167,139,250,.13)'}[phase];
        glow.addColorStop(0, phaseGlow);
        glow.addColorStop(1, 'rgba(12,10,19,0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, 960, 420);
        const actualFrame = frame;
        if (settings.reduceMotion) frame = Math.floor(frame / 8);
        try {
            if (level.theme === 'lab') drawLabBackground();
            else if (level.theme === 'garden') drawGardenBackground();
            else if (level.theme === 'city') drawCityBackground();
            else if (level.theme === 'core') drawCoreBackground();
            else drawEndingBackground();
        } finally {
            frame = actualFrame;
        }
    }

    function drawLabBackground() {
        const offset = cameraX * .12;
        ctx.save();
        ctx.translate(-offset, 0);
        const firstPanel = Math.floor(offset / 210) - 1;
        for (let i = firstPanel; i < firstPanel + 8; i++) {
            const x = i * 210;
            ctx.fillStyle = 'rgba(44,59,76,.22)';
            ctx.fillRect(x + 18, 58, 174, 315);
            ctx.strokeStyle = 'rgba(137,176,208,.16)';
            ctx.lineWidth = 1;
            ctx.strokeRect(x + 18.5, 58.5, 173, 314);
            ctx.fillStyle = 'rgba(106,157,191,.1)';
            ctx.fillRect(x + 31, 74, 148, 2);
            ctx.fillRect(x + 31, 354, 148, 1);
            ctx.strokeStyle = 'rgba(115,167,202,.13)';
            ctx.strokeRect(x + 41, 106, 112, 66);
            ctx.fillStyle = 'rgba(54,79,98,.24)';
            ctx.fillRect(x + 45, 110, 104, 58);
            ctx.strokeStyle = 'rgba(106,225,222,.52)';
            ctx.beginPath();
            ctx.moveTo(x + 49, 143);
            for (let step = 0; step < 9; step++) {
                const px = x + 49 + step * 12;
                const py = 139 + Math.sin(frame * .035 + i + step * .8) * (step % 3 === 0 ? 13 : 5);
                ctx.lineTo(px, py);
            }
            ctx.stroke();
            const blink = .35 + .35 * (1 + Math.sin(frame * .08 + i * 2));
            ctx.fillStyle = `rgba(255,130,103,${blink})`;
            ctx.beginPath();
            ctx.arc(x + 166, 87, 2.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = 'rgba(130,168,196,.2)';
            ctx.beginPath();
            ctx.moveTo(x + 30, 205); ctx.lineTo(x + 180, 205);
            ctx.moveTo(x + 30, 222); ctx.lineTo(x + 142, 222);
            ctx.moveTo(x + 30, 239); ctx.lineTo(x + 165, 239);
            ctx.stroke();
        }
        const scanX = ((frame * 1.25 + offset) % 1680);
        const scan = ctx.createLinearGradient(scanX - 18, 0, scanX + 18, 0);
        scan.addColorStop(0, 'rgba(77,211,219,0)');
        scan.addColorStop(.5, 'rgba(77,211,219,.1)');
        scan.addColorStop(1, 'rgba(77,211,219,0)');
        ctx.fillStyle = scan;
        ctx.fillRect(scanX - 18, 50, 36, 335);
        ctx.restore();
        drawAmbientStars('#b8d7e8', .28);
    }

    function drawGardenBackground() {
        const offset = cameraX * .16;
        ctx.save();
        ctx.translate(-offset, 0);
        const firstStem = Math.floor(offset / 175) - 1;
        for (let i = firstStem; i < firstStem + 9; i++) {
            const x = i * 175 + 86;
            const sway = Math.sin(frame * .018 + i * 1.7) * 13;
            ctx.strokeStyle = 'rgba(73,167,116,.42)';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(x, 425);
            ctx.bezierCurveTo(x - 24, 340, x + sway, 260, x + sway * .6, 148 + (i % 3) * 27);
            ctx.stroke();
            for (let leaf = 0; leaf < 4; leaf++) {
                const t = .25 + leaf * .16;
                const leafX = x + sway * t + Math.sin(t * Math.PI) * 13;
                const leafY = 425 - t * 250 + (i % 3) * 8;
                const angle = (leaf % 2 ? -.65 : .65) + Math.sin(frame * .025 + i + leaf) * .08;
                ctx.save();
                ctx.translate(leafX, leafY);
                ctx.rotate(angle);
                ctx.fillStyle = leaf % 2 ? 'rgba(76,179,126,.23)' : 'rgba(109,196,122,.2)';
                ctx.beginPath();
                ctx.ellipse(17, 0, 20, 8, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.strokeStyle = 'rgba(136,220,153,.22)';
                ctx.lineWidth = 1;
                ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(32, 0); ctx.stroke();
                ctx.restore();
            }
            const flowerX = x + sway * .6;
            const flowerY = 148 + (i % 3) * 27;
            ctx.fillStyle = 'rgba(178,147,255,.25)';
            for (let petal = 0; petal < 5; petal++) {
                const angle = petal * Math.PI * 2 / 5 + frame * .006;
                ctx.beginPath();
                ctx.ellipse(flowerX + Math.cos(angle) * 7, flowerY + Math.sin(angle) * 7, 5, 3, angle, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.fillStyle = 'rgba(255,222,140,.55)';
            ctx.beginPath(); ctx.arc(flowerX, flowerY, 2, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
        for (let i = 0; i < 34; i++) {
            const x = (i * 137 + frame * (.35 + i % 3 * .12)) % 980;
            const y = 44 + (i * 59 + Math.sin(frame * .018 + i) * 17) % 305;
            ctx.globalAlpha = .2 + .28 * (.5 + .5 * Math.sin(frame * .035 + i));
            ctx.fillStyle = i % 4 === 0 ? '#dfc7ff' : '#b5efad';
            ctx.beginPath();
            ctx.arc(x, y, i % 5 === 0 ? 2 : 1, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;
    }

    function drawCityBackground() {
        const offset = cameraX * .24;
        ctx.save();
        ctx.translate(-offset, 0);
        const firstBuilding = Math.floor(offset / 168) - 1;
        for (let i = firstBuilding; i < firstBuilding + 10; i++) {
            const x = i * 168;
            const height = 112 + Math.abs((i * 71) % 177);
            const top = 420 - height;
            ctx.fillStyle = i % 2 ? 'rgba(17,29,47,.88)' : 'rgba(12,22,38,.94)';
            ctx.fillRect(x + 8, top, 148, height);
            ctx.fillStyle = 'rgba(127,153,190,.11)';
            ctx.fillRect(x + 16, top + 12, 132, 2);
            for (let row = top + 27; row < 394; row += 24) {
                for (let column = x + 20; column < x + 145; column += 19) {
                    const lit = (Math.floor(row / 24) + Math.floor(column / 19) + i) % 4 === 0;
                    if (!lit) continue;
                    ctx.globalAlpha = .12 + .12 * (.5 + .5 * Math.sin(frame * .025 + i + row));
                    ctx.fillStyle = (i + Math.floor(column / 19)) % 3 === 0 ? '#ffb28e' : '#82b8e4';
                    ctx.fillRect(column, row, 5, 8);
                }
            }
            ctx.globalAlpha = 1;
            ctx.fillStyle = 'rgba(255,102,125,.14)';
            ctx.fillRect(x + 26, top + 39, 39, 13);
            ctx.fillStyle = 'rgba(255,175,180,.55)';
            ctx.font = '6px Consolas, monospace';
            ctx.fillText('NOIR', x + 31, top + 48);
            if (i % 3 === 0) {
                ctx.strokeStyle = 'rgba(142,168,203,.3)';
                ctx.beginPath(); ctx.moveTo(x + 113, top); ctx.lineTo(x + 113, top - 28); ctx.stroke();
                ctx.beginPath(); ctx.arc(x + 113, top - 30, 3, 0, Math.PI * 2); ctx.stroke();
            }
        }
        ctx.restore();
        ctx.save();
        ctx.strokeStyle = 'rgba(146,184,220,.18)';
        ctx.lineWidth = 1;
        for (let i = 0; i < 46; i++) {
            const x = (i * 83 + frame * (1.2 + i % 3)) % 1000;
            const y = (i * 47 + frame * 2.4) % 425;
            ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 5, y + 13); ctx.stroke();
        }
        const sweepX = (frame * 1.1) % 1120 - 80;
        ctx.strokeStyle = 'rgba(255,111,133,.09)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(sweepX, 30); ctx.lineTo(sweepX + 170, 418); ctx.stroke();
        ctx.restore();
    }

    function drawCoreBackground() {
        const cx = 480 + Math.sin(frame * .009) * 22 - cameraX * .06;
        const cy = 208 + Math.sin(frame * .014) * 8;
        const reactorGlow = ctx.createRadialGradient(cx, cy, 6, cx, cy, 390);
        reactorGlow.addColorStop(0, 'rgba(147,92,226,.2)');
        reactorGlow.addColorStop(.55, 'rgba(79,142,180,.07)');
        reactorGlow.addColorStop(1, 'rgba(9,8,19,0)');
        ctx.fillStyle = reactorGlow;
        ctx.fillRect(0, 0, 960, 430);
        ctx.save();
        ctx.lineWidth = 1;
        for (let ring = 0; ring < 7; ring++) {
            const radius = 54 + ring * 47 + Math.sin(frame * .025 + ring) * 5;
            ctx.strokeStyle = `rgba(194,145,255,${.1 + (6 - ring) * .016})`;
            ctx.beginPath();
            ctx.ellipse(cx, cy, radius * 1.28, radius * .72, frame * .001 * (ring % 2 ? 1 : -1), 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.shadowBlur = 32;
        ctx.shadowColor = '#bc83ff';
        ctx.fillStyle = 'rgba(174,123,255,.2)';
        ctx.beginPath();
        ctx.arc(cx, cy, 25 + Math.sin(frame * .045) * 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.strokeStyle = 'rgba(224,195,255,.56)';
        ctx.beginPath(); ctx.arc(cx, cy, 12 + Math.sin(frame * .045) * 2, 0, Math.PI * 2); ctx.stroke();
        for (let wave = 0; wave < 4; wave++) {
            ctx.strokeStyle = wave % 2 ? 'rgba(75,222,219,.2)' : 'rgba(201,147,255,.22)';
            ctx.beginPath();
            for (let x = -10; x <= 970; x += 10) {
                const y = 104 + wave * 59 + Math.sin(x * .018 + frame * .035 + wave) * (11 + wave * 2);
                if (x === -10) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();
        }
        for (let particle = 0; particle < 24; particle++) {
            const angle = frame * .012 + particle * Math.PI * 2 / 24;
            const radius = 80 + particle % 4 * 39;
            const x = cx + Math.cos(angle) * radius * 1.28;
            const y = cy + Math.sin(angle) * radius * .72;
            ctx.globalAlpha = .25 + .45 * (.5 + .5 * Math.sin(frame * .04 + particle));
            ctx.fillStyle = particle % 2 ? '#c29aff' : '#64e1df';
            ctx.beginPath(); ctx.arc(x, y, particle % 5 === 0 ? 2.5 : 1.3, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.strokeStyle = 'rgba(188,151,240,.12)';
        for (let x = 26; x < 960; x += 116) {
            const y = 62 + Math.sin(x + frame * .01) * 8;
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, y); ctx.lineTo(x + 26, y); ctx.stroke();
        }
        ctx.restore();
    }

    function drawEndingBackground() {
        const drift = Math.sin(frame * .018) * 28;
        const leftGlow = ctx.createRadialGradient(260 + drift, 215, 8, 260 + drift, 215, 390);
        leftGlow.addColorStop(0, 'rgba(255,126,91,.31)');
        leftGlow.addColorStop(1, 'rgba(255,126,91,0)');
        ctx.fillStyle = leftGlow;
        ctx.fillRect(0, 0, 540, 440);
        const rightGlow = ctx.createRadialGradient(700 - drift, 215, 8, 700 - drift, 215, 390);
        rightGlow.addColorStop(0, 'rgba(163,128,255,.3)');
        rightGlow.addColorStop(1, 'rgba(163,128,255,0)');
        ctx.fillStyle = rightGlow;
        ctx.fillRect(420, 0, 540, 440);
        ctx.save();
        const orbits = [
            {x:270 + drift, y:212, color:'rgba(255,155,117,.5)', direction:1},
            {x:690 - drift, y:212, color:'rgba(183,153,255,.5)', direction:-1}
        ];
        orbits.forEach((orbit, index) => {
            for (let ring = 0; ring < 4; ring++) {
                ctx.strokeStyle = orbit.color;
                ctx.globalAlpha = .85 - ring * .12;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.ellipse(orbit.x, orbit.y, 52 + ring * 24, 25 + ring * 16,
                    orbit.direction * (frame * .004 + ring * .22), 0, Math.PI * 2);
                ctx.stroke();
            }
            ctx.globalAlpha = .22;
            ctx.fillStyle = index ? '#b49cff' : '#ff9878';
            ctx.beginPath();
            ctx.arc(orbit.x, orbit.y, 31 + Math.sin(frame * .025 + index) * 4, 0, Math.PI * 2);
            ctx.fill();
            const angle = orbit.direction * frame * .025 + index * Math.PI;
            ctx.globalAlpha = 1;
            ctx.fillStyle = index ? '#c5adff' : '#ffae83';
            ctx.shadowBlur = 16;
            ctx.shadowColor = index ? '#a78bfa' : '#ff7659';
            ctx.beginPath();
            ctx.arc(orbit.x + Math.cos(angle) * 95, orbit.y + Math.sin(angle) * 56, 4, 0, Math.PI * 2);
            ctx.fill();
        });
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
        ctx.strokeStyle = 'rgba(215,195,255,.16)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, 208);
        ctx.bezierCurveTo(250, 48 + drift, 330, 380 - drift, 480, 208);
        ctx.bezierCurveTo(630, 36 + drift, 710, 380 - drift, 960, 208);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(255,190,155,.12)';
        ctx.beginPath();
        ctx.moveTo(0, 224);
        ctx.bezierCurveTo(250, 388 - drift, 330, 42 + drift, 480, 224);
        ctx.bezierCurveTo(630, 392 - drift, 710, 42 + drift, 960, 224);
        ctx.stroke();
        ctx.restore();
    }

    function drawAmbientStars(color, opacity) {
        stars.forEach((star, index) => {
            const x = star.x - cameraX * .22;
            if (x < -3 || x > 963) return;
            ctx.globalAlpha = opacity * star.a * (.8 + .2 * Math.sin(frame * .035 + index));
            ctx.fillStyle = color;
            ctx.beginPath(); ctx.arc(x, star.y, star.r, 0, Math.PI * 2); ctx.fill();
        });
        ctx.globalAlpha = 1;
    }

    function drawPlatforms() {
        level.platforms.forEach((platform) => {
            const x = platform.x - cameraX;
            if (x + platform.w < 0 || x > 960) return;
            const height = platform.h;
            const gradient = ctx.createLinearGradient(0, platform.y, 0, 500);
            gradient.addColorStop(0, '#37323f');
            gradient.addColorStop(.08, '#211f29');
            gradient.addColorStop(1, '#11121a');
            ctx.fillStyle = gradient;
            ctx.fillRect(x, platform.y, platform.w, height);
            ctx.fillStyle = '#726b7c';
            ctx.fillRect(x, platform.y, platform.w, 2);
            ctx.fillStyle = 'rgba(231,221,240,.12)';
            for (let dot = x + 12; dot < x + platform.w; dot += 27) ctx.fillRect(dot, platform.y + 16, 2, 2);
        });
    }

    function drawBarrier(barrier) {
        const x = barrier.x - cameraX;
        if (x + barrier.w < 0 || x > 960) return;
        const isBlocked = activeBlocker(barrier, phase);
        if (barrier.type === 'door') {
            ctx.fillStyle = isBlocked ? 'rgba(255,118,89,.2)' : 'rgba(73,215,210,.035)';
            ctx.fillRect(x, barrier.y, barrier.w, barrier.h);
            ctx.strokeStyle = isBlocked ? '#ff8b6b' : 'rgba(73,215,210,.3)';
            ctx.lineWidth = isBlocked ? 2 : 1;
            ctx.strokeRect(x + .5, barrier.y + .5, barrier.w - 1, barrier.h - 1);
            ctx.strokeStyle = isBlocked ? 'rgba(255,177,142,.72)' : 'rgba(73,215,210,.2)';
            ctx.lineWidth = 1;
            for (let y = barrier.y + 8; y < barrier.y + barrier.h; y += 14) {
                ctx.beginPath();
                ctx.moveTo(x + 3, y);
                ctx.lineTo(x + barrier.w - 3, y + 7);
                ctx.stroke();
            }
            ctx.fillStyle = isBlocked ? '#ffb08d' : '#72e8d9';
            ctx.font = '6px Consolas, monospace';
            ctx.textAlign = 'center';
            ctx.fillText(isBlocked ? 'LOCK' : 'OPEN', x + barrier.w / 2, barrier.y - 7);
        } else if (barrier.type === 'wall') {
            ctx.fillStyle = isBlocked ? '#4a2725' : 'rgba(74,39,37,.45)';
            ctx.fillRect(x, barrier.y, barrier.w, barrier.h);
            ctx.strokeStyle = isBlocked ? '#ff795e' : 'rgba(255,121,94,.35)';
            ctx.lineWidth = isBlocked ? 2 : 1;
            ctx.strokeRect(x + .5, barrier.y + .5, barrier.w - 1, barrier.h - 1);
            ctx.fillStyle = isBlocked ? 'rgba(255,118,89,.45)' : 'rgba(255,118,89,.15)';
            for (let y = barrier.y + 12; y < barrier.y + barrier.h; y += 22) ctx.fillRect(x + 5, y, barrier.w - 10, 2);
            ctx.fillStyle = '#ff9278';
            ctx.font = '7px Consolas, monospace';
            ctx.textAlign = 'center';
            ctx.fillText('P', x + barrier.w / 2, barrier.y + 11);
        } else if (barrier.type === 'squeeze') {
            ctx.fillStyle = isBlocked ? 'rgba(73,215,210,.18)' : 'rgba(73,215,210,.08)';
            ctx.fillRect(x, barrier.y, barrier.w, barrier.h);
            ctx.strokeStyle = isBlocked ? '#49d7d2' : 'rgba(73,215,210,.42)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(x + 2, barrier.y); ctx.lineTo(x + 2, barrier.y + barrier.h);
            ctx.moveTo(x + barrier.w - 2, barrier.y); ctx.lineTo(x + barrier.w - 2, barrier.y + barrier.h);
            ctx.stroke();
            ctx.strokeStyle = 'rgba(190,255,249,.4)';
            ctx.lineWidth = 1;
            for (let y = barrier.y + 13; y < barrier.y + barrier.h; y += 28) {
                ctx.beginPath(); ctx.moveTo(x + 5, y); ctx.lineTo(x + barrier.w - 5, y); ctx.stroke();
            }
            ctx.fillStyle = '#7ce8df';
            ctx.font = '7px Consolas, monospace';
            ctx.textAlign = 'center';
            ctx.fillText('L', x + barrier.w / 2, barrier.y + 11);
        } else if (barrier.type === 'vent') {
            ctx.fillStyle = isBlocked ? 'rgba(167,139,250,.18)' : 'rgba(167,139,250,.07)';
            ctx.fillRect(x, barrier.y, barrier.w, barrier.h);
            ctx.strokeStyle = isBlocked ? '#b49cff' : 'rgba(180,156,255,.4)';
            ctx.lineWidth = 2;
            ctx.strokeRect(x + 1, barrier.y, barrier.w - 2, barrier.h);
            ctx.strokeStyle = 'rgba(205,186,255,.55)';
            ctx.lineWidth = 1;
            for (let y = barrier.y + 9; y < barrier.y + barrier.h; y += 18) {
                ctx.beginPath(); ctx.moveTo(x + 4, y); ctx.lineTo(x + barrier.w - 4, y); ctx.stroke();
            }
            ctx.fillStyle = '#c9b9ff';
            ctx.font = '7px Consolas, monospace';
            ctx.textAlign = 'center';
            ctx.fillText('G', x + barrier.w / 2, barrier.y - 7);
        } else {
            ctx.fillStyle = isBlocked ? 'rgba(167,139,250,.22)' : 'rgba(167,139,250,.09)';
            ctx.fillRect(x, barrier.y, barrier.w, barrier.h);
            ctx.strokeStyle = isBlocked ? '#b49cff' : 'rgba(180,156,255,.44)';
            ctx.lineWidth = isBlocked ? 2 : 1;
            ctx.strokeRect(x + .5, barrier.y + .5, barrier.w - 1, barrier.h - 1);
            ctx.strokeStyle = isBlocked ? 'rgba(205,186,255,.8)' : 'rgba(205,186,255,.4)';
            ctx.lineWidth = 1;
            for (let y = barrier.y + 8; y < barrier.y + barrier.h; y += 12) {
                ctx.beginPath(); ctx.moveTo(x + 2, y); ctx.lineTo(x + barrier.w - 2, y); ctx.stroke();
            }
            ctx.fillStyle = '#beaaff';
            ctx.font = '7px Consolas, monospace';
            ctx.textAlign = 'center';
            ctx.fillText('ψ', x + barrier.w / 2, barrier.y - 7);
        }
        ctx.textAlign = 'left';
    }

    function drawRelays() {
        if (!level.relays) return;
        level.relays.forEach((relay, index) => {
            const x = relay.x - cameraX;
            if (x < -45 || x > 1005) return;
            const y = relay.y;
            const active = index === relayIndex;
            const activated = index < relayIndex;
            const color = phaseDetails[relay.phase].color;
            const charge = active ? Math.min(1, relayCharge / (relay.holdFrames || 24)) : 0;
            ctx.save();
            ctx.globalAlpha = activated ? .55 : active ? 1 : .35;
            ctx.shadowBlur = active ? 15 : 5;
            ctx.shadowColor = color;
            ctx.strokeStyle = color;
            ctx.lineWidth = active ? 2 : 1.4;
            ctx.beginPath();
            ctx.arc(x, y, active ? 15 + Math.sin(frame * .08) * 1.5 : 13, 0, Math.PI * 2);
            ctx.stroke();
            ctx.fillStyle = activated ? `${color}55` : 'rgba(10,10,17,.88)';
            ctx.beginPath();
            ctx.arc(x, y, 10, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
            ctx.fillStyle = color;
            ctx.font = '10px Consolas, monospace';
            ctx.textAlign = 'center';
            ctx.fillText(phaseDetails[relay.phase].symbol, x, y + 3.5);
            if (active && charge > 0) {
                ctx.strokeStyle = '#f4efff';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(x, y, 19, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * charge);
                ctx.stroke();
            }
            if (!activated) {
                ctx.globalAlpha = active ? .9 : .45;
                ctx.fillStyle = active ? '#e5d9ff' : '#aaa2b5';
                ctx.font = '6px Consolas, monospace';
                ctx.fillText(`${index + 1} · ${phaseDetails[relay.phase].symbol}`, x, y - 23);
            }
            ctx.restore();
        });
        ctx.textAlign = 'left';
    }

    function drawHazards() {
        level.hazards.forEach((hazard, index) => {
            const x = hazard.x - cameraX;
            if (x + hazard.w < 0 || x > 960) return;
            const active = hazardIsActive(hazard);
            if (hazard.h > 100) {
                ctx.fillStyle = active ? 'rgba(255,65,86,.18)' : 'rgba(255,65,86,.035)';
                ctx.fillRect(x, hazard.y, hazard.w, hazard.h);
                ctx.strokeStyle = active ? '#ff5269' : 'rgba(255,82,105,.3)';
                ctx.lineWidth = active ? 2 : 1;
                ctx.beginPath();
                ctx.moveTo(x + hazard.w / 2, hazard.y);
                ctx.lineTo(x + hazard.w / 2, hazard.y + hazard.h);
                ctx.stroke();
                ctx.fillStyle = active ? '#ffd4da' : '#aa7680';
                ctx.font = '6px Consolas, monospace';
                ctx.textAlign = 'center';
                ctx.fillText(active ? 'PULSE' : 'SAFE', x + hazard.w / 2, hazard.y + 16);
                ctx.textAlign = 'left';
                return;
            }
            const pulse = .65 + .35 * Math.sin(frame * .18 + index * 2);
            ctx.fillStyle = active ? `rgba(255,65,86,${.2 + pulse * .18})` : 'rgba(255,65,86,.05)';
            ctx.fillRect(x - 7, hazard.y - 3, hazard.w + 14, hazard.h + 6);
            ctx.fillStyle = active ? '#ff5269' : 'rgba(255,82,105,.25)';
            ctx.globalAlpha = active ? pulse : 1;
            ctx.fillRect(x, hazard.y, hazard.w, hazard.h);
            ctx.globalAlpha = 1;
            ctx.fillStyle = '#ffe0e4';
            ctx.fillRect(x + 3, hazard.y + 3, hazard.w - 6, 2);
            ctx.fillStyle = '#ff7386';
            ctx.font = '6px Consolas, monospace';
            ctx.fillText(hazard.cycle ? 'PULSE' : 'LASER', x - 5, hazard.y - 7);
        });
    }

    function drawObservers() {
        if (!level.observers) return;
        level.observers.forEach((observer) => {
            const zone = observer.zone;
            const x = observer.x - cameraX;
            const zoneX = zone.x - cameraX;
            if (zoneX + zone.w < 0 || zoneX > 960) return;
            const active = observerIsActive(observer);
            ctx.fillStyle = active ? 'rgba(255,82,105,.11)' : 'rgba(255,82,105,.025)';
            ctx.fillRect(zoneX, zone.y, zone.w, zone.h);
            ctx.strokeStyle = active ? 'rgba(255,116,132,.34)' : 'rgba(255,116,132,.12)';
            ctx.setLineDash([4, 5]);
            ctx.strokeRect(zoneX, zone.y, zone.w, zone.h);
            ctx.setLineDash([]);
            ctx.fillStyle = active ? '#ff7182' : '#806a7b';
            ctx.shadowBlur = active ? 14 : 4;
            ctx.shadowColor = '#ff5269';
            ctx.beginPath();
            ctx.arc(x, observer.y, 9, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
            ctx.fillStyle = '#fff0f2';
            ctx.beginPath();
            ctx.arc(x, observer.y, 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#d7aeb7';
            ctx.font = '6px Consolas, monospace';
            ctx.textAlign = 'center';
            ctx.fillText(active ? 'СМОТРИТ' : 'ПАУЗА', x, observer.y - 15);
        });
        ctx.textAlign = 'left';
    }

    function drawCheckpoint() {
        const x = level.checkpointX - cameraX;
        const color = checkpointReached ? '#a78bfa' : '#676273';
        ctx.strokeStyle = checkpointReached ? 'rgba(167,139,250,.72)' : 'rgba(150,145,162,.34)';
        ctx.beginPath(); ctx.moveTo(x, 318); ctx.lineTo(x, 420); ctx.stroke();
        ctx.fillStyle = color;
        ctx.beginPath(); ctx.moveTo(x, 320); ctx.lineTo(x + 17, 326); ctx.lineTo(x, 333); ctx.closePath(); ctx.fill();
        ctx.fillStyle = checkpointReached ? '#c6b8ff' : '#777282';
        ctx.font = '6px Consolas, monospace';
        ctx.fillText(checkpointReached ? 'СОХРАНЕНО' : 'ТОЧКА', x - 24, 310);
    }

    function drawFields() {
        if (!level.fields) return;
        level.fields.forEach((field) => {
            const x = field.x - cameraX;
            if (x + field.w < 0 || x > 960) return;
            const color = phaseDetails[field.phase].color;
            const aligned = phase === field.phase;
            ctx.save();
            ctx.fillStyle = field.phase === 'gas'
                ? (aligned ? 'rgba(180,156,255,.22)' : 'rgba(180,156,255,.09)')
                : (aligned ? 'rgba(73,215,210,.2)' : 'rgba(73,215,210,.08)');
            ctx.fillRect(x, field.y, field.w, field.h);
            ctx.strokeStyle = aligned ? color : `${color}77`;
            ctx.lineWidth = 1.5;
            ctx.setLineDash([4, 5]);
            ctx.strokeRect(x + .5, field.y + .5, field.w - 1, field.h - 1);
            ctx.setLineDash([]);
            ctx.fillStyle = 'rgba(9,9,16,.84)';
            ctx.fillRect(x + 2, field.y - 14, field.w - 4, 11);
            ctx.fillStyle = color;
            ctx.font = '7px Consolas, monospace';
            ctx.textAlign = 'center';
            ctx.fillText(field.label, x + field.w / 2, field.y - 7);
            ctx.globalAlpha = aligned ? .95 : .45;
            ctx.font = '16px Consolas, monospace';
            for (let arrow = 0; arrow < 3; arrow++) {
                const ax = x + field.w * (arrow + 1) / 4;
                const ay = field.y + field.h * (arrow + 1) / 4;
                const drift = Math.sin(frame * .035 + arrow) * 4;
                ctx.fillText(field.forceY ? '↑' : '→', ax + drift, ay);
            }
            ctx.restore();
        });
        ctx.textAlign = 'left';
    }

    function drawArtifact() {
        if (artifactCollected || phase !== 'gas') return;
        const x = level.artifact.x - cameraX;
        const y = level.artifact.y + Math.sin(frame * .08) * 5;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(frame * .025);
        ctx.shadowBlur = 20;
        ctx.shadowColor = '#b59aff';
        ctx.strokeStyle = '#c7b5ff';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(0,-11); ctx.lineTo(10,0); ctx.lineTo(0,11); ctx.lineTo(-10,0); ctx.closePath(); ctx.stroke();
        ctx.fillStyle = 'rgba(167,139,250,.45)';
        ctx.beginPath(); ctx.arc(0,0,3,0,Math.PI*2); ctx.fill();
        ctx.restore();
        ctx.fillStyle = '#c5b7f1';
        ctx.font = '7px Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.fillText('СЕКРЕТ · GAS', x, y - 18);
        ctx.textAlign = 'left';
    }

    function drawExit() {
        const x = level.exit.x - cameraX;
        const y = level.exit.y;
        const open = puzzleComplete();
        ctx.strokeStyle = open ? '#b2a1dd' : '#9d6d66';
        ctx.shadowBlur = 18;
        ctx.shadowColor = open ? '#a78bfa' : '#ff7659';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(x - 21, y - 39, 42, 78, 20); ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.fillStyle = open ? 'rgba(167,139,250,.16)' : 'rgba(255,118,89,.12)';
        ctx.beginPath(); ctx.roundRect(x - 13, y - 31, 26, 62, 14); ctx.fill();
        ctx.fillStyle = open ? '#d5c7ff' : '#e09b83';
        ctx.font = '7px Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(open ? 'ВЫХОД' : 'ЗАПЕРТ', x, y + 54);
        ctx.textAlign = 'left';
    }

    function drawCat() {
        const x = player.x - cameraX + player.w / 2;
        const y = player.y + player.h / 2;
        const color = phaseDetails[phase].color;
        if (!settings.reduceMotion && player.invulnerable > 0 && Math.floor(frame * .65) % 2 === 0) return;
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(player.facing, 1);
        if (phase === 'gas') {
            ctx.strokeStyle = 'rgba(180,156,255,.4)';
            ctx.lineWidth = 2;
            for (let i = 0; i < 3; i++) {
                ctx.beginPath();
                ctx.ellipse(-5 - i * 5, 0, 11 + i * 4, 8 + i * 3, Math.sin(frame * .08 + i) * .18, -.8, .8);
                ctx.stroke();
            }
        }
        ctx.shadowBlur = phase === 'solid' ? 12 : 19;
        ctx.shadowColor = color;
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.7;
        ctx.fillStyle = phase === 'solid' ? '#0b0b10' : 'rgba(13,11,24,.76)';
        ctx.beginPath();
        ctx.ellipse(-1, 5, phase === 'liquid' ? 14 : 13, phase === 'liquid' ? 7 : 11, 0, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
        if (phase !== 'liquid') {
            ctx.beginPath();
            ctx.moveTo(-8,-5); ctx.lineTo(-11,-17); ctx.lineTo(-2,-11);
            ctx.moveTo(2,-11); ctx.lineTo(11,-17); ctx.lineTo(9,-3);
            ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.ellipse(1,-5,10,9,0,0,Math.PI*2); ctx.fill(); ctx.stroke();
        } else {
            ctx.beginPath(); ctx.arc(-7, 1, 3, 0, Math.PI * 2); ctx.arc(7, -1, 2, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.shadowBlur = 0;
        if (phase !== 'liquid') {
            ctx.fillStyle = color;
            ctx.beginPath(); ctx.ellipse(5,-5,1.5,2.4,0,0,Math.PI*2); ctx.fill();
            ctx.beginPath(); ctx.ellipse(-1,-5,1.5,2.4,0,0,Math.PI*2); ctx.fill();
        }
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-11,9); ctx.quadraticCurveTo(-20,5,-18,-4); ctx.stroke();
        if (phase === 'solid' && player.grounded) {
            const step = Math.sin(frame * .6) * 2;
            ctx.beginPath(); ctx.moveTo(-7,12); ctx.lineTo(-8,17 + step); ctx.moveTo(5,12); ctx.lineTo(6,17 - step); ctx.stroke();
        }
        ctx.restore();
    }

    function draw() {
        if (!player) return;
        ctx.clearRect(0, 0, 960, 500);
        drawBackground();
        ctx.save();
        ctx.translate(-cameraX, 0);
        ctx.strokeStyle = 'rgba(188,174,205,.035)';
        ctx.lineWidth = 1;
        for (let x = Math.floor(cameraX / 42) * 42; x < cameraX + 980; x += 42) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 500); ctx.stroke();
        }
        ctx.restore();
        drawPlatforms();
        drawFields();
        drawHazards();
        drawObservers();
        drawCheckpoint();
        level.barriers.forEach(drawBarrier);
        drawRelays();
        drawArtifact();
        drawExit();
        drawCat();
        ctx.fillStyle = 'rgba(8,8,14,.62)';
        ctx.fillRect(12, 12, 172, 25);
        ctx.fillStyle = phaseDetails[phase].color;
        ctx.font = '8px Consolas, monospace';
        ctx.fillText(`${phaseDetails[phase].name} · ${phase === 'solid' ? 'ПРЫЖОК' : phase === 'liquid' ? 'ТОЛЬКО ВПЕРЁД / НАЗАД' : 'ПОЛЁТ'}`, 20, 28);
        ctx.fillStyle = '#8f899c';
        ctx.textAlign = 'right';
        ctx.fillText(`${keyLabel(settings.bindings.phase)} ↔`, 943, 28);
        ctx.textAlign = 'left';
    }

    function loop(timestamp) {
        if (!running || paused) return;
        const dt = Math.min((timestamp - (previousTime || timestamp)) / 16.67, 2.2);
        previousTime = timestamp;
        update(dt);
        draw();
        if (running) requestAnimationFrame(loop);
    }

    function togglePause() {
        if (!running) return;
        paused = !paused;
        document.getElementById('pause-button').textContent = paused ? '▶' : 'Ⅱ';
        if (paused) {
            setOverlay('ПАУЗА · СИСТЕМА ЗАМЕРЛА', 'Ты всё ещё здесь.', 'Выдохни. Эрвин никуда не исчезнет, пока эксперимент на паузе.', 'Продолжить');
            overlay.classList.remove('hidden');
        } else {
            overlay.classList.add('hidden');
            previousTime = 0;
            requestAnimationFrame(loop);
        }
    }

    function playTone(frequency, duration, type = 'sawtooth') {
        try {
            audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gain = audioContext.createGain();
            oscillator.type = type;
            oscillator.frequency.setValueAtTime(frequency * 1.8, audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(Math.max(45, frequency * .55), audioContext.currentTime + duration);
            gain.gain.setValueAtTime(.035, audioContext.currentTime);
            gain.gain.exponentialRampToValueAtTime(.001, audioContext.currentTime + duration);
            oscillator.connect(gain);
            gain.connect(audioContext.destination);
            oscillator.start();
            oscillator.stop(audioContext.currentTime + duration);
        } catch (error) {
            console.warn('Звуковой контекст недоступен:', error);
            soundOn = false;
        }
    }

    function playSwitchSound() {
        if (soundOn) playTone(155, .14, 'sawtooth');
    }

    document.getElementById('overlay-action').addEventListener('click', () => {
        if (paused) {
            paused = false;
            overlay.classList.add('hidden');
            document.getElementById('pause-button').textContent = 'Ⅱ';
            previousTime = 0;
            requestAnimationFrame(loop);
        } else if (overlayMode === 'next') {
            loadLevel(currentLevelIndex + 1, true);
        } else if (overlayMode === 'new-run') {
            loadLevel(0, true);
        } else if (overlayMode === 'replay' || overlayMode === 'restart') {
            resetLevel();
            overlayMode = 'playing';
            startLevel();
        } else {
            overlayMode = 'playing';
            startLevel();
        }
    });
    document.querySelectorAll('[data-ending]').forEach((button) => {
        button.addEventListener('click', () => chooseEnding(button.dataset.ending));
    });

    document.getElementById('pause-button').addEventListener('click', togglePause);
    document.getElementById('hint-button').addEventListener('click', () => requestHint());
    document.getElementById('restart-button').addEventListener('click', () => {
        resetLevel();
        overlayMode = 'restart';
        setOverlay('ЭКСПЕРИМЕНТ ПЕРЕЗАПУЩЕН', 'Попробуем иначе.', 'Твёрдая форма прыгает, жидкая проходит через узкие щели, газ летает через вентиляцию. Пробел меняет форму.', 'Начать уровень');
        overlay.classList.remove('hidden');
    });
    document.getElementById('sound-toggle').addEventListener('click', (event) => {
        soundOn = !soundOn;
        event.currentTarget.title = soundOn ? 'Звук включён' : 'Звук выключен';
        event.currentTarget.setAttribute('aria-label', soundOn ? 'Выключить звук' : 'Включить звук');
        event.currentTarget.querySelector('.sound-label').textContent = soundOn ? 'ЗВУК ВКЛ' : 'ЗВУК';
        if (soundOn) playTone(420, .08, 'triangle');
    });

    window.addEventListener('keydown', (event) => {
        if (document.getElementById('settings-dialog').open) {
            if (bindingAction && event.code === 'Escape') {
                event.preventDefault();
                bindingAction = null;
                renderBindingControls();
                document.getElementById('settings-status').textContent = 'Переназначение отменено.';
            } else if (bindingAction) captureBinding(event);
            return;
        }
        if (captureBinding(event)) return;
        if (['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space'].includes(event.code)) event.preventDefault();
        keys.add(event.code);
        if (event.code === settings.bindings.phase && !event.repeat) switchPhase();
        if (event.code === settings.bindings.jump && !event.repeat && phase !== 'gas') jump();
        if (event.code === 'KeyP' && !event.repeat) togglePause();
        if (event.code === 'KeyR' && !event.repeat) document.getElementById('restart-button').click();
    });
    window.addEventListener('keyup', (event) => keys.delete(event.code));
    window.addEventListener('blur', () => keys.clear());
    document.querySelectorAll('.touch-controls [data-control]').forEach((button) => {
        const code = {
            left:'ArrowLeft',
            right:'ArrowRight',
            up:'ArrowUp',
            down:'ArrowDown'
        }[button.dataset.control];
        button.addEventListener('pointerdown', (event) => {
            event.preventDefault();
            keys.add(code);
            button.setPointerCapture(event.pointerId);
        });
        const release = () => keys.delete(code);
        button.addEventListener('pointerup', release);
        button.addEventListener('pointercancel', release);
        button.addEventListener('lostpointercapture', release);
    });
    document.querySelectorAll('.touch-controls [data-action]').forEach((button) => {
        button.addEventListener('pointerdown', (event) => {
            event.preventDefault();
            if (button.dataset.action === 'jump') jump();
            if (button.dataset.action === 'phase') switchPhase();
            button.setPointerCapture(event.pointerId);
        });
    });
    window.addEventListener('resize', resizeCanvas);
    document.addEventListener('visibilitychange', () => {
        if (document.hidden && running && !paused) togglePause();
    });

    function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);
        ctx.setTransform(canvas.width / 960, 0, 0, canvas.height / 500, 0, 0);
        draw();
    }

    if (window.matchMedia('(max-width: 760px)').matches) {
        document.getElementById('physics-overview').open = false;
    }

    updateLevelPresentation();
    initializeSettings();
    resetLevel();
    resizeCanvas();
    renderPostgamePanel();
})();

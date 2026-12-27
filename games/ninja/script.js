const hi = {t: ['namaste'], r: ['Namaste!', 'Hello!'], stay: true};

export const AREAS = [
  {
    name: 'Gaun', theme: 'village', gate: 5,
    enemies: {kind: ['e1'], count: 4, hp: 2, speed: 28},
    npc: {
      id: 'sita', name: 'Sita',
      gifts: {5: {weapon: 'sword', line: ['La, yo timro lagi!', 'Here, this is for you!']}, 8: {weapon: 'katana', line: ['Timi mero ramro saathi hau. Yo lau!', "You're my good friend. Take this!"]}},
      steps: [
        {npc: ['Namaste! Timi ko hau?', 'Hello! Who are you?'], ans: [hi, {t: ['[mero] naam {x} ho', 'ma {x} hu', 'mero naam {x}'], name: true, r: ['{name}! Ramro naam. Mero naam Sita ho.', '{name}! Nice name. My name is Sita.']}]},
        {npc: ['Timi kasto chhau?', 'How are you?'], ans: [{t: ['[ma] sanchai chhu', '[ma] thik chhu', '[ma] ramro chhu'], r: ['Ramro! Ma pani sanchai chhu.', "Good! I'm fine too."], h: 1}, {t: ['[ma] thakeko chhu'], r: ['Ekchhin basa.', 'Sit for a moment.']}]},
        {npc: ['Timi kaha bata aayau?', 'Where did you come from?'], ans: [{t: ['[ma] {x} bata aae', '{x} bata', '[ma] {x} dekhi aae'], r: ['Oho, tadha bata! Swagat chha.', 'Wow, from far away! Welcome.']}]},
        {npc: ['Timi kina yaha aayau?', 'Why did you come here?'], ans: [{t: ['[ma] saathi khojdai chhu', 'malai saathi chahiyo', '[ma] yatra gardai chhu'], r: ['Ma timro saathi hunchhu! Pheri bhetaula.', "I'll be your friend! See you again."]}]}
      ]
    }
  },
  {
    name: 'Jangal', theme: 'forest', gate: 5,
    enemies: {kind: ['e1', 'e2'], count: 7, hp: 3, speed: 34},
    npc: {
      id: 'bikash', name: 'Bikash',
      gifts: {5: {weapon: 'axe', line: ['Yo bancharo lau, jangal maa chahinchha.', 'Take this axe, you need it in the forest.']}},
      steps: [
        {npc: ['Namaste! Ma haraye. Timi ko hau?', "Hello! I'm lost. Who are you?"], ans: [hi, {t: ['[mero] naam {x} ho', 'ma {x} hu', 'mero naam {x}'], name: true, r: ['{name}, malai madat gara!', '{name}, help me!']}]},
        {npc: ['Gaun kaha chha?', 'Where is the village?'], ans: [{t: ['sidha jau', 'baya tira jau', 'daya tira jau', '[gaun] pachhadi chha', 'tyaha chha'], r: ['Dhanyabad!', 'Thank you!'], h: 1}]},
        {npc: ['Kati tadha chha?', 'How far is it?'], ans: [{t: ['najik chha', '[ali] tadha chha', 'dherai tadha chha'], r: ['Huncha, ma jaanchhu.', "Okay, I'll go."]}]},
        {npc: ['Timi kaha jaadai chhau?', 'Where are you going?'], ans: [{t: ['[ma] {x} jaadai chhu', '[ma] {x} jaanchhu', '{x} tira'], r: ['Ramro yatra! Jangal maa dushman chhan, hosiyar.', 'Have a good trip! There are enemies in the forest, be careful.']}]}
      ]
    }
  },
  {
    name: 'Bajar', theme: 'market', gate: 5,
    enemies: {kind: ['e2', 'e3'], count: 8, hp: 4, speed: 38},
    npc: {
      id: 'maya', name: 'Maya',
      gifts: {5: {weapon: 'hammer', line: ['Timi ramro grahak hau. Yo hathauda lau!', "You're a good customer. Take this hammer!"]}},
      steps: [
        {npc: ['Namaste! Ke chahiyo?', 'Hello! What do you need?'], ans: [hi, {t: ['malai {x} chahiyo', '{x} deu', 'ma {x} kinchhu'], r: ['Huncha!', 'Sure!'], h: 1}]},
        {npc: ['Yo saya rupiya ho.', 'This is a hundred rupees.'], ans: [{t: ['mahango bhayo', 'ali kam gara', 'dherai mahango [chha]'], r: ['Huncha, asi rupiya.', 'Okay, eighty rupees.']}, {t: ['huncha', 'thik chha', 'la'], r: ['Dhanyabad!', 'Thank you!']}]},
        {npc: ['Aru kehi chahiyo?', 'Anything else?'], ans: [{t: ['pugyo', 'bas', '[aru] kehi chahidaina'], r: ['Huncha.', 'Okay.']}, {t: ['[malai] {x} pani chahiyo', '{x} pani deu'], r: ['La, yo pani.', 'Here, this too.']}]},
        {npc: ['Timi kaha baschhau?', 'Where are you staying?'], ans: [{t: ['[ma] hotel maa baschhu', '[ma] {x} maa baschhu', '{x} maa'], r: ['Pheri aau hai!', 'Come again, okay!']}]}
      ]
    }
  },
  {
    name: 'Bhojanalaya', theme: 'restaurant', gate: 5,
    enemies: {kind: ['e3', 'e4'], count: 9, hp: 5, speed: 42},
    npc: {
      id: 'hari', name: 'Hari',
      gifts: {5: {weapon: 'lance', line: ['Timi mero niyamit grahak! Yo bhala lau.', "You're my regular! Take this spear."]}},
      steps: [
        {npc: ['Namaste! Basa. Ke khane?', 'Hello! Sit. What will you eat?'], ans: [hi, {t: ['dal bhaat deu', 'momo deu', '[ma] {x} khanchhu', '{x} deu', 'malai {x} chahiyo'], r: ['Huncha.', 'Okay.'], h: 1}]},
        {npc: ['Piro chahiyo?', 'Do you want it spicy?'], ans: [{t: ['ali [ali] piro'], r: ['Huncha, ali piro.', 'Okay, a little spicy.']}, {t: ['piro nahala', 'hoina', 'piro chahidaina'], r: ['Huncha, piro chhaina.', 'Okay, not spicy.']}, {t: ['ho', 'dherai piro', 'piro deu'], r: ['Oho! Huncha.', 'Wow! Okay.']}]},
        {npc: ['Ke piune?', 'What will you drink?'], ans: [{t: ['chiya deu', 'paani deu', 'kaphi deu', '{x} deu', 'malai {x} chahiyo'], r: ['Ekchhin kura.', 'Wait a moment.']}]},
        {npc: ['Khana kasto chha?', "How's the food?"], ans: [{t: ['[ekdam] mitho chha', 'dherai mitho chha', 'ramro chha'], r: ['Dhanyabad!', 'Thank you!'], h: 1}, {t: ['[ali] piro chha'], r: ['Paani piu!', 'Drink some water!']}]},
        {npc: ['Aru kehi chahiyo?', 'Anything else?'], ans: [{t: ['pugyo', 'bas', 'kati bhayo', '[malai] kehi chahidaina'], r: ['Tin saya rupiya bhayo. Pheri aau!', "That's three hundred rupees. Come again!"]}]}
      ]
    }
  },
  {
    name: 'Himal', theme: 'mountain', gate: 99,
    enemies: {kind: ['e4', 'e5'], count: 10, hp: 6, speed: 46},
    npc: {
      id: 'pemba', name: 'Pemba',
      gifts: {8: {weapon: 'sai', line: ['Yo mero hajurbuwa ko ho. Aba timro.', "This was my grandfather's. Now it's yours."]}},
      steps: [
        {npc: ['Namaste, {name}! Timi kina himal aayau?', 'Hello, {name}! Why did you come to the mountains?'], ans: [hi, {t: ['[malai] himal man parchha', '[ma] saathi khojdai chhu', '[ma] yatra gardai chhu'], r: ['Ramro!', 'Nice!'], h: 1}]},
        {npc: ['Timro kati jana saathi chhan?', 'How many friends do you have?'], ans: [{t: ['{x} jana [saathi] [chhan]', 'dherai chhan', 'thorai chhan'], r: ['Ramro!', 'Good!']}]},
        {npc: ['Timi Nepali ramro bolchhau!', 'You speak Nepali well!'], ans: [{t: ['dhanyabad', '[ma] ali ali bolchhu', '[ma] sikdai chhu'], r: ['Ma timilai sikauchhu.', "I'll teach you."], h: 1}]},
        {npc: ['Ma timro saathi huna sakchhu?', 'Can I be your friend?'], ans: [{t: ['ho', 'huncha', 'pakka', 'hus'], r: ['Aba timi eklo chhainau.', "Now you're not alone."], h: 1}]}
      ]
    }
  }
];

export const TALK = [
  [{npc: ['Timilai bhok lagyo?', 'Are you hungry?'], ans: [{t: ['ho [bhok lagyo]', 'bhok lagyo'], r: ['Khana khau!', 'Eat some food!']}, {t: ['hoina', 'bhok lagena'], r: ['Huncha.', 'Okay.']}]}],
  [{npc: ['Aaja mausam kasto chha?', "How's the weather today?"], ans: [{t: ['ramro chha', 'jaado chha', 'garmi chha', 'paani paryo'], r: ['Ho ni!', "That's right!"]}]}],
  [{npc: ['Timilai Nepal man parchha?', 'Do you like Nepal?'], ans: [{t: ['[ho] [dherai] man parchha', 'ho'], r: ['Malai pani!', 'Me too!']}]}],
  [{npc: ['Timi bholi ke garchhau?', 'What will you do tomorrow?'], ans: [{t: ['[ma] {x} jaanchhu', '[ma] {x} garchhu', 'thaha chhaina'], r: ['Ramro!', 'Nice!']}]}],
  [{npc: ['Chiya khanchhau?', 'Will you have tea?'], ans: [{t: ['ho', 'huncha', '[ma] [chiya] khanchhu'], r: ['La, chiya.', "Here's tea."]}, {t: ['hoina', 'pardaina'], r: ['Huncha.', 'Okay.']}]}],
  [{npc: ['Timro pariwar kaha chha?', 'Where is your family?'], ans: [{t: ['[mero pariwar] {x} maa chha', '{x} maa'], r: ['Oho, tadha!', 'Wow, far away!']}]}],
  [{npc: ['Timilai kun khana man parchha?', 'Which food do you like?'], ans: [{t: ['[malai] {x} man parchha', '{x} mitho chha'], r: ['Malai pani!', 'Me too!']}]}],
  [{npc: ['Timi kati barsa ko bhayau?', 'How old are you?'], ans: [{t: ['[ma] {x} barsa [ko] [bhae]'], r: ['Ramro!', 'Nice!']}]}]
];

// Reorganized from the original local reference build; see source/README.md.

var dr = {
  question: `空调为什么会吹冷风？`,
  hint: `👆 小猫热化了，快打开空调！`,
  intro: [
    `夏天好热呀，小猫都热成一张饼啦！`,
    `空调一开，呼——凉风就来了。`,
    `冷风到底是从哪儿来的呢？`,
  ],
  guessPrompt: `你觉得呢？选一个猜想，我们去验证它！`,
  guesses: {
    ice: {
      text: `空调里藏着冰块`,
      clue: `冰块一天就化光了，空调的风却一直冷：里面没有冰块。`,
    },
    wind: {
      text: `把外面的凉风​吹进来`,
      clue: `冷风就是屋里自己的空气，进空调转一圈就变凉了。`,
    },
    out: { text: `把屋里的热​搬到屋外`, clue: `屋里的热，被空调搬到了屋外！` },
  },
  conclusion: [
    `空调没有变出“冷”，它是个搬运工，把屋里的热搬到了屋外！`,
    `冬天往屋里搬，夏天往屋外搬，是同一个搬运工。`,
    `电呢，就是它搬热用的力气。`,
  ],
  summary: `空调把屋里的热搬到屋外。空气里的热少了，吹出来就是冷风。`,
  badge: `清凉搬运工`,
  think: `夏天，空调外面为什么总在滴水呢？`,
  ice: {
    acAir: `空调的风`,
    iceAir: `冰块的风`,
    choices: { yes: `❄️ 一直很冷`, no: `🫠 慢慢变热` },
    predict: [`如果空调里藏着冰块……`, `那吹上一整天，空调的风还会冷吗？`],
    go: `来比一比！拖着太阳走过天空，让一天过去。`,
    look: `天黑啦，冰块化成了一滩水。空调的风呢？`,
    retry: `看看“空调的风”那个数字，它变了吗？`,
    after: [
      `冰块化光了，风就不凉了。`,
      `可空调吹了一整天，还是 14 度！`,
      `所以空调里，没有藏着冰块。`,
    ],
  },
  wind: {
    choices: { yes: `🏠 会跑进屋`, no: `🙅 进不来` },
    predict: [
      `如果冷风是从外面吹进来的……`,
      `那在屋外喷出彩色的雾，它会跑进屋里吗？`,
    ],
    go: `来验证！点一点屋外的喷雾瓶。`,
    look: `仔细看，粉色的雾跑进屋里了吗？`,
    retry: `再找一找，屋里有粉色的雾吗？`,
    after: [
      `外面有 35 度，比屋里还热呢，哪有凉风呀！`,
      `那冷风是哪儿的空气？在屋里也喷一喷！`,
    ],
    watch: `盯住它们，看看它们去哪儿……`,
    end: [
      `从上面钻进空调，再从下面吹出来，变凉啦！`,
      `原来冷风，就是屋里自己的空气。`,
      `咦？那空气里的热，跑到哪里去了呢？`,
    ],
  },
  out: {
    outdoorUnit: `室外机`,
    choices: { warmer: `🥵 比外面更热`, colder: `🥶 比外面更凉` },
    predict: [
      `如果空调把屋里的热，都搬到了屋外……`,
      `那屋外这个大箱子吹出来的风，会怎么样？`,
    ],
    go: `来验证！把温度计拖到风扇前面，量一量。`,
    look: `外面是 {{n}} 度。风扇吹出来的风呢？`,
    retry: `看看温度计，比 {{n}} 大，还是比 {{n}} 小？`,
    after: [
      `风扇吹出来的风，比外面还热！`,
      `这些热是哪儿来的？戴上热热眼镜看一看！`,
    ],
    goggles: `戴上热热眼镜`,
    grab: `哇，热原来长这样！抓住小热，丢进空调里！`,
    first: `它从屋外钻出来啦！屋里凉了 1 度，继续！`,
    more: `屋里越来越凉啦，加油！`,
    done: [
      `{{n}} 个小热都搬出去啦！屋里从 33 度变成了 26 度。`,
      `空气里的热少了，吹出来的就是冷风！`,
    ],
    end: `原来空调不会变出“冷”，它是把热搬走了！`,
  },
};

var fr = {
  question: `How does an AC blow cold air?`,
  hint: `👆 The cat is melting! Turn on the AC!`,
  intro: [
    `Summer is so hot, the cat has melted flat like a pancake!`,
    `Turn on the AC and, whoosh, here comes the cool air.`,
    `But where does cold air come from?`,
  ],
  guessPrompt: `What do you think? Pick an idea and we’ll go test it!`,
  guesses: {
    ice: {
      text: `There’s ice hiding inside`,
      clue: `Ice melts in a day, but the AC stays cold. So there’s no ice inside.`,
    },
    wind: {
      text: `It blows in a cool breeze`,
      clue: `The cold air is the room’s own air. It cools down on a trip through the AC.`,
    },
    out: {
      text: `It carries heat outside`,
      clue: `The AC carried the room’s heat outside!`,
    },
  },
  conclusion: [
    `The AC doesn’t make “cold”. It’s a mover that carries heat out of the room!`,
    `In winter it carries heat in, in summer it carries heat out. Same mover!`,
    `Electricity gives it the muscles to do the carrying.`,
  ],
  summary: `The AC carries heat out of the room. With less heat in it, the air that blows out is cold.`,
  badge: `Cool Mover`,
  think: `In summer, why does an AC drip water outside?`,
  ice: {
    acAir: `AC air`,
    iceAir: `Ice air`,
    choices: { yes: `❄️ It stays cold`, no: `🫠 It warms up` },
    predict: [
      `Let’s say there’s ice hiding in the AC.`,
      `Would the AC’s air still be cold after blowing all day long?`,
    ],
    go: `Let’s have a race! Drag the sun across the sky to make a day go by.`,
    look: `It’s dark, and the ice is just a puddle now. What about the AC?`,
    retry: `Look at the number on “AC air”. Did it change?`,
    after: [
      `Once the ice melted, its air wasn’t cold anymore.`,
      `But the AC blew all day, and it’s still at 14 degrees!`,
      `So there’s no ice hiding in the AC.`,
    ],
  },
  wind: {
    choices: { yes: `🏠 It gets in`, no: `🙅 It stays out` },
    predict: [
      `Let’s say the cold air blows in from outside.`,
      `If we spray colorful mist out there, will it end up in the room?`,
    ],
    go: `Let’s test it! Tap the spray bottle outside.`,
    look: `Look closely. Did any pink mist get into the room?`,
    retry: `Look again. Can you find any pink mist inside?`,
    after: [
      `It’s 35 degrees out there, hotter than in here. No cool breeze at all!`,
      `So whose air is it? Let’s spray some mist in here too!`,
    ],
    watch: `Keep your eyes on it. Where does it go?`,
    end: [
      `In at the top, out at the bottom, and now it’s cool!`,
      `So the cold air is just the room’s own air.`,
      `Hmm… then where did all its heat go?`,
    ],
  },
  out: {
    outdoorUnit: `Outdoor unit`,
    choices: { warmer: `🥵 Hotter`, colder: `🥶 Cooler` },
    predict: [
      `Let’s say the AC carries the room’s heat outside.`,
      `Would that big box blow air that’s hotter or cooler than outside?`,
    ],
    go: `Let’s test it! Drag the thermometer in front of the fan.`,
    look: `It’s {{n}} degrees outside. What about the air from the fan?`,
    retry: `Check the number again. Is it bigger than {{n}}, or smaller?`,
    after: [
      `The fan is blowing air that’s even hotter than outside!`,
      `Where did that heat come from? Put on the heat goggles and look!`,
    ],
    goggles: `Put on the heat goggles`,
    grab: `Wow, so that’s what heat looks like! Catch a Warmie and toss it into the AC!`,
    first: `Pop! Now it’s outside! The room is 1 degree cooler. Keep going!`,
    more: `It’s getting cooler and cooler. You’re doing it!`,
    done: [
      `All {{n}} Warmies are out! The room went from 33 degrees to 26.`,
      `With less heat in it, the air that blows out is cold!`,
    ],
    end: `So an AC doesn’t make “cold”. It takes the heat away!`,
  },
};

export { dr, fr };

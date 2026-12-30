// Reorganized from the original local reference build; see source/README.md.

var lr = {
  question: `空调为什么能吹出热风？`,
  hint: `👆 点遥控器，打开空调`,
  intro: [
    `嗨，我是咕咕！外面下大雪啦，屋里好冷 🥶`,
    `可是空调一开，就能吹出暖暖的热风。`,
    `空调里的热风，到底是从哪儿来的呢？`,
  ],
  guessPrompt: `你觉得呢？选一个猜想，我们去验证它！`,
  guesses: {
    fire: {
      text: `空调里藏着一团火`,
      clue: `空调里没有火，只有热管子，一直通到屋外。`,
    },
    wire: {
      text: `里面有根电热丝`,
      clue: `关掉室外机，热风就没了。秘密藏在屋外！`,
    },
    move: {
      text: `从屋外把热搬进来`,
      clue: `室外机吹出的风更冷了：热被搬进了屋里！`,
    },
  },
  conclusion: [
    `空调的热风，不是在屋里变出来的。`,
    `它像一个搬运工，把屋外冷空气里的热，搬进了屋里！`,
    `电呢，就是它搬热用的力气。`,
  ],
  summary: `空调的热，大多是从屋外冷空气里搬进来的。电，是它搬热用的力气。`,
  badge: `热量搬运工`,
  think: `夏天，空调又是怎么让屋里变凉快的呢？`,
  outdoorUnit: `室外机`,
  fire: {
    predict: [
      `如果空调里真的藏着一团火……`,
      `那打开它的盖子，能看到火吗？你先猜一猜！`,
    ],
    will: { yes: `🔥 能看到火`, no: `🙅 看不到火` },
    go: `来验证！点掉盖子上的 4 颗螺丝，打开看看。`,
    look: `盖子打开啦！仔细看看……里面有火吗？`,
    see: { yes: `🔥 有火`, no: `🙅 没有火` },
    retry: `再仔细看看盖子里面？有没有一闪一闪的火苗？`,
    after: [
      `里面只有一个转转的风扇，和一排热乎乎的管子。`,
      `而且烧火会冒烟，可空调连烟囱都没有。`,
      `咦？这排热管子，一直通到了墙外面！`,
    ],
    outside: [
      `墙外这个大箱子，叫室外机。`,
      `它也是空调的一部分，热风的秘密，可能跟它有关！`,
    ],
  },
  wire: {
    predict: [
      `电吹风里有一根电热丝，一通电就烫烫的。`,
      `如果空调也这样，就在屋里用电变出热……`,
      `那把墙外的室外机关掉，屋里还有热风吗？`,
    ],
    choices: { yes: `🔥 还有热风`, no: `🥶 没有热风` },
    off: `来验证！点室外机上的开关，把它关掉。`,
    watch: `室外机关掉了。看看屋里的风，还有温度计……`,
    on: `再点一下开关，把室外机打开。`,
    look: `你发现了吗？室外机关掉的时候，屋里还有热风吗？`,
    retry: `再试一次？关掉室外机，盯住屋里的风和温度计。`,
    after: [
      `要是在屋里用电变热，关掉室外机也该有热风。`,
      `可室外机一关，热风就没了！`,
      `看来，热风的秘密藏在屋外……可外面那么冷呀？`,
    ],
  },
  move: {
    predict: [
      `冷冷的空气里，其实也藏着一点点热。`,
      `如果空调是从屋外的空气里，把热搬进屋……`,
      `那被拿走了热的空气，会变得怎么样？`,
    ],
    will: { colder: `🥶 变得更冷`, warmer: `🥵 变得更热` },
    go: `来验证！把温度计拖到风扇前面，量一量。`,
    look: `外面的空气是 {{n}} 度。风扇吹出来的风呢？`,
    see: { colder: `🥶 更冷了`, warmer: `🥵 更热了` },
    retry: `再看看温度计上的数字？比 {{n}} 大，还是比 {{n}} 小？`,
    after: [
      `室外机吹出的风，比外面的空气还冷！`,
      `因为空气里的热，被空调吸走啦。`,
      `吸走的热去哪儿了？我们打开看看！`,
    ],
    pipes: [
      `管子里有一种特别的液体，一直在转圈跑。`,
      `在屋外，它比冷空气还冷，就能把热吸进来。`,
    ],
    compressor: `压缩机`,
    squeeze: `压缩机把它使劲一挤，它就变得烫烫的！你来挤一挤！`,
    left: `💪 再挤 {{n}} 下`,
    done: `挤好啦！`,
    end: [
      `烫烫的液体跑进屋里，把热放了出来。`,
      `风一吹——呼，就是热风啦！`,
      `再挤过一扇小门，它又变得冰冰的，回屋外接着搬。`,
    ],
  },
};

var ur = {
  question: `How does an AC blow warm air?`,
  hint: `👆 Tap the remote to turn it on`,
  intro: [
    `Hi, I’m Hoot! It’s snowing outside, and it’s freezing in here 🥶`,
    `But turn on the AC, and out comes warm, cozy air.`,
    `Where does all that warm air come from?`,
  ],
  guessPrompt: `What do you think? Pick an idea and we’ll go test it!`,
  guesses: {
    fire: {
      text: `There’s a fire hiding inside`,
      clue: `No fire in the AC! Just warm pipes that go all the way outside.`,
    },
    wire: {
      text: `A hot wire warms the air`,
      clue: `Turn off the outdoor unit, and the warm air stops. The secret is outside!`,
    },
    move: {
      text: `It carries heat in from outside`,
      clue: `The outdoor unit blows even colder air: its heat got carried inside!`,
    },
  },
  conclusion: [
    `The AC doesn’t make its warm air inside the room.`,
    `It’s a mover! It takes heat from the cold air outside and carries it in.`,
    `Electricity gives it the muscles to do the carrying.`,
  ],
  summary: `Most of the AC’s heat is carried in from the cold air outside. Electricity gives it the muscles to carry it.`,
  badge: `Heat Mover`,
  think: `So in summer, how does an AC make a room cool?`,
  outdoorUnit: `Outdoor unit`,
  fire: {
    predict: [
      `Let’s say there really is a fire hiding in the AC.`,
      `Would we see it if we took off the cover? Take a guess!`,
    ],
    will: { yes: `🔥 We’d see fire`, no: `🙅 No fire` },
    go: `Let’s test it! Tap the 4 screws to take off the cover.`,
    look: `It’s open! Look closely. Is there a fire in there?`,
    see: { yes: `🔥 Yes, fire`, no: `🙅 No fire` },
    retry: `Take another look inside. Can you see any flickering flames?`,
    after: [
      `There’s just a spinning fan and a row of toasty warm pipes.`,
      `Fire makes smoke too, and an AC doesn’t even have a chimney.`,
      `Hey, look! Those warm pipes go right through the wall!`,
    ],
    outside: [
      `This big box outside is called the outdoor unit.`,
      `It’s part of the AC too. Maybe it knows the secret of the warm air!`,
    ],
  },
  wire: {
    predict: [
      `A hair dryer has a wire inside that gets hot when you plug it in.`,
      `What if the AC makes its heat like that, right here in the room?`,
      `If we turn off the outdoor unit, will warm air still come out?`,
    ],
    choices: { yes: `🔥 Still warm air`, no: `🥶 No warm air` },
    off: `Let’s test it! Tap the switch on the outdoor unit to turn it off.`,
    watch: `The outdoor unit is off. Watch the air in the room, and the thermometer…`,
    on: `Now tap the switch again to turn it back on.`,
    look: `Did you spot it? When the outdoor unit was off, was there still warm air?`,
    retry: `Want to try again? Turn off the outdoor unit and watch the thermometer.`,
    after: [
      `A hot wire in the room would keep the air warm, even with that box off.`,
      `But when the box stopped, the warm air stopped too!`,
      `So the secret is outside… but it’s so cold out there!`,
    ],
  },
  move: {
    predict: [
      `Here’s a surprise: even cold air has a little heat hiding in it.`,
      `What if the AC takes heat from the air outside and carries it in?`,
      `After its heat is taken away, how would that outside air feel?`,
    ],
    will: { colder: `🥶 Even colder`, warmer: `🥵 Warmer` },
    go: `Let’s test it! Drag the thermometer in front of the fan.`,
    look: `The air outside is {{n}} degrees. What about the air from the fan?`,
    see: { colder: `🥶 It’s colder`, warmer: `🥵 It’s warmer` },
    retry: `Check the number again. Is it bigger than {{n}}, or smaller?`,
    after: [
      `The fan is blowing air that’s even colder than outside!`,
      `That’s because the AC soaked up its heat.`,
      `So where did the heat go? Let’s look inside!`,
    ],
    pipes: [
      `A special liquid runs round and round in these pipes.`,
      `Outside, it’s even colder than the cold air, so it can soak up heat.`,
    ],
    compressor: `Compressor`,
    squeeze: `The compressor gives it a big squeeze, and it gets super hot! You try!`,
    left: `💪 {{n}} to go`,
    done: `All squeezed!`,
    end: [
      `The hot stuff runs inside and lets its heat out.`,
      `Then the fan blows, whoosh, and that’s your warm air!`,
      `It squirts through a tiny gate, turns icy cold, and goes back out for more.`,
    ],
  },
};

export { lr, ur };

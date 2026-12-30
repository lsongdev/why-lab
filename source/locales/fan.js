// Reorganized from the original local reference build; see source/README.md.

var _r = {
  question: `电风扇为什么会转？`,
  hint: `👆 点一点风扇，吹吹小狗`,
  intro: [
    `好热呀！小狗毛毛最爱吹风扇了。`,
    `插上电，一按开关，扇叶就呼呼转。`,
    `是谁在里面转它呢？`,
  ],
  guessPrompt: `你觉得呢？选一个猜想，我们去验证它！`,
  guesses: {
    wind: {
      text: `像风车一样​被风推着转`,
      clue: `拿掉扇叶，没有风了，中间的轴还在转。是什么在转它呢？`,
    },
    power: {
      text: `电跑到扇叶上​推着它转`,
      clue: `电线只绕在外圈，没接到中间，中间却转了。谁在隔空拉它？`,
    },
    magnet: {
      text: `里面的磁铁​拉着它转`,
      clue: `线圈通了电，就变成磁铁。它们轮流拉，中间就一直转！`,
    },
  },
  conclusion: [
    `电让线圈变成磁铁，磁铁轮流拉着中间转。`,
    `扇叶装在同一根轴上，也跟着转，推出了风。`,
    `真的风扇不能自己拆，手指也不能伸进去哦！`,
  ],
  summary: `电让线圈变成磁铁，轮流拉着中间的轴转。扇叶装在轴上，也跟着转。`,
  badge: `风扇小侦探`,
  think: `风扇吹的不是冷风，为什么会觉得凉快？`,
  wind: {
    choices: { stop: `🛑 不转了`, turn: `🌀 还会转` },
    unplug: `先拔掉插头，拿开罩子。真的风扇，只能请大人来拆哦！`,
    predict: [
      `风车是被风推着转的，风扇也是吗？`,
      `把扇叶拿掉，就没有东西接住风了。`,
      `再插上电，中间的轴还会转吗？`,
    ],
    pull: `抓住扇叶，把它拽下来！`,
    plugIn: `扇叶拿掉了。插上电，盯住中间的轴……`,
    look: `中间的轴怎么样了？`,
    retry: `再看看中间那个紫白色的圆，它在动吗？`,
    after: [
      `没有扇叶，也没有风，轴还是在转！`,
      `那轴上换个别的东西，会怎么样？`,
    ],
    toys: `挑一个，装到轴上试试！`,
    first: `它也转起来啦！再换一个！`,
    second: `装什么，什么就转！可是毛毛没吹到风。`,
    back: `把扇叶装回去，看看毛毛！`,
    end: [
      `呼——风来啦！`,
      `是扇叶转起来，才推出了风。`,
      `那么，是谁在里面转这根轴呢？`,
    ],
  },
  power: {
    choices: { yes: `🙆 能走到`, no: `🙅 走不到` },
    predict: [
      `戴上透视眼镜，看看风扇里面！`,
      `扇叶装在中间的铁轮子上。`,
      `顺着电线走，小电能走到中间吗？`,
    ],
    go: `拉着小电，顺着电线往前走！`,
    look: `电线走完啦！它接到中间的铁轮子了吗？`,
    see: { yes: `🙆 接到了`, no: `🙅 没接到` },
    retry: `看看虚线圈里面，有电线伸进去吗？`,
    after: [
      `电线在外圈绕了六个线圈，又回到了插座。`,
      `中间一根电线也没有。`,
      `咦？快看中间！`,
    ],
    spin: `谁也没碰它，它自己转起来了！`,
    end: [`线圈通了电，中间就跟着转。`, `它们没有碰到一起，是谁在隔空拉它呢？`],
  },
  magnet: {
    choices: { stop: `🛑 转过去就停`, turn: `🌀 一直转` },
    predict: [
      `我们搭个简单的：外圈是线圈，中间是铁棒。`,
      `电一进去，线圈就变成磁铁，能吸住铁！`,
      `只开一个线圈，铁棒会一直转吗？`,
    ],
    one: `点一下这个线圈，让电跑进去！`,
    look: `线圈还亮着呢。铁棒怎么样了？`,
    retry: `再看看铁棒，它现在还在转吗？`,
    after: [`铁棒被吸过去，就停在那儿不走了。`, `那要怎么拉，它才会一直转呢？`],
    laps: `一个接一个点亮线圈，带着铁棒转三圈！`,
    done: [
      `成功啦！磁铁轮流拉，铁棒就一直转。`,
      `真的风扇里，电会自己轮流拉，不用你点。`,
      `用放大镜照着风扇，打开看看！`,
    ],
    open: `🔍 看真的风扇`,
    on: `点一下风扇，把它打开！`,
    end: [
      `磁力在外圈绕着跑，中间追着它转！`,
      `扇叶也跟着转，把毛毛的帽子都吹飞啦！`,
    ],
  },
};

var ei = {
  question: `What makes a fan spin?`,
  hint: `👆 Tap the fan to cool the puppy`,
  intro: [
    `Phew, it’s hot! Biscuit the puppy loves the fan.`,
    `Plug it in, press the button, and the blades go whoosh.`,
    `So who’s inside, turning them?`,
  ],
  guessPrompt: `What do you think? Pick an idea and we’ll go test it!`,
  guesses: {
    wind: {
      text: `Wind pushes it, like a pinwheel`,
      clue: `With no blades and no wind, the rod in the middle still spins. What’s turning it?`,
    },
    power: {
      text: `Electricity pushes the blades`,
      clue: `The wire only goes around the outside, but the middle spins. What’s pulling it without touching?`,
    },
    magnet: {
      text: `Magnets inside pull it around`,
      clue: `Electricity turns the coils into magnets. They take turns pulling, so the middle keeps spinning!`,
    },
  },
  conclusion: [
    `Electricity turns the coils into magnets, and they take turns pulling the middle around.`,
    `The blades sit on the same rod, so they spin too and push out the wind.`,
    `Never take a real fan apart, and never put your fingers in it!`,
  ],
  summary: `Electricity turns coils into magnets. They take turns pulling the rod in the middle around, and the blades spin with it.`,
  badge: `Fan Detective`,
  think: `A fan doesn’t blow cold air. So why does it feel cool?`,
  wind: {
    choices: { stop: `🛑 It stops`, turn: `🌀 It still spins` },
    unplug: `First we unplug it and take off the cover. With a real fan, only grown-ups do that!`,
    predict: [
      `Wind pushes a pinwheel around. Is a fan like that too?`,
      `If we take off the blades, there’s nothing for wind to push.`,
      `When we plug it back in, will the rod in the middle spin?`,
    ],
    pull: `Grab the blades and pull them off!`,
    plugIn: `The blades are off. Let’s plug it in. Watch the rod in the middle…`,
    look: `What is the rod in the middle doing?`,
    retry: `Look at the purple and white circle in the middle. Is it moving?`,
    after: [
      `No blades, no wind, and the rod still spins!`,
      `What if we put something else on it?`,
    ],
    toys: `Pick something and put it on the rod!`,
    first: `That spins too! Try another one!`,
    second: `Whatever you put on, it spins! But Biscuit isn’t getting any wind.`,
    back: `Put the blades back on and watch Biscuit!`,
    end: [
      `Whoosh, here comes the wind!`,
      `The blades spin first, and that’s what makes the wind.`,
      `So who’s inside, turning the rod?`,
    ],
  },
  power: {
    choices: { yes: `🙆 Yes, it can`, no: `🙅 No, it can’t` },
    predict: [
      `Let’s put on X-ray glasses and look inside the fan!`,
      `The blades sit on the iron wheel in the middle.`,
      `If Sparky follows the wire, can it get to the middle?`,
    ],
    go: `Drag Sparky along the wire!`,
    look: `That’s the whole wire! Did it go to the iron wheel in the middle?`,
    see: { yes: `🙆 Yes, it did`, no: `🙅 No, it didn’t` },
    retry: `Look inside the dotted circle. Does any wire go in there?`,
    after: [
      `The wire winds around six coils on the outside, then goes back to the wall.`,
      `There’s no wire in the middle at all.`,
      `Hey, look at the middle!`,
    ],
    spin: `Nobody touched it, and it’s starting to spin!`,
    end: [
      `When the coils get electricity, the middle spins along.`,
      `They never touch. So what’s pulling it?`,
    ],
  },
  magnet: {
    choices: { stop: `🛑 It turns, then stops`, turn: `🌀 It keeps spinning` },
    predict: [
      `Let’s build a simple one, with coils outside and an iron bar in the middle.`,
      `When electricity goes in, a coil becomes a magnet, and magnets pull iron!`,
      `If we turn on just one coil, will the bar keep spinning?`,
    ],
    one: `Tap this coil to let the electricity in!`,
    look: `The coil is still on. What’s the bar doing?`,
    retry: `Look at the bar again. Is it still spinning?`,
    after: [
      `The magnet pulled the bar over, and there it stays.`,
      `So how can we keep it spinning?`,
    ],
    laps: `Light up the coils one after another, and lead the bar around three times!`,
    done: [
      `You did it! The magnets take turns pulling, so the bar keeps spinning.`,
      `In a real fan, electricity takes the turns for you. No tapping!`,
      `Let’s hold a magnifying glass over a fan and switch it on!`,
    ],
    open: `🔍 See a real fan`,
    on: `Tap the fan to turn it on!`,
    end: [
      `The magnet pull runs around the outside, and the middle chases it!`,
      `The blades spin along, and there goes Biscuit’s hat!`,
    ],
  },
};

export { _r, ei };

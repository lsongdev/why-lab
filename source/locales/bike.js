// Reorganized from the original local reference build; see source/README.md.

var pr = {
  question: `自行车为什么骑起来不倒？`,
  hint: `👆 点一点，按响车铃`,
  intro: [
    `自行车只有两个轮子，停下来就会倒。`,
    `可是骑起来，它就稳稳的！`,
    `是谁在帮它站住呢？`,
  ],
  guessPrompt: `你觉得呢？选一个猜想，我们去验证它！`,
  guesses: {
    wheels: {
      text: `轮子转得快​就不会倒`,
      clue: `车把锁住了，轮子转得再快也会倒。车把有什么用呢？`,
    },
    straight: {
      text: `坐得直直的​不歪`,
      clue: `坐得再直，停着的车也会倒。骑起来有什么不一样呢？`,
    },
    bar: {
      text: `车把在​悄悄转`,
      clue: `车往哪边歪，车把就往哪边转，轮子又跑回身体下面。`,
    },
  },
  conclusion: [
    `车往哪边歪，车把就往哪边转，轮子又跑回身体下面。`,
    `骑车的人在转，跑起来的车自己也会帮忙转。`,
    `把长尺子立在手心试试，你的手也会这样追着它跑！`,
  ],
  summary: `车一歪，车把就往那边转，让轮子跑回身体下面。跑起来，这招才管用。`,
  badge: `平衡小侦探`,
  think: `拐弯的时候，人为什么要往里面歪？`,
  wheels: {
    choices: { fall: `💥 会倒`, stay: `🚲 不会倒` },
    predict: [
      `我们只看轮子的本领，先把车把锁住 🔒`,
      `轮子转得飞快，再收起小轮子，车会倒吗？`,
    ],
    pedal: `用手指画圈圈，帮小黄踩踏板！`,
    free: `轮子飞快啦！收起两个小轮子……`,
    look: `轮子还在转呢！车怎么样了？`,
    retry: `再看看小黄，它还坐得稳吗？`,
    after: [
      `轮子转得这么快，车还是倒了。`,
      `原来，光靠轮子转还不够。`,
      `咦，刚才车把被锁住了……`,
    ],
  },
  straight: {
    choices: { stay: `🧘 能站住`, fall: `💥 会倒` },
    predict: [`这辆车停着不动。`, `把小黄扶得直直的再放手，车能站住吗？`],
    try1: `把小黄扶直，让小气泡到中间，再放手！`,
    try2: `倒啦！再试一次，扶得更直一点。`,
    try3: `最后一次！我来帮你，扶到最最直。`,
    look: `一只蝴蝶就把它碰倒啦！车能一直站住吗？`,
    retry: `再想想，刚才放手以后，车怎么样了？`,
    after: [
      `坐得再直，总会歪一点点。`,
      `一歪，就越歪越快，最后倒下去。`,
      `可骑起来的车也会歪，它怎么没倒？`,
    ],
  },
  bar: {
    sides: { left: `👈 往左转`, right: `往右转 👉` },
    start: `小黄骑起来啦！`,
    predict: [
      `哎呀，车往左边歪了！时间先停一停。`,
      `车把往哪边转，才能救回来？`,
    ],
    tryOut: `左右滑一滑，转动车把试试！`,
    fell: `倒在软软的草地上。换一边试试！`,
    look: `救回来啦！刚才车把往哪边转？`,
    retry: `想一想，刚才车往左歪，你往哪边滑？`,
    after: [`往左歪，就往左转。`, `轮子往左跑，又回到身体下面，车就直了！`],
    ride: `现在你来骑！往哪边歪，就往哪边转。`,
    steady: `好稳！车越歪越快，也难不倒你。`,
    againLeft: `它往左歪，就往左转。再来！`,
    againRight: `它往右歪，就往右转。再来！`,
    above: `飞到天上，用放大镜看看你的车印！`,
    wavy: [
      `弯弯的！骑车不是一条直线。`,
      `车把一直在左转转、右转转，只是你没发现。`,
    ],
    noRider: `要是没人骑呢？`,
  },
  ghost: {
    choices: { fall: `💥 马上倒`, stay: `🚲 自己跑` },
    predict: [`小黄下车了，没有人转车把。`, `用力推一把，空车会怎么样？`],
    push: `往前一推！`,
    poke1: `它自己跑起来了！戳一戳，看它倒不倒。`,
    poke2: `盯住车把，再戳一下另一边！`,
    look: `没有人骑，它马上倒了吗？`,
    retry: `再看看，车还在往前跑吗？`,
    after: [`车一歪，车把自己就转过去了！`, `很多自行车跑得够快，都会这一招。`],
    slow: `可是它越跑越慢了……`,
    end: [
      `慢下来，轮子来不及跑回去，就倒了。`,
      `所以，车要跑起来，这招才管用！`,
    ],
  },
};

var mr = {
  question: `Why doesn’t a moving bike fall over?`,
  hint: `👆 Tap to ring the bell`,
  intro: [
    `A bike has only two wheels. When it stops, it tips over.`,
    `But when you ride it, it stays up!`,
    `What’s helping it balance?`,
  ],
  guessPrompt: `What do you think? Pick an idea and we’ll go test it!`,
  guesses: {
    wheels: {
      text: `Fast wheels keep it up`,
      clue: `With locked handlebars, even fast wheels tip over. What do handlebars do?`,
    },
    straight: {
      text: `You sit up super straight`,
      clue: `Sit as straight as you like, a parked bike still tips. What changes when it rolls?`,
    },
    bar: {
      text: `The handlebars keep turning`,
      clue: `The handlebars turn the way the bike tips, and the wheels roll back under you.`,
    },
  },
  conclusion: [
    `The handlebars turn the way the bike tips, and the wheels roll back under you.`,
    `The rider steers, and a rolling bike helps steer itself too.`,
    `Try balancing a long ruler on your palm. Your hand will chase it just like that!`,
  ],
  summary: `When a bike tips, the handlebars turn that way and bring the wheels back under you. It only works while you’re rolling.`,
  badge: `Balance Detective`,
  think: `When you ride around a corner, why do you lean in?`,
  wheels: {
    choices: { fall: `💥 It tips over`, stay: `🚲 It stays up` },
    predict: [
      `Let’s see what wheels can do on their own. We’ll lock the handlebars 🔒`,
      `With the wheels zooming and the training wheels up, will it tip over?`,
    ],
    pedal: `Draw circles with your finger to help Pip pedal!`,
    free: `The wheels are zooming! Up go the training wheels…`,
    look: `The wheels are still spinning! What happened to the bike?`,
    retry: `Look at Pip again. Still sitting steady?`,
    after: [
      `The wheels were spinning so fast, and the bike still tipped over.`,
      `So fast wheels aren’t enough.`,
      `Hmm, but the handlebars were locked…`,
    ],
  },
  straight: {
    choices: { stay: `🧘 It stays up`, fall: `💥 It tips over` },
    predict: [
      `This bike isn’t moving.`,
      `If we hold Pip up super straight and let go, will the bike stay up?`,
    ],
    try1: `Hold Pip up straight, get the bubble in the middle, then let go!`,
    try2: `Down it goes! Try again, a little straighter.`,
    try3: `Last one! I’ll help you get it as straight as can be.`,
    look: `One little butterfly knocked it down! Can the bike stay up for good?`,
    retry: `Think back. What happened to the bike after you let go?`,
    after: [
      `However straight you sit, you always lean a tiny bit.`,
      `And once it leans, it tips faster and faster until it’s down.`,
      `But a moving bike leans too. Why doesn’t it tip over?`,
    ],
  },
  bar: {
    sides: { left: `👈 Turn left`, right: `Turn right 👉` },
    start: `Pip is off and riding!`,
    predict: [
      `Uh-oh, the bike is tipping left! Let’s freeze time.`,
      `Which way should the handlebars turn to save it?`,
    ],
    tryOut: `Slide left or right to turn the handlebars!`,
    fell: `Plop, onto the soft grass. Try the other way!`,
    look: `You saved it! Which way did the handlebars turn?`,
    retry: `Think back. The bike tipped left, and which way did you slide?`,
    after: [
      `It tipped left, so you turned left.`,
      `The wheels rolled left, back under Pip, and the bike stood up!`,
    ],
    ride: `Now you ride! Turn whichever way it tips.`,
    steady: `So steady! It tips faster now, and you still catch it.`,
    againLeft: `It tips left, so turn left. Try again!`,
    againRight: `It tips right, so turn right. Try again!`,
    above: `Let’s fly up and look at your tracks with a magnifying glass!`,
    wavy: [
      `They’re wiggly! You never ride in a perfectly straight line.`,
      `The handlebars keep turning a bit left, a bit right. You just don’t notice.`,
    ],
    noRider: `What if nobody rides?`,
  },
  ghost: {
    choices: { fall: `💥 Tip right over`, stay: `🚲 Roll by itself` },
    predict: [
      `Pip hopped off, so nobody is steering.`,
      `If we give the empty bike a big push, what will it do?`,
    ],
    push: `Give it a push!`,
    poke1: `It’s rolling all by itself! Poke it and see if it tips over.`,
    poke2: `Watch the handlebars, and poke the other side!`,
    look: `With nobody riding, did it tip right over?`,
    retry: `Look again. Is the bike still rolling along?`,
    after: [
      `When the bike tipped, the handlebars turned all by themselves!`,
      `Lots of bikes can do this trick when they roll fast enough.`,
    ],
    slow: `But now it’s going slower and slower…`,
    end: [
      `Too slow! The wheels couldn’t get back under it in time, so it tipped over.`,
      `So the trick only works while the bike is rolling!`,
    ],
  },
};

export { pr, mr };

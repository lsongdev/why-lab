// Reorganized from the original local reference build; see source/README.md.

var hr = {
  question: `地球为什么会自转？`,
  hint: `👆 点一点地球，看看谁住在那儿`,
  intro: [
    `地球是个大圆球，它每天都在转圈圈。`,
    `转一圈，就是一天。`,
    `是谁让它转起来的呢？`,
  ],
  guessPrompt: `你觉得呢？选一个猜想，我们去验证它！`,
  guesses: {
    wind: { text: `大风吹着​它转`, clue: `太空里没有风，地球照样在转。` },
    engine: {
      text: `肚子里有​发动机`,
      clue: `地球肚子里只有热石头和铁，没有发动机。`,
    },
    born: {
      text: `一出生就在转​没停过`,
      clue: `地球一出生就在转，太空里没有东西拦住它。`,
    },
  },
  conclusion: [
    `地球是灰尘和石头抱成的，它们本来就在转，抱紧了就转得更快。`,
    `太空里几乎没有东西拦住它，所以它一直转到今天。`,
  ],
  summary: `地球一出生就在转。太空里没有东西拦住它，所以它一直转，转到了今天。`,
  badge: `地球转转侦探`,
  think: `地球一直在转，为什么我们感觉不到呢？`,
  wind: {
    choices: { go: `🌀 还在转`, stop: `🛑 停下来` },
    predict: [`风一吹，风车就呼呼转！`, `要是把风车送到太空去，它会怎么样？`],
    height: `离地面 {{n}} 千米`,
    go: `来验证！往上推，把风车送到太空。`,
    watch: `到太空啦！小风们都没跟上来。盯住风车……`,
    look: `风车怎么样了？`,
    retry: `再看看，风车的叶子还在动吗？`,
    after: [
      `太空里没有风，风车就停了。`,
      `可是你看下面，地球还在转呢！`,
      `所以，不是风吹着地球转。`,
    ],
  },
  engine: {
    choices: { yes: `⚙️ 有发动机`, no: `🙅 没有` },
    predict: [
      `汽车会跑，是因为肚子里有发动机。`,
      `把地球切开，里面会有发动机吗？`,
    ],
    pause: `按下暂停键，让地球停一停……`,
    cut1: `沿着虚线，切一刀！`,
    cut2: `哇，好烫！是热热的石头。再切深一点！`,
    cut3: `是烫得化掉的铁，像汤一样！再来一刀！`,
    look: `最里面，是一个睡着的大铁球。找到发动机了吗？`,
    retry: `再找一找，有石头，有铁……有发动机吗？`,
    after: [`从外到里，都没有发动机。`, `合起来，让它接着转吧！`],
    end: `没有发动机，它也能一直转。真奇怪！`,
  },
  born: {
    choices: { stop: `🛑 慢慢停下`, go: `🌀 一直转` },
    top: `先玩个陀螺！用手指一划，让它转起来。`,
    grab: `咦，谁跑来了？是“拦拦”，它们抱住陀螺不放！`,
    fell: [
      `陀螺倒啦！桌子和空气，都在拦着它。`,
      `太空里没有桌子，也没有空气……`,
    ],
    predict: `拦拦都留在下面了。在这里转陀螺，它会怎么样？`,
    swipe: `再划一下，看看它会不会停！`,
    faster: `让时间跑快一点……`,
    days: [
      `过了 1 天`,
      `过了 10 天`,
      `过了 100 天`,
      `过了 1 年`,
      `过了 100 年`,
      `过了 1 万年`,
    ],
    look: `陀螺停下来了吗？`,
    retry: `再看看，陀螺还在转吗？`,
    after: [
      `没有东西拦着，转起来就不会停！`,
      `那地球是什么时候转起来的？回到它出生那天看看！`,
    ],
    back: `回到过去 ⏪`,
    ages: [
      `46 亿年前`,
      `40 多亿年前，有了大海`,
      `1 亿多年前，恐龙来了`,
      `今天`,
    ],
    dust: [
      `那时候还没有地球，只有好多好多小石头和灰尘。`,
      `它们飘呀飘，慢慢地转着圈。`,
    ],
    hold: `按住不放，帮它们抱成一团！`,
    baby: [
      `地球宝宝出生啦！`,
      `灰尘本来就在转，抱得越紧，转得越快！`,
      `所以地球一出生，就在转圈圈。`,
    ],
    age1: `后来它停过吗？点一点地球，让时间往前走！`,
    age2: `地球凉下来，有了大海，还在转！再点一下。`,
    age3: `恐龙也跟着它一起转！再点一下。`,
    today: [
      `到今天啦，它还在转，从来没停过！`,
      `你现在，也正坐在地球上转圈圈呢！`,
    ],
  },
};

var gr = {
  question: `Why does the Earth spin?`,
  hint: `👆 Tap the Earth to see who lives there`,
  intro: [
    `The Earth is a great big ball, and it spins every single day.`,
    `One full spin is one whole day.`,
    `But what got it spinning?`,
  ],
  guessPrompt: `What do you think? Pick an idea and we’ll go test it!`,
  guesses: {
    wind: {
      text: `The wind blows it around`,
      clue: `There’s no wind in space, and the Earth still spins.`,
    },
    engine: {
      text: `There’s an engine inside`,
      clue: `Inside the Earth there’s hot rock and iron, but no engine.`,
    },
    born: {
      text: `It was born spinning`,
      clue: `The Earth was born spinning, and nothing in space gets in its way.`,
    },
  },
  conclusion: [
    `The Earth is made of dust and rocks that were already turning. Hugging tight made them spin faster.`,
    `There’s almost nothing in space to stop it, so it’s still spinning today.`,
  ],
  summary: `The Earth was born spinning. There’s nothing in space to stop it, so it’s still spinning today.`,
  badge: `Spin Detective`,
  think: `The Earth never stops spinning. So why can’t we feel it?`,
  wind: {
    choices: { go: `🌀 Keep spinning`, stop: `🛑 Stop` },
    predict: [
      `When the wind blows, a pinwheel goes whirr!`,
      `What would happen if we took the pinwheel up to space?`,
    ],
    height: `{{n}} km up`,
    go: `Let’s test it! Push up to send the pinwheel into space.`,
    watch: `We’re in space! The little winds couldn’t follow us. Watch the pinwheel…`,
    look: `What happened to the pinwheel?`,
    retry: `Look again. Is the pinwheel still moving?`,
    after: [
      `There’s no wind in space, so the pinwheel stopped.`,
      `But look down there: the Earth is still spinning!`,
      `So it isn’t the wind that spins the Earth.`,
    ],
  },
  engine: {
    choices: { yes: `⚙️ An engine`, no: `🙅 No engine` },
    predict: [
      `A car can go because it has an engine inside.`,
      `If we cut the Earth open, will we find an engine?`,
    ],
    pause: `Press the pause button to hold the Earth still…`,
    cut1: `Now slice along the dotted line!`,
    cut2: `Whoa, that’s hot! It’s hot, hot rock. Cut a little deeper!`,
    cut3: `It’s iron, so hot that it melted like soup! One more slice!`,
    look: `Right in the middle, a big iron ball is fast asleep. Did you find an engine?`,
    retry: `Look again. There’s rock, there’s iron… is there an engine?`,
    after: [
      `From the outside to the middle, there’s no engine.`,
      `Let’s close it up and let it spin again!`,
    ],
    end: `No engine, and it still keeps spinning. How strange!`,
  },
  born: {
    choices: { stop: `🛑 Slow down and stop`, go: `🌀 Keep spinning` },
    top: `Let’s play with a top first! Swipe with your finger to spin it.`,
    grab: `Hey, who’s that? It’s the Grabbies! They’re holding on to the top!`,
    fell: [
      `The top fell over! The table and the air both slow it down.`,
      `But in space there’s no table, and no air…`,
    ],
    predict: `The Grabbies stayed behind. If we spin the top up here, what will it do?`,
    swipe: `Swipe again, and let’s see if it stops!`,
    faster: `Let’s make time go faster…`,
    days: [
      `1 day later`,
      `10 days later`,
      `100 days later`,
      `1 year later`,
      `100 years later`,
      `10,000 years later`,
    ],
    look: `Did the top stop?`,
    retry: `Look again. Is the top still spinning?`,
    after: [
      `With nothing to slow it down, a spinning thing just keeps going!`,
      `So when did the Earth start? Let’s go back to the day it was born!`,
    ],
    back: `Back in time ⏪`,
    ages: [
      `4.6 billion years ago`,
      `Over 4 billion years ago`,
      `Over 100 million years ago`,
      `Today`,
    ],
    dust: [
      `There was no Earth yet, just lots and lots of dust and little rocks.`,
      `They drifted along, slowly going round and round.`,
    ],
    hold: `Press and hold to help them hug into a ball!`,
    baby: [
      `It’s a baby Earth!`,
      `The dust was already turning. The tighter it hugged, the faster it spun!`,
      `So the Earth has been spinning since the day it was born.`,
    ],
    age1: `Did it ever stop? Tap the Earth to move time along!`,
    age2: `The Earth cooled down and got oceans, and it’s still spinning! Tap again.`,
    age3: `The dinosaurs went around with it too! Tap again.`,
    today: [
      `Here we are today, and it has never, ever stopped!`,
      `Right now, you’re riding on the spinning Earth too!`,
    ],
  },
};

export { hr, gr };

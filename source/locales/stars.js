// Reorganized from the original local reference build; see source/README.md.

var ti = {
  question: `星星为什么会一闪一闪？`,
  hint: `👆 点点天上的星星试试`,
  intro: [
    `嗨！我是咕咕，一只爱问问题的猫头鹰 🦉`,
    `今天有人问我：星星为什么会一闪一闪的？`,
    `我们一起来当星星侦探，自己把答案找出来！`,
  ],
  guessPrompt: `你觉得是为什么呢？选一个猜想，我们去验证它！`,
  guesses: {
    blink: {
      text: `星星自己在眨眼睛`,
      clue: `飞到太空，星星就不闪了。太空里少了什么呢？`,
    },
    clouds: { text: `云彩挡住了星星`, clue: `没有云的时候，星星照样在闪。` },
    air: {
      text: `天上的空气在晃动`,
      clue: `空气一晃，星星就闪；空气不晃，星星就不闪。`,
    },
  },
  conclusion: [
    `星星自己并没有眨眼睛。`,
    `是我们头顶的空气一直在晃，把星光晃得一闪一闪的！`,
  ],
  summary: `星星自己不会眨眼。是我们头顶的空气一直在晃，把星光推来推去，星星看起来才一闪一闪的。`,
  badge: `星星侦探`,
  think: `月亮也挂在天上，为什么月亮不怎么闪呢？`,
  will: { yes: `✨ 还会闪`, no: `⭐ 不闪了` },
  see: { yes: `✨ 还在闪`, no: `⭐ 不闪了` },
  lookAgain: `再仔细看看？盯住一颗亮亮的星星哦～`,
  thickAir: `厚厚的空气`,
  blink: {
    thinAir: `薄薄的一圈空气 ↓`,
    predict: [
      `如果星星真的是自己在眨眼睛……`,
      `那飞到太空去看，它还会闪吗？你先猜一猜！`,
    ],
    fuel: `👆 快点火箭，给它加油！`,
    go: `坐火箭飞上去验证一下！快点火箭加油！`,
    launch: `油加满啦！3、2、1……发射！🚀`,
    look: `我们到太空啦！盯着星星仔细看……它们还在闪吗？`,
    after: [
      `要是星星自己在眨眼，到了太空也应该眨呀。可它不闪了……`,
      `咦？回头看看我们的地球！`,
    ],
    earth: [
      `看到地球边上那圈薄薄的蓝光了吗？`,
      `那就是包着地球的空气。太空里，可没有空气哦。`,
    ],
  },
  clouds: {
    cloud: `云朵`,
    predict: [
      `如果真的是云挡住了星星……`,
      `那把云都赶走，星星还会闪吗？你先猜一猜！`,
    ],
    left: `☁️ 还剩 {{n}} 朵`,
    none: `云都没啦！`,
    go: `来验证吧！快点云朵，把它们统统吹走！`,
    look: `一朵云都没有啦！现在看看星星……还在闪吗？`,
    after: [`天上一朵云都没有，星星还是在一闪一闪。`, `所以，不是云捣的乱……`],
  },
  air: {
    youSee: `👁️ 你看到的星星`,
    predict: [
      `星星的光要穿过厚厚的空气，才能跑进你的眼睛。`,
      `如果真的是空气在晃……那让空气停下来，星星还会闪吗？`,
    ],
    slider: `空气晃动`,
    still: `🍃 不晃`,
    air: `空气`,
    wild: `使劲晃 🌪️`,
    go: `来验证！把滑块拖到最左边「不晃」，让空气停下来。`,
    watch: `空气停下来了。盯着右上角「你看到的星星」，看一会儿……`,
    shake: `再把滑块拖到最右边「使劲晃」，看看有什么不一样？`,
    look: `你发现了吗？空气停下来的时候，星星还闪吗？`,
    retry: `再试一次？把空气调到「不晃」，盯住右上角的星星。`,
    after: [
      `空气一晃，星光就被推来推去，`,
      `跑进眼睛里的光一会儿多、一会儿少——星星就一闪一闪啦！`,
    ],
  },
};

var ni = {
  question: `Why do stars twinkle?`,
  hint: `👆 Tap the stars and see`,
  intro: [
    `Hi! I’m Hoot, an owl who loves asking questions 🦉`,
    `Today somebody asked me: why do stars twinkle?`,
    `Let’s be star detectives and find out for ourselves!`,
  ],
  guessPrompt: `What do you think? Pick an idea and we’ll go test it!`,
  guesses: {
    blink: {
      text: `Stars blink all by themselves`,
      clue: `Up in space, stars don’t twinkle. What’s missing up there?`,
    },
    clouds: {
      text: `Clouds get in the way`,
      clue: `Even with no clouds at all, stars still twinkle.`,
    },
    air: {
      text: `The air up there is wobbling`,
      clue: `When the air wobbles, stars twinkle. When it’s still, they don’t.`,
    },
  },
  conclusion: [
    `The stars aren’t blinking at all.`,
    `The air above us is always wobbling, and that makes their light twinkle!`,
  ],
  summary: `Stars don’t blink. The air above us is always wobbling. It pushes the starlight around, and that makes stars twinkle.`,
  badge: `Star Detective`,
  think: `The Moon is up in the sky too. So why doesn’t it twinkle much?`,
  will: { yes: `✨ Still twinkle`, no: `⭐ Stop twinkling` },
  see: { yes: `✨ Still twinkling`, no: `⭐ Not twinkling` },
  lookAgain: `Take another look. Pick one bright star and watch it closely…`,
  thickAir: `Lots of air`,
  blink: {
    thinAir: `A thin layer of air ↓`,
    predict: [
      `Let’s say stars really do blink all by themselves.`,
      `Would they still twinkle if we flew into space? Take a guess!`,
    ],
    fuel: `👆 Tap, tap, tap to fuel up!`,
    go: `Let’s fly up and see! Tap the rocket to fill it with fuel!`,
    launch: `All full! 3, 2, 1… blast off! 🚀`,
    look: `We’re in space! Look closely at the stars. Are they still twinkling?`,
    after: [
      `If stars blinked by themselves, they’d blink up here too. But they don’t…`,
      `Hey, look back at our Earth!`,
    ],
    earth: [
      `See that thin blue glow around the Earth?`,
      `That’s the air wrapped around our planet. Out in space, there’s no air.`,
    ],
  },
  clouds: {
    cloud: `Cloud`,
    predict: [
      `Let’s say it’s the clouds that make stars twinkle.`,
      `Would stars still twinkle with every cloud gone? Take a guess!`,
    ],
    left: `☁️ {{n}} to go`,
    none: `All clear!`,
    go: `Let’s test it! Tap the clouds and puff them all away!`,
    look: `Not a cloud in the sky! Look at the stars now. Are they still twinkling?`,
    after: [
      `There’s not one cloud up there, and the stars still twinkle.`,
      `So it isn’t the clouds…`,
    ],
  },
  air: {
    youSee: `👁️ You see`,
    predict: [
      `Starlight has to travel through lots of air to reach your eyes.`,
      `If wobbly air is the reason, would stars still twinkle if the air stood still?`,
    ],
    slider: `How much the air wobbles`,
    still: `🍃 Still`,
    air: `Air`,
    wild: `Wobbly 🌪️`,
    go: `Let’s test it! Drag the slider all the way to “Still”.`,
    watch: `The air is still now. Watch the star in the top corner for a little while…`,
    shake: `Now drag it all the way to “Wobbly”. What’s different?`,
    look: `Did you spot it? When the air was still, did the star twinkle?`,
    retry: `Want to try again? Slide to “Still” and watch the star in the corner.`,
    after: [
      `When the air wobbles, it pushes the starlight this way and that.`,
      `Sometimes more light gets to your eyes, sometimes less. Twinkle, twinkle!`,
    ],
  },
};

export { ti, ni };

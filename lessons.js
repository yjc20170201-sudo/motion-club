/* Ready-made lessons for the ten built-in motions, in English and Korean.
   These load instantly and need no AI call. Custom motions still get an AI-written lesson. */
window.MC_LESSONS = {
  dogs: {
    en: {
      motion:"Dogs make better pets than cats.", changed:false,
      explain:"This motion asks which animal is the better pet to live with. Some people love dogs because they play and go on walks. Others love cats because they are calm and easy to care for.",
      helper:"이 논제는 어떤 동물이 함께 살기에 더 좋은 반려동물인지 묻고 있어요. 강아지는 같이 놀고 산책할 수 있어서 좋아하는 사람이 있고, 고양이는 차분하고 돌보기 쉬워서 좋아하는 사람이 있어요.",
      vocab:[
        {word:"loyal", meaning:"always stays on your side", alt:"충성스러운"},
        {word:"independent", meaning:"can do things by itself", alt:"독립적인"},
        {word:"exercise", meaning:"moving your body to stay healthy", alt:"운동"},
        {word:"responsibility", meaning:"a job you must take care of", alt:"책임"}
      ],
      agree:["Dogs love to play games like fetch with you.","Walking a dog every day helps your whole family exercise.","Dogs can be trained to help people, like guide dogs."],
      disagree:["Cats can stay home alone without getting sad.","Cats are quiet, so they don't bother the neighbors.","Cats clean themselves, so you don't need to give them baths."],
      warmup:"If you could have any pet for one day, which would you pick and why?"
    },
    ko: {
      motion:"강아지가 고양이보다 더 좋은 반려동물이다.", changed:false,
      explain:"어떤 동물이 함께 살기에 더 좋은 반려동물인지 생각해 보는 논제예요. 강아지는 같이 놀고 산책할 수 있어서 좋아하는 사람이 많아요. 고양이는 차분하고 돌보기 쉬워서 좋아하는 사람도 많아요.",
      helper:"",
      vocab:[
        {word:"충성스럽다", meaning:"언제나 주인 곁을 지킨다", alt:"loyal"},
        {word:"독립적이다", meaning:"혼자서도 잘 지낸다", alt:"independent"},
        {word:"운동", meaning:"몸을 움직여 건강을 지키는 것", alt:"exercise"},
        {word:"책임", meaning:"내가 꼭 맡아서 해야 하는 일", alt:"responsibility"}
      ],
      agree:["강아지는 공 던지기 같은 놀이를 함께 해 줘요.","매일 강아지와 산책하면 가족 모두 운동이 돼요.","강아지는 안내견처럼 사람을 돕도록 훈련할 수 있어요."],
      disagree:["고양이는 혼자 집에 있어도 잘 지내요.","고양이는 조용해서 이웃에게 방해가 안 돼요.","고양이는 스스로 몸을 닦아서 목욕을 자주 안 시켜도 돼요."],
      warmup:"하루 동안 아무 동물이나 키울 수 있다면 무엇을 고르고 싶나요? 왜요?"
    }
  },

  bedtime: {
    en: {
      motion:"Kids should be allowed a later bedtime on weekends.", changed:false,
      explain:"This motion asks if kids can go to bed later on Friday and Saturday nights. Some people think weekends are for fun and family time. Others think kids need the same sleep every night.",
      helper:"이 논제는 금요일과 토요일 밤에 어린이가 더 늦게 자도 되는지 묻고 있어요. 주말은 가족과 즐겁게 보내는 시간이라고 생각하는 사람도 있고, 어린이는 매일 똑같이 자야 한다고 생각하는 사람도 있어요.",
      vocab:[
        {word:"bedtime", meaning:"the time you go to sleep", alt:"잠자는 시간"},
        {word:"weekend", meaning:"Saturday and Sunday", alt:"주말"},
        {word:"routine", meaning:"things you do the same way every day", alt:"규칙적인 습관"},
        {word:"rest", meaning:"time when your body stops and gets strong again", alt:"휴식"}
      ],
      agree:["There is no school the next morning, so kids can sleep in.","Families can watch a movie or play games together at night.","A later bedtime makes the weekend feel special."],
      disagree:["Growing kids need lots of sleep every night.","Sleeping late makes it hard to wake up on Monday.","Tired kids feel grumpy and can't enjoy the weekend."],
      warmup:"What would you do with one extra hour before bed?"
    },
    ko: {
      motion:"주말에는 어린이도 더 늦게 자도 된다.", changed:false,
      explain:"금요일과 토요일 밤에는 어린이가 조금 더 늦게 자도 되는지 생각해 보는 논제예요. 주말은 가족과 즐겁게 보내는 시간이라고 생각하는 사람이 있어요. 어린이는 매일 똑같이 충분히 자야 한다고 생각하는 사람도 있어요.",
      helper:"",
      vocab:[
        {word:"취침 시간", meaning:"잠자리에 드는 시간", alt:"bedtime"},
        {word:"주말", meaning:"토요일과 일요일", alt:"weekend"},
        {word:"규칙적인 습관", meaning:"매일 같은 방식으로 하는 일", alt:"routine"},
        {word:"휴식", meaning:"몸이 쉬면서 다시 힘을 얻는 시간", alt:"rest"}
      ],
      agree:["다음 날 학교에 안 가니까 아침에 더 자면 돼요.","밤에 가족과 영화를 보거나 게임을 할 수 있어요.","늦게 자는 날이 있으면 주말이 더 특별하게 느껴져요."],
      disagree:["자라는 어린이는 매일 밤 푹 자야 해요.","주말에 늦게 자면 월요일 아침에 일어나기 힘들어요.","피곤하면 짜증이 나서 주말을 즐겁게 못 보내요."],
      warmup:"자기 전에 한 시간이 더 생긴다면 무엇을 하고 싶나요?"
    }
  },

  classpet: {
    en: {
      motion:"Every classroom should have a class pet.", changed:false,
      explain:"This motion asks if each class should take care of an animal, like a hamster or a fish. Some people think a pet helps kids learn to be kind and careful. Others worry about the animal and about extra work.",
      helper:"이 논제는 반마다 햄스터나 물고기 같은 동물을 키워야 하는지 묻고 있어요. 동물을 돌보면 친절함과 책임감을 배운다고 생각하는 사람이 있고, 동물이 힘들거나 일이 많아질까 봐 걱정하는 사람도 있어요.",
      vocab:[
        {word:"take care of", meaning:"to give food, water and love", alt:"돌보다"},
        {word:"responsible", meaning:"doing your job without being told", alt:"책임감 있는"},
        {word:"allergy", meaning:"when something makes your body sneeze or itch", alt:"알레르기"},
        {word:"gentle", meaning:"soft and careful", alt:"부드러운, 조심스러운"}
      ],
      agree:["Kids learn to be responsible by feeding the pet.","A pet makes the classroom a happy place.","We can learn about animals by watching a real one."],
      disagree:["Some kids have allergies to animals.","Nobody is at school on weekends to care for the pet.","A noisy classroom can scare a small animal."],
      warmup:"If your class had a pet, what animal would you choose and what would you name it?"
    },
    ko: {
      motion:"모든 교실에서 반 동물을 키워야 한다.", changed:false,
      explain:"반마다 햄스터나 물고기 같은 동물을 함께 돌봐야 하는지 생각해 보는 논제예요. 동물을 돌보면 친절함과 책임감을 배울 수 있다고 생각하는 사람이 있어요. 동물이 힘들어하거나 할 일이 많아질까 봐 걱정하는 사람도 있어요.",
      helper:"",
      vocab:[
        {word:"돌보다", meaning:"먹이와 물을 주고 아껴 주다", alt:"take care of"},
        {word:"책임감", meaning:"시키지 않아도 내 일을 해내는 마음", alt:"responsibility"},
        {word:"알레르기", meaning:"어떤 것 때문에 재채기가 나거나 몸이 가려운 것", alt:"allergy"},
        {word:"조심스럽다", meaning:"살살, 주의해서 하다", alt:"gentle"}
      ],
      agree:["먹이를 주면서 책임감을 배울 수 있어요.","동물이 있으면 교실이 더 즐거운 곳이 돼요.","진짜 동물을 보면서 동물에 대해 배울 수 있어요."],
      disagree:["동물 알레르기가 있는 친구도 있어요.","주말에는 학교에 아무도 없어서 돌볼 사람이 없어요.","교실이 시끄러우면 작은 동물이 무서워할 수 있어요."],
      warmup:"우리 반에서 동물을 키운다면 어떤 동물을 고르고, 이름은 뭐라고 지을까요?"
    }
  },

  summer: {
    en: {
      motion:"Summer is better than winter.", changed:false,
      explain:"This motion asks which season is more fun. Some people love summer for swimming and long sunny days. Others love winter for snow, cozy clothes and holidays.",
      helper:"이 논제는 어느 계절이 더 좋은지 묻고 있어요. 수영과 긴 낮 때문에 여름을 좋아하는 사람이 있고, 눈과 포근한 옷, 명절 때문에 겨울을 좋아하는 사람도 있어요.",
      vocab:[
        {word:"season", meaning:"one of the four parts of the year", alt:"계절"},
        {word:"outdoors", meaning:"outside, not in a building", alt:"야외"},
        {word:"cozy", meaning:"warm and comfortable", alt:"포근한"},
        {word:"vacation", meaning:"a long break from school", alt:"방학"}
      ],
      agree:["You can swim at the beach or the pool.","The days are long, so there is more time to play outside.","Summer vacation is long and you can eat ice cream."],
      disagree:["In winter you can play in the snow and build a snowman.","Summer is too hot and there are mosquitoes.","Winter has fun holidays and warm hot chocolate."],
      warmup:"What is your favorite thing to do in your favorite season?"
    },
    ko: {
      motion:"여름이 겨울보다 좋다.", changed:false,
      explain:"어느 계절이 더 즐거운지 생각해 보는 논제예요. 수영을 할 수 있고 해가 길어서 여름을 좋아하는 사람이 있어요. 눈이 오고 포근한 옷을 입고 명절이 있어서 겨울을 좋아하는 사람도 있어요.",
      helper:"",
      vocab:[
        {word:"계절", meaning:"일 년을 넷으로 나눈 것 중 하나", alt:"season"},
        {word:"야외", meaning:"건물 밖", alt:"outdoors"},
        {word:"포근하다", meaning:"따뜻하고 편안하다", alt:"cozy"},
        {word:"방학", meaning:"학교를 오래 쉬는 기간", alt:"vacation"}
      ],
      agree:["바다나 수영장에서 수영을 할 수 있어요.","해가 길어서 밖에서 더 오래 놀 수 있어요.","여름 방학이 길고 아이스크림도 먹을 수 있어요."],
      disagree:["겨울에는 눈싸움을 하고 눈사람을 만들 수 있어요.","여름은 너무 덥고 모기도 많아요.","겨울에는 즐거운 명절이 있고 따뜻한 코코아를 마실 수 있어요."],
      warmup:"가장 좋아하는 계절에 가장 하고 싶은 일은 무엇인가요?"
    }
  },

  cook: {
    en: {
      motion:"Kids should help cook dinner at home.", changed:false,
      explain:"This motion asks if children should help make dinner with their family. Some people think cooking teaches useful skills. Others think the kitchen can be dangerous and kids are busy.",
      helper:"이 논제는 어린이가 가족과 함께 저녁 요리를 도와야 하는지 묻고 있어요. 요리를 하면 쓸모 있는 것을 배운다고 생각하는 사람이 있고, 부엌은 위험하고 어린이는 바쁘다고 생각하는 사람도 있어요.",
      vocab:[
        {word:"recipe", meaning:"steps that tell you how to make food", alt:"요리법"},
        {word:"ingredient", meaning:"a food you put in a dish", alt:"재료"},
        {word:"chore", meaning:"a small job you do at home", alt:"집안일"},
        {word:"safe", meaning:"not likely to get hurt", alt:"안전한"}
      ],
      agree:["Cooking is a skill you will use your whole life.","Kids try more foods when they help make them.","Helping is fair because everyone in the family eats dinner."],
      disagree:["Knives and hot stoves can hurt kids.","Kids have homework and need time to play.","Dinner takes longer when kids help."],
      warmup:"What food would you like to learn to cook?"
    },
    ko: {
      motion:"어린이도 집에서 저녁 요리를 도와야 한다.", changed:false,
      explain:"어린이가 가족과 함께 저녁 준비를 도와야 하는지 생각해 보는 논제예요. 요리를 하면 살면서 쓸모 있는 것을 배운다고 생각하는 사람이 있어요. 부엌은 위험하고 어린이는 할 일이 많다고 생각하는 사람도 있어요.",
      helper:"",
      vocab:[
        {word:"요리법", meaning:"음식을 만드는 순서", alt:"recipe"},
        {word:"재료", meaning:"음식에 들어가는 것", alt:"ingredient"},
        {word:"집안일", meaning:"집에서 하는 작은 일", alt:"chore"},
        {word:"안전하다", meaning:"다칠 걱정이 없다", alt:"safe"}
      ],
      agree:["요리는 평생 쓸 수 있는 기술이에요.","직접 만들면 여러 가지 음식을 더 잘 먹게 돼요.","가족 모두가 먹는 저녁이니까 함께 돕는 게 공평해요."],
      disagree:["칼이나 뜨거운 불에 다칠 수 있어요.","어린이는 숙제도 해야 하고 놀 시간도 필요해요.","어린이가 도우면 저녁 준비가 더 오래 걸려요."],
      warmup:"어떤 음식을 만드는 법을 배워 보고 싶나요?"
    }
  },

  homework: {
    en: {
      motion:"Homework should be banned in elementary school.", changed:false,
      explain:"This motion asks if young students should stop getting homework. Some people say kids already work hard at school and need free time. Others say homework helps you practice and remember what you learned.",
      helper:"이 논제는 초등학생에게 숙제를 내지 말아야 하는지 묻고 있어요. 학교에서 이미 열심히 공부했으니 쉴 시간이 필요하다는 사람이 있고, 숙제를 해야 배운 것을 연습하고 기억할 수 있다는 사람도 있어요.",
      vocab:[
        {word:"ban", meaning:"to make a rule that stops something", alt:"금지하다"},
        {word:"practice", meaning:"doing something again and again to get better", alt:"연습"},
        {word:"free time", meaning:"time to do what you like", alt:"자유 시간"},
        {word:"habit", meaning:"something you do often without thinking", alt:"습관"}
      ],
      agree:["Kids need time to play, rest and be with family.","Too much homework makes kids stressed and tired.","Not every child has someone at home who can help."],
      disagree:["Homework lets you practice what you learned in class.","Doing homework builds good study habits.","Parents can see what their child is learning."],
      warmup:"If you had no homework for a month, what would you do with the extra time?"
    },
    ko: {
      motion:"초등학교 숙제를 없애야 한다.", changed:false,
      explain:"초등학생에게 숙제를 내지 말아야 하는지 생각해 보는 논제예요. 학교에서 이미 열심히 공부했으니 쉴 시간이 필요하다고 말하는 사람이 있어요. 숙제를 해야 배운 것을 연습하고 오래 기억할 수 있다고 말하는 사람도 있어요.",
      helper:"",
      vocab:[
        {word:"금지하다", meaning:"하지 못하게 규칙으로 막다", alt:"ban"},
        {word:"연습", meaning:"잘하게 되려고 여러 번 해 보는 것", alt:"practice"},
        {word:"자유 시간", meaning:"하고 싶은 일을 하는 시간", alt:"free time"},
        {word:"습관", meaning:"생각하지 않아도 자주 하게 되는 일", alt:"habit"}
      ],
      agree:["어린이는 놀고 쉬고 가족과 보낼 시간이 필요해요.","숙제가 너무 많으면 스트레스를 받고 피곤해요.","집에서 도와줄 사람이 없는 친구도 있어요."],
      disagree:["숙제를 하면 수업에서 배운 것을 연습할 수 있어요.","숙제를 하면서 공부하는 습관이 생겨요.","부모님이 아이가 무엇을 배우는지 알 수 있어요."],
      warmup:"한 달 동안 숙제가 없다면 남는 시간에 무엇을 하고 싶나요?"
    }
  },

  phones: {
    en: {
      motion:"Children under 12 should not have smartphones.", changed:false,
      explain:"This motion asks if kids younger than 12 should wait to get their own smartphone. Some people worry about too much screen time and unsafe things online. Others say phones help kids stay safe and learn.",
      helper:"이 논제는 12살이 안 된 어린이가 자기 스마트폰을 갖는 것을 미뤄야 하는지 묻고 있어요. 화면을 너무 오래 보거나 인터넷에서 위험한 것을 볼까 봐 걱정하는 사람이 있고, 스마트폰이 안전과 공부에 도움이 된다는 사람도 있어요.",
      vocab:[
        {word:"screen time", meaning:"the time you spend looking at a screen", alt:"화면 보는 시간"},
        {word:"distract", meaning:"to pull your attention away", alt:"주의를 흩뜨리다"},
        {word:"emergency", meaning:"a sudden problem when you need help fast", alt:"긴급 상황"},
        {word:"limit", meaning:"a rule about how much is OK", alt:"제한"}
      ],
      agree:["Too much screen time takes away sleep and play.","Young kids can see things online that are not safe for them.","Phones distract kids from homework and real friends."],
      disagree:["A phone lets kids call their parents in an emergency.","Kids can use phones to learn and look things up.","Parents can set limits instead of saying no."],
      warmup:"What is the best thing and the worst thing about smartphones?"
    },
    ko: {
      motion:"12살 미만 어린이는 스마트폰을 가지면 안 된다.", changed:false,
      explain:"12살이 안 된 어린이는 자기 스마트폰을 조금 더 기다렸다가 가져야 하는지 생각해 보는 논제예요. 화면을 너무 오래 보거나 인터넷에서 위험한 것을 볼까 봐 걱정하는 사람이 있어요. 스마트폰이 안전과 공부에 도움이 된다고 말하는 사람도 있어요.",
      helper:"",
      vocab:[
        {word:"화면 보는 시간", meaning:"화면을 보면서 보내는 시간", alt:"screen time"},
        {word:"방해하다", meaning:"집중하지 못하게 하다", alt:"distract"},
        {word:"긴급 상황", meaning:"갑자기 생겨서 빨리 도움이 필요한 일", alt:"emergency"},
        {word:"제한", meaning:"어디까지 괜찮은지 정한 규칙", alt:"limit"}
      ],
      agree:["화면을 너무 오래 보면 잠자고 노는 시간이 줄어요.","어린이에게 안전하지 않은 것을 인터넷에서 볼 수 있어요.","스마트폰 때문에 숙제와 친구에게 집중하기 어려워요."],
      disagree:["긴급한 일이 생기면 부모님께 바로 전화할 수 있어요.","스마트폰으로 공부하고 궁금한 것을 찾아볼 수 있어요.","아예 못 쓰게 하지 말고 부모님이 사용 시간을 정하면 돼요."],
      warmup:"스마트폰의 가장 좋은 점과 가장 나쁜 점은 무엇일까요?"
    }
  },

  zoos: {
    en: {
      motion:"Zoos do more good than harm.", changed:false,
      explain:"This motion asks if zoos are mostly good or mostly bad. Some people say zoos protect animals and teach visitors. Others say wild animals should live free in nature.",
      helper:"이 논제는 동물원이 좋은 점이 더 많은지, 나쁜 점이 더 많은지 묻고 있어요. 동물원이 동물을 보호하고 사람들에게 가르쳐 준다는 사람이 있고, 야생 동물은 자연에서 자유롭게 살아야 한다는 사람도 있어요.",
      vocab:[
        {word:"endangered", meaning:"so few are left that they might disappear", alt:"멸종 위기의"},
        {word:"habitat", meaning:"the natural home of an animal", alt:"서식지"},
        {word:"protect", meaning:"to keep safe", alt:"보호하다"},
        {word:"the wild", meaning:"nature, where animals live free", alt:"야생"}
      ],
      agree:["Zoos protect endangered animals and help them have babies.","People learn to care about animals when they see them up close.","Zoo doctors help sick and hurt animals."],
      disagree:["Animals have much less space than in the wild.","Some animals get bored or sad in cages.","We can learn about animals from videos without keeping them in zoos."],
      warmup:"Which zoo animal would you most like to see, and where does it live in the wild?"
    },
    ko: {
      motion:"동물원은 해보다 이익이 더 많다.", changed:false,
      explain:"동물원에 좋은 점이 더 많은지, 나쁜 점이 더 많은지 생각해 보는 논제예요. 동물원이 동물을 보호하고 사람들에게 동물에 대해 가르쳐 준다고 말하는 사람이 있어요. 야생 동물은 자연에서 자유롭게 살아야 한다고 말하는 사람도 있어요.",
      helper:"",
      vocab:[
        {word:"멸종 위기", meaning:"수가 너무 적어서 사라질 수도 있는 상태", alt:"endangered"},
        {word:"서식지", meaning:"동물이 원래 사는 곳", alt:"habitat"},
        {word:"보호하다", meaning:"안전하게 지켜 주다", alt:"protect"},
        {word:"야생", meaning:"동물이 자유롭게 사는 자연", alt:"the wild"}
      ],
      agree:["동물원은 멸종 위기 동물을 보호하고 새끼를 낳도록 도와요.","동물을 가까이에서 보면 동물을 아끼는 마음이 생겨요.","동물원 수의사가 아프거나 다친 동물을 치료해 줘요."],
      disagree:["동물이 지낼 곳이 야생보다 훨씬 좁아요.","우리 안에서 지루해하거나 슬퍼하는 동물도 있어요.","동물원에 가두지 않아도 영상으로 동물에 대해 배울 수 있어요."],
      warmup:"동물원에서 가장 보고 싶은 동물은 무엇이고, 그 동물은 야생에서 어디에 사나요?"
    }
  },

  games: {
    en: {
      motion:"Video games are good for kids.", changed:false,
      explain:"This motion asks if playing video games helps children or hurts them. Some people say games build thinking skills and friendships. Others worry about too much sitting and too little sleep.",
      helper:"이 논제는 비디오 게임이 어린이에게 도움이 되는지, 해가 되는지 묻고 있어요. 게임이 생각하는 힘과 우정을 키워 준다는 사람이 있고, 너무 오래 앉아 있고 잠이 부족해질까 봐 걱정하는 사람도 있어요.",
      vocab:[
        {word:"skill", meaning:"something you can do well", alt:"기술, 능력"},
        {word:"teamwork", meaning:"working together with others", alt:"협동"},
        {word:"problem-solving", meaning:"finding a way to fix something hard", alt:"문제 해결"},
        {word:"balance", meaning:"the right amount of different things", alt:"균형"}
      ],
      agree:["Many games make you solve problems and think fast.","Playing with friends teaches teamwork.","Games are a fun way to relax after school."],
      disagree:["Playing too long means less exercise and less sleep.","It can be hard to stop playing and do homework.","Some games are not made for young kids."],
      warmup:"What is one thing a game taught you?"
    },
    ko: {
      motion:"비디오 게임은 어린이에게 도움이 된다.", changed:false,
      explain:"비디오 게임이 어린이에게 도움이 되는지, 해가 되는지 생각해 보는 논제예요. 게임이 생각하는 힘과 우정을 키워 준다고 말하는 사람이 있어요. 너무 오래 앉아 있게 되고 잠이 부족해진다고 걱정하는 사람도 있어요.",
      helper:"",
      vocab:[
        {word:"능력", meaning:"잘할 수 있는 것", alt:"skill"},
        {word:"협동", meaning:"다른 사람과 힘을 합치는 것", alt:"teamwork"},
        {word:"문제 해결", meaning:"어려운 일을 풀 방법을 찾는 것", alt:"problem-solving"},
        {word:"균형", meaning:"여러 가지를 알맞게 나누어 하는 것", alt:"balance"}
      ],
      agree:["문제를 풀고 빨리 생각해야 하는 게임이 많아요.","친구와 함께 하면 협동하는 법을 배워요.","학교가 끝난 뒤 즐겁게 쉬는 방법이에요."],
      disagree:["너무 오래 하면 운동과 잠이 부족해져요.","게임을 멈추고 숙제를 하기가 어려울 수 있어요.","어린이에게 맞지 않는 게임도 있어요."],
      warmup:"게임을 하면서 배운 것이 하나 있다면 무엇인가요?"
    }
  },

  plastic: {
    en: {
      motion:"Single-use plastic should be banned.", changed:false,
      explain:"Single-use plastic is plastic we use once and throw away, like straws and bags. This motion asks if we should stop using it. Some people say it hurts oceans and animals, and others say it is cheap, clean and useful.",
      helper:"일회용 플라스틱은 빨대나 비닐봉지처럼 한 번 쓰고 버리는 플라스틱이에요. 이 논제는 그것을 금지해야 하는지 묻고 있어요. 바다와 동물에게 해롭다는 사람이 있고, 싸고 깨끗하고 쓸모 있다는 사람도 있어요.",
      vocab:[
        {word:"single-use", meaning:"used one time, then thrown away", alt:"일회용"},
        {word:"pollution", meaning:"dirty things that harm land, air or water", alt:"오염"},
        {word:"recycle", meaning:"to turn old things into new things", alt:"재활용하다"},
        {word:"reusable", meaning:"can be used many times", alt:"다시 쓸 수 있는"}
      ],
      agree:["Plastic trash ends up in the ocean and hurts sea animals.","Plastic takes hundreds of years to break down.","We can use reusable bags, bottles and straws instead."],
      disagree:["Plastic keeps food and medicine clean and safe.","Other choices like paper or metal can cost more.","Hospitals need some single-use plastic to stay clean."],
      warmup:"How many plastic things did you use today that you threw away?"
    },
    ko: {
      motion:"일회용 플라스틱을 금지해야 한다.", changed:false,
      explain:"일회용 플라스틱은 빨대나 비닐봉지처럼 한 번 쓰고 버리는 플라스틱이에요. 이것을 쓰지 못하게 해야 하는지 생각해 보는 논제예요. 바다와 동물에게 해롭다고 말하는 사람이 있고, 싸고 깨끗하고 쓸모 있다고 말하는 사람도 있어요.",
      helper:"",
      vocab:[
        {word:"일회용", meaning:"한 번 쓰고 버리는 것", alt:"single-use"},
        {word:"오염", meaning:"땅, 공기, 물을 더럽히는 것", alt:"pollution"},
        {word:"재활용", meaning:"쓴 물건을 새 물건으로 다시 만드는 것", alt:"recycle"},
        {word:"다회용", meaning:"여러 번 다시 쓸 수 있는 것", alt:"reusable"}
      ],
      agree:["플라스틱 쓰레기가 바다로 흘러가서 바다 동물을 아프게 해요.","플라스틱은 썩는 데 수백 년이 걸려요.","여러 번 쓰는 가방, 물병, 빨대를 쓰면 돼요."],
      disagree:["플라스틱은 음식과 약을 깨끗하고 안전하게 지켜 줘요.","종이나 금속 같은 다른 재료는 더 비쌀 수 있어요.","병원에서는 깨끗하게 쓰려면 일회용 플라스틱이 필요해요."],
      warmup:"오늘 쓰고 버린 플라스틱 물건은 몇 개나 되나요?"
    }
  }
};

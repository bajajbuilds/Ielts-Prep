export default {
  id: 3,
  title: 'Listening Paper 3',
  topics: 'A walking holiday, a pottery museum, teaching vocabulary, the history of concrete',
  parts: [
    {
      title: 'A walking holiday',
      scene: 'a woman asking a travel agent about a walking holiday',
      first: '1-6',
      voices: { A: 'bm_daniel', C: 'bf_lily' },
      script: `A: Good afternoon, Highland Trails. This is Stuart.
C: Hello. A friend of mine went on one of your walking holidays last autumn and she hasn't stopped talking about it. I'm thinking of booking one for my husband and me.
A: That's good to hear. Do you know which walk she did?
C: I think it was called the Forest Walk. But I've been reading your website, and I'm more interested in the Coastal Walk.
A: Good choice. The Forest Walk's lovely in autumn, but in May I'd go for the coast myself. The birds are nesting on the cliffs and it's not too busy.
C: May's exactly what I had in mind. How long does it take?
A: The tour lasts eight days, but the first and last days are for travelling, so you'll be walking for six.
C: And how far do you walk each day?
A: It varies. The shortest day is nine kilometres, and the longest is nineteen. On average it's about fourteen.
C: Fourteen. We could manage that. What happens to our luggage? I don't fancy carrying a suitcase up a cliff.
A: You won't need to. We collect it every morning and take it on to the next place by van. You just carry a small bag with your lunch and a waterproof jacket.
C: Perfect. And where do we stay? In hotels?
A: There aren't many hotels along that stretch. You'd be in farmhouses, mostly. They're very comfortable, and the breakfasts are enormous.
C: Farmhouses! That sounds much nicer. My husband doesn't eat meat, by the way. Is that a problem?
A: Not at all. I'll make a note. Can I take a name for the booking?
C: It's Mrs Pemberton. P, E, M, B, E, R, T, O, N.
A: Lovely. And the price is six hundred and ninety pounds each, if you book before the end of January. After that it goes up to seven hundred and forty.
C: We'll definitely book before then. So, six hundred and ninety.
@7-10
C: Can I ask you a few practical questions?
A: Of course. Fire away.
C: What should we bring? We've got boots already.
A: Good. Make sure you've worn them in. New boots are the most common cause of blisters. Apart from that, people always forget a torch. Some of the villages have no street lights at all, so you'll want one if you walk to the pub in the evening.
C: A torch. I'd never have thought of that. And is there a guide with us the whole time?
A: No, this one's self-guided. We give you a detailed map, and there's an app as well, but the phone signal's unreliable, so please don't depend on it. The path's well marked. You just follow the signs with a picture of a seal on them.
C: A seal. How sweet. And what if something goes wrong?
A: There's a number you can ring day or night. It goes through to our manager, who lives halfway along the route, so she can usually be with you inside an hour.
C: That's reassuring. How do we get to the start?
A: Most people come by train to Kinross Bay. From there you could take a taxi, but it's expensive. There's a ferry that goes straight across the water to the village where you begin. It runs four times a day and it's a beautiful trip.
C: Oh, let's do that. And one last thing. We might want to stay on for a day or two at the end. Is there anything to see?
A: Plenty. There's a castle, although it's closed for repairs until July, I'm sorry to say. What I'd recommend is the garden. It's full of plants that you wouldn't expect to survive that far north. It's because of the warm sea current.
C: I'd love that. Right, I'll talk to my husband tonight and ring you back tomorrow.
A: Wonderful. I'll hold two places for you until then.`,
      groups: [
        { t: 'gap', kind: 'Form completion', n: [1, 6], limit: 'ONE WORD AND/OR A NUMBER', style: 'form', title: 'Highland Trails: enquiry',
          html: `<table><tr><th>Holiday</th><td>The [[1]] Walk</td></tr><tr><th>Month</th><td>May</td></tr><tr><th>Walking days</th><td>[[2]]</td></tr><tr><th>Average distance per day</th><td>[[3]] km</td></tr><tr><th>Accommodation</th><td>mostly in [[4]]</td></tr><tr><th>Name</th><td>Mrs [[5]]</td></tr><tr><th>Price per person</th><td>£ [[6]] if booked by the end of January</td></tr></table>` },
        { t: 'gap', kind: 'Short-answer questions', n: [7, 10], limit: 'ONE WORD ONLY', style: 'short', title: '',
          html: `<ol class="short" start="7"><li>What does the agent say people often forget to bring? [[7]]</li><li>Which animal is shown on the signs along the path? [[8]]</li><li>How does the agent suggest they travel from Kinross Bay? By [[9]]</li><li>What does the agent recommend visiting at the end of the walk? The [[10]]</li></ol>` }
      ],
      key: {
        1: ['Coastal|Coast', 'Her friend did the Forest Walk, but she is "more interested in the Coastal Walk".'],
        2: ['6|six', 'The tour is eight days, but two are for travelling: "you\'ll be walking for six".'],
        3: ['14|fourteen', 'Nine is the shortest and nineteen the longest. "On average it\'s about fourteen."'],
        4: ['farmhouses|farmhouse', '"There aren\'t many hotels... You\'d be in farmhouses, mostly."'],
        5: ['Pemberton', 'Spelled out: P, E, M, B, E, R, T, O, N.'],
        6: ['690|six hundred and ninety', '£740 is the price after January.'],
        7: ['torch|torches', '"People always forget a torch."'],
        8: ['seal|seals', '"Follow the signs with a picture of a seal on them."'],
        9: ['ferry', 'A taxi is expensive. "There\'s a ferry that goes straight across the water."'],
        10: ['garden|gardens', 'The castle is closed until July. "What I\'d recommend is the garden."']
      }
    },
    {
      title: 'Welcome to the Pottery Museum',
      scene: 'a guide welcoming visitors to a museum in an old pottery factory',
      first: '11-15',
      voices: { G: 'bf_alice' },
      script: `G: Good morning, and welcome to Calder Pottery Museum. My name's Beatrice, and I'll say a few words before you go in.
G: The factory was built in eighteen forty-one by a man called Josiah Calder. Now, this area was full of potteries at the time, and most of them were here because of the clay. Calder's was different. The clay in this valley was poor, and he brought his in by boat from the south coast. No, what he wanted was coal. It took about ten tonnes of coal to fire one tonne of pots, and there was a mine less than a mile away.
G: In its early years the factory made cheap, plain plates and bowls for ordinary households. What made its name, though, came later, and it wasn't anything you'd put on a table. It was tiles. If you've ever travelled on the underground railway in London, you've probably walked past thousands of them. The decorative vases that you'll see in our cabinets are beautiful, but they never made any money.
G: At its height, in the eighteen nineties, there were six hundred people working here. Over half of them were women, and that was common in the industry. What was less common was that Calder's paid for the workers' children to go to school until they were twelve. You'll read elsewhere that he built houses for them too, but I'm afraid that's a myth. We've been through all the records.
G: The factory closed in nineteen seventy-eight. People often blame foreign competition, and of course that didn't help. But the company was still making a profit. What finished it was a law about air pollution. The old ovens produced dreadful smoke, and replacing them would've cost more than the business was worth.
G: One bit of advice for today. Many visitors go straight to the café when they arrive, and then find they've run out of time. If I were you, I'd go to the demonstration first. It's at half past ten, and there's only one today because our potter has to leave early.
@16-20
G: Now, let me explain how to find your way around. Please look at the plan. We're standing at the west entrance, on the left of your plan, and there's one long corridor running through the building from here to the far end. Reception is the first room on your right as you go in. That's where you can pick up an audio guide.
G: Directly across the corridor from reception, so the first door on your left, is the cloakroom. Please leave large bags there. There's no charge.
G: The shop is on the same side as reception. It's the very next room along. Everything in it is made by local potters, so do have a look.
G: The demonstration I mentioned takes place in the studio. To get there, go right along the corridor. It's the last door on the right-hand side. There's seating for about thirty, so don't leave it too late.
G: Facing the studio, on the other side of the corridor, is the film room. We show a short film there every twenty minutes, and it includes some wonderful footage from the nineteen thirties.
G: And finally, the thing that everybody comes to see, the great kiln. It's far too big to fit into any of these rooms. Walk to the very end of the corridor and go straight ahead through the double doors, and you'll find yourself in front of it. You can actually step inside. It's twenty metres high, and if you look up, you can see the sky.
G: Enjoy your visit, everyone.`,
      groups: [
        { t: 'mc', kind: 'Multiple choice', n: [11, 15], qs: {
          11: ['Why did Calder choose this location for his factory?', ['The clay was of good quality.', 'There was fuel nearby.', 'It was close to a port.']],
          12: ['Which product made the factory famous?', ['tiles', 'plates', 'vases']],
          13: ['What did Calder do for his workers?', ['He built homes for them.', 'He paid them higher wages.', 'He paid for their children\'s education.']],
          14: ['According to the guide, the main reason why the factory closed was', ['competition from abroad.', 'environmental regulations.', 'falling profits.']],
          15: ['What does the guide advise visitors to do first?', ['watch the demonstration', 'go to the café', 'collect a ticket']] } },
        { t: 'match', kind: 'Plan labelling', n: [16, 20], map: 'museum', title: 'Calder Pottery Museum', instr: 'Label the plan. Choose the correct letter, A–H, for each place.', letters: 'ABCDEFGH', items: { 16: 'cloakroom', 17: 'shop', 18: 'studio', 19: 'film room', 20: 'great kiln' } }
      ],
      key: {
        11: ['B', '"What he wanted was coal." The local clay was poor and he had to bring it in by boat.'],
        12: ['A', '"What made its name... wasn\'t anything you\'d put on a table. It was tiles."'],
        13: ['C', 'He paid for the children to go to school. The houses are "a myth".'],
        14: ['B', '"What finished it was a law about air pollution." The company was still profitable.'],
        15: ['A', '"I\'d go to the demonstration first."'],
        16: ['A', 'Opposite reception, the first door on the left.'],
        17: ['E', 'On the same side as reception, the next room along.'],
        18: ['G', 'The last door on the right-hand side.'],
        19: ['D', 'Facing the studio on the other side of the corridor.'],
        20: ['H', 'Straight ahead through the double doors at the end of the corridor.']
      }
    },
    {
      title: 'Teaching vocabulary',
      scene: 'two student teachers, Elena and Marcus, discussing a presentation about teaching vocabulary with their tutor',
      first: '21-25',
      voices: { T: 'bf_isabella', E: 'bf_emma', M: 'bm_george' },
      script: `T: Hi, Elena. Hi, Marcus. Take a seat. How's the presentation coming along?
E: We've done most of the reading. We're looking at how children learn new words in their own language, between about seven and eleven.
M: And I have to say it's changed my mind. When I was at school, we got a list of twenty words every Monday and a test on Friday. I'd assumed that was a waste of time.
E: And it isn't?
M: Well, it's better than I'd thought, for spelling at least. The trouble is what happens next. Children pass the test and then never use the words again.
T: That's an important distinction. What did you make of the chapter by Okafor?
E: I found it really convincing. She says a child has to meet a new word about ten times before it sticks. But the bit that struck me was that those meetings have to be in different contexts. Seeing the same sentence ten times does very little.
M: I liked that too, but I wish she'd said how teachers are supposed to find the time.
T: Fair point. And you observed some lessons?
M: Yes. I watched a teacher called Mr Lyle. Before reading a story, he picked out all the difficult words and explained them. It took a quarter of an hour, and by the time he'd got to the story, half the class had stopped listening.
E: I'd have thought it was helpful to do it first.
M: So would I, but the children just wanted the story. I think he chose too many. If he'd done three words instead of fifteen, it would have worked.
T: And what about you, Elena?
E: I saw a class where the children collected words themselves. They each had a little notebook, and whenever they met a word they liked, they wrote it down. I was a bit doubtful. I expected them to choose silly ones.
T: And did they?
E: Some of them did! But they were so proud of them. They were reading them out to each other at break time. I've never seen children so enthusiastic about language.
T: Lovely. Now, you've got twenty minutes for the presentation. How will you open it?
M: I'd suggested showing some statistics, about how vocabulary at age five predicts results at sixteen.
E: And I wanted to play a recording of the children talking about their words. But we'd need permission from the parents.
M: So we've decided to give the audience a word that none of them will know, and ask them to work out what it means. Then they'll feel what it's like.
T: Excellent. I like that very much.
@26-30
T: Let's go through the techniques that you're planning to recommend. What have you got?
E: The first is word families. So if you teach the word "sign", you also teach "signal" and "signature". Children start to see that words are connected, and they can work out new ones for themselves.
M: The second is acting words out. It's brilliant for verbs. If you ask children to "stagger" across the room, they'll never forget it. The younger ones love it, but I'm told that by eleven they find it embarrassing.
T: Quite right. You should mention that. What else?
E: Drawing. You ask children to draw a picture of what a word means. It's harder than it sounds, because they've got to think carefully about the meaning. The disadvantage is that you can't really draw a word like "although".
M: And then there's reading aloud. When a teacher reads to the class, the children hear words they'd never come across in conversation. Books for children contain more rare words than television programmes for adults do. That really surprised me.
T: It surprises everyone. And have you got anything on technology?
E: There are lots of apps, and they do motivate children. But most of them just test what you already know. They don't teach you anything. So we'd say use them for revision.
T: Good. That's balanced. One suggestion. You haven't said anything about parents.
M: Oh. Should we?
T: I think so. Teachers will want to know what to tell them. And the research is clear. What matters most isn't buying books or doing exercises. It's conversation. Families who talk during meals, for instance, are giving their children an enormous advantage.
E: That would make a good ending, actually.
T: It would. Now, can you email me your slides by Thursday? I'm away on Friday.`,
      groups: [
        { t: 'mc', kind: 'Multiple choice', n: [21, 25], qs: {
          21: ['What does Marcus now think about weekly word lists?', ['They are a waste of time.', 'They help children to spell.', 'They make children use new words.']],
          22: ['What impressed Elena most in Okafor\'s chapter?', ['the number of times a word must be met', 'the need to meet words in varied situations', 'the practical advice for teachers']],
          23: ['What was the problem with Mr Lyle\'s lesson?', ['He explained too many words.', 'He chose an unsuitable story.', 'He explained the words after the story.']],
          24: ['How did Elena feel about the children\'s word notebooks?', ['disappointed that they chose silly words', 'worried that they distracted the children', 'impressed by how keen the children were']],
          25: ['How will the students begin their presentation?', ['by showing statistics', 'by setting the audience a task', 'by playing a recording']] } },
        { t: 'gap', kind: 'Sentence completion', n: [26, 30], limit: 'ONE WORD ONLY', style: 'sentences', title: 'Recommended techniques',
          html: `<ol class="short" start="26"><li>Teaching word [[26]] helps children to work out the meaning of new words.</li><li>Acting words out is particularly useful for teaching [[27]].</li><li>[[28]] is effective because children must think about meaning, but it does not suit every word.</li><li>Apps are most useful for [[29]].</li><li>The best thing parents can do is to encourage [[30]] at home.</li></ol>` }
      ],
      key: {
        21: ['B', '"It\'s better than I\'d thought, for spelling at least." He used to think it was a waste of time.'],
        22: ['B', '"The bit that struck me was that those meetings have to be in different contexts."'],
        23: ['A', '"I think he chose too many. If he\'d done three words instead of fifteen..."'],
        24: ['C', '"I\'ve never seen children so enthusiastic about language." Some words were silly, but that did not matter to her.'],
        25: ['B', 'They will give the audience an unknown word and "ask them to work out what it means".'],
        26: ['families', '"The first is word families."'],
        27: ['verbs', '"It\'s brilliant for verbs."'],
        28: ['Drawing', '"They\'ve got to think carefully about the meaning... you can\'t really draw a word like although."'],
        29: ['revision', '"So we\'d say use them for revision."'],
        30: ['conversation', '"It\'s conversation. Families who talk during meals..."']
      }
    },
    {
      title: 'The story of concrete',
      scene: 'a lecturer giving a talk about the history and future of concrete',
      first: '31-40',
      voices: { L: 'bm_fable' },
      script: `L: Good morning. I'd like to talk today about a material that's so common we hardly notice it. After water, it's the substance that human beings use more than any other. It is, of course, concrete.
L: We think of concrete as modern, but the Romans were building with it more than two thousand years ago. Their recipe included something special, and that was volcanic ash, which came from the area around Naples. It gave them a material that would harden even under water, and so they could use it for harbours. The most famous Roman concrete structure, though, is a temple, the Pantheon in Rome. Its dome is still the largest of its kind anywhere in the world. The builders made it lighter towards the top by mixing in a very light stone, and they left a round opening in the centre.
L: What's puzzled engineers is why Roman concrete has lasted so well, when modern concrete often begins to fail within fifty or a hundred years. A recent study suggests an answer. Roman concrete contains small white lumps of lime. For a long time these were put down to careless mixing. But it now appears that when a crack forms and rain gets in, the lime dissolves, and then it hardens again and fills the gap. In other words, the material repairs itself.
L: After the Romans, much of this knowledge was lost. The modern story starts in eighteen twenty-four, when an English bricklayer, Joseph Aspdin, patented a new kind of cement. He heated limestone and clay together, and he called the result Portland cement, because he thought its colour was like that of a stone from the Isle of Portland. It's still the basis of nearly all the concrete we make.
L: Now, concrete has one great weakness. It's extremely strong if you press down on it, but if you try to bend it, it breaks. The solution, as you'll know, was to put metal inside. And the person usually given credit for that wasn't an engineer at all. Joseph Monier was a French gardener. He was tired of his pots breaking, so in the eighteen sixties he started to strengthen them with wire. From pots he moved on to pipes, and eventually to bridges.
L: Reinforced concrete made the modern city possible. But it also brought a new problem. Over time, water reaches the steel inside, and the steel begins to rust. When it rusts it expands, and it breaks the concrete apart from within. That's the main reason why so many bridges from the nineteen sixties now need expensive repairs.
L: And there's an even bigger issue, which is the climate. Making cement is responsible for about eight percent of the world's carbon dioxide emissions. That's roughly three times as much as aviation. People tend to assume it's all down to the fuel, because the ovens have to reach over fourteen hundred degrees. In fact, more than half of it comes from the limestone itself, which gives off carbon dioxide as it's heated. So even if the ovens ran entirely on clean electricity, most of the problem would remain.
L: What can be done? One approach is to replace some of the cement with waste from other industries, such as ash from power stations. That's already common, although as those power stations close, the supply is falling. A second is to use bacteria. It sounds odd, but certain bacteria produce limestone naturally. If you put them into the mixture, they stay asleep until a crack lets in water, and then they wake up and seal it. Structures would last longer, so we'd need to build fewer.
L: And the third approach is the simplest, and I think it's the one that gets too little attention. It's design. Studies have found that many buildings contain up to twice as much concrete as they need for safety, because it's cheap, and because nobody's asked to justify it. If engineers were simply more careful about shape, we could make a real difference tomorrow, without inventing anything at all.
L: In the seminar, we'll look at some buildings that have tried to do exactly that.`,
      groups: [
        { t: 'gap', kind: 'Note completion', n: [31, 40], limit: 'ONE WORD ONLY', style: 'notes', title: 'The story of concrete',
          html: `<h4>Roman concrete</h4><ul><li>contained volcanic [[31]], so it could be used under water</li><li>best-known example is a [[32]] in Rome</li><li>pieces of [[33]] in the concrete allow it to repair itself</li></ul>
<h4>Modern concrete</h4><ul><li>1824: Aspdin named his cement after a type of stone with a similar [[34]]</li><li>1860s: Monier, who worked as a [[35]], strengthened pots with wire</li><li>later problem: steel is damaged by [[36]] and expands</li></ul>
<h4>Effect on the climate</h4><ul><li>cement produces about three times as much carbon dioxide as [[37]]</li><li>over half comes from the heating of [[38]]</li></ul>
<h4>Possible solutions</h4><ul><li>replace some cement with industrial waste</li><li>add [[39]] that can seal cracks</li><li>improve the [[40]] of buildings so that less concrete is used</li></ul>` }
      ],
      key: {
        31: ['ash', '"Their recipe included something special, and that was volcanic ash."'],
        32: ['temple', '"The most famous Roman concrete structure, though, is a temple."'],
        33: ['lime', '"The lime dissolves, and then it hardens again and fills the gap."'],
        34: ['colour|color', '"He thought its colour was like that of a stone from the Isle of Portland."'],
        35: ['gardener', '"Joseph Monier was a French gardener."'],
        36: ['rust|water|rusting', '"Water reaches the steel inside, and the steel begins to rust. When it rusts it expands."'],
        37: ['aviation', '"That\'s roughly three times as much as aviation."'],
        38: ['limestone', '"More than half of it comes from the limestone itself."'],
        39: ['bacteria', '"A second is to use bacteria... they wake up and seal it."'],
        40: ['design|shape', '"It\'s design... If engineers were simply more careful about shape."']
      }
    }
  ]
};

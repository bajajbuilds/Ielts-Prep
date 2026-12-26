export default {
  id: 2,
  title: 'Listening Paper 2',
  topics: 'Moving house, a new library, student reading, the science of queues',
  parts: [
    {
      title: 'Moving house',
      scene: 'a woman telephoning a removals company to arrange a house move',
      first: '1-6',
      voices: { M: 'bm_fable', W: 'bf_alice' },
      script: `M: Swift Removals, Tom speaking. How can I help?
W: Hi. I'm moving house next month and I'd like to get a quote, please.
M: No problem. I'll just need some details. Is it a house or a flat you're moving from?
W: It's a flat. Two bedrooms. It's on the third floor.
M: Right. And is there a lift?
W: There is, but it's tiny. You'd never get a sofa in it. So I think everything will have to go down the stairs.
M: OK, I'll make a note of that, because it means we'll need an extra person. What's the address?
W: It's flat nine, forty-six Wexley Street. That's W, E, X, L, E, Y.
M: Thanks. And where are you moving to?
W: A village called Marsham. It's about thirty kilometres away.
M: I know it. I used to go fishing there. When would you like to move?
W: My lease runs out on the thirtieth of June, but I'd like to do it a few days before that. Could you manage the twenty-sixth?
M: Let me look. The twenty-sixth is a Friday, and that's always our busiest day. I could do the twenty-fifth. It's a bit cheaper too, being a Thursday.
W: The twenty-fifth of June. Yes, that suits me.
M: Good. Now, is there anything large or unusual? A piano, for example?
W: No piano. There's the usual furniture, and I'm taking the washing machine but leaving the fridge. Oh, and I've got a very big mirror. It belonged to my grandmother, so I'm nervous about it.
M: We'll bring a special crate for the mirror. Don't try to wrap it yourself. Anything outside?
W: Just a bicycle on the balcony. I've already given all my plants away.
M: Lovely. And how did you hear about us, by the way?
W: I'd seen your vans around, but actually it was my dentist who recommended you. You moved her surgery last year.
M: Oh yes, I remember. That was a tricky one.
@7-10
M: So, I can offer you three levels of service. The basic one is just transport. You pack everything, and we load it, drive it and unload it. That's three hundred and eighty pounds.
W: OK. And the next one?
M: That's called the standard service. It's five hundred and forty pounds. On top of the transport, we pack anything that can break, so all your glasses and plates and so on. You do your own clothes and books.
W: That sounds sensible. And what's the top one?
M: That's the premium service, at seven hundred and ninety-five. We pack everything for you, and at the other end we unpack it as well. We'll even put your beds back together. And with that one, you get full insurance included. With the others, it's an extra forty pounds.
W: It's tempting, but it's more than I wanted to spend. I think the middle one's right for me.
M: Most people go for that. We'll bring boxes to you a week before the move. They're free, as long as you give them back afterwards.
W: Great. Is there anything I should do before you arrive?
M: Yes. Empty the washing machine the night before. People always forget, and then there's water all over the van. And could you ask your neighbours not to park in front of the building? We need space for the van, and it's nearly eight metres long.
W: I'll put a note through their doors. What time would you come?
M: Between half past seven and eight. It should take about five hours altogether.
W: And how do I pay?
M: We ask for twenty percent now to hold the date, and the rest on the day. We don't take cash any more, I'm afraid, but a card or a bank transfer is fine.
W: Card's easiest. Shall I give you the number now?
M: Yes, please.`,
      groups: [
        { t: 'gap', kind: 'Form completion', n: [1, 6], limit: 'ONE WORD AND/OR A NUMBER', style: 'form', title: 'Swift Removals: customer details',
          html: `<table><tr><th>Moving from</th><td>two-bedroom flat on third floor (everything must go down the [[1]])</td></tr><tr><th>Address</th><td>Flat 9, 46 [[2]] Street</td></tr><tr><th>Moving to</th><td>Marsham</td></tr><tr><th>Date</th><td>[[3]] June</td></tr><tr><th>Special item</th><td>a large [[4]]</td></tr><tr><th>Outside</th><td>one [[5]]</td></tr><tr><th>Heard about company from</th><td>her [[6]]</td></tr></table>` },
        { t: 'gap', kind: 'Table completion', n: [7, 10], limit: 'ONE WORD AND/OR A NUMBER', style: 'table', title: 'Services',
          html: `<table><thead><tr><th>Service</th><th>Price</th><th>Includes</th></tr></thead><tbody><tr><td>Basic</td><td>£380</td><td>transport only</td></tr><tr><td>Standard</td><td>£ [[7]]</td><td>packing of items that can break, e.g. plates and [[8]]</td></tr><tr><td>Premium</td><td>£795</td><td>all packing and unpacking, and full [[9]]</td></tr></tbody></table><p>Before the move: make sure the [[10]] machine is empty.</p>` }
      ],
      key: {
        1: ['stairs|stair', 'There is a lift, but it is tiny: "everything will have to go down the stairs".'],
        2: ['Wexley', 'Spelled out: W, E, X, L, E, Y.'],
        3: ['25|25th|twenty-fifth|twenty fifth', 'She asks for the 26th, but it is full. She accepts "the twenty-fifth of June".'],
        4: ['mirror', 'There is no piano. "I\'ve got a very big mirror."'],
        5: ['bicycle|bike', '"Just a bicycle on the balcony." The plants have been given away.'],
        6: ['dentist', 'She had seen the vans, "but actually it was my dentist who recommended you".'],
        7: ['540|five hundred and forty', '"The standard service. It\'s five hundred and forty pounds."'],
        8: ['glasses', '"All your glasses and plates and so on."'],
        9: ['insurance', '"With that one, you get full insurance included."'],
        10: ['washing', '"Empty the washing machine the night before."']
      }
    },
    {
      title: 'The new Northgate Library',
      scene: 'a radio interview with the manager of a new library',
      first: '11-14',
      voices: { P: 'bm_george', S: 'bf_isabella' },
      script: `P: Welcome back to the morning programme. Northgate's new library opens its doors on Saturday, and with me is the manager, Sofia Lindqvist. Sofia, the old library was a much-loved building. Why did it have to go?
S: It was loved, and I loved it too. A lot of people assume it was falling down, but structurally it was perfectly sound. And it wasn't too small, either. We actually had whole rooms we couldn't use. The trouble was that they were up a narrow staircase, and there was nowhere to put a lift. So if you had a pushchair, or you couldn't manage steps, half the library was closed to you. That was one reason. The other was heating. It cost more to keep that building warm in winter than we spent on books in a whole year.
P: Goodness. So the new building is cheaper to run?
S: About a third of the cost.
P: And you asked the public what they wanted. Were there any surprises?
S: There were. We thought people would ask for more computers, but most people carry one in their pocket these days. What came up again and again was silence. People wanted at least one room with no phones and no talking. So we've got one. And the other thing was opening hours. People who work all day couldn't get to us. They asked for evenings, so we're open until nine, four nights a week. A few people wanted a cinema, and I'm afraid the budget wouldn't stretch to that. And we'd planned a big café, but the feeling was that there are enough of those on the high street, so we've just got a coffee machine.
@15-20
P: So, talk us through the building. What will people find on each floor?
S: Well, let's begin at the bottom. The basement is where we've put the local history collection. It's the old maps and photographs and so on. They need to be kept cool and dark, so it's ideal. You do have to make an appointment to use it, though, because the materials are fragile and a member of staff has to be with you.
P: And the ground floor?
S: As you walk in, you'll see the children's library. It's bright and it's noisy, and that's how we want it. And that's all it is at the moment, but from September there'll be a homework club there after school, run by student teachers from the university. We're still recruiting for that.
P: Then upstairs?
S: The first floor is fiction and general non-fiction, so that's what most people will think of as the library. Everything there can be borrowed using machines. You just put your books on the shelf and touch your card. There's no desk, and no queue. The staff will be walking around, so you can always ask for help.
P: And I hear there's something unusual on the second floor.
S: Yes, the workshop. It's got sewing machines and tools and a 3D printer. It's free to use, but some of the equipment could hurt you if you didn't know what you were doing, so everybody has to do a short training session first. It takes about an hour.
P: And then the meeting rooms?
S: They're on the third floor. There are five of them. Community groups can have them for nothing, and businesses pay by the hour. That money's important, because it goes towards our events programme.
P: And finally, the roof.
S: The roof garden! It's my favourite part. It was planted by pupils from Northgate High School, and there are benches and a view right across to the hills. I should warn listeners that it won't be ready on Saturday. We've had so much rain that the paving isn't finished. We're hoping for the end of the month.
P: Well, it sounds marvellous. Sofia Lindqvist, thank you.`,
      groups: [
        { t: 'multi', kind: 'Multiple choice (choose two)', n: [11, 12], q: 'Which TWO problems did the old library have?', o: ['It was in danger of collapsing.', 'It was too small for its collection.', 'Parts of it were hard to reach.', 'It was expensive to heat.', 'It was far from the town centre.'] },
        { t: 'multi', kind: 'Multiple choice (choose two)', n: [13, 14], q: 'Which TWO suggestions from the public were adopted?', o: ['a large café', 'a cinema', 'longer opening hours', 'more computers', 'a silent room'] },
        { t: 'match', kind: 'Matching', n: [15, 20], title: 'What does the speaker say about each area?', instr: 'Choose the correct answer for each part of the library. There are two extra options.', opts: { A: 'Visitors must be trained before using it.', B: 'It is not open yet.', C: 'It has a self-service system.', D: 'It earns money for the library.', E: 'It must be booked, and staff will be present.', F: 'It is only open in the evening.', G: 'A new activity will begin there later.', H: 'It is for adults only.' }, items: { 15: 'basement', 16: 'ground floor', 17: 'first floor', 18: 'second floor', 19: 'third floor', 20: 'roof' } }
      ],
      key: {
        11: ['C', 'Rooms were "up a narrow staircase, and there was nowhere to put a lift".'],
        12: ['D', 'Keeping the building warm cost more than the year\'s books. She says it was structurally sound and not too small.'],
        13: ['C', '"They asked for evenings, so we\'re open until nine, four nights a week."'],
        14: ['E', '"What came up again and again was silence... So we\'ve got one." The cinema was too expensive and the café was dropped.'],
        15: ['E', '"You do have to make an appointment... a member of staff has to be with you."'],
        16: ['G', '"From September there\'ll be a homework club there after school."'],
        17: ['C', 'Books are borrowed using machines. "There\'s no desk, and no queue."'],
        18: ['A', '"Everybody has to do a short training session first."'],
        19: ['D', 'Businesses pay by the hour and the money goes towards events.'],
        20: ['B', '"It won\'t be ready on Saturday... the paving isn\'t finished."']
      }
    },
    {
      title: 'A study of student reading',
      scene: 'two students, Imogen and Theo, discussing a research project about how students read',
      first: '21-26',
      voices: { I: 'bf_emma', T: 'bm_lewis' },
      script: `I: Hi Theo. Have you got time to go through the reading project before we see Doctor Marsh?
T: Yes, let's. I've got an hour. I still think we chose the right topic. I know you weren't sure.
I: I wasn't. I thought everything had already been said about reading on screens. But then I realised that nearly all the studies are about school children. There's hardly anything on people our age. That's what won me over.
T: And it helps that we can recruit people easily. So, shall we talk about the article Doctor Marsh gave us? The Norwegian one. What did you make of it?
I: It was clear, and I liked the way it was designed. My problem was that they only tested people straight after they'd finished reading. That tells you what they understood. It doesn't tell you what stays with them.
T: I hadn't thought of that. I was going to say there weren't enough people in it, but a hundred and forty is respectable.
I: It is. We'll be lucky to get fifty.
T: What about the survey we did last month? I was amazed by the result. I'd have bet money that students would prefer screens.
I: Me too. Seventy percent of them said they'd rather read on paper. But then, when we asked what they'd actually used that week, it was nearly all on a laptop.
T: So they like one thing and do another.
I: Because of the cost, mostly. A printed textbook can be ninety pounds. The electronic one's free from the library. And it's not as if they said screens were more convenient. Hardly anyone ticked that.
T: Right. That's got to go in. Now, about the experiment. I've been thinking about the text we're going to use. The one about volcanoes is too easy, isn't it?
I: I think it's about the right level. My worry's different. Some of the people we've recruited are studying geology. They'll know it all before they start.
T: Oh, that's a good point. We'd be testing what they knew already. OK, let's find something nobody will have studied. What about the history of buttons?
I: Buttons! Perfect. I'm sure nobody's done a degree in that.
T: And are we letting them take notes?
I: I'd like to, because it's more natural. But if some do and some don't, we won't be able to tell what's making the difference. I think we have to say no.
T: Agreed. Keep it simple. What about Doctor Marsh's suggestion, that we film people while they read?
I: I can see why she suggested it. We'd learn a lot. But think how long it would take to go through all the recordings. We've only got until May.
T: It would be fun, though.
I: It would. Let's put it in the section on future research.
@27-30
T: Good idea. So, can we agree on the steps? I'll write them down. First, we divide them into two groups.
I: Yes, and we need to do that at random. We shouldn't let them choose, or all the people who love paper will end up together.
T: Random. Right. Then what? Do they start reading?
I: Before that, I'd like everyone to do a short vocabulary test. Then we can check that the two groups are at a similar level to begin with.
T: Vocabulary test. Good. Then they read the text. How long shall we give them?
I: I was thinking fifteen minutes, but when I tried it on my flatmate, he'd finished in ten. So let's say twelve. And they mustn't go back to it once they've finished.
T: Twelve minutes. Then the questions.
I: Yes, but not immediately. I want a gap, and I want to fill it with something, so that they aren't sitting there going over the text in their heads. I thought we could give them a puzzle.
T: What sort? Like a crossword?
I: No, nothing with words. Just a picture one. Five minutes, and then the questions.
T: And then we get them back a week later and ask the same questions again. That's what makes us different from the Norwegian study.
I: Exactly. The only thing that bothers me is that people won't bother to come back.
T: We could offer them something. Not money, because we haven't got any. What about a voucher for the café?
I: That might work. Let's ask Doctor Marsh if there's a budget. Come on, we'll be late.`,
      groups: [
        { t: 'mc', kind: 'Multiple choice', n: [21, 26], qs: {
          21: ['What persuaded Imogen that the topic was worth studying?', ['It would be easy to find participants.', 'There was little research on university students.', 'Their tutor recommended it.']],
          22: ['What does Imogen criticise about the Norwegian study?', ['It had too few participants.', 'Its design was hard to follow.', 'It did not measure long-term memory.']],
          23: ['According to their survey, most students read on screens because', ['it costs less.', 'they prefer it.', 'it is more convenient.']],
          24: ['Why do they decide not to use the text about volcanoes?', ['It is too easy.', 'Some participants may know the subject.', 'It is not interesting enough.']],
          25: ['Why will participants not be allowed to take notes?', ['It would make the results harder to interpret.', 'It would not be a natural way to read.', 'It would take too much time.']],
          26: ['What do they decide about filming the participants?', ['It would make people nervous.', 'It would be too expensive.', 'It would take too long to analyse.']] } },
        { t: 'gap', kind: 'Flow-chart completion', n: [27, 30], limit: 'ONE WORD AND/OR A NUMBER', style: 'flow', title: 'Steps in the experiment',
          html: `<ol class="flow"><li>Divide participants into two groups at [[27]]</li><li>Give everyone a short [[28]] test</li><li>Participants read the text for [[29]] minutes</li><li>Participants do a [[30]] for five minutes</li><li>Participants answer questions</li><li>Repeat the questions one week later</li></ol>` }
      ],
      key: {
        21: ['B', '"There\'s hardly anything on people our age. That\'s what won me over." Theo is the one who says recruiting is easy.'],
        22: ['C', '"It doesn\'t tell you what stays with them." Theo considers the number of people, then calls it respectable.'],
        23: ['A', '"Because of the cost, mostly." They prefer paper, and hardly anyone chose convenience.'],
        24: ['B', 'Theo thinks it is too easy, but Imogen disagrees: some participants study geology.'],
        25: ['A', '"We won\'t be able to tell what\'s making the difference." She says notes would be more natural.'],
        26: ['C', '"Think how long it would take to go through all the recordings."'],
        27: ['random', '"We need to do that at random."'],
        28: ['vocabulary', '"I\'d like everyone to do a short vocabulary test."'],
        29: ['12|twelve', 'Fifteen and ten are both mentioned. "So let\'s say twelve."'],
        30: ['puzzle', '"I thought we could give them a puzzle."']
      }
    },
    {
      title: 'The science of queues',
      scene: 'a lecturer giving a talk about the psychology of queuing',
      first: '31-40',
      voices: { L: 'bm_daniel' },
      script: `L: Hello everyone. In this series we've been looking at how small design decisions affect behaviour, and today's example is one that you'll meet every day of your lives. It's the queue.
L: The mathematics of queues goes back to nineteen oh nine, and to a Danish engineer called Agner Erlang. He worked for the telephone company in Copenhagen, and his problem was a practical one. How many lines did the company need, so that callers wouldn't have to wait too long? His formulas are still used today, and not just for telephones. Hospitals use them to work out how many beds they need.
L: But mathematics only tells you how long people wait. It doesn't tell you how they feel about it. And the two are surprisingly different. When you ask people to estimate the time they've spent in a queue, they overestimate, on average by about a third. So for a business, there are two ways of dealing with a queue. You can make it shorter, or you can make it feel shorter. The second is often cheaper.
L: Let me give you a well-known story. An airport had a great many complaints about the time it took for bags to arrive. The managers hired more staff, and the wait came down to eight minutes, but the complaints carried on. So they tried something else. They moved the arrival gates further away, so that passengers had a longer walk before they reached the bags. The total time was the same, but people were moving instead of standing, and the complaints almost disappeared.
L: This illustrates the first principle. Time that's occupied feels shorter than time that's empty. That's why there are mirrors beside so many lifts. When tall buildings became common, people grumbled about how slow the lifts were. Mirrors gave them something to look at, which, of course, was themselves.
L: The second principle is about uncertainty. A wait of unknown length feels much longer than one you've been told about. If a train is delayed and nobody explains why, passengers become anxious very quickly. Give them a reason, and they'll be far more patient. Some theme parks go a step further. They put up signs showing the waiting time, and they deliberately exaggerate it. So the sign says forty minutes, you reach the front in thirty, and you're delighted.
L: The third principle is perhaps the most powerful, and it's fairness. People will put up with a long queue, but they won't put up with somebody pushing in. When researchers asked people to jump queues at a railway station, they found that those standing behind objected about half the time. Interestingly, though, it was nearly always the person directly behind who spoke up. Everybody else seemed to feel it wasn't their responsibility.
L: Fairness also explains why so many banks and airports now use a single line. In the traditional arrangement, with a separate line for each counter, you spend your whole time comparing. And the other line always seems to move faster. With one long line that feeds all the counters, nobody who arrives after you can be served before you. The line looks longer, and that does put some customers off, but those who stay report less stress.
L: Finally, a word about culture. It's often said that some nations are naturally good at queuing and others aren't. I'd be careful with that. In Britain, the reputation for orderly queues really dates from the Second World War, when food was scarce and the government used posters to persuade people to take their turn. In other words, it was a habit that people were taught. And habits can change. Today, we take a number, or we wait for a message on our phone, and the physical queue has begun to disappear. But the waiting hasn't. It's just become invisible, and I'd suggest that makes the psychology more important, not less.
L: For next time, I'd like you to choose a queue and observe it for twenty minutes. Bring your notes to the seminar.`,
      groups: [
        { t: 'gap', kind: 'Note completion', n: [31, 40], limit: 'ONE WORD ONLY', style: 'notes', title: 'The science of queues',
          html: `<h4>Background</h4><ul><li>Erlang's formulas were created for a [[31]] company</li><li>Now also used to plan the number of [[32]] in hospitals</li><li>People think they have waited about a [[33]] longer than they really have</li></ul>
<h4>Principle 1: occupied time feels shorter</h4><ul><li>Airport reduced complaints by giving passengers a longer [[34]]</li><li>[[35]] are placed next to lifts</li></ul>
<h4>Principle 2: uncertainty makes waits feel longer</h4><ul><li>Passengers are more patient if they are given a [[36]]</li><li>Some theme parks exaggerate waiting times on their [[37]]</li></ul>
<h4>Principle 3: fairness</h4><ul><li>Queue-jumpers are usually challenged by the person directly [[38]] them</li><li>Using a single line causes customers less [[39]]</li></ul>
<h4>Culture</h4><ul><li>British people were encouraged to queue in wartime by means of [[40]]</li></ul>` }
      ],
      key: {
        31: ['telephone|phone', '"He worked for the telephone company in Copenhagen."'],
        32: ['beds|bed', '"Hospitals use them to work out how many beds they need."'],
        33: ['third', '"They overestimate, on average by about a third."'],
        34: ['walk', '"Passengers had a longer walk before they reached the bags."'],
        35: ['mirrors', '"That\'s why there are mirrors beside so many lifts."'],
        36: ['reason', '"Give them a reason, and they\'ll be far more patient."'],
        37: ['signs|sign', '"They put up signs showing the waiting time, and they deliberately exaggerate it."'],
        38: ['behind', '"It was nearly always the person directly behind who spoke up."'],
        39: ['stress', '"Those who stay report less stress."'],
        40: ['posters|poster', '"The government used posters to persuade people to take their turn."']
      }
    }
  ]
};

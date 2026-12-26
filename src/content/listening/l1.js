export default {
  id: 1,
  title: 'Listening Paper 1',
  topics: 'Hall hire, nature reserve, outdoor learning, seaweed farming',
  parts: [
    {
      title: 'Hiring a hall',
      scene: 'a man telephoning a community centre to ask about hiring a hall',
      first: '1-5',
      voices: { W: 'bf_isabella', M: 'bm_george' },
      script: `W: Good morning, Harbour Road Community Centre. Leanne speaking.
M: Oh, hello. I'm hoping to hire one of your rooms for a party. It's for my mother, actually. She's retiring.
W: How lovely. Let me open a booking form. Can I take your name first?
M: Yes, it's Daniel Farrow.
W: Is that F, A, R, O, W?
M: Nearly. There's a double R. F, A, double R, O, W.
W: Thank you. And a phone number?
M: Sure. My mobile is oh four one seven, double two five, nine three eight.
W: Oh four one seven, double two five, nine three eight. Great. And which date did you have in mind?
M: Well, her last day at work is Friday the thirteenth of March, so I was going to say the fourteenth, but half the family can't get here that weekend. So we've settled on the twenty-first of March.
W: The twenty-first. That's a Saturday. Let me see. The main hall already has a wedding that day, I'm afraid, and the studio only holds thirty people. How many are you expecting?
M: I've invited eighty, but realistically it'll be about sixty-five.
W: Then I'd suggest the Garden Room. It holds seventy, and it opens straight onto the lawn.
M: The Garden Room sounds perfect. What does it cost?
W: It's forty-eight dollars an hour on weekdays, and at weekends it goes up to sixty-two dollars an hour. The minimum booking is four hours.
M: Sixty-two. That's fine. We'd want it from two until six.
W: And there's a deposit, which you get back as long as there's no damage and the room's left tidy.
M: How much is that?
W: It was a hundred dollars until last year. It's a hundred and fifty now.
M: OK, no problem.
@6-10
W: Now, let me go through what's included. You get tables and chairs, of course, and there's a small kitchen next door. It's got a fridge and an urn for hot drinks, but there isn't an oven. We had to take it out for safety reasons.
M: That's all right. We're having cold food. My sister runs a bakery, so she's bringing everything. Is there somewhere to play music?
W: There's a speaker you can connect your phone to. If you want to show photos or anything, you'd need to ask for the projector. It's free, but we only have one, so I need to reserve it.
M: Yes please. We've got a lot of old photographs to show. Could you put me down for that?
W: Done. What about parking? The car park at the front is for staff and permit holders. Your guests should use the one behind the library. It's just across the road, and it's free after midday on Saturdays.
M: Behind the library. I'll put that on the invitation.
W: A couple of rules, if you don't mind. You're welcome to decorate the room, and balloons are fine, but we don't allow candles. The smoke alarms are extremely sensitive.
M: Not even on the cake?
W: I'm sorry, not even on the cake. People have used the little battery ones instead.
M: Fair enough. My daughter will be disappointed, but we'll manage.
W: And when you leave, please take all your rubbish away with you. Bags are in the cupboard under the sink. The floor needs to be swept too, but you don't have to mop it.
M: Sweep the floor, take the rubbish. Got it. And how do I get in on the day?
W: There's no one on reception at weekends, so you'll need to collect the key the day before. We used to email people a door code, but it kept failing.
M: So Friday. What time are you open until?
W: The office closes at half past four on Fridays, so any time before then. Oh, and bring some identification with you. A driving licence is best.
M: Will do. And do I pay the deposit now?
W: I'll send you a link, and you've got five days to pay before the booking's released.
M: That's great. Thanks for all your help, Leanne.
W: You're welcome. I hope your mother has a wonderful day.`,
      groups: [
        { t: 'gap', kind: 'Form completion', n: [1, 10], limit: 'ONE WORD AND/OR A NUMBER', style: 'form', title: 'Hall hire: booking form',
          html: `<table><tr><th>Name</th><td>Daniel [[1]]</td></tr><tr><th>Phone</th><td>0417 225 938</td></tr><tr><th>Event</th><td>Retirement party</td></tr><tr><th>Date</th><td>Saturday [[2]] March</td></tr><tr><th>Room</th><td>The [[3]] Room</td></tr><tr><th>Weekend cost</th><td>$ [[4]] per hour (minimum four hours)</td></tr><tr><th>Deposit</th><td>$ [[5]]</td></tr></table>
<h4>Facilities</h4><ul><li>Kitchen next door has a fridge and urn, but no [[6]]</li><li>Customer would like to reserve the [[7]]</li><li>Guests should park behind the [[8]]</li></ul>
<h4>Rules</h4><ul><li>No [[9]] allowed in the room</li><li>Take away all rubbish and sweep the floor</li><li>Collect the [[10]] on Friday before 4.30 pm</li></ul>` }
      ],
      key: {
        1: ['Farrow', 'He corrects her spelling: "There\'s a double R."'],
        2: ['21|21st|twenty-first|twenty first', 'He mentions the 13th and 14th first, then says they have "settled on the twenty-first".'],
        3: ['Garden', 'The main hall is taken and the studio is too small, so she suggests the Garden Room.'],
        4: ['62|sixty-two|sixty two', '$48 is the weekday price. "At weekends it goes up to sixty-two dollars."'],
        5: ['150|one hundred and fifty|a hundred and fifty', '$100 was last year\'s deposit: "It\'s a hundred and fifty now."'],
        6: ['oven', '"There isn\'t an oven. We had to take it out for safety reasons."'],
        7: ['projector', 'He asks to be put down for the projector so they can show old photographs.'],
        8: ['library', 'The front car park is for staff. "Your guests should use the one behind the library."'],
        9: ['candles|candle', 'Balloons are fine, "but we don\'t allow candles".'],
        10: ['key|keys', 'The door code is no longer used: "you\'ll need to collect the key the day before".']
      }
    },
    {
      title: 'Volunteering at Wren Hill Reserve',
      scene: 'a volunteer coordinator talking to new helpers at a nature reserve',
      first: '11-14',
      voices: { S: 'bm_lewis' },
      script: `S: Good morning everyone, and welcome to Wren Hill. I'm Marcus, and I look after our volunteers. It's wonderful to see so many of you. I'll tell you a bit about the reserve and what you'll be doing, and then we'll look at the map so nobody gets lost.
S: People are often surprised to learn that this place is only twenty years old. Before that it was a quarry, and a pretty ugly one. When the digging stopped, the company that owned it wanted to sell to a housing developer. The council had no money to buy it. What changed things was a group of residents, who spent three years raising enough to purchase the land themselves. It still belongs to that same group today, although the council now helps with the cost of the paths.
S: Now, the reserve is best known for its birds, and we get photographers here every weekend. But when scientists visit, they usually come for something much smaller. We have eleven species of native bee, including one that hadn't been recorded in this district since the nineteen seventies. So if you see somebody lying on the ground with a magnifying glass, please don't be alarmed.
S: What about the work itself? In previous years, new volunteers began by planting trees. We've got as many trees as we need at the moment, and the path repairs are being done by a contractor. So your first job, for the next two months or so, is going to be pulling out weeds. I know that sounds dull, but it makes more difference than anything else we do, because the wildflowers simply can't compete.
S: One thing I must stress. You're welcome to come on any day you like, and you don't need to tell us in advance. You don't have to sign up for a minimum number of hours either. All we ask is that you never work alone. Always find at least one other person before you head out, because the phone signal is poor in the lower half of the reserve, and if you twist an ankle, nobody will know.
@15-20
S: Right, if you could look at your maps. You'll see the main entrance at the bottom, and the main path running north from there. As you come in, the visitor centre is on your right. Directly opposite that, on the left of the path, is the tool shed. That's where you'll collect your gloves and equipment, and please do bring everything back.
S: If you carry on up the main path, you'll come to a crossroads. That's a useful landmark. Coming from the entrance, on the far right-hand corner of the crossroads, there's a wooden building. That's the tea hut, where we all meet at eleven for a break. It's run by a volunteer called Joan, and her fruit cake is famous.
S: Now, imagine you're at the crossroads and you turn right. Follow that path until you can't go any further. Just before the fence, on your left, you'll find the plant nursery. That's where we grow the seedlings, and it needs watering twice a day in summer.
S: If you turn left at the crossroads instead, you'll be walking towards the lake. About halfway along, on your right, right at the water's edge, there's the bird hide. Please keep your voices down when you pass it.
S: Some of you may remember that the picnic area used to be next to the tea hut. It got far too muddy, so we've moved it. If you keep going beyond the bird hide to the very end of that same path, it's now there on the left-hand side. There's plenty of shade.
S: And finally, the newest addition, which the local primary school built for us. It's an insect house. It's basically a huge stack of logs and hollow stems. To find it, go straight over the crossroads and continue nearly to the top of the main path. It's on your left, just before you reach the northern boundary.
S: Now, are there any questions before we collect our gloves?`,
      groups: [
        { t: 'mc', kind: 'Multiple choice', n: [11, 14], qs: {
          11: ['Who owns the reserve now?', ['the local council', 'a group of local people', 'a quarry company']],
          12: ['According to the speaker, scientists are mainly interested in the reserve\'s', ['bees.', 'birds.', 'wildflowers.']],
          13: ['What will the new volunteers do first?', ['plant trees', 'repair paths', 'remove weeds']],
          14: ['What rule must volunteers follow?', ['They must book the days they work.', 'They must work with another person.', 'They must do a minimum number of hours.']] } },
        { t: 'match', kind: 'Map labelling', n: [15, 20], map: 'reserve', title: 'Wren Hill Reserve', instr: 'Label the map. Choose the correct letter, A–H, for each place.', letters: 'ABCDEFGH', items: { 15: 'tool shed', 16: 'tea hut', 17: 'plant nursery', 18: 'bird hide', 19: 'picnic area', 20: 'insect house' } }
      ],
      key: {
        11: ['B', 'Residents raised the money to buy the land and "it still belongs to that same group today". The council only helps pay for paths.'],
        12: ['A', 'Photographers come for the birds, but scientists come for "something much smaller": the native bees.'],
        13: ['C', 'Trees were the job in earlier years and a contractor is repairing the paths. "Your first job... is going to be pulling out weeds."'],
        14: ['B', '"All we ask is that you never work alone." The other two are things they do not need to do.'],
        15: ['A', 'Opposite the visitor centre, on the left of the main path.'],
        16: ['E', 'On the far right-hand corner of the crossroads when you come from the entrance.'],
        17: ['G', 'Right at the crossroads, at the end of the path, on the left just before the fence.'],
        18: ['C', 'Left at the crossroads, about halfway along on the right, at the water\'s edge.'],
        19: ['B', 'It has moved. It is now at the very end of the left-hand path, on the left.'],
        20: ['D', 'Straight over the crossroads, nearly at the top of the main path, on the left.']
      }
    },
    {
      title: 'An outdoor learning project',
      scene: 'two education students, Hannah and Ravi, discussing their project on outdoor learning with their tutor',
      first: '21-24',
      voices: { T: 'bm_daniel', H: 'bf_lily', R: 'bm_fable' },
      script: `T: Come in, both of you. So, your project on outdoor lessons in primary schools. How did the school visits go?
H: Really well, thanks. We watched six classes over three weeks, and we interviewed the teachers afterwards.
R: I'd expected the children to be harder to control outside. That's what most of the articles we read had warned about. But their behaviour was much the same as it was indoors.
H: Yes. What I noticed was who was speaking. There were children who hadn't said a word in the classroom, and outside they were explaining things to their friends.
R: That's true. The quiet ones came out of themselves. I'd put that at the top of our findings.
T: Interesting. And did they learn more?
R: We can't really claim that. We only had one short quiz, and the scores were almost identical.
H: But when we went back two weeks later, they could still describe the outdoor lesson in detail. They'd held on to it. With the indoor lesson, most of them had forgotten what it was about.
T: So better recall, even if the test scores didn't move. That's worth reporting, with some caution. Now, what about the teachers? What's stopping them doing this more often?
H: I assumed they'd say money.
R: So did I, but nobody mentioned it. It doesn't cost much to walk to a park. Several of them did say they'd never been shown how to do it. It wasn't covered when they trained, and they felt they were making it up as they went along.
H: And the paperwork. One teacher showed us the risk assessment form she has to fill in, and it was nine pages long. For a trip to the end of the road!
T: What about parents? Were they against it?
H: Quite the opposite. They were keen. And I thought the weather would come up, but the teachers just laughed and said that's what coats are for.
@25-30
T: Good. Let's talk about how you'll organise the report. You've got six case studies, one for each class. I'd like you to tell me in a few words what each one shows, because at the moment they read rather alike. Start with the maths lesson.
R: That's the one where they measured the trees. It was a lovely idea, but the instructions took so long that they only had ten minutes to do the measuring. The timing was all wrong.
T: So it's an example of poor planning. Fine. And the science lesson at the pond?
H: That was the opposite. The teacher had visited the pond the day before, and she knew exactly what they'd find. But what I'd really emphasise is that she'd linked it to what they'd done in class that week, and she picked it up again the next day. It wasn't a one-off treat.
T: Good, so it's connected to the wider curriculum. What about history?
R: The old railway station. A retired train driver came along and talked to them. The children were fascinated, and the teacher said she couldn't have done it without him.
T: So bringing in somebody from the community.
R: Exactly.
T: And the art class?
H: They were drawing leaves in the playground. To be honest, I couldn't see any reason for being outside. They could have brought the leaves in and done exactly the same thing at their desks.
T: That's a useful example to include. Being outdoors has to add something. Now, geography.
R: They made maps of the streets around the school. What struck me was how little the teacher said. She put them in groups, gave them the problem, and stood back. They decided everything for themselves.
T: Children taking the lead. Lovely. And the last one was English, wasn't it?
H: Yes, writing poems in the woods. There's a boy in that class who uses a wheelchair, and the teacher had chosen a route with a firm path and planned it so he could do everything the others did. Nobody was left out.
T: That's an important one. I'd put it near the start. Right, can you send me a draft by the end of next week?
R: We'll do our best.`,
      groups: [
        { t: 'multi', kind: 'Multiple choice (choose two)', n: [21, 22], q: 'Which TWO differences did the students notice when lessons were held outdoors?', o: ['Children behaved less well.', 'Quiet children spoke more.', 'Test scores improved.', 'Children remembered the lesson for longer.', 'Children made new friends.'] },
        { t: 'multi', kind: 'Multiple choice (choose two)', n: [23, 24], q: 'Which TWO things discourage teachers from teaching outdoors?', o: ['a lack of money', 'a lack of training', 'bad weather', 'opposition from parents', 'the amount of paperwork'] },
        { t: 'match', kind: 'Matching', n: [25, 30], title: 'What does each case study show?', instr: 'Choose the correct answer for each lesson. There are two extra options.', opts: { A: 'the value of involving local people', B: 'how to include every child', C: 'a lesson that did not need to be outside', D: 'the importance of links with classroom work', E: 'a lack of suitable equipment', F: 'children making their own decisions', G: 'a problem with managing time', H: 'the risk of children getting lost' }, items: { 25: 'maths lesson', 26: 'science lesson', 27: 'history lesson', 28: 'art lesson', 29: 'geography lesson', 30: 'English lesson' } }
      ],
      key: {
        21: ['B', '"The quiet ones came out of themselves." Behaviour was "much the same" and quiz scores were "almost identical".'],
        22: ['D', 'Two weeks later "they could still describe the outdoor lesson in detail".'],
        23: ['B', '"They\'d never been shown how to do it. It wasn\'t covered when they trained."'],
        24: ['E', 'The risk assessment form was nine pages long. Money was not mentioned, parents were keen, and teachers laughed about the weather.'],
        25: ['G', 'The instructions took too long: "The timing was all wrong."'],
        26: ['D', 'She "linked it to what they\'d done in class that week". The careful preparation is mentioned first as a distractor.'],
        27: ['A', 'A retired train driver spoke to the children: "somebody from the community".'],
        28: ['C', '"I couldn\'t see any reason for being outside."'],
        29: ['F', 'The teacher stood back and "they decided everything for themselves".'],
        30: ['B', 'The route let a boy who uses a wheelchair do everything: "Nobody was left out."']
      }
    },
    {
      title: 'Seaweed farming',
      scene: 'a lecturer giving a talk about seaweed farming',
      first: '31-40',
      voices: { L: 'bf_alice' },
      script: `L: Good afternoon. Last week we looked at fish farming and its problems. Today I want to turn to a form of ocean farming that has a much better reputation, and ask whether it deserves it. I'm talking about seaweed.
L: Let's begin with some background. Seaweed has been gathered from the shore for thousands of years, but growing it deliberately is more recent. In Japan, farmers in the seventeenth century noticed that seaweed attached itself to the bamboo fences they used for keeping fish. So they began pushing branches into the seabed on purpose, and harvesting what grew on them. It was simple, but it depended heavily on luck, because nobody knew where the young plants came from in the first place.
L: That mystery was solved in nineteen forty-nine by a British scientist, Kathleen Drew-Baker. She'd been studying a species that grows on the coast of Wales, and she found that at one stage in its life it lives as a tiny organism inside empty shells. Once Japanese growers understood this, they could raise the young plants indoors, in tanks, and the harvest became reliable. She never visited Japan, and she never made any money from the discovery, but there's a monument to her there, and a festival every April.
L: Today, seaweed is an enormous industry, and the great majority of it is grown in Asia. We tend to think of it as food, and that's certainly the largest use. But if you brushed your teeth this morning, there's a good chance you used it then as well. Extracts from seaweed are used to thicken toothpaste, and also ice cream, and paint.
L: So why are environmentalists so enthusiastic? Well, think about what a crop on land requires. It needs soil. It needs fertiliser. And, above all, in a dry country, it needs fresh water. Seaweed needs none of these. It takes everything it requires from the sea around it. And it grows extraordinarily fast. Some types of kelp can put on half a metre in a single day.
L: There are benefits for other species too. The farms hang from long ropes, and beneath them you find young fish, which use the seaweed for shelter. Because it's difficult to take a fishing boat through a farm, these places can act almost as reserves. In addition, seaweed absorbs nitrogen, which runs off farmland into rivers and out to sea, and which causes serious pollution near the coast. So a seaweed farm can actually leave the water cleaner than it found it.
L: One area that's attracted a lot of attention concerns cattle. As you know, cows release methane when they digest grass. Researchers in Australia found that if you add a small amount of a particular red seaweed to their feed, the methane falls dramatically, in some trials by more than eighty percent. The difficulty is supply. You'd need vast quantities, and this species is awkward to grow. There are also questions about how long the effect lasts.
L: That brings me to the problems. The first is simply economic. In Europe and Australia, the biggest expense isn't equipment. It's labour. Most harvesting is still done by hand, and unless it can be done by machine, it's hard to compete on price.
L: The second problem is disease. When you grow a single variety over a wide area, an infection can spread very quickly. In the Philippines, a condition that turns the plants white has cut some harvests by half. It tends to strike when the temperature of the water rises, so we can expect it to become more frequent.
L: And third, we need to be honest about carbon. You'll often read that seaweed can help us fight climate change by storing carbon. It does absorb carbon as it grows, that's true. But if we then eat it, that carbon goes straight back into the atmosphere. To lock it away, you'd have to sink the seaweed to the bottom of the deep ocean, and we know very little about what that would do to life down there. Personally, I'd want to see a great deal more research before anyone tried it on a large scale.
L: So, does seaweed deserve its reputation? I'd say yes, broadly, but as a useful crop, not a miracle. Next week, we'll look at shellfish.`,
      groups: [
        { t: 'gap', kind: 'Note completion', n: [31, 40], limit: 'ONE WORD ONLY', style: 'notes', title: 'Seaweed farming',
          html: `<h4>History</h4><ul><li>17th-century Japan: seaweed grew on fences made of [[31]]</li><li>1949: Drew-Baker found that young seaweed lives inside [[32]]</li><li>Young plants could then be raised indoors in tanks</li></ul>
<h4>Uses</h4><ul><li>mainly food</li><li>thickening ice cream, paint and [[33]]</li></ul>
<h4>Environmental benefits</h4><ul><li>needs no soil, fertiliser or fresh [[34]]</li><li>gives [[35]] to young fish</li><li>absorbs [[36]] that comes from farmland</li><li>added to the feed of cattle, it reduces [[37]]</li></ul>
<h4>Problems</h4><ul><li>The highest cost in Europe and Australia is [[38]]</li><li>Disease is more likely when the [[39]] of the water goes up</li><li>Carbon is only stored if seaweed is sunk in the deep [[40]]</li></ul>` }
      ],
      key: {
        31: ['bamboo', '"Seaweed attached itself to the bamboo fences they used for keeping fish."'],
        32: ['shells|shell', '"It lives as a tiny organism inside empty shells."'],
        33: ['toothpaste', '"Extracts from seaweed are used to thicken toothpaste, and also ice cream, and paint."'],
        34: ['water', '"Above all, in a dry country, it needs fresh water. Seaweed needs none of these."'],
        35: ['shelter', '"Young fish, which use the seaweed for shelter."'],
        36: ['nitrogen', '"Seaweed absorbs nitrogen, which runs off farmland into rivers."'],
        37: ['methane', 'Adding red seaweed to their feed means "the methane falls dramatically".'],
        38: ['labour|labor', '"The biggest expense isn\'t equipment. It\'s labour."'],
        39: ['temperature', '"It tends to strike when the temperature of the water rises."'],
        40: ['ocean', '"You\'d have to sink the seaweed to the bottom of the deep ocean."']
      }
    }
  ]
};

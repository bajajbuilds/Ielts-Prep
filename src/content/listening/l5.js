export default {
  id: 5, level: 3, title: 'Listening Paper 5', topics: 'A flat to rent, a cycling scheme, a marketing project, how animals navigate',
  parts: [
    {
      title: 'Renting a flat', scene: 'a woman talking to a letting agent about a flat', first: '1-5', voices: { A: 'bm_fable', C: 'bf_emma' },
      script: `A: Beacon Lettings, good morning. You're speaking to Julian.
C: Good morning. I saw a flat on your website, and I'd like some more details, if it's still available. It's the one on Orchard Lane.
A: Orchard Lane. I'm afraid that went on Friday. But we've got something very similar that hasn't been advertised yet. It's in Tennyson Court. Shall I tell you about it?
C: Please. Is that spelled like the poet?
A: It is. T, E, double N, Y, S, O, N.
C: And is it furnished?
A: Partly. The kitchen's got everything, and there's a sofa and a table. What you'd need to bring is a bed. The last tenant took his with him.
C: That's no problem, I've got my own. Which floor is it on?
A: It's on the fourth, but don't worry, the lift was replaced in the spring. You get a lovely view of the canal.
C: And the rent? The other one was eight hundred and fifty.
A: This is a little more. The owner was asking nine hundred and twenty, but it's been empty for a month, so she's agreed to come down to eight hundred and eighty-five.
C: Eight eighty-five. Does that include any bills?
A: It includes water. You'd pay for electricity yourself, and the internet. There's no gas in the building.
C: OK. I should mention that I've got a pet. It's only a cat.
A: Ah. Let me check. It says here, no dogs. It doesn't say anything about cats. I'd have to ask, but I can't see her objecting.
C: And how long is the contract? I'm hoping to stay at least a year.
A: It's a minimum of nine months, and then you can go on from month to month. When would you want to move in?
C: I start a new job on the third of October, so I'd need to be settled by then. Could I have it from the twenty-eighth of September?
A: The cleaners are in on the twenty-eighth. The twenty-ninth would be fine.
C: The twenty-ninth, then.
@6-10
A: Would you like to have a look at it?
C: I would. I'm working until half past five most days. Could we do Thursday evening?
A: Thursday's my day off, but my colleague could meet you. Her name's Imogen. She'll be waiting by the main gate. Don't use the car park entrance, because the code's just been changed.
C: Main gate. Fine. And what's the area like? I don't know that side of town.
A: It's quiet. There's a bus that goes into the centre every twelve minutes, and it's a ten-minute walk to the station. There used to be a supermarket at the end of the road, but that's been turned into a gym. For food shopping, most people go to the market. It's open every day but Monday.
C: That sounds nice. Is there anywhere to keep a bicycle?
A: There's a shed at the back. It's shared, so you'd want a decent lock. Now, if you decide to go ahead, there are a few things we'd need. Normally we ask for a letter from your employer, but as you're only just starting, a bank statement would do. Three months, ideally.
C: I can get that. Do you need a reference?
A: Yes, one, from someone you've rented from before. And there's a deposit of five weeks' rent. It's held by an independent company, so there's no argument about it at the end.
C: That's good. The last time I moved, I lost half of mine because of a stain on the carpet, and it had been there when I arrived!
A: That happens a lot. What I always tell people is to take photographs on the first day. Every room, every mark on the wall. Then send them to us, so there's a date on them.
C: That's excellent advice. I wish somebody'd told me that before.
A: And one more thing. The heating in that building's rather old-fashioned. It comes on at six in the morning, and you can't change it. People do complain about that. But the flat's never cold, I'll say that for it.
C: I get up at half past five, so it'll suit me perfectly.`,
      groups: [
        { t: 'gap', kind: 'Note completion', n: [1, 5], limit: 'ONE WORD AND/OR A NUMBER', style: 'notes', title: 'Flat to rent', html: `<ul><li>Address: [[1]] Court (fourth floor)</li><li>Furniture: tenant must supply a [[2]]</li><li>Rent: £ [[3]] per month</li><li>Bills: the rent includes [[4]]</li><li>Moving-in date: [[5]] September</li></ul>` },
        { t: 'gap', kind: 'Sentence completion', n: [6, 10], limit: 'ONE WORD ONLY', style: 'sentences', title: '', html: `<ol class="short" start="6"><li>The agent's colleague will meet the woman at the main [[6]].</li><li>The former supermarket is now a [[7]].</li><li>Instead of a letter from her employer, the woman can provide a bank [[8]].</li><li>The agent advises her to take [[9]] of the flat when she moves in.</li><li>Some tenants are unhappy with the [[10]] in the building.</li></ol>` }
      ],
      key: {
        1: ['Tennyson', 'Orchard Lane has gone. The new flat is in Tennyson Court: T, E, double N, Y, S, O, N.'], 2: ['bed', '"What you\'d need to bring is a bed."'], 3: ['885|eight hundred and eighty-five', 'It was £920, but the owner "agreed to come down to eight hundred and eighty-five".'],
        4: ['water', '"It includes water. You\'d pay for electricity yourself."'], 5: ['29|29th|twenty-ninth|twenty ninth', 'The cleaners are there on the 28th. "The twenty-ninth, then."'], 6: ['gate', '"She\'ll be waiting by the main gate." The car park entrance is ruled out.'],
        7: ['gym', '"There used to be a supermarket... that\'s been turned into a gym."'], 8: ['statement', '"As you\'re only just starting, a bank statement would do."'], 9: ['photographs|photos', '"Take photographs on the first day."'], 10: ['heating', '"The heating in that building\'s rather old-fashioned... People do complain about that."']
      }
    },
    {
      title: 'A city cycling scheme', scene: 'a council officer describing a bicycle hire scheme to local residents', first: '11-16', voices: { S: 'bm_daniel' },
      script: `S: Good evening, and thanks for turning out on such a wet night. My name's Callum Reid, and I'm responsible for the new bicycle hire scheme. I know there's been a lot of discussion about it in the local paper, not all of it accurate, so I'd like to give you the facts, and then I'll take questions.
S: First, some background. This is actually our second attempt. In twenty nineteen we launched a scheme with a private operator, and it closed after fourteen months. The usual explanation is that the bikes were stolen. A few were, but far fewer than people think. And it wasn't that nobody wanted to ride them. In the first summer we couldn't keep up with demand. It failed because they were left all over the place, on pavements and in doorways, and after a blind man was injured, the council quite rightly withdrew its support.
S: So what have we done differently? Every bike now has to be returned to a docking station. If you don't lock it into one, you keep on paying. We've got sixty of these stations, and we'll have ninety by the spring. We were advised to put them near the tourist sights, because visitors spend more. But we decided to begin with the places where people live, especially the estates on the north side, which have the worst bus services. We'll come to the tourist areas later.
S: The bikes themselves are electric. That did push up the cost, and I was doubtful about it myself. But this is a hilly city, and when we ran a trial with both kinds, people over fifty used the electric ones four times as often. They told us that they simply hadn't thought of cycling as something they could do. I'd say that's the thing I'm most proud of.
S: Let me turn to price. It's one pound to unlock a bike, and then ten pence a minute. If you're likely to use it more than twice a week, you'd be better off with the monthly pass, which is fifteen pounds. And if you're a student or you're looking for work, that's reduced by half. I'm often asked about children. The minimum age is sixteen, and I'm afraid we can't be flexible, because it's a condition of our insurance.
S: One more point. We lend helmets for nothing. You can pick one up at any library. They're not compulsory, but I'd strongly encourage you to wear one, and so far only about one rider in ten does. I find that disappointing.
@17-20
S: Now, if you'd like to try it, I'll explain how it works, because it's caused a bit of confusion. You'll need to download the app first, and register with a bank card. When you get to a docking station, don't try to pull the bike out. It won't move. Look for the number on the back mudguard, and type it into the app. The light on the handlebars will turn from red to green. Then you can lift it out.
S: Before you set off, please check the brakes. It takes three seconds. If there's anything wrong with the bike, put it back straight away, and press the button with the picture of a spanner. You won't be charged, and it tells our engineers to come and look at it.
S: While you're riding, the motor helps you up to a speed of twenty-five kilometres an hour. After that you're on your own. And there are some areas, such as the main shopping street, where it'll slow down by itself. People think it's broken. It isn't. It's because we've agreed with the shopkeepers to limit the speed there.
S: When you've finished, push the front wheel firmly into the dock and wait for the sound of a bell. That's important. If you don't hear it, the bike isn't locked, and you're still paying. We had one gentleman who was charged for nineteen hours. We gave him his money back, but it was a nasty shock.
S: Right, that's how it works. Who'd like to go first?`,
      groups: [
        { t: 'mc', kind: 'Multiple choice', n: [11, 16], qs: {
          11: ['Why did the first scheme fail?', ['Too many bikes were stolen.', 'Bikes were left in dangerous places.', 'Few people used the bikes.']],
          12: ['Where have the first docking stations been placed?', ['near tourist attractions', 'close to bus stations', 'in residential areas']],
          13: ['What pleases the speaker most about the electric bikes?', ['They have attracted people who did not cycle before.', 'They cost less than expected.', 'They are used mainly by commuters.']],
          14: ['Who can get a cheaper monthly pass?', ['people over fifty', 'people without a job', 'people who live on an estate']],
          15: ['Why are children under sixteen not allowed to use the bikes?', ['The bikes are too heavy for them.', 'Parents have complained.', 'The insurance does not permit it.']],
          16: ['How does the speaker feel about the use of helmets?', ['More riders should wear them.', 'They should be compulsory.', 'They should be sold in libraries.']] } },
        { t: 'gap', kind: 'Flow-chart completion', n: [17, 20], limit: 'ONE WORD ONLY', style: 'flow', title: 'How to hire a bike', html: `<ol class="flow"><li>Download the app and register a bank card</li><li>Enter the [[17]] that is on the back of the bike</li><li>Wait for a green light, then check the [[18]]</li><li>If there is a fault, return the bike and press the button showing a [[19]]</li><li>At the end, push the wheel into the dock and listen for a [[20]]</li></ol>` }
      ],
      key: {
        11: ['B', '"They were left all over the place, on pavements and in doorways, and after a blind man was injured..." Theft and lack of demand are both denied.'], 12: ['C', '"We decided to begin with the places where people live." Tourist areas will come later.'],
        13: ['A', 'People over fifty "hadn\'t thought of cycling as something they could do... that\'s the thing I\'m most proud of".'], 14: ['B', '"If you\'re a student or you\'re looking for work, that\'s reduced by half."'],
        15: ['C', '"It\'s a condition of our insurance."'], 16: ['A', 'He would "strongly encourage" them and finds the low number "disappointing". They are "not compulsory" and are lent, not sold.'],
        17: ['number', '"Look for the number on the back mudguard, and type it into the app."'], 18: ['brakes', '"Before you set off, please check the brakes."'], 19: ['spanner', '"Press the button with the picture of a spanner."'], 20: ['bell', '"Wait for the sound of a bell."']
      }
    },
    {
      title: 'A marketing project', scene: 'two business students, Chloe and Tariq, discussing a project with their tutor', first: '21-26', voices: { T: 'bm_lewis', C: 'bf_isabella', Q: 'bm_fable' },
      script: `T: Come in. So, Chloe, Tariq, you've been looking at a small company that makes breakfast cereal. How's it going?
C: It's been fascinating. They've been in business for thirty years, and their sales have been falling for the last five.
Q: They think it's because of the price. They're convinced that people are switching to cheaper brands.
T: And are they right?
C: We don't think so. We looked at the figures from the supermarkets, and the brands that are growing are actually more expensive.
Q: What's happened is that people are eating breakfast on the way to work. They don't sit down with a bowl any more. So it isn't this company's cereal that's losing out. It's all cereal.
T: That's an important distinction. How did you find that out?
C: At first we were going to use an online survey, because it's quick. But we'd done one last year, and we only got the sort of people who like filling in surveys.
Q: So we asked twelve families to keep a diary for a week. They wrote down everything that they ate before ten o'clock, and where they were when they ate it.
C: Two of them gave up, but the others were brilliant. You'd never have got that from a questionnaire. One woman wrote that she'd eaten her children's toast crusts, standing up, while looking for a shoe.
T: Lovely. That's exactly the kind of detail that brings a report to life. And what do your families say about the company itself?
Q: Mostly nothing. They recognised the box, but they couldn't tell us anything about it. One person thought it had closed down.
C: That was a shock to the managers. They're so proud of using local wheat, but it's printed on the back in tiny letters.
T: So nobody knows. Now, what are you going to recommend? Most students would tell them to redesign the packet.
C: That's what I wanted to do! I'd already made some drawings.
Q: But when we worked out the cost, it came to nearly a third of their budget, and there's not much evidence that it makes people buy more. So we dropped it.
C: I still think it looks dated. But I accept that it isn't the priority.
Q: What we'd like them to do is make a bar. It's the same ingredients, but you can eat it on a train.
T: And do they have the machinery?
Q: No, but there's a bakery nearby that does, and it's only busy at night. They could rent it in the daytime.
T: That's clever. What did the managers say?
C: The daughter loves it. The father's harder to read. He didn't say no. He just asked who'd be responsible if it went wrong.
T: That's a perfectly reasonable question, and you should answer it in your report.
@27-30
T: Let's think about the presentation. You've got fifteen minutes with the managers, and they've never been to university. What will you need to be careful about?
Q: Language, I suppose. I keep saying things like "consumer segments".
T: Yes. If you mean "customers", say "customers". What else?
C: We've got about thirty slides at the moment.
T: That's far too many. I'd aim for six. And no tables of figures. Use the diaries. Read a couple of them aloud.
C: Oh, I like that. The one with the shoe!
T: What about the order? Where will you start?
Q: With the falling sales?
T: They know about that. It'll only depress them. I'd begin with something the company does well. Then they'll be ready to listen to the difficult part.
C: The wheat, then. And its history.
T: Good. And what do you want them to do at the end?
Q: Decide to make the bar.
T: In fifteen minutes? I'd ask for something smaller. Suppose they made two hundred of them, and sold them at the local station for a week. Would that be possible?
C: A trial. That'd answer the father's question as well, because there's hardly any risk.
T: Exactly. Now, one last thing. When you send me the report, don't forget the families. You promised that they wouldn't be identified, so change the names. I noticed that two of them were in the draft.
Q: Oh no. We'll fix that tonight.`,
      groups: [
        { t: 'mc', kind: 'Multiple choice', n: [21, 24], qs: {
          21: ['According to the students, why are the company\'s sales falling?', ['Its products are too expensive.', 'People\'s habits have changed.', 'Other brands taste better.']],
          22: ['Why did the students decide against an online survey?', ['It would take too long.', 'It would not reach a typical group of people.', 'It would cost too much.']],
          23: ['What did the families know about the company?', ['very little', 'that it used local wheat', 'that it had changed its packaging']],
          24: ['Why did the students reject the idea of a new packet?', ['The managers disliked their drawings.', 'It had been tried before.', 'It would be expensive and might not work.']] } },
        { t: 'multi', kind: 'Multiple choice (choose two)', n: [25, 26], q: 'Which TWO things are true of the students\' plan for a breakfast bar?', o: ['It would need new ingredients.', 'It would be made in another company\'s building.', 'It would be sold only on trains.', 'One of the managers is enthusiastic about it.', 'It would be produced at night.'] },
        { t: 'gap', kind: 'Note completion', n: [27, 30], limit: 'ONE WORD ONLY', style: 'notes', title: 'Tutor\'s advice on the presentation', html: `<ul><li>Say "[[27]]" instead of using technical terms</li><li>Use fewer slides, and read from the [[28]]</li><li>Begin with a strength of the company, such as its [[29]]</li><li>Suggest a small trial at a local station</li><li>In the report, change the [[30]] of the families</li></ul>` }
      ],
      key: {
        21: ['B', '"People are eating breakfast on the way to work... It\'s all cereal." The growing brands are more expensive, so price is not the reason.'], 22: ['B', '"We only got the sort of people who like filling in surveys." She says that a survey is quick.'],
        23: ['A', '"They recognised the box, but they couldn\'t tell us anything about it."'], 24: ['C', 'It would take "nearly a third of their budget, and there\'s not much evidence that it makes people buy more".'],
        25: ['B', 'They could rent a nearby bakery "in the daytime". The ingredients are the same.'], 26: ['D', '"The daughter loves it."'],
        27: ['customers', '"If you mean customers, say customers."'], 28: ['diaries', '"Use the diaries. Read a couple of them aloud."'], 29: ['wheat|history', '"The wheat, then. And its history."'], 30: ['names', '"You promised that they wouldn\'t be identified, so change the names."']
      }
    },
    {
      title: 'How animals navigate', scene: 'a lecturer giving a talk about how animals find their way', first: '31-40', voices: { L: 'bf_alice' },
      script: `L: Good morning, everyone. Every year a bird called the Arctic tern flies from one end of the planet to the other and back again. It weighs about as much as a bar of chocolate. It has no map, and it makes the first of those journeys within months of leaving the nest. How does it know where to go? That's our question today, and I should warn you that we don't have a complete answer.
L: Let's start with the easiest explanation, which is landmarks. Many animals simply learn what a place looks like. Pigeons have been fitted with tiny trackers, and it turns out that when they're near home they often follow roads. They'll even turn at a junction. It isn't the shortest route, but it's reliable. Other animals use smell. Salmon spend years in the ocean, and then they return to the very stream in which they hatched. If you block their noses, they get lost.
L: But landmarks are no use to an animal that's crossing the open sea, so there must be something more. One possibility is the sky. In the nineteen fifties a German scientist put starlings in a cage from which they could see the sun, and at the time of year when they should have been migrating, they all faced in the same direction. When he used mirrors to change the angle of the light, they turned to match it. Now, the sun moves across the sky, of course. So for this to work, the birds must also have an accurate sense of time, a sort of internal clock.
L: What about animals that travel in darkness? Here the evidence comes from an unexpected source, the dung beetle. These insects roll a ball of dung away from the pile as fast as possible, in a straight line, before another beetle can steal it. Researchers in South Africa took them into a planetarium, and they discovered that the beetles were steering by the Milky Way. To make sure that they really were using their eyes, the scientists gave some of the beetles little cardboard hats. Those beetles went round in circles.
L: And then there's magnetism. The Earth has a magnetic field, and we now know that a surprising range of creatures can detect it: turtles, robins, even some bacteria. Young turtles that hatch on the beaches of Florida head straight out to sea and swim around the Atlantic for years. If you place one in a tank, and you create a magnetic field like that of a different part of the ocean, it'll change direction, as though it knew where it was. So the field doesn't only tell them which way is north. It gives them something like a position.
L: What we don't know is how they sense it. In birds, there are two main theories. The first is that they have tiny pieces of iron in their bodies that act like the needle of a compass. For a while everybody thought these had been found, in the beak. But when the cells were examined more closely, they turned out to have nothing to do with navigation. They were part of the immune system. The second theory is stranger. It suggests that there's a protein in the eye that reacts to magnetism when light falls on it. If that's right, birds may literally see the magnetic field, perhaps as a pattern of shadow laid over the landscape.
L: Why does all this matter? Well, partly because we're making life harder for them. Artificial light confuses birds that fly at night, and in cities enormous numbers are killed when they fly into glass. Some cities have begun switching off the lights in tall buildings during the weeks of migration, and the results have been dramatic. In one building in Chicago, deaths fell by about eighty percent when half the windows were dark. There's also evidence that electrical equipment can interfere with a robin's sense of direction, though at levels far too low to affect us.
L: And there may be lessons for us as well. Our own ships and planes depend on satellites, and those signals can be blocked. Engineers are now studying animals in the hope of building a system that needs no signal at all. It would be a pleasing result, if the best technology of this century turned out to be a copy of something inside a robin.
L: Let me finish with a caution. No animal relies on just one method. A pigeon will use the sun if it's shining, and something else if it isn't. That's what makes these experiments so difficult. You take away one sense, and the animal simply switches to another.`,
      groups: [
        { t: 'gap', kind: 'Note completion', n: [31, 40], limit: 'ONE WORD ONLY', style: 'notes', title: 'How animals navigate', html: `<h4>Landmarks and smell</h4><ul><li>Pigeons that are close to home often follow [[31]]</li><li>Salmon find the stream where they were born by smell</li></ul>
<h4>The sky</h4><ul><li>Experiments with starlings used [[32]] to alter the direction of sunlight</li><li>To use the sun, birds also need an internal [[33]]</li><li>Beetles that wore [[34]] could not see the stars and moved in circles</li></ul>
<h4>Magnetism</h4><ul><li>Turtles use the Earth's magnetic field to work out their [[35]]</li><li>First theory: birds have pieces of [[36]] in their bodies</li><li>Second theory: a [[37]] in the eye reacts to magnetism</li></ul>
<h4>Practical importance</h4><ul><li>Many birds die in cities when they hit [[38]]</li><li>Deaths fall when [[39]] are turned off</li><li>Engineers hope to design a navigation system that does not depend on [[40]]</li></ul>` }
      ],
      key: {
        31: ['roads|road', '"When they\'re near home they often follow roads."'], 32: ['mirrors|mirror', '"When he used mirrors to change the angle of the light, they turned to match it."'], 33: ['clock', '"An accurate sense of time, a sort of internal clock."'], 34: ['hats|hat', '"The scientists gave some of the beetles little cardboard hats."'],
        35: ['position', '"It gives them something like a position."'], 36: ['iron', '"They have tiny pieces of iron in their bodies."'], 37: ['protein', '"There\'s a protein in the eye that reacts to magnetism."'], 38: ['glass', '"Enormous numbers are killed when they fly into glass."'],
        39: ['lights|light', '"Some cities have begun switching off the lights in tall buildings."'], 40: ['satellites|satellite|signals|signal', '"Our own ships and planes depend on satellites... a system that needs no signal at all."']
      }
    }
  ]
};

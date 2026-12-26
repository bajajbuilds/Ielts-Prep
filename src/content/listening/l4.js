export default {
  id: 4, level: 3, title: 'Listening Paper 4', topics: 'A lost bag, a food festival, peer assessment, the history of colour',
  parts: [
    {
      title: 'Reporting a lost bag', scene: 'a man reporting a lost bag to a railway company', first: '1-6', voices: { W: 'bf_alice', M: 'bm_lewis' },
      script: `W: Northern Coast Rail, lost property. How can I help?
M: Hi. I left a bag on one of your trains yesterday, and I'm hoping somebody's handed it in.
W: Let's see what we can do. I'll need to fill in a report. Can I have your surname?
M: It's Whitlock. W, H, I, T, L, O, C, K.
W: Whitlock. And which train were you on?
M: I was travelling to Stanmore. I'd meant to get the quarter past five, but it was cancelled, so I ended up on the five forty.
W: The five forty. And do you know which carriage?
M: I remember walking a long way down the platform. I'd have said it was carriage six, but when I looked at my ticket this morning it said seven, and I was definitely in my own seat.
W: I'll go with your ticket, then. Now, can you describe the bag?
M: It's a rucksack. People keep telling me it's black, but it's actually dark green. You can only really see it in daylight.
W: Dark green. That's useful, because we get dozens of black ones. Any markings on it?
M: Nothing on the outside. There was a badge, but it fell off ages ago. There's a red ribbon tied to one of the zips, though, so I can spot it at airports.
W: A red ribbon. Perfect. And what was in it?
M: My laptop, thank goodness, was in my other bag. There was a jumper, a water bottle, and my reading glasses. Oh, and a library book, which is now overdue. But the thing I'm really worried about is a notebook. I'm a gardener, and it's got two years of drawings in it. I couldn't replace those.
W: I understand. I'll put that at the top. What would you say the whole lot was worth?
M: Well, the rucksack was about ninety when I bought it, and the glasses were a hundred and twenty. Say two hundred and thirty altogether, with the bits and pieces.
W: Two hundred and thirty pounds. And were you insured?
M: I thought I was, but I've checked, and it only covers me when I'm abroad.
@7-10
W: Right. Let me tell you what happens now. Anything that's found on a train goes to the station at the end of the line first. They keep it for three days, and after that it's sent on to our main office in Carlton.
M: So it might still be at Stanmore?
W: It might, but I wouldn't go down there. That office is closed until Monday because of the flooding. I'd wait for us to contact you.
M: OK. How will I hear? By phone?
W: We used to ring people, but we could never get hold of anyone. These days you'll get a text message, whether we've found it or not. It'll be within five working days.
M: And if it turns up, can you post it to me?
W: We can't, I'm sorry. The insurers won't let us. You'd have to collect it in person. You'll need to bring some proof of who you are. And that has to be a passport. We did accept driving licences, but there were some problems with fakes.
M: Fine. Is there anything to pay?
W: There's a charge for storage. It's four pounds for the first week, and then it goes up by a pound a day. So don't leave it too long.
M: I won't. And what if nobody's found it in five days?
W: Then don't give up. About a third of the things we return come in more than a week later. The cleaners go through every train on Sundays, right down to under the seats, so that's when most things turn up. We hold on to everything for ninety days. After that, anything useful goes to charity.
M: That's good to know. Actually, if you do find it, could I send my wife to pick it up? I'm working away most of next month.
W: You could, as long as she's got a letter from you, with your signature. An email isn't enough, I'm afraid.
M: A letter. Got it. Thank you. You've been very helpful.`,
      groups: [
        { t: 'gap', kind: 'Form completion', n: [1, 6], limit: 'ONE WORD AND/OR A NUMBER', style: 'form', title: 'Lost property report', html: `<table><tr><th>Surname</th><td>[[1]]</td></tr><tr><th>Train</th><td>5.40 pm to Stanmore, carriage [[2]]</td></tr><tr><th>Item</th><td>rucksack, dark [[3]] in colour</td></tr><tr><th>Identifying feature</th><td>a red [[4]] on a zip</td></tr><tr><th>Most important item inside</th><td>a [[5]]</td></tr><tr><th>Total value</th><td>£ [[6]]</td></tr></table>` },
        { t: 'gap', kind: 'Sentence completion', n: [7, 10], limit: 'ONE WORD ONLY', style: 'sentences', title: '', html: `<ol class="short" start="7"><li>The company will contact the customer by [[7]] within five working days.</li><li>To collect an item, the customer must show a [[8]].</li><li>Most items are found by [[9]] at the end of the week.</li><li>If someone else collects the bag, they must bring a signed [[10]].</li></ol>` }
      ],
      key: {
        1: ['Whitlock', 'Spelled out: W, H, I, T, L, O, C, K.'], 2: ['7|seven', 'He first says six, then corrects himself: "when I looked at my ticket this morning it said seven".'],
        3: ['green', '"People keep telling me it\'s black, but it\'s actually dark green."'], 4: ['ribbon', 'The badge fell off. "There\'s a red ribbon tied to one of the zips."'],
        5: ['notebook', '"The thing I\'m really worried about is a notebook." The other items are less important.'], 6: ['230|two hundred and thirty', '£90 and £120 are the prices of single items. "Say two hundred and thirty altogether."'],
        7: ['text|message', 'They used to phone. "These days you\'ll get a text message."'], 8: ['passport', '"That has to be a passport." Driving licences are no longer accepted.'],
        9: ['cleaners|cleaner', '"The cleaners go through every train on Sundays... that\'s when most things turn up."'], 10: ['letter', '"As long as she\'s got a letter from you, with your signature." An email is not enough.']
      }
    },
    {
      title: 'The Riverside Food Festival', scene: 'an organiser giving information to people who will run stalls at a food festival', first: '11-15', voices: { S: 'bf_isabella' },
      script: `S: Hello everyone, and thank you for coming. I'm Nadia, and I'm one of the organisers of this year's Riverside Food Festival. I know that some of you have had a stall with us before, but please don't switch off, because quite a lot has changed.
S: The biggest change is the date. For the last eight years we've been in the middle of August, and I've had emails from some of you asking whether we moved because of the heat. It's true that last summer was uncomfortable, but we could have lived with that. The real difficulty was that three other festivals now take place on the same weekend, and we were all fighting over the same visitors. So this year we'll be in the second week of September, when we'll have the region to ourselves.
S: Now, numbers. We sold eleven thousand tickets last year, which was slightly down on the year before. That sounds disappointing, but when we looked at the figures for spending, they told a different story. Visitors stayed for longer, and each of them spent almost a quarter more. So for most stallholders it was the best year they'd ever had. We're not trying to bring in bigger crowds. We'd rather have people who take their time.
S: Several of you have asked how we chose who got a place. We had two hundred applications for ninety stalls, so we had to be strict. We didn't look at how long you'd been in business, and price wasn't a factor. What the panel wanted to know was where your ingredients came from. If at least half of them were produced within eighty kilometres, you went to the top of the list.
S: I need to say something about rubbish. Last year we asked you to use plates and cups that could be composted, and nearly everybody did. Unfortunately, when we sent them away, the company rejected most of them, because they'd been mixed up with ordinary plastic. So this year we're providing the plates ourselves. They're proper ones, they'll be washed on site, and customers will pay a small deposit that they get back. You won't be allowed to bring your own.
S: And finally, the opening evening. It's for local residents, and it's free for them. I'll be honest with you, you probably won't make much money on the Thursday. Some of you have asked whether you can skip it. I'd urge you not to. The newspapers and the food writers all come on that evening, and the stalls they write about are the ones with queues on Saturday.
@16-20
S: Let's look at where everything's going to be. I'm going to go through the different areas, because the rules aren't the same for each.
S: The first is the Market Hall. That's for people selling things to take home, so jams, cheeses, and so on. It's the only area that's under cover, and it's locked at night, so you can leave your goods there. You can't do that anywhere else.
S: Next, the Orchard. That's where the hot food will be. Because of the trees, the fire service has asked us to limit the number of gas cookers. So if you're in the Orchard, somebody will come and inspect your equipment before you can switch it on. Please don't book anything for that first morning, because it may take a while.
S: Then there's the Boathouse. That's for drinks. The floor's rather old, and it can't take a great deal of weight. If you were planning to bring a big refrigerator, please talk to me afterwards, because we may have to find you something smaller.
S: The Meadow is where the families go. There'll be cooking classes for children there, and a puppet show. If you're in the Meadow you'll need to be a bit flexible, because we close it to stalls at five o'clock, when the concert begins. Everybody else can carry on until nine.
S: And last, the Bridge. We've never used it before. There's space for only six stalls, and everybody who comes in from the station has to walk past them, so they're the best places on the site. That's why they cost more than the others. I should say there's one left, if anyone's interested.
S: Right, that's enough from me. Who's got a question?`,
      groups: [
        { t: 'mc', kind: 'Multiple choice', n: [11, 15], qs: {
          11: ['Why has the date of the festival been changed?', ['to avoid hot weather', 'to avoid competition from other events', 'to fit in with local farmers']],
          12: ['What does the speaker say about last year\'s festival?', ['Fewer people came, but they spent more.', 'It attracted more visitors than ever.', 'Stallholders were disappointed with their sales.']],
          13: ['How were this year\'s stallholders selected?', ['by how experienced they are', 'by how much they charge', 'by where their ingredients are from']],
          14: ['What is different about plates this year?', ['Stallholders must bring plates that can be composted.', 'The organisers will supply plates that can be reused.', 'Customers must bring their own plates.']],
          15: ['Why does the speaker recommend attending the opening evening?', ['It leads to useful publicity.', 'It is usually very profitable.', 'It is a chance to meet other stallholders.']] } },
        { t: 'match', kind: 'Matching', n: [16, 20], title: 'What does the speaker say about each area?', instr: 'Choose the correct answer for each area. There are three extra options.', opts: { A: 'Stalls there have to finish earlier.', B: 'It is more expensive than other areas.', C: 'Equipment must be checked first.', D: 'It is a long way from the entrance.', E: 'Goods can be kept there overnight.', F: 'Heavy items may not be allowed.', G: 'There is no electricity.', H: 'It is reserved for new stallholders.' }, items: { 16: 'the Market Hall', 17: 'the Orchard', 18: 'the Boathouse', 19: 'the Meadow', 20: 'the Bridge' } }
      ],
      key: {
        11: ['B', 'The heat "we could have lived with". The real difficulty was "three other festivals now take place on the same weekend".'], 12: ['A', 'Ticket sales were "slightly down", but "each of them spent almost a quarter more".'],
        13: ['C', '"What the panel wanted to know was where your ingredients came from." Experience and price are both ruled out.'], 14: ['B', '"We\'re providing the plates ourselves. They\'re proper ones, they\'ll be washed on site." Composting was last year.'],
        15: ['A', '"The newspapers and the food writers all come on that evening." She admits that they will not make much money.'], 16: ['E', '"It\'s locked at night, so you can leave your goods there."'],
        17: ['C', '"Somebody will come and inspect your equipment before you can switch it on."'], 18: ['F', 'The old floor "can\'t take a great deal of weight".'], 19: ['A', '"We close it to stalls at five o\'clock... Everybody else can carry on until nine."'], 20: ['B', '"They\'re the best places on the site. That\'s why they cost more than the others."']
      }
    },
    {
      title: 'Peer assessment', scene: 'two education students, Farah and Owen, discussing an essay about students marking each other\'s work', first: '21-26', voices: { F: 'bf_lily', O: 'bm_daniel' },
      script: `F: Owen, have you started the essay on peer assessment? I've been reading for a week and I still don't know what I think.
O: Same here. When Doctor Hale announced the topic, I groaned. I remember having my work marked by another student at school, and I thought it was a way for the teacher to avoid doing it.
F: Is that what you still think?
O: Not exactly. I read the study from Hong Kong, and it made me see it differently. The students who improved weren't the ones who got the comments. It was the ones who'd written them.
F: Yes! That surprised me too. You learn by judging. When you have to explain why somebody's paragraph doesn't work, you start noticing the same thing in your own.
O: So the benefit's in the giving. I think that should be our main argument.
F: Agreed. But we can't pretend there aren't problems. What worries me is honesty. If I'm marking a friend, I'm not going to tell her it's terrible.
O: Though the research on that isn't what you'd expect. When it's anonymous, people aren't harsher. They're about the same. What changes is that they write more. They explain themselves properly, because they can't just say it to the person afterwards.
F: Really? I'd have put money on them being cruel. OK, that's worth including.
O: What did you make of the chapter by Lindqvist? Everybody cites it.
F: I know they do, and I was looking forward to it. She writes beautifully. But she observed one class, for one term, and the teacher was a friend of hers. I don't think you can build a whole theory on that.
O: No. I'd wondered whether I'd missed something. So we mention it, but we don't lean on it.
F: Exactly. Now, what about grades? Should students give each other actual marks?
O: I used to think so, because otherwise nobody takes it seriously. But every study I've looked at says the same. As soon as there's a number, people look at that and ignore the comments.
F: That's true for teachers' marks as well.
O: It is. So comments only. I'm quite sure about that now.
F: Me too. And how old do they have to be? I was going to say it only works with teenagers.
O: So was I, until I watched that video from the primary school in Leeds. The children were six. They had three pictures to point at, and they were giving each other really sensible advice about their drawings.
F: So it isn't about age. It's whether somebody's shown them how to do it.
O: Right. They'd been trained for weeks before the video was made.
@27-30
F: Let's plan the essay. It's three thousand words, so we can't cover everything. Shall we divide it up?
O: Good idea. How about the introduction? I'd leave that till last.
F: Me too. You can't introduce something you haven't written. So, the section on theory. You're better at that than I am.
O: I don't mind doing it. But I'd rather do the case studies, to be honest. I've got the video, and I've already made notes on it.
F: That's fine. You do the case studies, and I'll have a go at the theory. It'll be good for me. What about the criticisms?
O: Hmm. We've each got a different view on that. Couldn't we both write a paragraph and then put them together?
F: Yes, that makes sense. We'll do that one jointly. And there's the bibliography. It's so boring.
O: There's software that does it for you, isn't there?
F: There is, but it makes mistakes, and Doctor Hale takes marks off for every comma. My sister's a librarian, and she offered to check it for us. I'll ask her.
O: Is that allowed?
F: I asked. It's fine, as long as she doesn't touch the essay itself.
O: Brilliant. Then there's just the conclusion. Do you want to do it?
F: I'm away from the twelfth. Could you? You always finish strongly.
O: Flattery! All right, I'll do it. And let's not leave it till the night before this time.`,
      groups: [
        { t: 'mc', kind: 'Multiple choice', n: [21, 26], qs: {
          21: ['What was Owen\'s first reaction to the essay topic?', ['He was pleased because he had experience of it.', 'He had a negative opinion of the practice.', 'He was worried that there was little research.']],
          22: ['What did the study from Hong Kong show?', ['Giving comments helps students more than receiving them.', 'Students prefer comments from their teachers.', 'Students often disagree about the quality of work.']],
          23: ['What happens when students mark work anonymously?', ['Their comments are more critical.', 'Their comments are less accurate.', 'Their comments are more detailed.']],
          24: ['What do the students think of Lindqvist\'s chapter?', ['It is difficult to read.', 'Its evidence is too limited.', 'It has been unfairly ignored.']],
          25: ['The students agree that peer assessment should not include', ['written comments.', 'marks.', 'work by friends.']],
          26: ['What does the video from Leeds suggest about peer assessment?', ['It works only with teenagers.', 'It is most suitable for art.', 'It depends on good preparation.']] } },
        { t: 'match', kind: 'Matching', n: [27, 30], title: 'Who will be responsible for each part of the essay?', instr: 'You may use any letter more than once.', reuse: true, opts: { A: 'Farah', B: 'Owen', C: 'both Farah and Owen', D: 'someone else' }, items: { 27: 'the theory section', 28: 'the criticisms section', 29: 'checking the bibliography', 30: 'the conclusion' } }
      ],
      key: {
        21: ['B', '"I groaned... I thought it was a way for the teacher to avoid doing it."'], 22: ['A', 'The students who improved were "the ones who\'d written them". "The benefit\'s in the giving."'],
        23: ['C', '"What changes is that they write more. They explain themselves properly." They are not harsher.'], 24: ['B', '"She observed one class, for one term, and the teacher was a friend of hers."'],
        25: ['B', '"So comments only." When there is a number, people ignore the comments.'], 26: ['C', 'Children of six could do it because "they\'d been trained for weeks". "It isn\'t about age."'],
        27: ['A', 'Farah suggests Owen, but he prefers the case studies. "I\'ll have a go at the theory."'], 28: ['C', '"We\'ll do that one jointly."'], 29: ['D', 'Farah\'s sister, a librarian, "offered to check it for us".'], 30: ['B', 'Farah will be away. Owen says, "All right, I\'ll do it."']
      }
    },
    {
      title: 'The history of colour', scene: 'a lecturer giving a talk about the history of pigments and dyes', first: '31-40', voices: { L: 'bm_george' },
      script: `L: Good afternoon. This is the third of our lectures on materials, and today's subject is colour. We take it for granted that we can have a shirt, or a wall, or a car, in any shade we like. For most of history that was simply impossible, and the colours people could have depended on where they lived and how rich they were.
L: Let me begin with purple. In the ancient Mediterranean, the finest purple came from a kind of sea snail. Each one produced a single drop, so it took about ten thousand of them to dye the edge of one garment. And the process was so unpleasant that the workshops had to be built outside the city walls. That was because of the smell, not, as you sometimes read, because of the danger of fire. In Rome there were laws about who was permitted to wear it, and at certain times it was reserved for the emperor alone.
L: Blue has a rather different history. The best blue paint in medieval Europe was made from a stone, lapis lazuli, which was mined in what is now Afghanistan. It travelled thousands of kilometres, and by the time it reached Italy it cost more than gold. For that reason, painters didn't choose where to put it. It was the person paying for the picture who decided, and it would be written into the contract. If you look at paintings of that period and see a figure dressed in deep blue, you're looking at a display of wealth as much as an act of faith.
L: Red was more widely available, but a good red that didn't fade was hard to find. When the Spanish arrived in Mexico in the sixteenth century, they saw cloth in the markets of a brilliance that nobody in Europe could match. The secret was an insect, cochineal, which lives on a type of cactus. The Spanish exported it in huge quantities, and it became their most valuable product from the Americas after silver. They kept the source to themselves for as long as they could. For about two centuries, people in the rest of Europe argued over what it was. Most of them believed it was a seed.
L: Now, all of these came from nature. Everything changed in eighteen fifty-six, and it changed by accident. A chemistry student called William Perkin, who was only eighteen, was at home during the holidays, trying to make a medicine. He was attempting to produce quinine, which was used to treat malaria. The experiment failed, and it left him with a black sludge in the bottom of the glass. When he tried to clean it out with alcohol, the liquid turned a brilliant purple. A less curious person would have poured it away. Perkin dipped a piece of silk in it, and he found that the colour didn't wash out.
L: He left college, against the advice of his professor, and he built a factory with his father's money. Within a few years, purple, which had been the colour of emperors, was being worn by shop assistants. And Perkin's raw material was coal tar, a waste product from the gas industry that nobody had known what to do with.
L: The consequences went far beyond fashion. German companies took up the new chemistry with enormous energy, and by the end of the century they dominated the trade. What they learned from making dyes, they applied to other things. Several of the great drug companies that exist today started out as makers of colour. There was a human cost as well. In India, large areas had been given over to growing indigo, a plant that produces a blue dye. When a synthetic version went on sale in eighteen ninety-seven, the market collapsed, and within twenty years the farmers had lost almost everything.
L: And the story isn't finished. The textile industry today is one of the world's biggest polluters of rivers, and much of that comes from dyeing, because a single T-shirt can take more than two thousand litres of water, from the cotton field to the finished item. So researchers are looking for alternatives. One group has turned to bacteria, which can be persuaded to grow pigment directly on the cloth. Another is copying the way a butterfly's wing works. There's no pigment in some of those blues at all. The colour's produced by the structure of the surface, which reflects only certain kinds of light. If that could be done with fabric, it would never fade.
L: So we may be going full circle, back to nature, but this time to borrow its methods and not its materials. For next week, please read chapter six, on glass.`,
      groups: [
        { t: 'gap', kind: 'Note completion', n: [31, 40], limit: 'ONE WORD ONLY', style: 'notes', title: 'The history of colour', html: `<h4>Natural colours</h4><ul><li>Purple: made from sea snails in workshops outside cities because of the [[31]]</li><li>Blue: made from a stone; its use in a painting was specified in the [[32]]</li><li>Red: made from an insect found on a [[33]]; other Europeans thought it was a [[34]]</li></ul>
<h4>The first synthetic dye (1856)</h4><ul><li>Perkin was trying to make a [[35]]</li><li>He tested the new colour on some [[36]]</li><li>The dye was made from waste produced by the [[37]] industry</li></ul>
<h4>Consequences</h4><ul><li>Some German dye makers later became producers of [[38]]</li><li>Indian farmers who grew indigo were ruined</li></ul>
<h4>The future</h4><ul><li>using [[39]] to grow colour on cloth</li><li>copying the [[40]] of a butterfly's wing, so that colour does not fade</li></ul>` }
      ],
      key: {
        31: ['smell', '"That was because of the smell, not... because of the danger of fire."'], 32: ['contract', '"It would be written into the contract."'], 33: ['cactus', 'Cochineal "lives on a type of cactus".'], 34: ['seed', '"Most of them believed it was a seed."'],
        35: ['medicine', 'He was at home "trying to make a medicine".'], 36: ['silk', '"Perkin dipped a piece of silk in it."'], 37: ['gas', 'Coal tar was "a waste product from the gas industry".'], 38: ['drugs|drug', '"Several of the great drug companies that exist today started out as makers of colour." The note needs the plural noun.'],
        39: ['bacteria', '"One group has turned to bacteria, which can be persuaded to grow pigment directly on the cloth."'], 40: ['structure|surface', '"The colour\'s produced by the structure of the surface."']
      }
    }
  ]
};

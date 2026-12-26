export default {
  id: 6, level: 3, title: 'Listening Paper 6', topics: 'A volunteering enquiry, a museum reopening, a field trip report, what rubbish tells us',
  parts: [
    {
      title: 'Volunteering at a wildlife hospital', scene: 'a man phoning a wildlife hospital about becoming a volunteer', first: '1-6', voices: { W: 'bf_isabella', M: 'bm_george' },
      script: `W: Hollow Wood Wildlife Hospital, Priya speaking.
M: Oh, hello. I heard you on the radio, asking for volunteers. I'd like to help, if I can.
W: That's wonderful. Let me take some details. What's your name?
M: Martin Keogh. That's K, E, O, G, H.
W: Thank you. And do you have any experience with animals?
M: I grew up on a farm, but that was a long time ago. I'm a retired electrician.
W: An electrician! We can certainly use one of those. Now, there are several jobs that need doing. A lot of people want to feed the baby hedgehogs, but I'm afraid we've got a waiting list for that. What we're really short of is drivers.
M: I'd be happy to do that. What would I be driving?
W: Your own car, usually. Somebody finds an injured bird, say, and can't bring it in, so you'd go and collect it. We pay thirty-five pence a mile. It was thirty, but we put it up when petrol got so expensive.
M: That's fair. And how often would you need me?
W: We ask for one shift a week. It's four hours. Mornings are covered, and most of the evenings. It's really the afternoons where we struggle.
M: That suits me. Any day except Wednesday. That's when I look after my grandson.
W: How about Tuesday, then? No, wait, somebody's just taken that one. Friday?
M: Friday's fine.
W: Lovely. You'd need to come to a training session first. The next one's on the sixteenth of May. There was one planned for the ninth, but the vet can't make it.
M: The sixteenth. I'll write that down. Is there anything I should bring?
W: Your driving licence. We have to take a copy of it. And we'll give you a pair of gloves, so don't buy any. You will need boots, though. The yard gets terribly muddy.
@7-10
M: Can I ask what happens at the training?
W: Of course. It starts at ten, and it's in the barn, not the main building. The first hour's about safety. People don't realise that even a small animal can hurt you. Everybody worries about foxes, but in fact it's the swans you've got to watch.
M: Really? I'd never have guessed.
W: They're incredibly strong. Then after the break you'll learn how to pick up a bird, using a towel. That's all you need. No nets, nothing complicated. You put it over the head, and the bird goes quiet, because it's dark.
M: And what do I carry it in?
W: A cardboard box. People turn up with cages, but an animal can damage itself against the bars. And please, don't give it anything to eat. That's the commonest mistake. People mean well, but bread and milk can kill a hedgehog.
M: I've done that myself, as a boy! Goodness.
W: Everybody has. One other thing. When you're driving, keep the radio off. Noise is what frightens them more than anything.
M: That makes sense. And is there a number to ring if I'm not sure about something?
W: Yes, there's always a nurse on duty. I'll send you the number in an email, with a map. Don't follow your sat nav, by the way. It takes you to a quarry.`,
      groups: [
        { t: 'gap', kind: 'Form completion', n: [1, 6], limit: 'ONE WORD AND/OR A NUMBER', style: 'form', title: 'Volunteer enquiry', html: `<table class="form"><tbody><tr><th>Name</th><td>Martin [[1]]</td></tr><tr><th>Former job</th><td>[[2]]</td></tr><tr><th>Role</th><td>driver, paid [[3]] pence per mile</td></tr><tr><th>Weekly shift</th><td>[[4]] afternoon</td></tr><tr><th>Training date</th><td>[[5]] May</td></tr><tr><th>Must provide</th><td>driving licence and own [[6]]</td></tr></tbody></table>` },
        { t: 'gap', kind: 'Note completion', n: [7, 10], limit: 'ONE WORD ONLY', style: 'notes', title: 'Training and advice', html: `<ul><li>Training is held in the [[7]]</li><li>The most dangerous animals to handle are [[8]]</li><li>Cover a bird's head with a [[9]] before lifting it</li><li>Never offer an animal food</li><li>Avoid [[10]] in the car, because it upsets the animals</li></ul>` }
      ],
      key: {
        1: ['Keogh', 'Spelled out: K, E, O, G, H.'], 2: ['electrician', '"I\'m a retired electrician." Farming was his childhood, not his job.'], 3: ['35|thirty-five|thirty five', '"We pay thirty-five pence a mile. It was thirty."'],
        4: ['Friday', 'Wednesday is ruled out by Martin and Tuesday has just been taken.'], 5: ['16|16th|sixteenth', '"The next one\'s on the sixteenth of May." The ninth was cancelled.'], 6: ['boots', '"You will need boots, though." Gloves are supplied.'],
        7: ['barn', '"It\'s in the barn, not the main building."'], 8: ['swans', '"Everybody worries about foxes, but in fact it\'s the swans you\'ve got to watch."'], 9: ['towel', '"You\'ll learn how to pick up a bird, using a towel."'], 10: ['noise', '"Noise is what frightens them more than anything."']
      }
    },
    {
      title: 'A museum reopens', scene: 'a museum director speaking to local guides before the museum reopens', first: '11-15', voices: { D: 'bf_emma' },
      script: `D: Good morning, everybody, and welcome back to the Harbour Museum. You'll be bringing your groups here from next week, so I wanted you to see it before the public does. We've been closed for almost two years, which is eight months longer than we'd planned. You may have read that we ran out of money. In fact the budget held up rather well. What happened was that, when the builders lifted the floor of the old warehouse, they found the remains of a medieval boat. Everything had to stop while the archaeologists dug it out.
D: That boat is now the centre of the whole museum, and I have to say it's changed the way we think about the place. We used to tell the story of the port through its rich merchants, because those were the people who left us their portraits. The boat belonged to somebody who caught herring. So we've tried to show ordinary working lives in every room.
D: You'll notice that there are far fewer objects on display. We had four thousand, and now we've got about six hundred. Some of our older members were upset about that. But we'd watched our visitors, and they were spending on average three seconds at each case. Now they stop, and they talk to one another. The other objects haven't been sold, by the way, whatever you may have heard. They're in a store on the edge of town, and anybody can ask to see them.
D: Now, some practical information for your groups. Entry is still free for people who live in the city. Visitors from elsewhere pay nine pounds, and that ticket's valid for a whole year. Groups of ten or more need to book, and I'd ask you to avoid Mondays, if you possibly can. We're open, but that's when the schools come, and it gets extremely loud.
D: And please tell people about the cafe. It's run by a charity that trains young people who've been out of work. The food's excellent, and the prices are what you'd expect, but what matters to us is that eleven of last year's trainees have now got permanent jobs.
@16-20
D: Let me explain where everything is, because the layout's completely different. We're standing in the entrance hall, and there are five areas that you'll want to know about.
D: The boat is in what we call the Long Gallery. It's kept rather cold and dark, to protect the wood, so warn your groups to keep their coats on. People do complain, but there's nothing we can do about it.
D: Next to that is the Map Room. This is the one place where I'd ask you not to take a large group. It holds twelve people at the most, and the floor's uneven. Send them in a few at a time.
D: Upstairs you'll find the Sail Loft. That's for families, really. Children can tie knots, and load a model ship, and try on the clothes. Everything in there is meant to be touched.
D: The Engine House is across the courtyard. It's worth going at the right moment, because the steam engine only runs for ten minutes, at eleven and at three. If you miss it, there's not a great deal to look at.
D: And finally there's the Signal Tower. It's a hundred and twelve steps, and there's no lift, but on a clear day you can see right across to the islands. If I had only half an hour here, that's where I'd spend it.
D: Now, shall we go and look at that boat?`,
      groups: [
        { t: 'mc', kind: 'Multiple choice', n: [11, 15], qs: {
          11: ['Why was the reopening of the museum delayed?', ['There was not enough money.', 'Something was discovered under the building.', 'The builders made a mistake.']],
          12: ['How has the museum\'s approach changed?', ['It pays more attention to ordinary people.', 'It concentrates on the medieval period.', 'It displays more portraits.']],
          13: ['Why are fewer objects on display?', ['Many of them have been sold.', 'The rooms are smaller than before.', 'Visitors were not looking at them properly.']],
          14: ['Why should guides avoid Mondays?', ['The museum is closed.', 'The museum is noisy.', 'Tickets cost more.']],
          15: ['What does the director value most about the cafe?', ['its food', 'its low prices', 'its effect on young people\'s careers']] } },
        { t: 'match', kind: 'Matching', n: [16, 20], q: 'What does the director say about each area of the museum? Choose the correct letter, A–G.', opts: { A: 'It is suitable for only a few people at a time.', B: 'It has recently been repaired.', C: 'Visitors should go there at a particular time.', D: 'It is the director\'s favourite place.', E: 'Visitors may find it uncomfortable.', F: 'Photography is not allowed.', G: 'Visitors can handle the things in it.' }, items: { 16: 'Long Gallery', 17: 'Map Room', 18: 'Sail Loft', 19: 'Engine House', 20: 'Signal Tower' } }
      ],
      key: {
        11: ['B', 'The builders "found the remains of a medieval boat. Everything had to stop". The budget "held up rather well".'], 12: ['A', '"We\'ve tried to show ordinary working lives in every room."'], 13: ['C', 'Visitors "were spending on average three seconds at each case". The objects "haven\'t been sold".'],
        14: ['B', '"That\'s when the schools come, and it gets extremely loud." The museum is open.'], 15: ['C', '"What matters to us is that eleven of last year\'s trainees have now got permanent jobs."'],
        16: ['E', '"It\'s kept rather cold and dark... People do complain."'], 17: ['A', '"It holds twelve people at the most."'], 18: ['G', '"Everything in there is meant to be touched."'], 19: ['C', '"The steam engine only runs for ten minutes, at eleven and at three."'], 20: ['D', '"If I had only half an hour here, that\'s where I\'d spend it."']
      }
    },
    {
      title: 'A field trip report', scene: 'two geography students, Ella and Marcus, discussing their field trip to a river', first: '21-25', voices: { E: 'bf_alice', M: 'bm_daniel' },
      script: `E: Marcus, have you got a minute? I think we ought to plan this report before we forget everything.
M: Good idea. I've been going through my notes from the river. To be honest, I'm a bit worried about the measurements.
E: Which ones? The depth?
M: No, those are fine. It's the speed of the water. We did it by timing an orange as it floated down, didn't we? And on the first day we only did it once at each site.
E: Whereas on the second day we did it five times and took an average. So we can't really compare them.
M: Exactly. I wondered about leaving out the first day altogether.
E: I'd rather keep it in, and say clearly what the problem was. Doctor Mensah always says she'd sooner read about an honest mistake than a perfect result.
M: True. All right, we'll do that. What did you make of the trip as a whole?
E: I loved it, in spite of the rain. What surprised me was how much the river had been altered. I'd imagined something wild, and it turns out that nearly all of it was straightened in the eighteen hundreds.
M: I knew about that from the reading. What I hadn't expected was the farmer. I thought he'd be against letting the river go back to its old course, because he'd lose a field.
E: But he was the one who suggested it! He said that field had flooded every winter since he was a boy, and he was tired of it.
M: We should definitely quote him. Did you record the interview?
E: I did, but the wind was so strong that you can hardly make out a word. Luckily I'd taken notes as well.
M: That was sensible. Now, what about the background section? I read that long article by Petrov. The one about rivers in Poland.
E: What did you think? I found it rather hard going.
M: So did I, but the argument's convincing. My only doubt is whether it applies here. Her rivers are ten times the size of ours.
E: That's a good point to make. Let's include it, but with that warning.
@26-30
M: So how shall we divide up the work? There are five sections.
E: Well, you're better at maps than I am. Would you do the description of the site?
M: Happy to. And I suppose you'd like to write up the interview, since they're your notes.
E: Yes, nobody else could read them! What about the methods?
M: I'd suggest we do that one together. We both need to agree on exactly what we did, especially with this problem about the speed.
E: Agreed. Then there's the analysis of the results. I know it's the biggest part, and I did say I'd do it. But I've got an exam on the Thursday.
M: Don't worry, I'll take that. I've already put the figures into a spreadsheet, so it won't take me long.
E: Are you sure? That's really kind. In that case, let me do the conclusion.
M: Hm. Don't you think that ought to come from both of us? I'd hate us to say one thing in the analysis and another at the end.
E: You're right. We'll sit down on the Friday, when my exam's over, and write it then.
M: Perfect. And let's not forget to thank the farmer. He did give us tea.
E: And cake!`,
      groups: [
        { t: 'mc', kind: 'Multiple choice', n: [21, 25], qs: {
          21: ['What was wrong with the measurements on the first day?', ['The depth was recorded incorrectly.', 'Each measurement was taken only once.', 'The wrong equipment was used.']],
          22: ['What do the students decide to do about this problem?', ['leave out the first day\'s results', 'return to the river', 'explain the problem in the report']],
          23: ['What surprised Ella about the river?', ['how far people had changed it', 'how often it flooded', 'how deep it was']],
          24: ['What was the farmer\'s attitude to restoring the river?', ['He was worried about losing land.', 'He was in favour of it.', 'He had no strong opinion.']],
          25: ['What is Marcus\'s opinion of Petrov\'s article?', ['Its argument is weak.', 'It is easy to follow.', 'It may not be relevant to a small river.']] } },
        { t: 'match', kind: 'Matching', n: [26, 30], reuse: true, q: 'Who will write each section of the report? Choose the correct letter, A, B or C. You may use any letter more than once.', opts: { A: 'Ella', B: 'Marcus', C: 'both Ella and Marcus' }, items: { 26: 'description of the site', 27: 'interview', 28: 'methods', 29: 'analysis of results', 30: 'conclusion' } }
      ],
      key: {
        21: ['B', '"On the first day we only did it once at each site."'], 22: ['C', 'Marcus suggests leaving the day out, but Ella wants to "keep it in, and say clearly what the problem was", and he agrees.'], 23: ['A', '"What surprised me was how much the river had been altered."'],
        24: ['B', '"He was the one who suggested it!"'], 25: ['C', '"My only doubt is whether it applies here. Her rivers are ten times the size of ours." He finds the argument convincing.'],
        26: ['B', 'Ella asks Marcus to do it: "Happy to."'], 27: ['A', 'They are her notes: "nobody else could read them!"'], 28: ['C', '"I\'d suggest we do that one together."'], 29: ['B', 'Ella has an exam, so Marcus says: "Don\'t worry, I\'ll take that."'], 30: ['C', 'Ella offers, but Marcus thinks it "ought to come from both of us", and she agrees.']
      }
    },
    {
      title: 'What rubbish tells us', scene: 'an archaeology lecturer giving a talk about the study of modern rubbish', first: '31-40', voices: { L: 'bm_george' },
      script: `L: Good afternoon. Archaeologists have always loved rubbish. Most of what we know about ordinary people in the past comes from the things they threw away. But in nineteen seventy-three, at the University of Arizona, a professor called William Rathje asked an unusual question. If we can learn so much about the Romans from their waste, what could we learn about ourselves from our own?
L: So he and his students began collecting bags of household rubbish in the city of Tucson. They put on gloves, tipped the bags onto a table, and sorted the contents into about a hundred and fifty categories. They wrote down the weight of everything, and what it had cost. They removed anything with a name on it, because the households had been promised that nobody would be identified. It was unpleasant work, but the results were extraordinary.
L: What made the project so valuable was that it could be compared with interviews. Researchers knocked on doors and asked people what they ate and drank. Then they looked in the bins. And the two didn't match. People said they drank far less alcohol than their empty bottles suggested, by something like forty to sixty percent. They claimed to eat plenty of fruit, and they were rather vague about sweets. I don't think they were lying, exactly. They were describing the person they'd like to be. Rubbish has no such ambitions.
L: One of the most surprising discoveries concerned shortages. In the spring of nineteen seventy-three there was very little beef in the shops, and prices went up sharply. You'd expect people to have been more careful with it. In fact they threw away three times as much as they did when it was plentiful. The explanation seems to be panic. They bought large amounts, or cuts that they didn't know how to cook, and it went bad. The same thing happened with sugar two years later.
L: From this Rathje proposed a general rule. The more varied your diet is, the more food you waste. If you eat the same few things every day, whatever's left over goes into the next meal. It's the special ingredient, bought for a single recipe, that ends up in the bin. For any of you who want to save money, that's probably the most practical thing I'll say all term.
L: In the late nineteen eighties the team moved on from bins to landfill sites. These are the huge holes where a city's waste is buried, and there were a lot of strong opinions about what was in them. When people were asked, they said that the main problem was nappies, or fast food packaging. So the team brought in a drill of the kind that's used for digging wells, and they pulled up samples from as deep as thirty metres. Nappies made up less than two percent. Fast food packaging was even less. The real giant was paper. It took up over forty percent of the space, and a great deal of it was newspapers.
L: And here's the finding that changed public policy. Everybody had assumed that natural materials would rot away once they were in the ground. They don't. A landfill is packed so tightly that there's hardly any air in it, and without air, almost nothing happens. The team found newspapers from the nineteen fifties that could still be read. They used the dates to work out the age of everything around them. They found a bowl of guacamole that was twenty-five years old and still green, and sausages that looked much as they had on the day that they were cooked.
L: The effect on recycling was considerable. If paper won't disappear by itself, there's a strong case for keeping it out of the ground, and many American cities began to collect it separately in the years that followed. It's not often that archaeologists can say that they've influenced a town council.
L: Now, there are objections to this kind of research. The obvious one is privacy. In the United States the courts have decided that once you've put your rubbish out on the street, it no longer belongs to you. But what's legal isn't always what's right, and I'd want any student of mine to think hard about consent. There's also the problem of what doesn't reach the bin. Food that's fed to the dog, or put down the sink, leaves no trace, so the figures for waste are certainly too low.
L: Still, I find the approach very attractive, and it's spreading. Doctors now analyse waste water to follow the progress of a disease through a city, sometimes a week before the first patients turn up at a hospital. It's the same principle. Don't ask people what they do. Look at what they leave behind.`,
      groups: [
        { t: 'gap', kind: 'Note completion', n: [31, 40], limit: 'ONE WORD ONLY', style: 'notes', title: 'What rubbish tells us', html: `<h4>The Tucson project</h4><ul><li>Students sorted household rubbish and recorded its [[31]] and price</li><li>In interviews, people gave false information, especially about [[32]]</li><li>When there was not much [[33]] in the shops, people wasted more of it</li><li>The likely reason for this was [[34]]</li><li>People waste less food if their diet is not [[35]]</li></ul>
<h4>Landfill sites</h4><ul><li>Samples were obtained by using a [[36]]</li><li>The largest share of the space was occupied by [[37]]</li><li>Materials did not rot because of a lack of [[38]]</li></ul>
<h4>Criticism and later uses</h4><ul><li>Some people object to the research on grounds of [[39]]</li><li>The same principle is used to track disease by testing waste [[40]]</li></ul>` }
      ],
      key: {
        31: ['weight', '"They wrote down the weight of everything, and what it had cost."'], 32: ['alcohol', '"People said they drank far less alcohol than their empty bottles suggested."'], 33: ['beef', '"There was very little beef in the shops... they threw away three times as much."'], 34: ['panic', '"The explanation seems to be panic."'],
        35: ['varied', '"The more varied your diet is, the more food you waste."'], 36: ['drill', '"The team brought in a drill of the kind that\'s used for digging wells."'], 37: ['paper', '"The real giant was paper. It took up over forty percent of the space."'], 38: ['air', '"There\'s hardly any air in it, and without air, almost nothing happens."'],
        39: ['privacy', '"The obvious one is privacy."'], 40: ['water', '"Doctors now analyse waste water to follow the progress of a disease."']
      }
    }
  ]
};

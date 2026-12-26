export default {
  id: 1,
  title: 'Reading Paper 1',
  topics: 'The pencil, teenage sleep, the value of boredom',
  parts: [
    {
      title: 'The Quiet Success of the Pencil',
      paras: [
        'Few objects are as familiar, or as easily overlooked, as the pencil. It requires no power, works upside down and under water, and can be erased. Yet the pencil is a comparatively recent invention, and the material at its heart was for centuries misunderstood. We still talk about pencil "lead", although pencils have never contained any. The error goes back to the sixteenth century, when a deposit of a dark, greasy mineral was found at Borrowdale, in the north-west of England. It was taken to be a form of lead, and was named accordingly.',
        'According to local tradition, the deposit came to light when a storm blew down a large tree and shepherds noticed black matter clinging to its roots. True or not, the story reflects the mineral\'s first use, since farmers in the area rubbed it on their sheep to show who owned them. It soon became clear that it could also mark paper. Because it was soft and brittle, it had to be held in something, and early users wrapped sticks of it in string or sheepskin. The idea of enclosing it in wood is usually credited to craftsmen in Italy, who hollowed out sticks of juniper. Later makers found it easier to cut a groove in one strip of wood, lay the mineral inside and glue a second strip on top, a method that has hardly changed since.',
        'The Borrowdale mineral was exceptionally pure, and nothing comparable was known anywhere else. It also turned out to have a military value, because it could be used to line the moulds in which cannonballs were cast. The authorities therefore guarded it closely. The mine was opened for only a few weeks at a time, and once enough had been extracted, it was deliberately flooded to keep thieves out. Workers were searched when they left, and an Act of Parliament in 1752 made stealing the mineral a serious crime. None of this put an end to smuggling, which supported a lively trade in the inns of nearby Keswick.',
        'It was not until 1779 that a Swedish chemist, Carl Wilhelm Scheele, showed that the substance was a form of carbon and had no connection with lead. Ten years later the German geologist Abraham Werner gave it the name "graphite", from the Greek word meaning "to write". By then the English mine was yielding less and less, and manufacturers elsewhere, who had access only to poor-quality graphite, were trying to make better use of it. In Germany, powdered graphite was mixed with sulphur, but the resulting pencils were scratchy and broke easily.',
        'The decisive advance was the product of war. In the 1790s, France was cut off from supplies of both English graphite and German pencils, and the government turned to Nicolas-Jacques Conté, an officer and inventor whose earlier interests had included balloons. Conté is said to have solved the problem in a matter of days. He ground impure graphite to a powder, combined it with clay and water, pressed the paste into thin rods and baked them in a kiln. The process, patented in 1795, freed manufacturers from their dependence on pure graphite. It had a further advantage that Conté may not have expected. By altering the proportion of clay, he could control how hard the pencil was: the more clay, the harder the rod and the paler the line. Every modern pencil, from the softest used by artists to the hardest used by engineers, depends on this principle.',
        'During the nineteenth century, production moved from workshops to factories. In the United States, one of the best domestic pencils was made by the family of the writer Henry David Thoreau, who worked in the business himself and improved its methods after studying European ones. Machines were developed that could cut and shape the wood, and red cedar became the preferred material because it sharpened cleanly without splintering. So much of it was used that by the early twentieth century supplies were running short, and companies were buying up old cedar fences and barns. They eventually turned to incense cedar from California, which was paler and had to be dyed to satisfy customers who expected a pencil to look red inside.',
        'Two features now thought of as typical arrived surprisingly late. In 1858 Hymen Lipman of Philadelphia was granted a patent for a pencil with a rubber attached to one end. He sold the rights for a large sum, but the buyer was to be disappointed. In 1875 the US Supreme Court ruled that joining two existing things together did not amount to an invention, and the patent was declared invalid. The fashion for yellow paint dates from around 1890, when a company in Austria-Hungary launched a luxury pencil named after a famous diamond, the Koh-i-Noor. Most pencils of the time were either unpainted or finished in dark colours, which could hide faults in the wood. The Koh-i-Noor was given many coats of yellow, and it was so successful that competitors adopted the colour in order to suggest that their own products were just as good.',
        'The pencil has been declared obsolete many times, first with the arrival of the typewriter, then the ballpoint pen, and most recently the tablet computer. Global production nevertheless still runs into the billions every year. Part of the explanation is demand from schools in countries where education is expanding. But it may also be that the pencil offers something its rivals do not. It allows us to be uncertain. What is written in pencil is provisional, and can be changed without leaving a trace.'
      ],
      groups: [
        { t: 'tf', kind: 'True / False / Not Given', n: [1, 7], items: {
          1: 'The word "lead" was applied to pencils because of a mistake about a mineral.',
          2: 'The Borrowdale mineral was used by farmers before it was used for writing.',
          3: 'The first wooden pencils were made in England.',
          4: 'The Borrowdale mine was in operation throughout the year.',
          5: 'Many people were sent to prison for stealing graphite from Borrowdale.',
          6: 'Conté had been trained as a chemist.',
          7: 'A pencil containing a high proportion of clay produces a lighter line.' } },
        { t: 'gap', kind: 'Note completion', n: [8, 13], limit: 'ONE WORD ONLY', style: 'notes', title: 'The pencil in the nineteenth century and after',
          html: `<h4>Materials</h4><ul><li>Red cedar was popular because it could be sharpened without [[8]]</li><li>When cedar became scarce, manufacturers bought old barns and [[9]]</li><li>Wood from California had to be [[10]] so that it looked like red cedar</li></ul>
<h4>Attached rubber</h4><ul><li>Lipman's [[11]] was cancelled in 1875 because the product was not considered a true invention</li></ul>
<h4>Colour</h4><ul><li>Dark paint was useful for concealing [[12]] in the wood</li><li>The Koh-i-Noor, called after a [[13]], made yellow fashionable</li></ul>` }
      ],
      key: {
        1: ['TRUE', 'Paragraph 1: the mineral "was taken to be a form of lead, and was named accordingly". "Taken to be" signals the mistake.'],
        2: ['TRUE', 'Paragraph 2: marking sheep was "the mineral\'s first use". "It soon became clear that it could also mark paper."'],
        3: ['FALSE', 'Paragraph 2: enclosing it in wood "is usually credited to craftsmen in Italy".'],
        4: ['FALSE', 'Paragraph 3: the mine "was opened for only a few weeks at a time" and then flooded.'],
        5: ['NOT GIVEN', 'Paragraph 3 says stealing became a serious crime and that smuggling continued. It says nothing about how many people were imprisoned.'],
        6: ['NOT GIVEN', 'Paragraph 5 calls him "an officer and inventor" with an interest in balloons. His training is not mentioned, so we cannot say true or false.'],
        7: ['TRUE', 'Paragraph 5: "the more clay, the harder the rod and the paler the line".'],
        8: ['splintering', 'Paragraph 6: "it sharpened cleanly without splintering".'],
        9: ['fences', 'Paragraph 6: "buying up old cedar fences and barns".'],
        10: ['dyed', 'Paragraph 6: it "had to be dyed to satisfy customers who expected a pencil to look red inside".'],
        11: ['patent', 'Paragraph 7: "the patent was declared invalid".'],
        12: ['faults', 'Paragraph 7: dark colours "could hide faults in the wood".'],
        13: ['diamond', 'Paragraph 7: "named after a famous diamond".']
      }
    },
    {
      title: 'Should Schools Let Teenagers Sleep?',
      lettered: true,
      paras: [
        'At eight in the morning in most of the world\'s secondary schools, teachers face rows of students who are present in body only. The usual response is to blame the students. They stay up too late, the argument runs, staring at their phones, and would be perfectly alert if they went to bed at a sensible hour. It is an appealing explanation, because it suggests that the remedy lies in self-discipline. It is also, for the most part, wrong.',
        'Human sleep is governed by an internal clock that responds to light and controls the release of melatonin, a hormone that prepares the body for rest. In children and adults, melatonin begins to rise in the early evening. During puberty, however, the clock shifts. The hormone appears up to two hours later, and persists further into the morning. The pattern has been recorded in cultures with no electric light and even in other young mammals, which makes it hard to dismiss as a product of modern habits. A fifteen-year-old who is asked to sleep at ten is in roughly the position of an adult who is sent to bed at eight.',
        'If the clock moves but the school timetable does not, something has to give. Adolescents need between eight and ten hours of sleep, and surveys in many countries show that most get fewer than seven on school nights. They try to recover at weekends, sleeping until noon, but this makes matters worse. By shifting their hours back and forth, they subject themselves to the equivalent of a long-distance flight every Friday and another every Sunday. Ingrid Solheim, a sleep researcher, has called it "jet lag without the holiday", and she argues that irregular sleep may be as damaging as short sleep.',
        'The consequences reach well beyond yawning in class. Sleep is when the brain sorts and stores what has been learned, and those who are deprived of it retain less, however hard they study. Mood suffers too. In a study of nine thousand adolescents, Daniel Achterberg found that each hour of lost sleep was associated with a marked rise in feelings of hopelessness, even when family income and existing health problems were taken into account. Tired teenagers are also more likely to be injured playing sport, and, where they are old enough to drive, to be involved in road accidents.',
        'Faced with such evidence, some education authorities have tried the obvious experiment. When schools in one American city moved the start of the day from 7.50 to 8.45, sceptics predicted that students would simply go to bed later. Researchers who fitted students with wrist monitors found otherwise. Bedtimes hardly changed, and the students slept an average of thirty-four minutes longer. Grades rose slightly. What impressed Maribel Quintero, who led the project, was attendance: the improvement was greatest in the poorest neighbourhoods, where lateness and absence had been most common. A change that cost little, she noted, had narrowed a gap that expensive programmes had failed to touch.',
        'Why, then, has the idea not spread more widely? The obstacles are practical rather than scientific. In many districts the same buses serve primary and secondary schools, so that if one starts later, the other must start earlier. Parents who leave for work at seven are reluctant to have their children at home unsupervised. Coaches worry about losing daylight for training, and older students about losing hours in their part-time jobs. Teachers themselves are divided, since a later start means a later finish. None of these objections is trivial, and districts that have ignored them have often been forced to reverse their decisions.',
        'A later bell is, in any case, not a complete answer. Peter Lindgren, who advises schools on timetabling, points out that a delay of half an hour cannot make up for a deficit of two. He suggests that schools which are unable to alter their hours can still do a good deal: they can avoid placing examinations and demanding subjects in the first lesson, set less homework, and teach pupils how sleep works. Morning light also helps, as it moves the internal clock forward, and something as simple as holding the first class outdoors may be of benefit. What schools should not do, he says, is to treat exhaustion as a failure of character. The students in the back row are not lazy. By their own clocks, it is still the middle of the night.'
      ],
      groups: [
        { t: 'match', kind: 'Matching headings', n: [14, 19], title: 'Choose the correct heading for each paragraph.', instr: 'Reading Passage 2 has seven paragraphs, A–G. Choose the correct heading for paragraphs B–G. There are two extra headings.', headings: true, opts: { i: 'Effects on learning, health and safety', ii: 'Why change is difficult to introduce', iii: 'A biological change, not a bad habit', iv: 'The influence of technology on bedtimes', v: 'What schools can do besides starting later', vi: 'Encouraging results from a trial', vii: 'Why catching up at weekends does not work', viii: 'Differences between boys and girls' }, items: { 14: 'Paragraph B', 15: 'Paragraph C', 16: 'Paragraph D', 17: 'Paragraph E', 18: 'Paragraph F', 19: 'Paragraph G' } },
        { t: 'match', kind: 'Matching features', n: [20, 23], title: 'Match each statement with the correct researcher.', instr: 'You may use any letter more than once.', reuse: true, opts: { A: 'Ingrid Solheim', B: 'Daniel Achterberg', C: 'Maribel Quintero', D: 'Peter Lindgren' }, items: { 20: 'A small change in the timetable is not enough to solve the whole problem.', 21: 'Disadvantaged students gained most from a new timetable.', 22: 'Sleeping at inconsistent times may be as harmful as not sleeping enough.', 23: 'There is a link between lack of sleep and emotional problems.' } },
        { t: 'gap', kind: 'Summary completion', n: [24, 26], limit: 'ONE WORD ONLY', style: 'summary', title: 'Objections to a later start',
          html: `<p>Several groups have reasons to oppose a change in school hours. Transport is one difficulty, because primary and secondary schools often share the same [[24]]. Some parents do not want their children to be [[25]] at home in the morning. People who run sports activities are concerned that there will be less [[26]] for practice, and some students fear that they will be able to work fewer hours.</p>` }
      ],
      key: {
        14: ['iii', 'Paragraph B explains the shift in the internal clock during puberty and says it is "hard to dismiss as a product of modern habits".'],
        15: ['vii', 'Paragraph C: trying to recover at weekends "makes matters worse".'],
        16: ['i', 'Paragraph D covers memory, mood, sports injuries and road accidents.'],
        17: ['vi', 'Paragraph E reports the American experiment: more sleep, better grades and better attendance.'],
        18: ['ii', 'Paragraph F: "Why, then, has the idea not spread more widely? The obstacles are practical."'],
        19: ['v', 'Paragraph G: schools that cannot alter their hours "can still do a good deal".'],
        20: ['D', 'Paragraph G: "a delay of half an hour cannot make up for a deficit of two".'],
        21: ['C', 'Paragraph E: "the improvement was greatest in the poorest neighbourhoods".'],
        22: ['A', 'Paragraph C: "irregular sleep may be as damaging as short sleep".'],
        23: ['B', 'Paragraph D: lost sleep was associated with "feelings of hopelessness".'],
        24: ['buses', 'Paragraph F: "the same buses serve primary and secondary schools".'],
        25: ['unsupervised', 'Paragraph F: "reluctant to have their children at home unsupervised".'],
        26: ['daylight', 'Paragraph F: "Coaches worry about losing daylight for training."']
      }
    },
    {
      title: 'In Defence of Boredom',
      paras: [
        'Boredom has few friends. Parents apologise for it, teachers fear it, and an entire industry exists to abolish it. In the time it takes a lift to climb three floors, most of us will have reached for a phone. It is therefore something of a surprise to find that, over the past two decades, a number of psychologists have begun to speak up for it. Their case deserves a hearing, although it has been overstated by some of those who have taken it up.',
        'The first difficulty is to say what boredom is. It is often confused with idleness or apathy, but the two are quite different. The apathetic person does not want to do anything. The bored person very much wants to do something, and cannot find anything that satisfies. The novelist Tolstoy caught this exactly when he described boredom as "the desire for desires". It is an active, uncomfortable state, and its discomfort is the point. Just as hunger tells us that we need food, boredom tells us that what we are doing is not worth our attention, and drives us to look elsewhere. An animal incapable of boredom would go on for ever performing the same useless action.',
        'It is this restlessness that has attracted researchers interested in creativity. In one widely reported experiment, volunteers were asked to copy numbers out of a telephone directory for fifteen minutes. They were then given a pair of plastic cups and told to think of as many uses for them as they could. They came up with more ideas than a second group who had gone straight to the cups. A third group, who had merely read the numbers aloud, a task duller still, did better than either. The explanation usually offered is that a mind deprived of stimulation supplies its own. It wanders, and in wandering it makes connections that a busy mind would miss.',
        'Such findings have been seized on with enthusiasm. Newspaper columnists advise us to schedule boredom into our week, and at least one company sells a course in it. Here I think a little caution is called for. The number of uses a person can invent for a plastic cup is a curious measure of creativity, and tells us nothing about whether the ideas were any good. Attempts to repeat the experiment have had mixed results. Nor should we forget how large a body of research points in the opposite direction. People who are frequently bored are more likely to gamble, to overeat and to drive dangerously. In one memorable study, participants left alone in a room with nothing but a button that gave them an electric shock chose, in surprising numbers, to press it.',
        'The way out of this apparent contradiction is to distinguish between being bored and being easily bored. The first is a passing condition that everyone experiences. The second is a trait, a lasting tendency to find the world flat, and it is this that is linked to so many troubles. The value of the passing kind depends entirely on what happens next. If the discomfort leads us to take up a book, to start a conversation or simply to think, it has done its work. If it leads us to the nearest available distraction, it has been silenced rather than answered.',
        'That is why the telephone in the lift matters more than it seems to. I do not share the view that screens are destroying our minds; similar fears were once expressed about novels. But there is a difference between a distraction that has to be sought and one that is always in the hand. When the signal is switched off the moment it sounds, we never discover what it was trying to tell us. The most worrying result to emerge from recent surveys is not that young people are more bored than their grandparents were, though they say that they are. It is that they have become less able to tolerate it. A capacity that is never exercised grows weak.',
        'What follows for those who bring up and teach the young? Not, I would suggest, that lessons should be dull. There is nothing noble about a tedious worksheet, and the teacher who defends one on the grounds that it encourages daydreaming is making excuses. Classroom boredom generally means that the work is too easy, or too hard, or that nobody has explained why it matters, and all three can be put right. The case is different outside the classroom. Many children now move from school to organised sport to music lesson to screen without an empty half-hour between them, and their parents, with the best of intentions, regard any gap as a failure. I would urge them to leave the gaps alone. The child who complains that there is nothing to do is not asking to be rescued. She is standing at the beginning of something, and the kindest response may be to agree with her, and to go on reading the newspaper.'
      ],
      groups: [
        { t: 'yn', kind: 'Yes / No / Not Given', n: [27, 32], items: {
          27: 'Some supporters of boredom have exaggerated its benefits.',
          28: 'Boredom and apathy are essentially the same condition.',
          29: 'Companies should not be allowed to charge for courses in boredom.',
          30: 'The plastic cup experiment is a reliable test of the quality of people\'s ideas.',
          31: 'Fears about the effect of screens on the mind are justified.',
          32: 'Dull school work can be defended because it allows children to daydream.' } },
        { t: 'mc', kind: 'Multiple choice', n: [33, 36], qs: {
          33: ['The writer compares boredom to hunger in order to show that boredom', ['is a basic human weakness.', 'has a useful purpose.', 'can be satisfied easily.', 'affects people\'s physical health.']],
          34: ['What was notable about the results of the telephone directory experiment?', ['The most tedious task produced the most ideas.', 'Copying numbers was more boring than reading them.', 'The volunteers found it difficult to concentrate on the cups.', 'The group that began immediately had the best ideas.']],
          35: ['Why does the writer mention the study involving electric shocks?', ['to question whether the participants were honest', 'to prove that boredom leads to creativity', 'to suggest how far people will go to escape boredom', 'to criticise the way the study was carried out']],
          36: ['What does the writer find most worrying about recent surveys?', ['Young people are bored more often than in the past.', 'Young people cannot put up with boredom.', 'Young people prefer screens to novels.', 'Young people do not admit to being bored.']] } },
        { t: 'match', kind: 'Matching sentence endings', n: [37, 40], title: 'Complete each sentence with the correct ending.', instr: 'There are two extra endings.', opts: { A: 'may be a sign that a task is at the wrong level.', B: 'is beneficial only if it leads to worthwhile activity.', C: 'is a problem that parents should solve quickly.', D: 'is associated with a range of harmful behaviour.', E: 'was more common in previous generations.', F: 'should be left as it is.' }, items: { 37: 'A permanent tendency to become bored', 38: 'A brief period of boredom', 39: 'Boredom during lessons', 40: 'Unplanned time in a child\'s day' } }
      ],
      key: {
        27: ['YES', 'Paragraph 1: the case "has been overstated by some of those who have taken it up".'],
        28: ['NO', 'Paragraph 2: "the two are quite different".'],
        29: ['NOT GIVEN', 'Paragraph 4 mentions a company that sells a course, but the writer gives no view on whether this should be allowed.'],
        30: ['NO', 'Paragraph 4: it "tells us nothing about whether the ideas were any good".'],
        31: ['NO', 'Paragraph 6: "I do not share the view that screens are destroying our minds."'],
        32: ['NO', 'Paragraph 7: a teacher who defends a tedious worksheet in this way "is making excuses".'],
        33: ['B', 'Paragraph 2: hunger tells us we need food and boredom tells us to look elsewhere. "Its discomfort is the point."'],
        34: ['A', 'Paragraph 3: reading aloud was "duller still" and that group "did better than either".'],
        35: ['C', 'Paragraph 4: with nothing to do, people chose to give themselves a shock. It is one of the examples of boredom\'s bad effects.'],
        36: ['B', 'Paragraph 6: the most worrying result is "not that young people are more bored" but that "they have become less able to tolerate it".'],
        37: ['D', 'Paragraph 5: the lasting trait "is linked to so many troubles", which paragraph 4 lists: gambling, overeating, dangerous driving.'],
        38: ['B', 'Paragraph 5: its value "depends entirely on what happens next".'],
        39: ['A', 'Paragraph 7: it "generally means that the work is too easy, or too hard".'],
        40: ['F', 'Paragraph 7: "I would urge them to leave the gaps alone."']
      }
    }
  ]
};

// visual: rendered by components/Visuals.jsx
export default [
  {
    id: 1, title: 'Writing Paper 1', t1type: 'Line graph', t2type: 'Opinion (to what extent do you agree?)',
    task1: {
      prompt: 'The line graph below shows the percentage of adults in one country who used four different sources of news every day between 2000 and 2020.',
      visual: { kind: 'line', title: 'Adults using each news source daily, 2000–2020', unit: '%', x: [2000, 2005, 2010, 2015, 2020], max: 80, series: [['Television', [74, 72, 66, 55, 44]], ['Printed newspapers', [52, 45, 33, 19, 9]], ['Radio', [38, 37, 35, 33, 31]], ['Online', [4, 14, 34, 53, 68]]] },
      model: `The line graph illustrates how the proportion of adults who got their daily news from four sources changed in one country between 2000 and 2020.

Overall, online news rose dramatically over the period to become the most widely used source, while all three traditional media declined. The fall was steepest for printed newspapers and barely noticeable for radio.

In 2000, television was dominant, with almost three-quarters of adults watching the news every day. Newspapers came second at just over half, followed by radio at 38%. Going online for news was extremely rare, at a mere 4%.

Over the following two decades, these positions were largely reversed. The figure for online news climbed steadily, drawing level with newspapers and radio at around a third in 2010 and overtaking television shortly after 2015. By 2020 it stood at 68%. Television viewing, by contrast, held up well until 2005 but then dropped to 44%. The decline of newspapers was even more striking: their readership shrank from 52% to only 9%, leaving them the least popular source. Radio was the most stable of the four, slipping by just seven percentage points over the entire twenty years.`,
      notes: ['The overview (paragraph 2) gives the big picture with no numbers: the winner, the losers and the contrast between them.', 'Data is grouped by time and by contrast, not described line by line.', 'Figures are chosen, not listed. It gives start and end points and the moment when lines cross.', 'Precise language of change: "held up well", "drawing level with", "slipping by just seven percentage points".']
    },
    task2: {
      prompt: 'Some people believe that schools should stop giving homework to children under the age of twelve.',
      question: 'To what extent do you agree or disagree?',
      model: `Homework has been part of school life for so long that its value is rarely questioned, yet a growing number of parents and teachers would like to see it abolished for younger children. I largely agree with them, although I would make an exception for reading.

The main reason for my view is that homework at this age achieves very little. Children of eight or nine have already spent six hours concentrating at school, and by the evening they are too tired to learn effectively. Many of the tasks they are set, such as completing worksheets, simply repeat what was covered in class. A child who has understood the lesson gains nothing from them, while one who has not is likely to practise the same mistakes alone. In either case, the time would have been better spent on something else.

A further objection is that homework widens the gap between families. Some children have a quiet room and an educated parent with time to help, whereas others share a crowded flat with adults who are working late or are not fluent in the language of the school. When the finished work is marked, teachers are often measuring the home rather than the child. Abolishing homework would not remove such inequality, but it would at least prevent schools from adding to it.

Those who defend homework argue that it teaches self-discipline. This may well be true of teenagers, who need to prepare for independent study. With younger pupils, however, it is usually the parents who remember the task, supervise it and suffer the arguments. The one activity I would keep is daily reading for pleasure, because its benefits are well established and it can be enjoyed at any level and in any language.

In conclusion, I believe that formal homework should be dropped before the age of twelve, since it is ineffective and unfair. Fifteen minutes with a good book would do far more for a child than any worksheet.`,
      notes: ['The position is clear in the introduction and never changes. "Largely agree" with one stated exception is a precise answer to "to what extent".', 'Each body paragraph has one main idea, then explains why and gives a specific consequence.', 'The opposing view is answered, not just mentioned.', 'Natural, less common wording: "widens the gap", "measuring the home rather than the child", "well established".']
    }
  },
  {
    id: 2, title: 'Writing Paper 2', t1type: 'Process diagram', t2type: 'Discuss both views',
    task1: {
      prompt: 'The diagram below shows how used glass bottles are recycled to make new ones.',
      visual: { kind: 'process', title: 'How glass bottles are recycled', steps: [['Collection', 'bottles left at collection points'], ['Transport', 'taken by lorry to plant'], ['Sorting', 'by colour: clear, green, brown'], ['Cleaning', 'labels and metal removed'], ['Crushing', 'broken into small pieces'], ['Melting', 'furnace at 1,500°C with sand added'], ['Moulding', 'shaped into new bottles'], ['Delivery', 'filled and sold in shops']], loop: 'bottles used by customers' },
      model: `The diagram illustrates the stages by which used glass bottles are turned into new ones.

Overall, this is a continuous cycle consisting of eight main stages. It begins when empty bottles are collected and ends when new ones are sold in shops, after which the whole process can start again.

In the first phase, bottles that have been left at collection points are loaded onto lorries and transported to a recycling plant. On arrival they are sorted into three groups according to their colour: clear, green and brown. They are then cleaned, during which any labels and pieces of metal are removed, so that only pure glass remains.

The second phase involves turning this material into something new. Once clean, the glass is crushed into small pieces, which are mixed with sand and melted in a furnace at a temperature of 1,500°C. The molten glass is subsequently poured into moulds, where it takes the shape of new bottles. Finally, these are filled and delivered to shops. When customers have finished with them, the bottles can be returned to a collection point, and the cycle is repeated.`,
      notes: ['For a process, the overview says how many stages there are, where it starts and ends, and whether it is a cycle.', 'The passive is used because the actions matter, not the people: "are sorted", "is crushed".', 'Sequencing is varied: "On arrival", "Once clean", "subsequently", "Finally", instead of "then... then... then".', 'Every stage is included and nothing is invented.']
    },
    task2: {
      prompt: 'Some people think that the best way to become a good teacher is to study education at university. Others believe that teaching can only be learned in the classroom.',
      question: 'Discuss both these views and give your own opinion.',
      model: `How best to prepare new teachers is a question on which there is little agreement. Some place their faith in university study, while others insist that the job can be learned only by doing it. In my opinion, the two are of little value apart, and good training must combine them from the beginning.

Those who favour a university education point out that teaching rests on a body of knowledge. Anyone can stand in front of a class and talk, but it takes study to understand how memory works, why some children struggle to read, or what research has shown about feedback. Without this foundation, new teachers tend to copy the way in which they themselves were taught, along with all its faults. University also gives them time to reflect, which is a luxury that few will enjoy once they have a class of their own.

On the other hand, there is much that no lecture can convey. Knowing in theory how to handle a disruptive pupil is quite different from doing so on a wet Friday afternoon with twenty-five others watching. Skills of this kind depend on timing, tone of voice and confidence, all of which are developed through practice, preferably alongside an experienced colleague. It is hardly surprising that many graduates describe their first term in a school as the point at which their training really began.

My own view is that this is a false choice. We would not trust a surgeon who had only read about operations, nor one who had never opened a textbook. The most effective courses send students into schools within weeks and then bring them back to discuss what they have seen. In this way, theory explains experience, and experience tests theory.

In conclusion, although both university study and classroom practice have their merits, neither is sufficient on its own. It is the movement between them that produces a good teacher.`,
      notes: ['Both views get a full paragraph of roughly equal length, and the writer\'s own view gets another.', 'The opinion is stated in the introduction and returned to at the end, so the examiner never has to look for it.', 'Views are attributed: "Those who favour...", "point out that...". This keeps other people\'s opinions apart from the writer\'s.', 'The surgeon comparison supports the argument in one sentence. An example does not have to be long.']
    }
  },
  {
    id: 3, title: 'Writing Paper 3', t1type: 'Maps', t2type: 'Problem and solution',
    task1: {
      prompt: 'The maps below show the changes that took place in the village of Ashcombe between 1990 and the present day.',
      visual: { kind: 'maps', title: 'Ashcombe, 1990 and today' },
      model: `The two maps compare the layout of the village of Ashcombe in 1990 with its layout today.

Overall, the village has become considerably more built-up and better connected. Agricultural land has given way to housing and leisure facilities, although the river and the school have remained where they were.

The most obvious change is to the west of the main road, where the farmland has disappeared. A housing estate now occupies the northern half of this area, and a sports centre with a car park has been built to the south. In 1990 there was only a scattering of houses, and these were all situated on the eastern side.

There have also been significant changes to transport. The river, which runs across the south of the village, could formerly be crossed only by a footbridge. This has been replaced by a road bridge, so that the main road, which used to stop at the northern bank, now continues to the south. In addition, a railway station has been constructed in the north-east corner, on what was previously woodland.

Finally, the shop next to the school has been converted into a café, while the school itself has been extended.`,
      notes: ['Changes are grouped by area and theme (west side, transport, services), so the reader can picture them.', 'Location language is exact: "to the west of the main road", "in the north-east corner", "on the eastern side".', 'Tenses do the comparing: present perfect passive for change ("has been replaced"), past for 1990 ("could be crossed only by").', 'The overview also says what stayed the same, which is a key feature on a map.']
    },
    task2: {
      prompt: 'In many cities, traffic congestion is becoming worse every year, even though governments continue to build new roads.',
      question: 'What are the causes of this problem, and what measures could be taken to solve it?',
      model: `Governments all over the world have spent vast sums on roads, only to find that they fill up as quickly as they are opened. This essay will argue that congestion persists because cities have been designed around the car, and that it can be reduced only by making other forms of transport more attractive.

There are two main causes. The first is that new roads encourage new journeys. When a motorway is widened, driving becomes faster for a time, so people who had previously taken the train, or stayed at home, decide to drive instead. Within a few years the road is as crowded as before. The second cause lies in the way in which cities have grown. In many of them, housing has spread to distant suburbs, while jobs have remained in the centre. As these areas often have only an infrequent bus service, a car is less a luxury than a necessity.

The most effective remedy is to give people a realistic alternative. Frequent, reliable public transport, running in its own lanes so that it is not held up by cars, allows a street to carry many times more passengers. This could be paid for in part by charging motorists to enter the city centre at busy times. London and Stockholm have both introduced such charges, and in each case traffic fell.

In the longer term, planning laws should be changed so that fewer journeys are needed in the first place. If schools, shops and offices are built within walking distance of new homes, residents will have far less reason to drive. Employers can also help by allowing staff to work from home for part of the week, which costs nothing and has an immediate effect.

To sum up, congestion is caused less by a shortage of roads than by a shortage of choices. Until people can travel comfortably without a car, no amount of new tarmac will solve the problem.`,
      notes: ['Both parts of the question are answered in balance: two causes, then solutions that match those causes.', 'Each cause is explained as a chain: what happens, why, and with what result.', 'Examples (London and Stockholm) are real, short and relevant.', 'Complex sentences are controlled: "only to find that...", "less a luxury than a necessity", "Until people can..."']
    }
  },
  {
    id: 4, title: 'Writing Paper 4', t1type: 'Bar chart and table', t2type: 'Advantages and disadvantages',
    task1: {
      prompt: 'The bar chart below shows the number of visitors to three museums in one city in 2010 and 2020. The table shows the average amount spent by each visitor.',
      visual: { kind: 'multi', items: [
        { kind: 'bar', title: 'Visitors (thousands)', unit: '', x: ['Science Museum', 'Art Gallery', 'City History Museum'], max: 800, series: [['2010', [420, 610, 180]], ['2020', [690, 540, 310]]] },
        { kind: 'table', title: 'Average spending per visitor (dollars)', head: ['', '2010', '2020'], rows: [['Science Museum', '12.50', '18.00'], ['Art Gallery', '16.00', '21.50'], ['City History Museum', '6.00', '5.50']] }] },
      model: `The bar chart compares visitor numbers at three city museums in 2010 and 2020, while the table gives the average amount that each visitor spent.

Overall, the Science Museum and the City History Museum both attracted far more people in 2020, whereas the Art Gallery lost visitors and gave up its position as the most popular of the three. In terms of spending, however, the Art Gallery remained in first place in both years.

In 2010 the Art Gallery welcomed 610,000 people, well ahead of the Science Museum with 420,000. Ten years later the situation had been reversed. Attendance at the Science Museum had grown by almost two-thirds to 690,000, but the figure for the Art Gallery had slipped to 540,000. The City History Museum was the least visited in both years, even though its numbers rose from 180,000 to 310,000.

Turning to expenditure, visitors to the Art Gallery spent $16.00 each in 2010 and $21.50 in 2020. There was a similar increase at the Science Museum, from $12.50 to $18.00. The City History Museum was the exception. Its visitors spent only about $6.00 in 2010, and this fell slightly over the decade despite the growing crowds.`,
      notes: ['With two sources, there is one overview that covers both. It also links them: fewer visitors, but the highest spending.', 'One body paragraph per source keeps the organisation simple.', 'Comparison language is varied: "well ahead of", "the situation had been reversed", "was the exception".', 'Calculated comparison ("almost two-thirds") shows understanding, not just copying of numbers.']
    },
    task2: {
      prompt: 'In some countries, an increasing number of people are choosing to work from home instead of travelling to an office.',
      question: 'Do the advantages of this development outweigh the disadvantages?',
      model: `The growth of home working has been one of the most visible changes in employment in recent years. While it undoubtedly creates difficulties, particularly for younger staff, I believe that these are outweighed by the benefits to workers and to society.

The drawbacks should not be dismissed. Offices are places where people learn from one another, often without noticing it. A new employee who can overhear how a colleague deals with an angry customer picks up skills that are difficult to teach in a video call. Isolation is another concern, since for people who live alone the office may be their main source of company. There is also a risk that work will spread into the evening once the laptop is always within reach.

The advantages, however, are more substantial. The most obvious is time. Someone who no longer spends ninety minutes a day on a train gains the equivalent of several working weeks a year, which can be devoted to children, exercise or sleep. Home working also opens up employment to people who were previously excluded from it, such as those with disabilities or those caring for elderly relatives. Finally, society as a whole benefits. Fewer commuters mean less pollution, and workers who are not tied to expensive cities can bring money and energy to smaller towns.

What persuades me that the balance is positive is that the disadvantages can largely be avoided. A firm that asks its staff to come in for two days a week keeps most of the social and educational value of the office, and sensible rules about evening messages can protect private life. The hours lost to commuting, on the other hand, cannot be recovered in any other way.

In conclusion, although working from home can be lonely and can slow the development of new employees, these problems are manageable. The gains in time, fairness and the environment are, in my view, considerably greater.`,
      notes: ['"Outweigh" needs a judgement. The answer is given in the introduction, explained in paragraph 4 and repeated in the conclusion.', 'The writer explains why one side weighs more (its problems can be avoided) and does not only list points.', 'Concession is handled well: "should not be dismissed", "While it undoubtedly creates difficulties".', 'Specific details such as "ninety minutes a day" make ideas concrete.']
    }
  },
  {
    id: 5, title: 'Writing Paper 5', t1type: 'Pie charts', t2type: 'Two-part question',
    task1: {
      prompt: 'The pie charts below show how households in one country used electricity in 1995 and 2020.',
      visual: { kind: 'pie', title: 'Household electricity use', years: ['1995', '2020'], cats: ['Heating and cooling', 'Kitchen appliances', 'Lighting', 'Electronic devices', 'Other'], values: [[34, 28, 21, 7, 10], [41, 24, 8, 19, 8]] },
      model: `The pie charts show the proportion of household electricity that was used for different purposes in one country in 1995 and in 2020.

Overall, heating and cooling accounted for the largest share in both years. The most significant changes were a sharp fall in the proportion used for lighting and a corresponding rise in that used by electronic devices.

In 1995, just over a third of electricity (34%) went on heating and cooling, and this grew to 41% by 2020. Kitchen appliances were the second-largest category in both years, although their share declined slightly, from 28% to 24%. Together, these two categories made up more than 60% of consumption at the start of the period and almost two-thirds at the end.

The remaining categories underwent greater change. Lighting was responsible for approximately one-fifth of the total in 1995, but for only 8% in 2020. Electronic devices followed the opposite pattern. Their share, which had been the smallest at 7%, increased almost threefold to 19%, so that they overtook lighting to become the third-largest use. The proportion of electricity used for other purposes was relatively stable, at 10% and 8% respectively.`,
      notes: ['The language fits percentages: "share", "proportion", "accounted for". It never says that households used more or less electricity, because the charts do not show that.', 'Categories are grouped: large and stable, then small and changing.', 'Fractions and multiples ("just over a third", "almost threefold") add variety to percentages.', '"Respectively" is used correctly, for two values in the same order.']
    },
    task2: {
      prompt: 'Many people today spend a large part of their income on things that they do not really need.',
      question: 'Why is this the case? Is it a positive or a negative development?',
      model: `In wealthy societies, and increasingly in others, people regularly buy goods that they will hardly use. This behaviour can be explained by modern advertising and by the ease with which we can now shop, and I regard it as a largely negative trend.

One reason for this kind of spending is that advertising has become both constant and personal. A generation ago it was confined to television and magazines. Today it follows us from one website to the next, showing us exactly those items that we have already been tempted by. Moreover, much of it no longer looks like advertising. When someone we admire online recommends a pair of shoes, it feels like advice from a friend. At the same time, the barriers that used to slow us down have vanished. We no longer have to travel to a shop, or even find our wallet, and payment can be delayed for months. A purchase that takes four seconds is seldom a considered one.

It could be argued that this spending is beneficial because it creates employment, and it is true that an economy in which nobody bought anything unnecessary would be a bleak one. Nevertheless, the costs seem to me far greater. Many households are now in debt for things that they have already thrown away, and this causes real anxiety. The environmental damage is more serious still. Clothing that is worn twice and then discarded has consumed the same water and energy as clothing that lasts for ten years. Nor does all this buying appear to make people happier, since the pleasure of a new possession tends to fade within days.

In conclusion, people buy what they do not need because it has been made attractive and almost effortless. Although businesses profit from this, I believe that individuals and the planet are worse off as a result.`,
      notes: ['Both questions are answered directly in the introduction, then in order, with one developed paragraph each.', 'The answer to "why" goes beyond the obvious: advertising that looks like friendship, payment without effort.', 'It admits the best argument on the other side and then says why it is not enough.', 'Flexible grammar: "Nor does all this buying appear to...", "A purchase that takes four seconds is seldom a considered one."']
    }
  },
  {
    id: 6, title: 'Writing Paper 6', t1type: 'Table', t2type: 'Positive or negative development',
    task1: {
      prompt: 'The table below shows the percentage of students in four countries who studied a foreign language at three levels of education in 2022.',
      visual: { kind: 'table', title: 'Students learning a foreign language, 2022 (%)', head: ['Country', 'Primary', 'Secondary', 'University'], rows: [['Country A', '96', '99', '41'], ['Country B', '83', '94', '28'], ['Country C', '38', '71', '12'], ['Country D', '14', '46', '19']] },
      model: `The table gives information about the proportion of students in four countries who were learning a foreign language at primary school, secondary school and university in 2022.

Overall, language learning was most common at secondary level in every country, and in three of the four it was least common at university. There were also clear differences between countries, with Country A recording the highest figures at all three levels.

In Countries A and B, foreign languages were studied by the great majority of school pupils. In Country A almost every child was learning one, at 96% in primary and 99% in secondary schools. The figures for Country B were a little lower, at 83% and 94% respectively. Languages were much less popular in Countries C and D. Only 38% of primary pupils in Country C and 14% of those in Country D studied one, although at secondary level these figures rose steeply, to 71% and 46%.

At university, participation fell in all four countries. The drop was sharpest in Country B, from 94% to 28%, while Country C had the lowest figure for higher education, at just 12%. Country D was unusual in that a greater proportion of students took a language at university (19%) than at primary school.`,
      notes: ['The writer looked for patterns across both rows and columns before writing.', 'Countries are paired (A with B, C with D), which avoids a list of twelve numbers.', 'The exception (Country D) is noticed and explained clearly.', 'Subjects vary: "language learning", "participation", "the great majority of school pupils".']
    },
    task2: {
      prompt: 'In many countries, children now spend more of their free time on organised activities, such as sports clubs and music lessons, than on playing freely with friends.',
      question: 'Do you think this is a positive or a negative development?',
      model: `Children's free time is far more carefully planned than it was a generation ago, and an afternoon with nothing to do has become a rarity. Although organised activities offer real benefits, I consider this to be a negative development overall, because it deprives children of something that adults cannot teach.

It is easy to see why parents choose clubs and lessons. They allow children to discover talents that school may overlook, and to learn that progress in music or sport comes only from regular practice. They are also safe and supervised, which matters a great deal to families in which both parents work. For a shy child, a weekly club may even be the simplest way of making friends.

What such activities cannot provide, however, is responsibility. On a football team, an adult picks the players, explains the rules and settles every dispute. When children play alone in a park, they must do all of this themselves. They have to negotiate, to cope with being left out and to invent something when they are bored. These are precisely the abilities that employers and universities later complain are missing, and they are learned through play rather than instruction.

A second concern is pressure. A child who moves from school to swimming to violin has no time to rest, and may come to see every activity as a performance to be judged. Some lose interest altogether in things that they once enjoyed. Furthermore, since lessons are expensive, the trend leaves children from poorer families with fewer companions to play with, as well as fewer opportunities.

In conclusion, there is nothing wrong with a music lesson or a sports club in itself. The problem arises when they fill every spare hour. A childhood that contains no unplanned time is, in my opinion, a poorer one, however impressive it may look on paper.`,
      notes: ['The writer judges "overall", so there is room to accept benefits without becoming unclear.', 'Paragraph openings guide the reader: "It is easy to see why...", "What such activities cannot provide...", "A second concern is..."', 'Linking is mostly by meaning and reference ("such activities", "all of this", "these are precisely"), not by linking words at the start of every sentence.', 'The final line leaves the examiner with the position, not a new idea.']
    }
  }
];

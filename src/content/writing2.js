// More Writing tasks. Task 1 and Task 2 are separate lists, so that any two can be combined. Ids continue from writing.js (1 to 6).
export const t1 = [
  {
    id: 7, type: 'Line graph',
    prompt: 'The line graph below shows the average number of hours per week that people of four age groups in one country spent watching live television and streamed video between 2010 and 2022.',
    visual: { kind: 'line', title: 'Average weekly viewing (hours), 2010–2022', unit: 'h', x: [2010, 2013, 2016, 2019, 2022], max: 40, series: [['65 and over', [32, 33, 34, 35, 36]], ['45–64', [28, 28, 27, 26, 24]], ['25–44', [22, 21, 19, 16, 14]], ['16–24', [17, 15, 12, 9, 6]]] },
    model: `The line graph compares the amount of time that four age groups in one country spent watching television and streamed video each week between 2010 and 2022.

Overall, the older people were, the more they watched, and this was true throughout the period. The gap between the groups also widened considerably, because viewing increased among the oldest people while it fell in every other age group.

In 2010, those aged 65 and over watched for an average of 32 hours a week, almost twice as long as the youngest group, at 17 hours. The two middle groups lay in between, with 28 hours for people aged 45 to 64 and 22 hours for those aged 25 to 44.

Over the next twelve years, the figure for the oldest group crept up by roughly one hour every three years, to reach 36 hours. Viewing among 45- to 64-year-olds was stable at first, but had slipped to 24 hours by 2022. The decline was much sharper among younger people. The 25–44 group lost more than a third of its viewing time, ending the period on 14 hours, while the figure for 16- to 24-year-olds fell by almost two-thirds, to just 6 hours. By 2022, the oldest group was therefore watching six times as much as the youngest.`,
    notes: ['The overview has two layers: the order of the groups, which never changed, and the gap between them, which did.', 'The second body paragraph groups the lines by behaviour: rising, stable then falling, falling sharply.', '"Crept up", "slipped" and "fell by almost two-thirds" show the size of each change without listing five figures for each line.', 'The last sentence uses a calculation ("six times as much") to prove the main point of the overview.']
  },
  {
    id: 8, type: 'Bar chart',
    prompt: 'The bar chart below shows the number of new electric and petrol cars sold in three cities in 2023.',
    visual: { kind: 'bar', title: 'New cars sold in 2023 (hundreds)', unit: '', x: ['Northport', 'Easton', 'Westbridge'], max: 800, series: [['Electric', [640, 210, 330]], ['Petrol', [160, 590, 350]]] },
    model: `The bar chart compares sales of new electric and petrol cars in three cities, Northport, Easton and Westbridge, in 2023.

Overall, there was no single pattern. Electric cars dominated the market in Northport, petrol cars did so in Easton, and in Westbridge the two were bought in almost equal numbers. The total number of cars sold, however, was broadly similar in Northport and Easton and somewhat lower in Westbridge.

Northport was by far the biggest market for electric vehicles, with 64,000 sold over the year. This was four times the figure for petrol cars, which stood at 16,000, the lowest number on the chart.

In Easton the situation was practically the reverse. Buyers there chose 59,000 petrol cars but only 21,000 electric ones, which means that roughly three out of every four new cars ran on petrol.

Westbridge occupied the middle ground. Sales of petrol cars were slightly ahead, at 35,000 compared with 33,000 for electric models. With 68,000 vehicles sold altogether, against 80,000 in each of the other cities, it was also the smallest market of the three.`,
    notes: ['There are no dates to compare, so the language is about differences and not about change.', 'The unit is hundreds, so 640 on the chart is written as 64,000. Read the axis title first.', 'The totals are not on the chart. Working them out (64,000 + 16,000) gives a comparison that weaker answers miss.', 'Each paragraph starts by saying what is special about that city.']
  },
  {
    id: 9, type: 'Process diagram',
    prompt: 'The diagram below shows how chocolate is produced from cocoa beans.',
    visual: { kind: 'process', title: 'How chocolate is made', steps: [['Harvesting', 'ripe pods cut from trees by hand'], ['Fermenting', 'beans left in boxes for 5–7 days'], ['Drying', 'spread in the sun for about one week'], ['Transport', 'sacks shipped to factory'], ['Roasting', 'at 120–140°C for 30 minutes'], ['Crushing', 'shells removed; inner part ground to a paste'], ['Mixing', 'sugar and milk added'], ['Moulding', 'poured into moulds and cooled']], loop: '' },
    model: `The diagram shows the stages involved in making chocolate, from the harvesting of cocoa pods to the finished bars.

Overall, the process is linear and consists of eight steps. The first four take place where the cocoa is grown and rely on manual work and natural conditions, whereas the remaining four are carried out in a factory.

To begin with, ripe pods are cut from the trees by hand. The beans inside them are then placed in boxes, where they are left to ferment for between five and seven days. After this, they are spread out in the sun for approximately a week until they are dry enough to be packed into sacks and shipped to the factory.

On arrival, the beans are roasted for half an hour at a temperature of 120 to 140°C. They are then crushed so that the shells can be taken off, and the inner part is ground into a paste. Sugar and milk are added to this paste to give it sweetness and a smoother texture. In the final stage, the liquid chocolate is poured into moulds and cooled, after which the bars are ready to be sold.`,
    notes: ['The overview divides the eight stages into two halves (farm and factory). This is the kind of grouping that examiners look for in a process.', 'It says that the process is linear, because there is no arrow back to the start.', 'Purpose and result are made clear: "so that the shells can be taken off", "until they are dry enough to be packed".', 'Labels are turned into sentences: "ripe pods cut from trees" becomes "ripe pods are cut from the trees".']
  },
  {
    id: 10, type: 'Table',
    prompt: 'The table below shows the cost and performance of four forms of public transport in one city in 2024.',
    visual: { kind: 'table', title: 'Public transport, 2024', head: ['', 'Passengers per day', 'Average ticket ($)', 'On time (%)', 'Satisfied passengers (%)'], rows: [['Metro', '910,000', '3.40', '96', '88'], ['Bus', '640,000', '2.10', '71', '54'], ['Tram', '225,000', '2.60', '89', '81'], ['Ferry', '38,000', '6.50', '93', '95']] },
    model: `The table compares four types of public transport in one city in 2024 in terms of passenger numbers, ticket prices, punctuality and customer satisfaction.

Overall, the metro was the most heavily used service and also the most punctual, while the bus was the cheapest but performed worst on both measures of quality. The ferry stood apart from the others: it carried very few people and cost the most, yet its passengers were the happiest.

The metro transported 910,000 people a day, which was more than the other three services combined. At $3.40, a ticket was not especially cheap, but 96% of trains ran on time, and 88% of users were satisfied. Buses were used by 640,000 people, who paid only $2.10 on average. Fewer than three-quarters of them arrived on schedule, however, and barely half of the passengers (54%) were content with the service.

Trams and ferries operated on a smaller scale. Trams carried 225,000 passengers at an average price of $2.60, and achieved good results for both punctuality (89%) and satisfaction (81%). Only 38,000 people took the ferry each day, at a cost of $6.50, almost double that of the metro. Even so, it was rarely late, and 95% of its passengers said that they were satisfied.`,
    notes: ['With four columns of different units, the paragraphs are organised by row, in pairs: two big services, then two small ones.', 'The overview finds the most interesting contrast: the most expensive service has the happiest users.', '"More than the other three services combined" is a calculation (640 + 225 + 38 = 903) that shows real analysis.', '"However" and "Even so" are used once each, where there is a genuine contrast.']
  },
  {
    id: 11, type: 'Pie charts',
    prompt: 'The pie charts below show the main reasons why people in one country moved house in 2003 and 2023.',
    visual: { kind: 'pie', title: 'Main reason for moving house', years: ['2003', '2023'], cats: ['A larger home', 'Work or study', 'Cheaper housing', 'Family reasons', 'Other'], values: [[36, 29, 9, 18, 8], [22, 17, 34, 20, 7]] },
    model: `The pie charts illustrate the main reasons that people in one country gave for moving house in 2003 and in 2023.

Overall, the desire for a larger home and the demands of work or study were the leading reasons in 2003, but twenty years later both had been overtaken by the need to find cheaper housing. The share of moves made for family and other reasons remained almost unchanged.

In 2003, more than a third of people (36%) moved because they wanted more space, and a further 29% did so for their job or education. Together, these two reasons accounted for almost two-thirds of all moves. Cost was a minor consideration at that time. Just 9% of people said that they had moved in order to pay less.

By 2023, this last figure had almost quadrupled to 34%, which made it the most common reason of all. Over the same period, the proportion of people looking for a larger home dropped to 22%, while work and study fell by twelve percentage points to 17%, and slipped from second place to fourth. Family reasons, by contrast, varied very little. They were given by 18% of people in the first year and 20% in the second, and other reasons made up the remaining 7 to 8%.`,
    notes: ['It does not try to explain why housing became more expensive. The charts give no information about this.', '"Twelve percentage points" is correct for a fall from 29% to 17%. "Twelve percent" would be wrong.', 'Ranking is used as well as size: "overtaken by", "slipped from second place to fourth".', 'Small categories are dealt with in half a sentence at the end.']
  },
  {
    id: 12, type: 'Bar chart and table',
    prompt: 'The bar chart below shows the number of books borrowed from the libraries of one town in 2008 and 2023. The table shows how the libraries were used in the same years.',
    visual: { kind: 'multi', items: [
      { kind: 'bar', title: 'Books borrowed (thousands)', unit: '', x: ['Fiction', 'Non-fiction', 'Children\'s books'], max: 400, series: [['2008', [380, 260, 210]], ['2023', [190, 80, 245]]] },
      { kind: 'table', title: 'Other uses', head: ['', '2008', '2023'], rows: [['Visits per year', '510,000', '495,000'], ['Computer sessions', '64,000', '121,000'], ['Events held', '140', '1,150']] }] },
    model: `The bar chart shows how many books were borrowed from a town's libraries in 2008 and 2023, while the table gives details of visits, computer use and events in the same two years.

Overall, borrowing by adults fell dramatically, but the libraries were almost as busy at the end of the period as at the beginning. The explanation suggested by the figures is that people had started to use them in different ways.

In 2008, fiction was the most popular category, with 380,000 loans, followed by non-fiction at 260,000 and children's books at 210,000. By 2023, loans of fiction had halved, to 190,000, and those of non-fiction had fallen by more than two-thirds, to only 80,000. Children's books were the one exception. They rose moderately to 245,000 and became the largest category.

Despite this, the number of visits hardly changed, slipping from 510,000 to 495,000. What did change was the purpose of those visits. The number of computer sessions nearly doubled, from 64,000 to 121,000. The growth in events was more striking still: only 140 were held in 2008, compared with 1,150 fifteen years later, which is an increase of more than eight times.`,
    notes: ['The overview connects the two sources: fewer loans, but the same number of visits.', '"Suggested by the figures" is careful. The writer is reading the data and not inventing a cause.', 'The exception (children\'s books) is given its own sentence.', '"What did change was..." is a cleft sentence. It adds emphasis and shows a wide range of grammar.']
  }
];

export const t2 = [
  {
    id: 7, type: 'Opinion (to what extent do you agree?)',
    prompt: 'Some people argue that university education should be free for everyone, whatever their income.',
    question: 'To what extent do you agree or disagree?',
    model: `The question of who should pay for higher education divides many societies. Although I accept that nobody should be prevented from studying by a lack of money, I disagree with the idea that university should be free for all, because it would take money from those who need it most.

The strongest argument for abolishing fees is that society as a whole benefits from graduates. Doctors, engineers and teachers serve everyone, so it seems reasonable that everyone should contribute to their training. Fees may also discourage talented young people from modest backgrounds, who are often more afraid of debt than their wealthier classmates are. These are serious points, and any fair system has to answer them.

Free tuition, however, is a poor answer. In most countries, the majority of students come from comfortable families, and they will go on to earn considerably more than people who left school at eighteen. Asking a cleaner or a bus driver to pay, through taxes, for the education of a future lawyer is difficult to defend. What is more, public money is limited. Every dollar that is spent on the fees of those who could afford them is a dollar that is not available for nurseries and primary schools, where research suggests that spending does far more to help disadvantaged children.

A better solution is one that several countries already use. Students pay nothing at the start, and repay part of the cost through their taxes only when their salary passes a certain level. A graduate who becomes a banker pays in full, while one who becomes a poet may never pay at all. If generous grants for living costs are added, no one is excluded, and no one is given help that they do not need.

In conclusion, access to university should depend on ability and not on wealth, but this does not require it to be free. It should be free at the beginning, and paid for by those who can later afford it.`,
    notes: ['"To what extent" is answered with precision: the goal is accepted, the method is rejected, and an alternative is offered.', 'The other side is presented at its strongest before it is answered. This is more convincing than a weak version.', 'Concrete people (a cleaner, a banker, a poet) make an abstract argument easy to follow.', 'The conclusion restates the position in a new and memorable way.'],
    alt: { title: 'A sample that agrees', text: `In my view, university ought to be free to every student who is qualified to attend, and I agree with this proposal almost entirely. Education is not a private luxury but an investment from which the whole of society draws a return.

To begin with, fees change the decisions that young people make. Faced with the prospect of a debt equal to several years' wages, many choose the course that promises the highest salary over the one for which they have a talent. Others do not apply at all. The students who are lost in this way are seldom from rich families, so that a system based on fees tends to pass privilege from one generation to the next. Countries such as Germany and Norway, which charge little or nothing, have not found that their universities collapse as a result.

It is often objected that free tuition is unfair to taxpayers who never went to university. This overlooks the fact that they, too, depend on graduates each time they visit a hospital or cross a bridge. Moreover, those who earn more as a result of their degree already pay more tax. If this is thought to be insufficient, the logical response is to adjust the tax system, and not to place the burden on eighteen-year-olds who have not yet earned anything.

The one condition that I would attach is that places should be limited to those who are genuinely prepared for advanced study. Free education is not the same as unlimited education, and good vocational courses should be funded just as generously for those who would prefer them.

In conclusion, the cost of free universities is real, but so is the cost of wasted ability. A society that asks its young people to solve its problems should be willing to pay for the training that they need.` }
  },
  {
    id: 8, type: 'Discuss both views',
    prompt: 'Some people think that children should begin learning a foreign language at primary school. Others believe that it is better to wait until secondary school.',
    question: 'Discuss both these views and give your own opinion.',
    model: `In many countries, foreign languages are being introduced to younger and younger children. Supporters see this as an advantage that lasts for life, while critics doubt that it is worth the time. I believe that an early start is valuable, but only if it is done well.

Those who favour waiting have some evidence on their side. Older students learn faster, because they can already read fluently, understand grammatical explanations and organise their own revision. A class of twelve-year-olds may cover in one year what took younger children three. There is also the question of what must be sacrificed. The primary timetable is crowded, and some teachers feel that an hour of French would be better spent on reading, especially when many of the pupils are still learning the language of the school.

The case for beginning early rests on different qualities. Small children are excellent mimics, and they acquire an accent that adults rarely manage. More importantly, they are not embarrassed. A six-year-old will sing, act and make mistakes in a foreign language without a second thought, whereas a teenager would often prefer to say nothing. Early lessons also carry a message that other languages are normal and interesting, and this attitude may matter more in the end than the number of words that are learned.

In my opinion, the disagreement is really about quality. Twenty minutes a week with a teacher who can barely speak the language achieves little at any age, and may even persuade children that the subject is dull. Where primary schools have trained teachers and offer short lessons several times a week, however, the benefits are clear, provided that secondary schools build on what pupils know instead of starting again from the beginning.

To conclude, although older learners make more rapid progress, confidence and curiosity are best developed in childhood. Governments should therefore start early, but only once they have the teachers to do so.`,
    notes: ['Each view has its own paragraph with its own logic, and the writer\'s opinion has a separate one. The examiner can find all three at once.', 'The opinion does not just choose a side. It explains what the argument is really about.', 'Views are reported in different ways: "Those who favour waiting", "some teachers feel", "The case for beginning early rests on".', 'Conditions make the position precise: "but only if", "provided that", "but only once".']
  },
  {
    id: 9, type: 'Problem and solution',
    prompt: 'In many countries, the number of people who suffer from loneliness is increasing, even in crowded cities.',
    question: 'What problems does this cause, and what can be done to reduce it?',
    model: `It is one of the ironies of modern life that people can be surrounded by millions of others and yet have nobody to talk to. Loneliness of this kind damages both individuals and communities, but it can be reduced if we change the way in which we design our cities and organise our time.

The most obvious consequences are for health. Doctors have found that people who feel isolated for long periods are more likely to suffer from depression and heart disease, and they often recover more slowly from illness because there is no one to notice that they need help. The effects are not confined to the individual, however. Lonely people tend to withdraw from public life. They are less likely to volunteer, to vote or to trust their neighbours, and a district in which nobody knows anybody is one in which small problems, such as vandalism, are left to grow.

Since loneliness is partly a product of our surroundings, that is a sensible place to begin. Apartment blocks can be built with shared gardens, laundry rooms or workshops, where residents meet without having to make a special effort. Local councils can protect the places in which people spend time together at little cost, such as libraries, parks and markets, instead of closing them to save money.

Individuals and institutions have a part to play as well. In some countries, doctors now recommend a walking group or a choir to patients whose real problem is isolation. Employers, for their part, could give staff a few hours a month to take part in local projects. Such measures are inexpensive, and they work because they give people a reason to meet that has nothing to do with being lonely, which few of us are willing to admit.

In conclusion, loneliness harms our health and weakens our communities. It will not be cured by advice to go out more, but by creating places and occasions that make company easy.`,
    notes: ['The question asks about problems, not causes. Many candidates would write about causes and lose marks.', 'Problems move from the individual to the community, and solutions move from places to people. The structure is easy to follow.', 'Each solution says who should act and why it would work.', 'Good control of vocabulary: "withdraw from public life", "are left to grow", "a product of our surroundings".']
  },
  {
    id: 10, type: 'Advantages and disadvantages',
    prompt: 'In some cities, cars have been banned from the centre so that streets can be used by pedestrians and cyclists only.',
    question: 'Do the advantages of this outweigh the disadvantages?',
    model: `A growing number of cities have closed their central streets to traffic. This undoubtedly creates difficulties for certain groups, but I am convinced that the benefits are far greater, as long as the change is planned with care.

The disadvantages mainly concern access. People with limited mobility may be unable to walk from a distant car park, and shopkeepers who receive heavy goods need vehicles to reach their doors. There is also a danger that traffic will not disappear but will simply move to the surrounding districts, whose residents are often poorer than those who live in the centre. If these problems are ignored, a policy that is intended to improve city life may improve it only for some.

The benefits, on the other hand, are felt by almost everyone. The air becomes cleaner within weeks, which is of particular value to children and to people with asthma. Streets that were once dangerous become places where families can sit, talk and play. Business owners usually oppose such plans, fearing that customers will stay away, yet the experience of cities such as Copenhagen suggests the opposite. People who arrive on foot may buy less on each visit, but they stay longer and come back more often.

What tips the balance, in my view, is that the drawbacks can be dealt with and the harm done by cars cannot. Disabled drivers and delivery vans can be allowed to enter at certain hours, and the money raised from parking can be spent on better buses for the outer districts. By contrast, no amount of careful planning will make it safe to breathe the air on a street that carries thousands of vehicles a day.

In conclusion, closing city centres to cars causes inconvenience to a minority, most of which can be avoided. In return, it gives an entire population cleaner air and a place to meet.`,
    notes: ['The first sentence of the fourth paragraph says exactly why one side is heavier. That is what "outweigh" requires.', 'The disadvantages are real and specific, so the judgement seems fair.', 'It uses one real city as evidence, in one sentence, and moves on.', 'The link between paragraphs is an idea ("on the other hand, are felt by almost everyone") and not just a connector.']
  },
  {
    id: 11, type: 'Two-part question',
    prompt: 'In many parts of the world, people are having children later in life than their parents did.',
    question: 'What are the reasons for this? What effects does it have on families and on society?',
    model: `It is now common for people to become parents in their thirties or even their forties, an age at which their own mothers and fathers might have had teenagers. This change is mainly the result of economic pressure and new opportunities for women, and its effects are mixed.

The most important reason is that adult life has become slower to begin and more expensive. Young people spend longer in education, and when they finish, they often face insecure work and high rents. Few couples wish to start a family in a single rented room. At the same time, attitudes have changed. A generation ago, a woman who had no children by the age of twenty-five was asked what was wrong. Today she may be completing a doctorate or running a company, and reliable contraception allows her to decide for herself when, and whether, to become a mother.

For families, the results are partly positive. Older parents tend to be more settled and better off, and many say that they are more patient than they would have been at twenty. The disadvantage is one of energy and time. Grandparents may be too old to help, and some couples find themselves caring for small children and elderly parents at the same moment.

For society, the consequences are more worrying. Because people who start later usually have fewer children, the population ages, and a shrinking number of workers must support a growing number of pensioners. Demand for fertility treatment, which is costly and by no means always successful, also rises. Governments cannot tell people when to have children, but affordable housing and childcare would at least allow those who would like to begin earlier to do so.

In conclusion, people delay parenthood because modern life both obliges and allows them to. Individual families often gain from this, but an ageing society will have to adapt.`,
    notes: ['There are two questions, and the second has two parts (families and society). All three are answered, each in its own place.', 'The introduction gives a direct short answer to both questions.', 'Contrast across time is handled with ease: "A generation ago... Today she may be...".', '"Both obliges and allows" sums up two reasons in four words.']
  },
  {
    id: 12, type: 'Positive or negative development',
    prompt: 'More and more people are getting their news from social media instead of from newspapers and television.',
    question: 'Is this a positive or a negative development?',
    model: `For a large part of the population, the news is no longer something that arrives at breakfast or at nine in the evening, but something that appears between a friend's holiday photographs and an advertisement for shoes. While this has made information more accessible, I regard it as a negative development on the whole.

It would be unfair to deny the benefits. Social media is free and immediate, and it reaches young people who would never buy a newspaper. It has also given a voice to those who were once ignored. Events that governments would have preferred to hide have been filmed by ordinary citizens and seen by millions within hours, something that was hardly possible when a few editors decided what counted as news.

My concern is with the way in which stories are selected. A newspaper editor chooses an article because it is important or, at worst, because it will sell. The systems behind social media choose whatever will keep us looking at the screen, and what does this best is anger. As a result, calm and accurate reports are buried, while those that are outrageous, and frequently untrue, travel around the world. Readers are shown more and more of what they already believe, and come to see those who disagree not as mistaken but as stupid or wicked.

A second problem is that nobody is responsible. A newspaper that prints a lie can be taken to court, and its reputation suffers. When a false story is shared by thousands of strangers, there is no one to correct it. Meanwhile, the income that used to pay for serious journalism has moved to the platforms, so that there are fewer reporters to discover the truth in the first place.

In conclusion, social media has made news faster and more democratic, but also less reliable and more divisive. Unless readers learn to question what they see, I believe that we will be better connected and worse informed.`,
    notes: ['"On the whole" allows the writer to praise some aspects and still be clear.', 'The main objection is explained as a mechanism: how stories are selected, what this rewards, and what happens to readers.', 'Paragraph 4 opens with a short, strong topic sentence.', 'Balanced phrases ("faster and more democratic, but also less reliable and more divisive") make the conclusion memorable.']
  },
  {
    id: 13, type: 'Opinion (to what extent do you agree?)',
    prompt: 'Some people say that governments should spend money on improving life on Earth and not on exploring space.',
    question: 'To what extent do you agree or disagree?',
    model: `With hospitals overcrowded and millions of people living in poverty, the billions spent on rockets can look like an insult. Even so, I largely disagree with the view that governments should give up space exploration, since it has improved life on Earth far more than is generally realised.

The argument against space programmes depends on the idea that they are enormously expensive. They are not, at least in comparison with other things. NASA, the best-funded agency in the world, receives less than half of one percent of the American budget. If it were closed tomorrow, the money saved would pay for the country's health care for a matter of days. Poverty does not continue because we have sent a robot to Mars. It continues because of political choices that would be the same if the robot had stayed at home.

More importantly, the division between space and Earth is a false one. Satellites tell farmers when to plant and warn coastal towns of approaching storms. Almost everything that we know about the changing climate has been measured from orbit. The cameras in our phones and some of the equipment in our hospitals can be traced back to research that was carried out for space missions. Nobody could have predicted these results, and that is precisely the point. When scientists are asked to solve problems that have never been solved, they discover things that are useful elsewhere.

There are, however, limits to my support. I see little reason for taxpayers to help billionaires to enjoy a few minutes of weightlessness, or for countries to race one another merely for prestige. Public money should go to projects with a scientific purpose, and wherever possible it should be shared between nations.

In conclusion, governments should certainly do more to improve life on Earth, but abandoning space would not help them to do it. In many cases, it is from space that we can see most clearly what needs to be done.`,
    notes: ['"Largely disagree" is supported by two main reasons, and then a paragraph that marks the limit of the opinion.', 'The writer attacks the assumption behind the statement (that space is expensive), and not only its conclusion.', 'Conditionals are accurate and natural: "If it were closed tomorrow, the money saved would pay for...".', 'Short sentences are used for emphasis: "They are not", "Poverty does not continue because...".']
  },
  {
    id: 14, type: 'Discuss both views',
    prompt: 'Some people believe that criminals should be sent to prison for longer. Others think that there are better ways of reducing crime.',
    question: 'Discuss both these views and give your own opinion.',
    model: `When crime is in the news, politicians often promise longer prison sentences. This is popular with voters, but many of those who work with offenders believe that the money would be better spent elsewhere. While I accept that prison is sometimes necessary, I agree with the second group.

The case for longer sentences is easy to understand. A burglar who is in prison cannot break into anybody's home, and so the public is protected for as long as he is there. Supporters also argue that a severe punishment will make others think twice. Finally, there is the matter of justice. Victims of violent crime may feel that a short sentence shows a lack of respect for what they have suffered.

There are good reasons, however, to doubt that this approach works. Most crimes are committed by people who are drunk, desperate or convinced that they will not be caught, and none of these calculates the difference between three years and five. What does seem to discourage them is the likelihood of being caught at all. Prison may even make matters worse. A young man who enters it for theft loses his job and often his family, and spends his days with more experienced criminals. In several countries, over half of all prisoners commit another offence soon after their release.

I therefore believe that prison should be kept for those who are truly dangerous, and that other offenders should be dealt with in ways that address the cause of their behaviour. Norway, where prisoners study, work and are prepared for ordinary life, has one of the lowest rates of reoffending in the world. Treatment for addiction and support for teenagers who are beginning to get into trouble are cheaper still, and they prevent crimes instead of merely punishing them.

In conclusion, longer sentences satisfy a natural desire for justice, but they do little to make society safer. We should judge a policy by how many crimes it prevents, and not by how severe it sounds.`,
    notes: ['The first view is given three separate reasons, so the discussion is fair.', 'The second view answers the first one point by point: calculation, likelihood, what happens after release.', 'The opinion is stated in the introduction, developed in paragraph 4 and repeated in the conclusion.', 'Hedging is accurate: "may even", "does seem to", "In several countries".']
  },
  {
    id: 15, type: 'Problem and solution',
    prompt: 'Large amounts of food are thrown away every day in shops, restaurants and homes.',
    question: 'Why does this happen, and what could be done to prevent it?',
    model: `Around a third of all the food that is produced in the world is never eaten. Much of this waste takes place at the end of the chain, in shops, restaurants and kitchens, and it is caused by the way in which food is sold and by habits that could be changed.

Shops bear a good deal of the responsibility. Supermarkets know that customers are attracted by full shelves, so they order more than they expect to sell and throw away what is left. They also reject fruit and vegetables that are the wrong shape, and offer discounts on large quantities that a small household cannot finish. In the home, the main causes are poor planning and confusion. Many people shop without checking what they already have, and throw food away as soon as it passes the date on the packet, although this date often refers to quality and not to safety. Because food is relatively cheap, few of them give it much thought.

Governments can tackle the first of these problems by law. Since 2016, large supermarkets in France have been forbidden to destroy food that is still fit to eat, and must offer it to charities instead. A similar rule could be introduced elsewhere at little cost. Date labels should be simplified as well, so that "best before" is no longer mistaken for "dangerous after".

Changing what happens at home is harder, but not impossible. In South Korea, residents of many apartment blocks pay for their food waste according to its weight, and the amount has fallen sharply as a result. Such a system could be combined with practical education. Schools that teach children how to plan a week's meals and cook with leftovers would be giving them a skill that saves money for the rest of their lives.

In conclusion, food is wasted because it is cheap, plentiful and badly labelled. Clear laws for shops and small financial incentives for households would go a long way towards solving the problem.`,
    notes: ['Causes and solutions follow the same order (shops, then homes), so every cause gets an answer.', 'Two real examples, France and South Korea, are explained in one or two sentences each.', 'The writer defines the confusion exactly: "this date often refers to quality and not to safety".', 'The conclusion compresses the whole essay into two sentences and adds nothing new.']
  },
  {
    id: 16, type: 'Positive or negative development',
    prompt: 'Artificial intelligence is now able to write essays, produce images and answer questions, and many students use it for their studies.',
    question: 'Do you think this is a positive or a negative development?',
    model: `Within a few years, artificial intelligence has moved from the laboratory to the school bag. Whether this is good or bad for education depends largely on how it is used, but at present I believe that the risks to students are greater than the rewards.

Used wisely, these tools have a great deal to offer. A student who does not understand a lesson can ask for it to be explained again, in simpler words, at any hour and without embarrassment. In the past, only the children of wealthy parents had access to a private tutor. For those who are writing in a second language, instant feedback on grammar is equally valuable. In these cases, the technology supports thinking and does not replace it.

The difficulty is that it is just as easy to use it in the opposite way. The purpose of an essay is not to produce an essay, of which the world has plenty, but to force the writer to organise a set of ideas. A student who hands this task to a machine receives the product without the process, rather like somebody who sends a friend to the gym in their place. The harm is hard to see, because the marks may be excellent. It appears only later, when the student has to argue a case in a meeting or judge whether a confident answer is true.

I do not think that a ban would be either possible or desirable. Teachers should instead change what they ask for. Oral examinations, work that is written in class, and tasks in which students must find the mistakes in an answer produced by a computer would all reward real understanding. Until such methods become normal, however, many young people will take the easy path, as most of us would have done.

In conclusion, artificial intelligence could become the best tutor that students have ever had. For the moment, it is more often a substitute for learning than a help to it, and this makes it a negative development overall.`,
    notes: ['The judgement is qualified ("at present", "for the moment") but never unclear.', 'The comparison with the gym explains an abstract point in a few words.', 'It separates the product from the process, and the whole argument depends on this one idea.', 'A solution is mentioned only briefly, because the question does not ask for one.']
  }
];

// Second sample answers for tasks in writing.js, taking a different position.
export const alts = {
  1: { title: 'A sample that disagrees', text: `Homework for young children is under attack, and it is easy to sympathise with parents who would like a quiet evening. Nevertheless, I disagree with the proposal to abolish it before the age of twelve, because a small amount of the right kind of homework does a great deal of good.

First of all, some skills can be mastered only through frequent repetition. No child has ever learned to read fluently, or to remember multiplication tables, in the few minutes of individual practice that a busy classroom allows. Ten minutes a day at home may double the time that a pupil spends on such basics. This matters most for those who are falling behind, and who would otherwise fall further.

Homework also builds a bridge between school and home. Many parents have little idea of what their children do all day, and the usual answer to the question is "nothing". When a child reads aloud at the kitchen table, or explains how a plant drinks water, the parent can see what has been understood, and the child learns that education is taken seriously by the people who matter most. This would be lost if all learning were left to the school.

I accept that a good deal of homework is badly designed. Worksheets that repeat the lesson, or projects that are really completed by adults, waste everyone's time, and they are especially unfair to children whose parents are not able to help. The proper response, however, is to set less and to set it better. A bad meal is not an argument against eating.

In conclusion, homework for younger pupils should be short, regular and simple enough to be done alone. Within those limits it strengthens essential skills and involves the family, and it should not be abandoned.` },
  4: { title: 'A sample with the opposite judgement', text: `Millions of people have exchanged the office for the kitchen table, and most of them seem pleased with the bargain. In my opinion, however, the disadvantages of working from home are greater than its advantages, although they take longer to appear.

The benefits are real, and they are felt immediately. Employees save time and money because they do not have to travel, and they can fit their work around the needs of their families. Employers pay for less office space. Roads are quieter, and the air is a little cleaner. If the matter were judged after a single month, few people would wish to return.

The costs are slower and less visible. Work is not only a list of tasks. It is also a place where knowledge is passed on, usually by accident. A trainee who sits beside an experienced colleague learns dozens of things a week that nobody would think of putting in an email. When everybody is at home, those who are already skilled continue to do well, while those who are new are left to struggle. The damage to the organisation may not be noticed for years.

There is a social cost as well. For many adults, the workplace is one of the last settings in which they spend time with people of different ages, backgrounds and opinions. If it is replaced by a screen, our circle shrinks to our family and those who think as we do. The boundary between work and rest also disappears, and surveys have found that people who work at home often put in longer hours and not shorter ones.

In conclusion, working from home offers comfort now in return for weaker skills and fewer connections later. For this reason, I believe that its disadvantages outweigh its advantages, and that it should remain an occasional arrangement for most employees.` },
  6: { title: 'A sample that sees it as positive', text: `Parents are sometimes criticised for filling their children's afternoons with clubs and lessons. I take the opposite view. On balance, the growth of organised activities is a positive development, because it gives children opportunities that free play alone cannot offer.

The clearest advantage is that these activities open doors. A child who has never held a violin or stood on a stage has no way of knowing whether she has a gift for it. In the past, such experiences were limited to a fortunate few. Today, thanks to community centres and school clubs, they are available to a far wider range of families. The habits that are formed there, such as practising when one does not feel like it and losing without complaint, are useful for the whole of adult life.

It is often said that children no longer have the freedom that their grandparents enjoyed. This is true, but the world outside has changed as well. Streets that were once empty are full of traffic, and in most families both parents are at work until the evening. For many children, the alternative to a swimming class is not climbing trees with friends. It is sitting alone in front of a screen. Compared with that, an hour in the pool with a dozen others is healthier in every respect.

There is, of course, such a thing as too much. A child who has an appointment every day will become tired and may lose the ability to amuse himself. Parents should therefore watch for signs of stress, and leave at least two or three afternoons a week with nothing in them.

To conclude, organised activities have widened children's horizons and given them company. Provided that some time is left free, I believe that children today are better off as a result.` }
};

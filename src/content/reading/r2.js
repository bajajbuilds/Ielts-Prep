export default {
  id: 2,
  title: 'Reading Paper 2',
  topics: 'The shipping container, buildings that breathe, why we forget',
  parts: [
    {
      title: 'The Box That Changed the World',
      paras: [
        'In April 1956 an ageing oil tanker, the Ideal X, left Newark in New Jersey for Houston in Texas. On its deck, fixed to a specially built frame, were fifty-eight aluminium boxes. The event attracted little notice, but the voyage is now regarded as one of the turning points of the twentieth century. The boxes were containers, and within a generation they would reshape ports, cities and the way in which almost everything is made and sold.',
        'Until then, goods had been moved much as they had been for centuries. A typical cargo ship carried perhaps two hundred thousand separate items: sacks of coffee, barrels of oil, crates of machinery, bundles of timber. Each was brought to the dock by lorry or train, unloaded, stored in a warehouse, carried to the quay, lifted aboard and packed by hand into the curved space of the hold. At the other end the whole process took place in reverse. A ship could easily spend as long in port as at sea. Damage was common, and so was theft. For many products, the cost of transport was so high that it was not worth selling them abroad at all.',
        'The man behind the Ideal X was not a sailor. Malcom McLean owned a trucking company, which he had built up from a single second-hand vehicle. He liked to recall how, as a young driver, he had waited for most of a day to have his load of cotton taken aboard a ship, and had wondered why the trailer could not simply be lifted on in one piece. In truth, his decision to go to sea owed more to traffic. By the early 1950s the coastal roads of the United States were badly congested, and McLean saw that ships could carry his trailers past the jams. He soon realised that the wheels wasted space. If the body of the trailer could be separated from them, it could be stacked.',
        'McLean was not the first to put goods in boxes. Railways in Britain and France had used containers of various kinds before the Second World War, and the American army had shipped soldiers\' belongings in small steel ones. What set McLean apart was that he saw the box as part of a system. Cranes, ships, trains, lorries and docks would all have to be redesigned around it. When the figures were worked out for the Ideal X, they showed why it was worth the trouble. Loading loose cargo at that time cost $5.86 a ton. Loading the containers cost less than sixteen cents.',
        'Success was far from immediate. Dock workers, who could see what the box would do to their jobs, fought it with strikes, and in several countries agreement was reached only when employers promised generous payments to those who left. There was also a technical obstacle. Each company had its own size of container, so that one firm\'s boxes would not fit another\'s ships. After years of argument, international standards were agreed in the late 1960s, fixing not only the dimensions of the container but also the design of the steel fittings at its corners, by which it is lifted and locked. McLean assisted by allowing others to use his patented corner design without payment. The final push came from the Vietnam War. The American military was struggling to supply its forces through overcrowded harbours, and McLean\'s company was hired to solve the problem. His ships, which would otherwise have returned empty, called in at Japan on the way home and filled up with electrical goods for American shops. A new pattern of trade had been born.',
        'The effect on ports was dramatic. Containers needed deep water and enormous areas of open land, and many historic docks had neither. In London, which had been among the busiest ports in the world, the docks closed one after another between 1967 and 1981, and tens of thousands of jobs went with them. Trade moved to places that few people had heard of. Felixstowe, a small harbour on the east coast of England that had been of no commercial importance, became the largest container port in the country. The old waterfronts were left derelict until, decades later, they were rebuilt as offices and expensive flats.',
        'Beyond the docks, the consequences were wider still. As the cost of transport fell almost to nothing, it no longer mattered greatly where a factory stood. A shirt could be cut in one country, sewn in a second and sold in a third. Manufacturers gave up keeping large stocks of parts, trusting that a container would arrive on the day it was needed. Consumers gained a range of goods that their grandparents could not have imagined, but many industrial towns lost the work on which they had depended. The system also turned out to be fragile. When a single ship became wedged across the Suez Canal for six days in 2021, the effects were felt around the world for months.',
        'McLean himself, who died in 2001, never became a household name. On the morning of his funeral, container ships all over the world sounded their whistles in his memory. It was a fitting tribute to a man whose great insight was that a shipping company\'s business was not sailing ships. It was moving cargo.'
      ],
      groups: [
        { t: 'tf', kind: 'True / False / Not Given', n: [1, 5], items: {
          1: 'The first voyage of the Ideal X received a great deal of public attention.',
          2: 'Before containers, ships could be in port for as long as they were at sea.',
          3: 'McLean was the first person to transport goods in containers.',
          4: 'McLean charged other companies for using his corner design.',
          5: 'McLean regretted the loss of jobs caused by containers.' } },
        { t: 'gap', kind: 'Flow-chart completion', n: [6, 9], limit: 'ONE WORD ONLY', style: 'flow', title: 'How McLean developed his idea',
          html: `<ol class="flow"><li>As a young driver, he waited for hours while his load of [[6]] was put on a ship</li><li>In the 1950s he saw that ships could help his vehicles to avoid [[7]] on the roads</li><li>He understood that the [[8]] of the trailers took up too much room</li><li>He decided that the containers should be removable so that they could be [[9]]</li></ol>` },
        { t: 'gap', kind: 'Table completion', n: [10, 13], limit: 'ONE WORD ONLY', style: 'table', title: 'The effects of the container',
          html: `<table><thead><tr><th>Area</th><th>Effect</th></tr></thead><tbody><tr><td>Ports</td><td>New ports required deep water and a lot of [[10]]. Old docks in cities such as London closed and were later turned into flats and [[11]].</td></tr><tr><td>Manufacturing</td><td>The location of a [[12]] became less important. Companies stopped holding large [[13]] of parts.</td></tr></tbody></table>` }
      ],
      key: {
        1: ['FALSE', 'Paragraph 1: "The event attracted little notice."'],
        2: ['TRUE', 'Paragraph 2: "A ship could easily spend as long in port as at sea."'],
        3: ['FALSE', 'Paragraph 4: "McLean was not the first to put goods in boxes."'],
        4: ['FALSE', 'Paragraph 5: he allowed others to use it "without payment".'],
        5: ['NOT GIVEN', 'The passage describes the job losses, but never says how McLean felt about them.'],
        6: ['cotton', 'Paragraph 3: he waited "to have his load of cotton taken aboard a ship".'],
        7: ['traffic|jams|congestion', 'Paragraph 3: his decision "owed more to traffic", and ships could carry trailers "past the jams".'],
        8: ['wheels', 'Paragraph 3: "the wheels wasted space".'],
        9: ['stacked', 'Paragraph 3: once separated from the wheels, "it could be stacked".'],
        10: ['land', 'Paragraph 6: "deep water and enormous areas of open land".'],
        11: ['offices', 'Paragraph 6: "rebuilt as offices and expensive flats".'],
        12: ['factory', 'Paragraph 7: "it no longer mattered greatly where a factory stood".'],
        13: ['stocks', 'Paragraph 7: "Manufacturers gave up keeping large stocks of parts."']
      }
    },
    {
      title: 'Buildings That Breathe',
      lettered: true,
      paras: [
        'On a hot afternoon in Harare, the capital of Zimbabwe, the air inside the Eastgate Centre is comfortably cool. There is nothing remarkable in that; the same could be said of offices and shopping centres in any hot country. What is unusual is that Eastgate has no conventional air conditioning. The building, designed by the architect Mick Pearce and completed in 1996, uses a small fraction of the energy consumed by others of its size, and the saving on equipment alone was worth millions of dollars. Its owners were able to pass some of this on to tenants in the form of lower rents.',
        'The need for such alternatives is becoming urgent. Cooling already accounts for around a tenth of the world\'s electricity use, and as incomes rise in hot countries the number of air conditioners is expected to triple by the middle of the century. The machines cool the inside of a building by pumping heat to the outside, so that in a crowded city they raise the temperature of the very streets from which people are trying to escape. The hotter it gets, the more they are used, and the more they are used, the hotter it gets.',
        'Pearce has often said that he took his inspiration from termites. The insects build mounds several metres high on the African plains, and these were long believed to work like a chimney. Heat produced by the colony, it was thought, made the air rise and leave through the top, drawing in fresh air near the ground, so that the nest stayed at a constant temperature. Pearce saw how the same idea might be applied to an office block.',
        'At Eastgate the principle works as follows. The building consists of two long blocks separated by a covered space that is open to the breeze. At night, when the temperature in Harare drops sharply, fans near the base draw in cold air and push it through hollow spaces beneath the floors. The floors are made of concrete, which has a great capacity for storing heat, and overnight they become thoroughly chilled. During the day, air passing over them is cooled before it enters the offices through vents near the ground. As it is warmed by people and computers it rises to openings in the ceiling, and from there it is carried up through vertical shafts and released through a row of tall chimneys on the roof.',
        'Every detail supports the system. Windows cover no more than a quarter of the outside walls, and they are sealed, since noise and dust from the street would otherwise come in. Deep ledges keep the direct sun off the glass. The surface of the building is covered with rough, prickly shapes that increase its area, so that it loses heat more quickly after dark. Even the lighting had to be planned with care, because ordinary bulbs would have given off too much warmth.',
        'There is an awkward footnote to this story. When biologists eventually placed instruments inside termite mounds, they discovered that the insects do not live in a perfectly steady climate at all. The temperature of the nest rises and falls with that of the surrounding soil. Nor does air flow steadily from bottom to top. Instead it moves back and forth, pushed by changes in the wind outside and by the daily warming and cooling of the mound\'s outer walls. The mound, in other words, is less like a chimney than like a lung, and its chief purpose is not to control temperature but to exchange gases.',
        'Does it matter that a celebrated building was based on a misunderstanding? In one sense, clearly not: Eastgate works, whatever the termites are doing. Some engineers believe, however, that the truth may turn out to be more useful than the myth. If walls could be made with networks of tiny channels like those in a mound, they might allow stale air to escape while keeping heat in or out, without any fans. Prototypes have been produced with 3D printers, although so far only on a small scale.',
        'It would be wrong to suppose that the approach can be copied anywhere. Harare lies at a high altitude, and the difference between its days and nights is exactly what the system needs. In a city such as Singapore, where the nights are almost as warm as the days and the air is heavy with moisture, a building of this kind would never have the chance to cool down. Similar methods have nevertheless been used successfully in Melbourne, where Pearce helped to design a council office block that opened in 2006. The lesson is not that every building should resemble Eastgate, but that each should begin, as Eastgate did, with a careful study of the place in which it stands.'
      ],
      groups: [
        { t: 'match', kind: 'Matching information', n: [14, 18], title: 'Which paragraph contains the following information?', instr: 'Reading Passage 2 has eight paragraphs, A–H. You may use any letter more than once.', reuse: true, letters: 'ABCDEFGH', items: { 14: 'an explanation of how cooling machines can make a problem worse', 15: 'a reference to conditions in which the Eastgate design would fail', 16: 'a reason why the building\'s windows cannot be opened', 17: 'evidence that contradicted an accepted theory', 18: 'a financial benefit for people who use the building' } },
        { t: 'gap', kind: 'Diagram label completion', n: [19, 23], limit: 'ONE WORD ONLY', style: 'diagram', title: 'How the Eastgate Centre is cooled', diagram: 'eastgate',
          html: `<ol class="short" start="19"><li>[[19]] pull in cold air at night</li><li>floors made of [[20]] become cold overnight</li><li>cool air enters offices through [[21]] close to the floor</li><li>warm air leaves offices through openings in the [[22]]</li><li>air is let out through [[23]] on the roof</li></ol>` },
        { t: 'multi', kind: 'Multiple choice (choose two)', n: [24, 25], q: 'Which TWO facts about termite mounds did biologists discover?', o: ['The temperature inside them varies.', 'Air enters only at the base.', 'They are cooler than the surrounding soil.', 'Air moves through them in both directions.', 'They are abandoned in hot weather.'] },
        { t: 'mc', kind: 'Multiple choice', n: [26, 26], qs: { 26: ['What is the writer\'s main conclusion?', ['Architects should pay more attention to insects.', 'Eastgate should be a model for buildings in every climate.', 'A building\'s design should be suited to its location.', 'Natural cooling will soon replace air conditioning.']] } }
      ],
      key: {
        14: ['B', 'Paragraph B: machines pump heat into the streets. "The hotter it gets, the more they are used..."'],
        15: ['H', 'Paragraph H: in Singapore such a building "would never have the chance to cool down".'],
        16: ['E', 'Paragraph E: windows are sealed because "noise and dust from the street would otherwise come in".'],
        17: ['F', 'Paragraph F: instruments showed that mounds do not work in the way described in paragraph C.'],
        18: ['A', 'Paragraph A: savings were passed on "to tenants in the form of lower rents".'],
        19: ['fans', 'Paragraph D: "fans near the base draw in cold air".'],
        20: ['concrete', 'Paragraph D: "The floors are made of concrete... overnight they become thoroughly chilled."'],
        21: ['vents', 'Paragraph D: air "enters the offices through vents near the ground".'],
        22: ['ceiling', 'Paragraph D: "it rises to openings in the ceiling".'],
        23: ['chimneys', 'Paragraph D: "released through a row of tall chimneys on the roof".'],
        24: ['A', 'Paragraph F: "The temperature of the nest rises and falls with that of the surrounding soil."'],
        25: ['D', 'Paragraph F: "Instead it moves back and forth."'],
        26: ['C', 'Paragraph H: each building should begin "with a careful study of the place in which it stands".']
      }
    },
    {
      title: 'The Usefulness of Forgetting',
      paras: [
        'Ask people what they would most like to improve about their minds, and a large number will say their memory. We speak of forgetting as a fault, a leak in the vessel, and as we grow older we watch for it anxiously. The assumption behind this is that a perfect mind would retain everything. I want to suggest that such a mind would be close to useless, and that forgetting, far from being a breakdown of memory, is one of the things that memory is for.',
        'We are not without evidence of what total recall might be like. In the 1920s the Russian psychologist Alexander Luria began to study a journalist, Solomon Shereshevsky, who seemed unable to forget. He could repeat lists of numbers and meaningless syllables years after hearing them once. It sounds like a gift, but Luria\'s account is a sad one. Shereshevsky had trouble following a simple story, because each word set off a crowd of vivid images that got in the way of the meaning. He found it hard to recognise faces, since they changed with every expression. He is reported to have written things down and burned the paper in the hope of being rid of them. What he lacked was the ability to let go of the particular in order to grasp the general.',
        'That ability is what we call understanding. A child who has met a dozen dogs does not need to store every detail of each. She needs to extract what they have in common, and to do so she must discard a great deal: the mud on this one, the red collar on that. Computer scientists have run into the same principle from another direction. A program that is trained to recognise images can learn its examples too well. It memorises every accidental feature, performs perfectly on pictures it has seen, and fails when it is shown a new one. The cure is to make it deliberately lose some of what it has learned.',
        'For most of the last century, forgetting was thought of as something that happens to memories, a slow fading like that of a photograph left in the sun. Neuroscientists now have good reason to think that it is something the brain does. In several species, specific molecules have been identified whose task appears to be to weaken the connections in which memories are held. When these molecules are blocked, the animals remember for longer, but they also find it more difficult to adapt. Mice that have learned the way through a maze and are then prevented from forgetting it will persist in taking the old route after the maze has been altered. The brain, it seems, spends energy on forgetting, and living things seldom spend energy on what does them no good.',
        'None of this will comfort the student who has just walked out of an examination in despair. But even here there is something to be learned from the way in which memory fails. It has been known since the 1880s that newly learned material is lost quickly at first and then more slowly, and that each time we retrieve it, the loss is slowed. What is less often appreciated is that a little forgetting makes the retrieval more valuable. If we go over a page again while it is still fresh, the exercise feels easy and achieves very little. If we wait until it has begun to slip away, the effort of recovering it fixes it far more firmly. Most students do exactly the opposite. They reread, because rereading is comfortable, and they mistake that comfort for knowledge.',
        'It may be objected that all this is out of date. Why should it matter what we forget, when everything can be looked up in seconds? The objection is stronger than some teachers like to admit. There is no particular virtue in carrying around the dates of kings. Yet I think it mistakes the nature of thought. We cannot look up a connection that has never occurred to us, and connections occur only between things that are already in the mind. A doctor who had to search for the meaning of every symptom would never notice that two of them belonged together. The question is not whether to remember but what, and that is a matter of judgement that no machine can exercise on our behalf.',
        'There is a further danger, and it is a social one. Human communities have always depended on a degree of forgetting. Quarrels fade, and foolish things said at nineteen are, in the normal course of events, lost by thirty. A world in which every remark is recorded and can be recovered in an instant is one in which nobody is permitted to change. Some governments have responded by granting citizens a legal right to have old information about them removed from search results. The laws are clumsy, and I doubt whether they can be enforced for long. But the instinct behind them is sound. We have spent several thousand years, from the clay tablet to the data centre, learning how not to forget. We may now have to learn the opposite skill, and it will not come easily.'
      ],
      groups: [
        { t: 'mc', kind: 'Multiple choice', n: [27, 30], qs: {
          27: ['What is the writer\'s main argument in the first paragraph?', ['Older people worry too much about their health.', 'Forgetting is an essential function of memory.', 'Memory can be improved with practice.', 'A perfect memory would be of great benefit.']],
          28: ['The writer refers to Shereshevsky in order to', ['show that a remarkable memory can be learned.', 'question the accuracy of Luria\'s research.', 'illustrate the disadvantages of remembering everything.', 'explain how journalists develop their memories.']],
          29: ['The computer programs in paragraph 3 are similar to Shereshevsky because they', ['have difficulty when dealing with general patterns.', 'cannot recognise familiar images.', 'lose information too quickly.', 'store information in the form of pictures.']],
          30: ['What does the experiment with mice suggest?', ['Mice forget routes more quickly than other animals.', 'Forgetting makes it easier to respond to change.', 'Blocking certain molecules damages the memory.', 'Memories fade gradually if they are not used.']] } },
        { t: 'summary', kind: 'Summary completion (word list)', n: [31, 35], title: 'Forgetting and study', opts: { A: 'effort', B: 'speed', C: 'delay', D: 'familiar', E: 'difficult', F: 'rapidly', G: 'confidence', H: 'steadily', I: 'recall' },
          html: `<p>Research from the nineteenth century showed that we forget new information [[31]] to begin with, and more slowly after that. The process is slowed whenever we [[32]] the information. However, reviewing it too soon is of little value. It is better to [[33]] until some of it has been forgotten, because the [[34]] involved in recovering it makes the memory stronger. Students often prefer to read the same material again, and wrongly believe that they know it because it feels [[35]].</p>` },
        { t: 'yn', kind: 'Yes / No / Not Given', n: [36, 40], items: {
          36: 'Teachers sometimes fail to recognise the strength of an argument against memorising facts.',
          37: 'It is important for people to know the dates of historical events.',
          38: 'Doctors rely too heavily on computers when they examine patients.',
          39: 'Being able to forget past mistakes is beneficial to society.',
          40: 'Laws that allow people to remove information about themselves will be effective in the long term.' } }
      ],
      key: {
        27: ['B', 'Paragraph 1: forgetting "is one of the things that memory is for". D is the assumption that the writer rejects.'],
        28: ['C', 'Paragraph 2: "It sounds like a gift, but Luria\'s account is a sad one." It then lists his difficulties.'],
        29: ['A', 'Paragraph 3: they memorise accidental features and fail with new images. Shereshevsky could not "let go of the particular in order to grasp the general".'],
        30: ['B', 'Paragraph 4: mice that cannot forget keep taking the old route after the maze is altered.'],
        31: ['F', 'Paragraph 5: material "is lost quickly at first and then more slowly".'],
        32: ['I', 'Paragraph 5: "each time we retrieve it, the loss is slowed". Retrieve = recall.'],
        33: ['C', 'Paragraph 5: "If we wait until it has begun to slip away". Wait = delay.'],
        34: ['A', 'Paragraph 5: "the effort of recovering it fixes it far more firmly".'],
        35: ['D', 'Paragraph 5: rereading is comfortable, "and they mistake that comfort for knowledge". It feels familiar.'],
        36: ['YES', 'Paragraph 6: "The objection is stronger than some teachers like to admit."'],
        37: ['NO', 'Paragraph 6: "There is no particular virtue in carrying around the dates of kings."'],
        38: ['NOT GIVEN', 'Paragraph 6 uses an imaginary doctor as an example. It says nothing about how much real doctors use computers.'],
        39: ['YES', 'Paragraph 7: communities "have always depended on a degree of forgetting".'],
        40: ['NO', 'Paragraph 7: "I doubt whether they can be enforced for long."']
      }
    }
  ]
};

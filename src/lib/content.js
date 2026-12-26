// Papers load on demand so the home page stays small.
const L = { 1: () => import('../content/listening/l1.js'), 2: () => import('../content/listening/l2.js'), 3: () => import('../content/listening/l3.js') };
const R = { 1: () => import('../content/reading/r1.js'), 2: () => import('../content/reading/r2.js'), 3: () => import('../content/reading/r3.js') };
export const loadPaper = async (kind, id) => (await (kind === 'listening' ? L : R)[id]()).default;

export const PAPERS = {
  listening: [
    { id: 1, topics: 'Hall hire, a nature reserve, outdoor learning, seaweed farming' },
    { id: 2, topics: 'Moving house, a new library, how students read, the science of queues' },
    { id: 3, topics: 'A walking holiday, a pottery museum, teaching vocabulary, the story of concrete' }],
  reading: [
    { id: 1, topics: 'The pencil, teenage sleep, in defence of boredom' },
    { id: 2, topics: 'The shipping container, buildings that breathe, the usefulness of forgetting' },
    { id: 3, topics: 'Lighthouse lenses, the sand shortage, copies in museums' }],
  writing: [
    { id: 1, topics: 'Line graph on news sources. Essay on homework (opinion)' },
    { id: 2, topics: 'Process of recycling glass. Essay on training teachers (discuss both views)' },
    { id: 3, topics: 'Maps of a village. Essay on traffic (causes and solutions)' },
    { id: 4, topics: 'Bar chart and table on museums. Essay on working from home (do advantages outweigh?)' },
    { id: 5, topics: 'Pie charts on electricity. Essay on spending (two-part question)' },
    { id: 6, topics: 'Table on language learning. Essay on children\'s free time (positive or negative)' }],
  speaking: [
    { id: 1, topics: 'Work, mornings. A teacher who influenced you. Education' },
    { id: 2, topics: 'Your home, the weather. A place you would like to visit. Travel' },
    { id: 3, topics: 'Food, reading. A skill you learned. Practice and talent' },
    { id: 4, topics: 'Your neighbourhood, music. A time you helped someone. Community' },
    { id: 5, topics: 'Transport, photographs. An object that matters to you. Possessions' },
    { id: 6, topics: 'Your home town, free time. A difficult decision. Choice and advice' }]
};

// Where each question type can be practised: [paper, part]. Checked by scripts/check-content.mjs.
export const WHERE = {
  listening: {
    'Form completion': [[1, 1], [2, 1], [3, 1]], 'Table completion': [[2, 1]], 'Note completion': [[1, 4], [2, 4], [3, 4]], 'Flow-chart completion': [[2, 3]],
    'Multiple choice': [[1, 2], [2, 3], [3, 2], [3, 3]], 'Multiple choice (choose two)': [[1, 3], [2, 2]], 'Matching': [[1, 3], [2, 2]],
    'Map labelling': [[1, 2]], 'Plan labelling': [[3, 2]], 'Sentence completion': [[3, 3]], 'Short-answer questions': [[3, 1]] },
  reading: {
    'True / False / Not Given': [[1, 1], [2, 1], [3, 1]], 'Yes / No / Not Given': [[1, 3], [2, 3], [3, 3]], 'Matching headings': [[1, 2], [3, 2]],
    'Matching information': [[2, 2]], 'Matching features': [[1, 2]], 'Matching sentence endings': [[1, 3], [3, 3]],
    'Note completion': [[1, 1]], 'Table completion': [[2, 1]], 'Flow-chart completion': [[2, 1]], 'Summary completion': [[1, 2]], 'Summary completion (word list)': [[2, 3]],
    'Sentence completion': [[3, 1], [3, 2]], 'Diagram label completion': [[2, 2]], 'Multiple choice': [[1, 3], [2, 2], [2, 3], [3, 2], [3, 3]], 'Multiple choice (choose two)': [[2, 2], [3, 2]], 'Short-answer questions': [[3, 1]] }
};

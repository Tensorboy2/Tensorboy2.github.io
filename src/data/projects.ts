export interface Project {
  title: string;
  description: string;
  url: string;
  repo?: string;
  tags?: string[];
}

const gh = (name: string) => `https://github.com/Tensorboy2/${name}`;
const page = (name: string) => `https://tensorboy2.github.io/${name}`;

export const demos: Project[] = [
  {
    title: 'Tiny Chat',
    description: 'A small transformer I trained from scratch on children’s stories, running in the browser with a hand-written forward pass.',
    url: page('tiny-chat'),
    repo: gh('tiny-chat'),
    tags: ['Transformers', 'In-browser inference'],
  },
  {
    title: 'Face Tracker',
    description: 'Real-time face detection from the webcam using BlazeFace and TensorFlow.js.',
    url: page('face-tracker'),
    repo: gh('face-tracker'),
    tags: ['Computer vision', 'TensorFlow.js'],
  },
  {
    title: 'Number Predictor',
    description: 'Pick digits and watch an RNN, GRU, or LSTM learn to predict your next choice, trained live in the browser.',
    url: page('number_predictor'),
    repo: gh('number_predictor'),
    tags: ['Recurrent networks', 'Online learning'],
  },
];

export const fun: Project[] = [
  {
    title: 'Museum CV',
    description: 'A walkable 3D gallery of my work, with a live lattice Boltzmann simulation of flow through a porous medium. You can jump on the bench.',
    url: page('home'),
    repo: gh('home'),
  },
  {
    title: 'Dino Game',
    description: 'A small browser game.',
    url: page('dino-game'),
  },
  {
    title: 'Prank',
    description: 'You have been warned.',
    url: 'https://youtu.be/xvFZjo5PgG0',
  },
  {
    title: 'Mystery video',
    description: 'Formerly hidden behind the old homepage title.',
    url: 'https://youtu.be/jVhlJNJopOQ',
  },
];

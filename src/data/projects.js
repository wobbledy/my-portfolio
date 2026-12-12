import inkWatch from '../imgs/ink-watch.webp';
import budgetBuilder from '../imgs/budget-builder.webp';
import textEditor from '../imgs/text-editor.webp';
import noteTaker from '../imgs/note-taker.webp';
import socialNetwork from '../imgs/social-network-api.webp';
import ecommerce from '../imgs/e-commerce-backend.webp';
import employeeTracker from '../imgs/employee-tracker.webp';
import weather from '../imgs/weather-dashboard.webp';
import motivateMe from '../imgs/motivate-me.webp';
import scheduler from '../imgs/work-day-scheduler.webp';

// Each project has:
//   liveUrl    - where the running app is (leave it out if there's nothing to click)
//   codeUrl    - the GitHub repo
//   comingSoon - true while the project VM isn't running yet. The card says
//                "Live demo coming soon" instead of linking to liveUrl.
//                Delete the line once the demo is up.
//
// GitHub Pages projects use links like '/weather-dashboard/' because they are
// served from the same domain as this site.
const projects = [
  {
    title: 'Ink Watch',
    description:
      'A social site for tattoo lovers: share your ink, browse other people’s work, and find artists near you on a map.',
    tech: ['React', 'GraphQL', 'Apollo', 'MongoDB', 'Google Maps'],
    image: inkWatch,
    team: true,
    liveUrl: 'https://ink-watch.wobbledy.com',
    codeUrl: 'https://github.com/wobbledy/ink-watch-demo',
    comingSoon: true,
  },
  {
    title: 'Budget Builder',
    description:
      'Log expenses through the month and see where the money went, broken down by category with charts, to plan next month’s budget.',
    tech: ['Express', 'Handlebars', 'MySQL', 'Sequelize', 'Chart.js'],
    image: budgetBuilder,
    team: true,
    liveUrl: 'https://budget-builder.wobbledy.com',
    codeUrl: 'https://github.com/SaintOfMirren/Budget-Builder',
    comingSoon: true,
  },
  {
    title: 'Just Another Text Editor',
    description:
      'A text editor that installs as a progressive web app, works offline, and saves what you type to IndexedDB.',
    tech: ['Webpack', 'Workbox', 'IndexedDB', 'PWA', 'Express'],
    image: textEditor,
    liveUrl: 'https://text-editor.wobbledy.com',
    codeUrl: 'https://github.com/wobbledy/text-editor',
    comingSoon: true,
  },
  {
    title: 'Note Taker',
    description: 'Write, save, and delete notes, backed by a small Express API that stores them on the server.',
    tech: ['Node.js', 'Express', 'REST API'],
    image: noteTaker,
    liveUrl: 'https://note-taker.wobbledy.com',
    codeUrl: 'https://github.com/wobbledy/note-taker',
    comingSoon: true,
  },
  {
    title: 'Weather Dashboard',
    description: 'Current conditions and a five-day forecast for any city, with a search history you can click back through.',
    tech: ['JavaScript', 'OpenWeather API', 'Bootstrap'],
    image: weather,
    liveUrl: '/weather-dashboard/',
    codeUrl: 'https://github.com/wobbledy/weather-dashboard',
  },
  {
    title: 'Motivate Me',
    description: 'One click for a random inspirational quote and a song to go with it, to get the day started.',
    tech: ['JavaScript', 'Quotable API', 'iTunes Search API'],
    image: motivateMe,
    team: true,
    liveUrl: '/Motivate-Me/',
    codeUrl: 'https://github.com/wobbledy/Motivate-Me',
  },
  {
    title: 'Work Day Scheduler',
    description: 'An hour-by-hour planner that colors past, present, and future hours and remembers your plans in the browser.',
    tech: ['jQuery', 'Day.js', 'Bootstrap', 'localStorage'],
    image: scheduler,
    liveUrl: '/work-day-scheduler/',
    codeUrl: 'https://github.com/wobbledy/work-day-scheduler',
  },
  {
    title: 'Social Network API',
    description: 'A REST API for a social network: users, thoughts, reactions, and friend lists.',
    tech: ['Node.js', 'Express', 'MongoDB', 'Mongoose'],
    image: socialNetwork,
    codeUrl: 'https://github.com/wobbledy/social-network-api',
  },
  {
    title: 'E-Commerce Backend',
    description: 'The back end for a shop: products, categories, and tags with full create, read, update, and delete routes.',
    tech: ['Node.js', 'Express', 'Sequelize', 'MySQL'],
    image: ecommerce,
    codeUrl: 'https://github.com/wobbledy/e-commerce-backend',
  },
  {
    title: 'Employee Tracker',
    description: 'A command-line app for managing a company’s departments, roles, and employees in MySQL.',
    tech: ['Node.js', 'Inquirer', 'MySQL'],
    image: employeeTracker,
    codeUrl: 'https://github.com/wobbledy/employee-tracker',
  },
];

export default projects;

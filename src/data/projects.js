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
//   category   - 'Full stack', 'Front end' or 'Back end' (used by the filter buttons)
//   liveUrl    - where the running app is (leave it out if there's nothing to click)
//   liveLabel  - text for the live link when it isn't a running app (default "Live demo")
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
    category: 'Full stack',
    description:
      'A social site for tattoo lovers: share your ink, browse other people’s work, and find artists near you on a map.',
    tech: ['React', 'GraphQL', 'Apollo', 'MongoDB', 'Google Maps'],
    image: inkWatch,
    team: true,
    liveUrl: 'https://ink-watch.leone.dev',
    codeUrl: 'https://github.com/wobbledy/ink-watch-demo',
  },
  {
    title: 'Budget Builder',
    category: 'Full stack',
    description:
      'Log expenses through the month and see where the money went, broken down by category with charts, to plan next month’s budget.',
    tech: ['Express', 'Handlebars', 'MySQL', 'Sequelize', 'Chart.js'],
    image: budgetBuilder,
    team: true,
    liveUrl: 'https://budget-builder.leone.dev',
    codeUrl: 'https://github.com/wobbledy/Budget-Builder',
  },
  {
    title: 'Just Another Text Editor',
    category: 'Full stack',
    description:
      'A text editor that installs as a progressive web app, works offline, and saves what you type to IndexedDB.',
    tech: ['Webpack', 'Workbox', 'IndexedDB', 'PWA', 'Express'],
    image: textEditor,
    liveUrl: 'https://text-editor.leone.dev',
    codeUrl: 'https://github.com/wobbledy/text-editor',
  },
  {
    title: 'Note Taker',
    category: 'Full stack',
    description: 'Write, save, and delete notes, backed by a small Express API that stores them on the server.',
    tech: ['Node.js', 'Express', 'REST API'],
    image: noteTaker,
    liveUrl: 'https://note-taker.leone.dev',
    codeUrl: 'https://github.com/wobbledy/note-taker',
  },
  {
    title: 'Weather Dashboard',
    category: 'Front end',
    description: 'Current conditions and a five-day forecast for any city, with a search history you can click back through.',
    tech: ['JavaScript', 'OpenWeather API', 'Bootstrap'],
    image: weather,
    liveUrl: '/weather-dashboard/',
    codeUrl: 'https://github.com/wobbledy/weather-dashboard',
  },
  {
    title: 'Motivate Me',
    category: 'Front end',
    description: 'One click for a random inspirational quote and a song to go with it, to get the day started.',
    tech: ['JavaScript', 'Quotable API', 'iTunes Search API'],
    image: motivateMe,
    team: true,
    liveUrl: '/Motivate-Me/',
    codeUrl: 'https://github.com/wobbledy/Motivate-Me',
  },
  {
    title: 'Work Day Scheduler',
    category: 'Front end',
    description: 'An hour-by-hour planner that colors past, present, and future hours and remembers your plans in the browser.',
    tech: ['jQuery', 'Day.js', 'Bootstrap', 'localStorage'],
    image: scheduler,
    liveUrl: '/work-day-scheduler/',
    codeUrl: 'https://github.com/wobbledy/work-day-scheduler',
  },
  {
    title: 'Social Network API',
    category: 'Back end',
    description: 'A REST API for a social network: users, thoughts, reactions, and friend lists.',
    tech: ['Node.js', 'Express', 'MongoDB', 'Mongoose'],
    image: socialNetwork,
    liveUrl: 'https://social-network-api.leone.dev',
    codeUrl: 'https://github.com/wobbledy/social-network-api',
  },
  {
    title: 'E-Commerce Backend',
    category: 'Back end',
    description: 'The back end for a shop: products, categories, and tags with full create, read, update, and delete routes.',
    tech: ['Node.js', 'Express', 'Sequelize', 'MySQL'],
    image: ecommerce,
    liveUrl: 'https://e-commerce-backend.leone.dev',
    codeUrl: 'https://github.com/wobbledy/e-commerce-backend',
  },
  {
    title: 'Employee Tracker',
    category: 'Back end',
    description: 'A command-line app for managing a company’s departments, roles, and employees in MySQL.',
    tech: ['Node.js', 'Inquirer', 'MySQL'],
    image: employeeTracker,
    liveUrl: '/employee-tracker/',
    liveLabel: 'Watch demo',
    codeUrl: 'https://github.com/wobbledy/employee-tracker',
  },
];

export default projects;

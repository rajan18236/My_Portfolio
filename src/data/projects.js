/**
 * Featured projects.
 *
 * Placeholder rules:
 * - `screenshot`: placeholder images live in /public/projects/ — replace with
 *   actual project screenshots.
 * - `liveUrl` / `repoUrl`: set to null until real URLs exist; the UI renders
 *   disabled buttons for null values and never links to invented URLs.
 * - `features`: only list features that are actually implemented.
 */

// Placeholder screenshots live in /public/projects/ and are served at the
// site root — replace the two SVG files with actual screenshots, keeping the
// names or updating these paths.
const PLACEHOLDER_ECOMMERCE = '/projects/placeholder-Ecommerce.png'
const PLACEHOLDER_CHAT = '/projects/placeholder-chat.svg'

export const projects = [
  {
    id: 'mern-ecommerce',
    title: 'MERN Stack E-commerce Website',
    description:
      'A full-stack e-commerce application developed using the MERN stack. The application allows users to browse products, manage shopping carts, and place orders.',
    // TODO: verify which of these features are implemented before publishing,
    // and remove any that are not.
    features: [
      'User registration and login',
      'Product listing',
      'Shopping cart',
      'Order management',
    ],
    technologies: [
      'React',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'Tailwind CSS',
    ],
    screenshot: PLACEHOLDER_ECOMMERCE,
    liveUrl: "https://ecommerce-application-sfmh.onrender.com", 
    repoUrl: "https://github.com/rajan18236/Ecommerce-Application", 
  },
  {
    id: 'realtime-chat',
    title: 'Real-Time Chat Application',
    description:
      'A real-time messaging application that allows users to communicate with each other through instant messages.',
    // TODO: verify which of these features are implemented before publishing,
    // and remove any that are not.
    features: [
      'User authentication',
      'Real-time messaging',
      'Conversation management',
      'Responsive interface',
    ],
    technologies: [
      'React',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.IO',
    ],
    screenshot: PLACEHOLDER_CHAT, // TODO: replace with the chat app screenshot
    liveUrl: null, // TODO: add the deployed live demo URL
    repoUrl: null, // TODO: add the GitHub repository URL
  },
]

const base = import.meta.env.BASE_URL

export const profile = {
  name: 'Sriram Bathini',
  roles: ['Full Stack Developer', 'Software Developer', 'AI Enthusiast'],
  email: 'Sriramsonu14@gmail.com',
  linkedin: 'https://www.linkedin.com/in/srirambathini',
  github: 'https://github.com/Sriram-bathini09',
  resume: `${base}Sriram_Bathini_Resume.txt`,
}

export const projects = [
  {
    title: 'Smart Clipboard Manager',
    major: true,
    category: 'Major Project | Python Application',
    description:
      'An intelligent clipboard management application that automatically captures, organizes, searches, and manages copied content with AI assistance, image management, analytics, and customizable themes.',
    technologies: ['Python', 'PySide6', 'SQLite', 'Pillow', 'Pyperclip', 'Keyring'],
    github: 'https://github.com/Sriram-bathini09/Clipboard_Project',
    demo: 'https://sriram-bathini09.github.io/Clipboard_Project/',
    preview: '/smart-clipboard-logo.png',
    details: {
      overview: 'Smart Clipboard Manager is a modern Python desktop application that turns copied text and images into a searchable, persistent workspace. It combines automatic clipboard monitoring with a desktop-inspired interface, smart categorization, favorites, analytics, and configurable AI assistance.',
      problem: 'Users repeatedly lose useful copied content, switch between many temporary sources, and have limited options to search or organize clipboard history. Existing basic clipboard tools often lack structured categorization, image support, persistence, and a clear productivity-focused interface.',
      solution: 'The application continuously captures clipboard content locally, stores it in SQLite, detects content categories, and presents text and images in a searchable desktop workspace. It also adds favorites, image previews, analytics, theme switching, secure AI configuration, and explicit confirmation before sending clipboard content to an AI endpoint.',
      features: [
        'Automatic clipboard monitoring',
        'Persistent text and image clipboard history',
        'Search and content filtering',
        'Automatic text, URL, code, and image categorization',
        'Configurable AI Assistant integration',
        'Image gallery and preview',
        'Clipboard analytics',
        'Favorites and pinned items',
        'Dark Mode and Light Mode',
        'Modern desktop-inspired interface',
      ],
      technologies: ['Python', 'PySide6', 'SQLite', 'Pillow', 'Pyperclip', 'Keyring', 'Pytest', 'OpenAI-compatible HTTP API'],
      architecture: 'A modular desktop architecture separates the application shell, clipboard detection, SQLite persistence, theme settings, reusable UI components, image storage, and local configuration. The PySide6 main window owns navigation and actions, while dedicated clipboard and database modules handle content classification and storage.',
      challenges: [
        'Preserving clipboard history and image data reliably across application sessions',
        'Moving legacy clipboard data safely from archived JSON storage into SQLite',
        'Keeping API keys out of JSON configuration while supporting configurable AI providers',
        'Building reusable Qt components with consistent elevation and light/dark themes',
      ],
      screenshots: [
        { title: 'Desktop Workspace', caption: 'A desktop-first dashboard with clipboard categories and recent activity.' },
        { title: 'Clipboard Library', caption: 'Searchable text and image history with copy, pin, and delete actions.' },
      ],
      future: [
        'Additional export and backup controls',
        'Custom categorization rules',
        'Smarter AI summaries and workflow suggestions',
        'Advanced analytics and usage trends',
        'Cross-platform packaging and installer support',
      ],
    },
  },
  {
    title: 'Food Ordering',
    description: 'A JavaScript food ordering interface for exploring menu items and managing an ordering experience.',
    technologies: ['JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/Sriram-bathini09/food-ordering-project',
    demo: 'https://sriram-bathini09.github.io/food-ordering-project/',
  },
  {
    title: 'Calculator',
    description: 'A simple interactive calculator project demonstrating frontend logic and user interface interactions.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Sriram-bathini09/calculator-project',
    demo: 'https://sriram-bathini09.github.io/calculator-project/',
  },
  {
    title: 'Todo List',
    description: 'A task management interface for creating, completing, and organizing everyday work.',
    technologies: ['JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/Sriram-bathini09/todo-list-project',
    demo: 'https://sriram-bathini09.github.io/todo-list-project/',
  },
  {
    title: 'ShopEasy',
    description: 'A full-stack e-commerce application with product browsing, cart, checkout, order management, and an admin dashboard.',
    technologies: ['Python', 'Flask', 'HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Sriram-bathini09/Shopeasy_full_project',
    demo: 'https://shopeasy-store.onrender.com/',
  },
]

export const skillGroups = [
  { category: 'Frontend', accent: 'violet', skills: ['HTML', 'CSS', 'JavaScript', 'React.js'] },
  { category: 'Backend', accent: 'cyan', skills: ['Java', 'Node.js', 'Express.js'] },
  { category: 'Database', accent: 'emerald', skills: ['MongoDB', 'MySQL'] },
  { category: 'Tools', accent: 'amber', skills: ['Git', 'GitHub', 'VS Code'] },
  { category: 'Emerging Tech', accent: 'pink', skills: ['Python', 'Power BI', 'Generative AI'] },
]

// ─── Personal Info ────────────────────────────────────────────────────────────
export const personalInfo = {
  name: 'Shobhit Jain',
  email: 'shobhitj1805@gmail.com',
  phone: '+91 8815879819',
  location: 'Indore, Madhya Pradesh, India',
  photo: '/shobhit.png',
  resume: '/ShobhitJain_Resume.pdf',
  links: {
    github:     'https://github.com/Shobhit1805',
    linkedin:   'https://www.linkedin.com/in/shobhit-jain1805/',
    email:      'mailto:shobhitj1805@gmail.com',
    leetcode:   'https://leetcode.com/u/Shobhit_Jain18/',
    codeforces: 'https://codeforces.com/profile/shojain1805',
    codechef:   'https://www.codechef.com/users/shojai1805',
  },
}

// ─── Hero Stats Bar ───────────────────────────────────────────────────────────
export const heroStats = [
  { iconKey: 'code',       value: '1000+',    label: 'DSA Problems Solved' },
  { iconKey: 'leetcode',   value: '1909',     label: 'LeetCode Rating · Knight' },
  { iconKey: 'trending',   value: 'Top 4.45%', label: 'Global Ranking on LeetCode' },
  { iconKey: 'codeforces', value: '1536',     label: 'Codeforces Peak Rating' },
  { iconKey: 'codechef',   value: '1795',     label: 'CodeChef Peak Rating' },
]

// ─── About ────────────────────────────────────────────────────────────────────
export const aboutPoints = [
  'Full stack developer, backend-leaning',
  'Passionate about system design, APIs & databases',
  'Production experience with AWS deployment',
  'Always learning and building in public',
]

// ─── Core Expertise ───────────────────────────────────────────────────────────
export const expertise = [
  { title: 'Backend',          tags: ['Node.js', 'Express.js', 'REST APIs', 'JWT Auth', 'Socket.io'] },
  { title: 'Databases',        tags: ['MongoDB', 'MySQL', 'Mongoose', 'Data Modeling'] },
  { title: 'System Design',    tags: ['Scalability', 'Architecture', 'API Design', 'Caching'] },
  { title: 'Frontend',         tags: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Redux Toolkit'] },
  { title: 'Tools & Cloud',    tags: ['AWS EC2', 'Nginx', 'PM2', 'Git', 'Postman'] },
  { title: 'CS Fundamentals',  tags: ['DSA', 'OOP', 'DBMS', 'OS'] },
]

// ─── Projects ─────────────────────────────────────────────────────────────────
// To add a project: append a new object here — grid re-renders automatically.
// image: drop screenshot in public/projects/ and reference it here.
// If image is missing/fails, the emoji shows as fallback.
export const projects = [
  {
    name:      'AlgoMates',
    featured:  true,
    emoji:     '🔗',
    image:     '/projects/algomates.png',
    desc:      'Developer networking platform with 15+ REST APIs across auth, connections, real-time chat, and payments.',
    tags:      ['React', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'AWS', 'Razorpay'],
    liveUrl:   'https://algomates.online/login/',
    githubUrl: 'https://github.com/Shobhit1805/AlgoMates',
  },
  {
    name:      'Rythmix',
    featured:  false,
    emoji:     '🎵',
    image:     '/projects/rythmix.png',
    desc:      'Responsive Spotify-style music streaming interface with centralized state management and custom audio player.',
    tags:      ['React', 'Tailwind CSS', 'Context API', 'Framer Motion'],
    liveUrl:   'https://rythmix-project.vercel.app/',
    githubUrl: 'https://github.com/Shobhit1805/Rythmix-Project',
  },
  // ── Add your next project here ──────────────────────────────────────────────
  // {
  //   name:      'Project Name',
  //   featured:  false,
  //   emoji:     '🚀',
  //   image:     '/projects/project.png',
  //   desc:      'Short description.',
  //   tags:      ['Tech1', 'Tech2'],
  //   liveUrl:   'https://...',
  //   githubUrl: 'https://github.com/Shobhit1805/...',
  // },
]

// ─── Competitive Programming ──────────────────────────────────────────────────
export const cpStats = [
  { value: '1000+', label: 'DSA Solved',           iconKey: 'code' },
  { value: '1909',  label: 'LeetCode\nKnight',      iconKey: 'leetcode' },
  { value: '1536',  label: 'Codeforces\nPeak',      iconKey: 'codeforces' },
  { value: '1795',  label: 'CodeChef\nPeak',        iconKey: 'codechef' },
  { value: '4.45%', label: 'Global Rank\nLeetCode', iconKey: 'trending' },
]

export const platforms = [
  { name: 'LeetCode',   iconKey: 'leetcode',   url: 'https://leetcode.com/u/Shobhit_Jain18/' },
  { name: 'Codeforces', iconKey: 'codeforces', url: 'https://codeforces.com/profile/shojain1805' },
  { name: 'CodeChef',   iconKey: 'codechef',   url: 'https://www.codechef.com/users/shojai1805' },
  { name: 'GitHub',     iconKey: 'github',     url: 'https://github.com/Shobhit1805' },
  { name: 'LinkedIn',   iconKey: 'linkedin',   url: 'https://www.linkedin.com/in/shobhit-jain1805/' },
]

// ─── Achievements ─────────────────────────────────────────────────────────────
export const achievements = [
  {
    emoji:    '🏆',
    rank:     'Rank 20 (Finals)',
    event:    'Shaastra Programming Contest',
    venue:    'IIT Madras · 3500+ participants',
    certUrl:  'https://drive.google.com/file/d/12oT1qFf9NPekJDGBtkYTUMgQJx-f2rOE/view?usp=sharing',
  },
  {
    emoji:    '🛡️',
    rank:     'Rank 1251',
    event:    "IICPC Codefest '26",
    venue:    'National · 13,000+ participants',
    certUrl:  'https://drive.google.com/file/d/1We4DIbqMmGJuJiLcFSxeEZRAJWrr9dz7/view?usp=drive_link',
  },
  {
    emoji:    '⭐',
    rank:     'Runner-Up',
    event:    'DevCraft Hackathon',
    venue:    'IIT Indore · E-Summit',
    certUrl:  'https://drive.google.com/file/d/11-IIN701MHnQMCA63Q6IPTPW2FbLki0m/view?usp=drive_link',
  },
  {
    emoji:    '🎯',
    rank:     'Top 30 Teams',
    event:    'SIH Internal Hackathon',
    venue:    '300+ teams',
    certUrl:  null,
  },
]

// ─── Experience ───────────────────────────────────────────────────────────────
export const experience = [
  {
    role:      'Frontend Developer',
    org:       'E-Cell, IET DAVV',
    period:    'Dec 2024 – May 2025',
    stack:     'React.js · TailwindCSS · Framer Motion',
    liveUrl:   'https://website-ecell.vercel.app/',
    githubUrl: 'https://github.com/Shobhit1805/Esummit-Page',
    points: [
      'Rebuilt the official website from scratch using a modern React and TailwindCSS stack.',
      'Improved page load time by 40% and reduced interaction latency through optimized components.',
      'Enhanced UX with responsive design and smooth animations using Framer Motion.',
    ],
  },
]

// ─── Co-Curricular ────────────────────────────────────────────────────────────
export const coActivities = [
  {
    role:   'Events & Marketing Lead',
    org:    'E-Cell, IET DAVV',
    period: '2023 – 2025',
    points: [
      'Organized 5+ campus events with 2000+ attendees.',
      'Raised INR 3.5L through grants and sponsorships.',
      'Managed recruitment drive for 600+ participants, selecting top 10%.',
    ],
  },
]

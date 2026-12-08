// All portfolio content lives here, so updating the site means editing this one file.

export const profile = {
  name: 'Sathvik Dandu',
  firstName: 'Sathvik',
  lastName: 'Dandu',
  role: 'Software Engineer',
  location: 'Hyderabad, India',
  intro:
    'Software engineer in Hyderabad. I build full-stack products and I’m happiest where data, AI and a clear interface meet.',
  email: 'dsathvik204@gmail.com',
  github: 'https://github.com/Sathvik-Dandu',
  linkedin: 'https://www.linkedin.com/in/sathvik-dandu/',
  resume:
    'https://www.canva.com/design/DAGVZJWvK1o/ebli4POOsND0NrXcUEmF8A/edit?utm_content=DAGVZJWvK1o&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton',
};

export const projects = [
  {
    title: 'CertiChain',
    kind: 'Tamper-proof certificate verification',
    summary:
      'Verifies certificates by storing each one’s SHA-256 fingerprint on Ethereum and the document itself on IPFS, so a tampered copy no longer matches. An AI-assisted check helps flag likely forgeries.',
    stack: ['Ethereum', 'IPFS', 'SHA-256', 'AI fraud detection'],
    github: 'https://github.com/Sathvik-Dandu/Certichain',
    live: 'https://certiichain.vercel.app/',
    visual: 'chain',
  },
  {
    title: 'CrushIt File Forge',
    kind: 'Compress a file, share it by QR code',
    summary:
      'Compresses a file and generates a QR code for it, so moving it from one device to another takes a single scan.',
    stack: ['React', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    github: 'https://github.com/Sathvik-Dandu/crushit-file-forge',
    live: 'https://crushitt.netlify.app/',
    visual: 'image',
  },
  {
    title: 'CarbonCalc',
    kind: 'Vehicle emissions, estimated and explained',
    summary:
      'Takes a vehicle’s specifications, estimates its CO₂ emissions with a machine learning model, and visualizes the results.',
    stack: ['Python', 'Streamlit', 'Pandas', 'scikit-learn'],
    github: 'https://github.com/Sathvik-Dandu/CarbonCalc',
    live: 'https://carboncalc-ml.streamlit.app/',
    visual: 'bars',
  },
];

// Newest first. `lane: 1` draws the entry on a side branch that merges back into the main line.
export const history = [
  {
    id: 'swe',
    when: '2026 – now',
    title: 'Software Engineer',
    place: 'Hyderabad',
    note: 'Building and shipping production software full time.',
    current: true,
  },
  {
    id: 'btech',
    when: '2022 – 2026',
    title: 'B.Tech, Computer Science and Engineering',
    place: 'Malla Reddy University, Hyderabad',
    note: 'Graduated with a CGPA of 9.25.',
  },
  {
    id: 'intern',
    when: '2024',
    title: 'Web and marketing intern',
    place: 'Digital Connect',
    note: 'Worked on client websites alongside content and digital marketing campaigns.',
    lane: 1,
  },
  {
    id: 'inter',
    when: '2020 – 2022',
    title: 'Intermediate, MPC',
    place: 'Narayana Junior College, Kukatpally',
    note: 'Scored 97.9%.',
  },
  {
    id: 'school',
    when: '2007 – 2020',
    title: 'Secondary school',
    place: 'Vignan Global Gen School, Madinaguda',
    note: 'Scored 92.4%.',
  },
];

export const toolkit = [
  { group: 'Languages', items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'C'] },
  { group: 'Web', items: ['React', 'Node.js', 'Express', 'MERN stack', 'Tailwind CSS', 'WordPress'] },
  { group: 'Data and AI', items: ['MySQL', 'MongoDB', 'Supabase', 'Pandas', 'scikit-learn'] },
  { group: 'Platforms', items: ['AWS', 'Salesforce', 'Ethereum', 'IPFS'] },
  { group: 'Also', items: ['SEO', 'Digital marketing', 'Canva'] },
];

export const credentials = [
  { title: 'Agentforce Specialist', issuer: 'Salesforce' },
  {
    title: 'Python Essentials 1',
    issuer: 'Cisco Networking Academy',
    href: 'https://drive.google.com/file/d/14qV3GFa7x49zMlq_glrumKiEfHz5qDdL/view?usp=drive_link',
  },
  {
    title: 'Python Essentials 2',
    issuer: 'Cisco Networking Academy',
    href: 'https://drive.google.com/file/d/1sgGRHwOKmzPI6mw79Af8dZTOySsOPLtZ/view?usp=sharing',
  },
  {
    title: 'Programming in Java',
    issuer: 'NPTEL',
    href: 'https://drive.google.com/file/d/1rOtWWyNIq0RVM0PmCZTUfFpM7BP3r7o3/view?usp=sharing',
  },
  {
    title: 'Python Data Structures',
    issuer: 'Coursera',
    href: 'https://drive.google.com/file/d/1jzq6KseZ8bixUOx7_mK4CYKwvTSScVWe/view?usp=sharing',
  },
  {
    title: 'Programming Fundamentals',
    issuer: 'Coursera',
    href: 'https://drive.google.com/file/d/1-wspQob8zoYz-2cnwyzcj6hZAe5ONG8G/view?usp=sharing',
  },
];

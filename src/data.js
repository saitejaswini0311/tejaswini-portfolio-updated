// Edit this file to update the portfolio's visible content.
// The resume PDF is configured separately in resume-config.js.
export const profile = {
  name: 'Edara Sai Tejaswini',
  eyebrow: 'COMPUTER SCIENCE UNDERGRADUATE · CLASS OF 2027',
  headline: 'Building practical software with thoughtful engineering.',
  description: 'Computer Science undergraduate at SRM AP University with a strong foundation in Python, Data Structures, Algorithms, and DBMS. Hands-on experience in software and web application development.',
  email: 'edarasaitejaswini@gmail.com',
  phone: '+91 9296752090',
  github: 'https://github.com/saitejaswini0311',
  linkedin: 'https://www.linkedin.com/in/edara-sai-tejaswini-b16b71290/',
};
export const highlights = [
  {number:'03',label:'Featured projects'},
  {number:'02',label:'Internship experiences'},
  {number:'04',label:'Certifications'},
];
export const projects = [
  {number:'01',name:'Recipe Finder Web Application',category:'WEB DEVELOPMENT',year:'Oct 2025',description:'Flask-based recipe discovery platform with 79 recipes across six categories.',bullets:['Built a Flask-based recipe platform with 79 recipes in 6 categories and ingredient-based search and filtering.','Validated search and filtering through 10,000 test executions, achieving a 100% pass rate under tested conditions.','Integrated user authentication and favorites management to save, view, and remove recipes.'],tags:['Python','Flask','Authentication'],github:'https://github.com/saitejaswini0311/Recipe-Finder',accent:'purple'},
  {number:'02',name:'Cloud-Based Rural Banking System',category:'CLOUD & FULL-STACK',year:'Feb 2026',description:'Cloud-based banking application for accounts, transactions and loan requests.',bullets:['Built a banking application supporting account management, deposits, withdrawals, fund transfers, and loan requests.','Integrated JWT authentication and a manager dashboard for accounts, transactions, and loan approvals.','Deployed the full-stack banking application on AWS, as described in the resume.'],tags:['AWS','React','Node.js','Express.js','JWT'],github:'https://github.com/saitejaswini0311/rural-banking-system',accent:'blue'},
  {number:'03',name:'Real-Time Intrusion Detection System',category:'NETWORK SECURITY',year:'Mar 2026',description:'Real-time monitoring dashboard across four simulated network nodes.',bullets:['Implemented a network monitoring dashboard tracking activity across 4 simulated nodes.','Configured DDoS, brute-force, port-scanning, and SQL-injection attack scenarios.','Automated traffic simulation generating 10–59 packets every 2 seconds with a 30% attack-generation probability.'],tags:['Python','Networking','Security'],github:'https://github.com/saitejaswini0311/real-time-intrusion-detection-system',accent:'cyan'},
];
export const experiences = [
  {role:'Full Stack Web Development Intern',org:'Edunet Foundation',date:'Jun – Aug 2025',points:['Developed a full-stack Medicine and Blood Donation Finder for donor discovery, eligibility verification, and donation requests.','Developed 7+ REST APIs using Node.js, Express.js, and MongoDB, with JWT authentication.','Automated donor eligibility validation and executed 7,000 test cases with a 100% pass rate across seven predefined scenarios.']},
  {role:'AI Research Intern',org:'SRM AP University',date:'Jun – Jul 2025',points:['Worked with BHASHINI APIs for speech recognition and multilingual translation across 12+ Indian languages.','Contributed to 5+ technical presentations and research reports on Speech-to-Text, NLP, and multilingual AI applications.','Evaluated speech recognition, machine translation, and LLM technologies for multilingual text processing.']},
];
export const skills = [
  {title:'Languages',items:['Python','C','C++','JavaScript']},
  {title:'Web technologies',items:['React.js','Node.js','Express.js','Flask','HTML','CSS']},
  {title:'Databases',items:['MySQL','MongoDB']},
  {title:'Core concepts',items:['Data Structures','Algorithms','DBMS','OOP','REST APIs']},
];
export const education = [
  {school:'SRM AP University',degree:'B.Tech in Computer Science and Engineering',date:'2023 – 2027',score:'CGPA 8.35'},
  {school:'Sri Chaitanya Junior College',degree:'Class XII, Intermediate',date:'2021 – 2023',score:'CGPA 9.57'},
  {school:"Dr. K.K.R’s Gowtham School",degree:'Class X, SSC',date:'2021',score:'CGPA 10'},
];
export const certifications = [
  {title:'SAP Generative AI Developer Certification',issuer:'SAP',date:'May 2026 – May 2027'},
  {title:'MongoDB Certified Associate Developer',issuer:'MongoDB, Inc.',date:'Apr 2026'},
  {title:'Oracle Certified Professional: Java SE 17 Developer',issuer:'Oracle',date:'Feb 2026'},
  {title:'Full Stack Web Development Internship Completion',issuer:'Edunet Foundation',date:'Jun 2025 – Aug 2025'},
];

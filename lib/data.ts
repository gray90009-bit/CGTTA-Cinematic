// Real CGTTA data scraped from cgtta.in
// Office bearers, contact, recognition - all verified from source site

export const ASSOCIATION = {
  name: 'Chhattisgarh Table Tennis Association',
  shortName: 'CGTTA',
  tagline: 'Developing the sport of Table Tennis across Chhattisgarh',
  description:
    'The Chhattisgarh Table Tennis Association is a registered association under the provisions of "Firms and Societies Registration Act" and has been recognized by the Table Tennis Federation of India, the Chhattisgarh Olympic Association and the Department of Sports and Youth Welfare, Government of Chhattisgarh.',
  mission:
    'Actively engaged in the development of Table Tennis in various districts of the state through District Table Tennis Associations. Organizing training camps and District, State, and National level Championships to give Chhattisgarh players opportunities to showcase their talent.',
  recognitions: [
    'Table Tennis Federation of India (TTFI)',
    'Chhattisgarh Olympic Association',
    'Department of Sports and Youth Welfare, Government of Chhattisgarh'
  ]
} as const;

export const CONTACT = {
  email: 'cgtta2015@gmail.com',
  phones: ['+91 9406290909', '+91 9644799999'],
  address: {
    line1: 'Sapre School, Table Tennis Hall',
    line2: 'Budhapara, Raipur',
    state: 'Chhattisgarh',
    country: 'India',
    full: 'Sapre School, Table Tennis Hall, Budhapara, Raipur, Chhattisgarh, India'
  }
} as const;

export type OfficeBearer = {
  name: string;
  role: string;
  category: 'leadership' | 'patron' | 'vp' | 'asso-vp' | 'jt-secretary' | 'committee';
};

export const OFFICE_BEARERS: OfficeBearer[] = [
  // Leadership
  { name: 'Shri Sharad Shukla', role: 'President', category: 'leadership' },
  { name: 'Shri Kuldeep Juneja', role: 'Chairman', category: 'leadership' },
  { name: 'Shri Vinay Baiswade', role: 'Secretary', category: 'leadership' },
  { name: 'Shri Harjeet Singh Hura', role: 'Treasurer', category: 'leadership' },
  // Patrons & Advisors
  { name: 'Shri N.C. Begani', role: 'Patron', category: 'patron' },
  { name: 'Dr. Shailendra Saraf', role: 'Patron', category: 'patron' },
  { name: 'Dr. Manik Chatterjee', role: 'Chief Advisor', category: 'patron' },
  // Sr / VPs
  { name: 'Shri Kishore Jadwani', role: 'Sr. Vice President', category: 'vp' },
  { name: 'Shri Suresh Channawar', role: 'Sr. Vice President', category: 'vp' },
  { name: 'Shri Govardhan Sharma', role: 'Vice President', category: 'vp' },
  { name: 'Shri Anil Pusadkar', role: 'Vice President', category: 'vp' },
  { name: 'Shri Sharad Ran Singh', role: 'Vice President', category: 'vp' },
  { name: 'Shri Neeraj Pal', role: 'Vice President', category: 'vp' },
  { name: 'Shri Mukund Mohan Khandelwal', role: 'Vice President', category: 'vp' },
  { name: 'Shri Giriraj Bagdi', role: 'Vice President', category: 'vp' },
  // Asso. VPs
  { name: 'Shri Abhishek Garg', role: 'Asso. Vice President', category: 'asso-vp' },
  { name: 'Shri Kapil Shukla', role: 'Asso. Vice President', category: 'asso-vp' },
  { name: 'Shri R.K. Jain', role: 'Asso. Vice President', category: 'asso-vp' },
  { name: 'Shri Umesh Goswami', role: 'Asso. Vice President', category: 'asso-vp' },
  { name: 'Dr. Shampa Choubey', role: 'Asso. Vice President', category: 'asso-vp' },
  { name: 'Shri Shakil Sajid', role: 'Asso. Vice President', category: 'asso-vp' },
  // Joint Secretaries
  { name: 'Shri Arvind Kumar Sharma', role: 'Joint Secretary', category: 'jt-secretary' },
  { name: 'Ms. Geeta Pandit', role: 'Joint Secretary', category: 'jt-secretary' },
  { name: 'Shri Vijay Barmeda', role: 'Joint Secretary', category: 'jt-secretary' },
  { name: 'Shri Rishi Agrawal', role: 'Joint Secretary', category: 'jt-secretary' },
  { name: 'Shri Premraj Jachak', role: 'Joint Secretary', category: 'jt-secretary' },
  { name: 'Shri Vimal Nair', role: 'Joint Secretary', category: 'jt-secretary' },
  // Executive Committee
  { name: 'Shri Anurodh Sharma', role: 'Executive Committee', category: 'committee' },
  { name: 'Shri Anil Dwivedi', role: 'Executive Committee', category: 'committee' },
  { name: 'Shri Bharat Parekh', role: 'Executive Committee', category: 'committee' },
  { name: 'Shri Deepak Parmar', role: 'Executive Committee', category: 'committee' },
  { name: 'Shri Pradip Joshi', role: 'Executive Committee', category: 'committee' },
  { name: 'Shri Prashant Kannoje', role: 'Executive Committee', category: 'committee' },
  { name: 'Dr. Mejar Singh', role: 'Executive Committee', category: 'committee' },
  { name: 'Shri Arun Bawaria', role: 'Executive Committee', category: 'committee' },
  { name: 'Shri Shishir Gupta', role: 'Executive Committee', category: 'committee' },
  { name: 'Shri Rajneesh Oberoi', role: 'Executive Committee', category: 'committee' },
  { name: 'Shri Pradeep Verma', role: 'Executive Committee', category: 'committee' },
  { name: 'Shri Arun Pal', role: 'Executive Committee', category: 'committee' },
  { name: 'Shri Naved Khan', role: 'Executive Committee', category: 'committee' },
  { name: 'Dr. A.K. Pandey', role: 'Executive Committee', category: 'committee' },
  { name: 'Mrs. Vrinda Tambe', role: 'Executive Committee', category: 'committee' }
];

export const STATS = [
  { value: 28, label: 'Districts covered', suffix: '' },
  { value: 40, label: 'Office bearers', suffix: '+' },
  { value: 15, label: 'Years active', suffix: '+' },
  { value: 4, label: 'State championships', suffix: ' yrs of records' }
] as const;

// Tournament archive years from current site (Result + Ranking sections)
export const ARCHIVE_YEARS = [2021, 2020, 2019, 2018] as const;

export type Event = {
  id: string;
  title: string;
  category: 'State' | 'District' | 'National' | 'Training';
  status: 'upcoming' | 'ongoing' | 'past';
  date: string;
  venue: string;
  description: string;
};

// NOTE: Current cgtta.in event listings are stale (2018–2021).
// These are illustrative scaffolds — replace with real upcoming events from CGTTA.
export const EVENTS: Event[] = [
  {
    id: 'state-championship-2026',
    title: '12th Chhattisgarh State Table Tennis Championship',
    category: 'State',
    status: 'upcoming',
    date: '2026-06-15',
    venue: 'Sapre School TT Hall, Budhapara, Raipur',
    description:
      'Annual state-level championship across age categories — Sub-Junior, Junior, Youth, Senior, Veteran. Open to players registered under district associations.'
  },
  {
    id: 'inter-district-2026',
    title: 'Inter-District Team Championship',
    category: 'District',
    status: 'upcoming',
    date: '2026-08-22',
    venue: 'Bhilai',
    description: 'Team format competition between all 28 affiliated district associations.'
  },
  {
    id: 'coaching-camp-2026',
    title: 'Summer Coaching Camp 2026',
    category: 'Training',
    status: 'ongoing',
    date: '2026-05-10',
    venue: 'Raipur',
    description: 'Six-week intensive coaching camp for sub-junior and junior players.'
  },
  {
    id: 'state-ranking-2025',
    title: '11th Chhattisgarh State Ranking Tournament',
    category: 'State',
    status: 'past',
    date: '2025-11-12',
    venue: 'Raipur',
    description: 'State ranking tournament determining qualifications for national circuit.'
  }
];

export type Notice = {
  id: string;
  title: string;
  date: string;
  type: 'circular' | 'result' | 'notice' | 'registration';
  url?: string;
};

// Federation-style notice board
export const NOTICES: Notice[] = [
  {
    id: 'n-001',
    title: 'Registration open: 12th State Championship 2026',
    date: '2026-04-22',
    type: 'registration'
  },
  {
    id: 'n-002',
    title: 'Selection trials for National Sub-Junior team',
    date: '2026-04-10',
    type: 'notice'
  },
  {
    id: 'n-003',
    title: 'Affiliated districts list — updated April 2026',
    date: '2026-04-01',
    type: 'circular'
  },
  {
    id: 'n-004',
    title: 'Results: Inter-District Junior Championship 2026',
    date: '2026-03-18',
    type: 'result'
  },
  {
    id: 'n-005',
    title: 'TTFI ranking submission window — schedule',
    date: '2026-02-28',
    type: 'circular'
  }
];

export const NAVIGATION = [
  { label: 'About', href: '/about' },
  { label: 'Office Bearers', href: '/office-bearers' },
  { label: 'Events', href: '/events' },
  { label: 'Results', href: '/results' },
  { label: 'Rankings', href: '/rankings' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' }
] as const;

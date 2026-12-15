(function (global) {
  const EVENTS_KEY = 'cems_events';
  const REGS_KEY = 'cems_registrations';
  const ANN_KEY = 'cems_announcements';
  const COLLEGE_KEY = 'cems_college';
  const VERSION_KEY = 'cems_seed_version';
  const CURRENT_VERSION = 'ssgmce-2026-v2';

  const INITIAL_COLLEGE_CONFIG = {
    sanstha: "Shri Gajanan Shikshan Sanstha's",
    name: 'Shri Sant Gajanan Maharaj College of Engineering, Shegaon',
    affiliation: 'An Autonomous Institution | NAAC "A+" Accredited | Estd. 1983 | Affiliated to SGBAU, Amravati',
    address: 'Shegaon - 444203, Dist. Buldhana, Maharashtra, India',
    phone: '+91-8669638081/82',
    email: 'principal@ssgmce.ac.in'
  };

  const OFFICIAL_DEPARTMENTS = [
    {
      name: 'Computer Science and Engineering',
      short: 'CSE',
      icon: 'fa-laptop-code',
      programs: 'B.Tech (120) • M.Tech (18) • Ph.D.',
      code: '110124210',
      highlight: 'Intel Unnati AI & Deep Learning Lab, CSESA, Coding Club & Pursuit Hackathon (26 placed in 2025-26)'
    },
    {
      name: 'Information Technology',
      short: 'IT',
      icon: 'fa-network-wired',
      programs: 'B.Tech (60) • Ph.D. Research Centre',
      code: '110124610',
      highlight: 'ITSA DevSprint, Center of Excellence, CyberShield CTF & Generative AI Bootcamps (22 placed in 2025-26)'
    },
    {
      name: 'Electronics and Telecommunication Engg.',
      short: 'EXTC',
      icon: 'fa-microchip',
      programs: 'B.Tech (120) • M.Tech Digital Electronics (18) • Ph.D.',
      code: '110137210',
      highlight: 'ICICGR International Conference, VLSI, IoT & Embedded Systems (114 placed in 2025-26)'
    },
    {
      name: 'Electrical Engineering (Electronics & Power)',
      short: 'EE (E&P)',
      icon: 'fa-bolt',
      programs: 'B.Tech (60) • M.Tech Power System (18) • Ph.D.',
      code: '110135610',
      highlight: 'High Voltage Lab, Smart Grids & Renewable Power Systems (60 placed in 2025-26)'
    },
    {
      name: 'Mechanical Engineering',
      short: 'MECH',
      icon: 'fa-gears',
      programs: 'B.Tech (60) • M.Tech Adv. Mfg. (18) • Ph.D.',
      code: '110161210',
      highlight: 'Robotics Arena, RoboClash, CAD/CAM & Thermal Research (68 placed in 2025-26)'
    },
    {
      name: 'Master of Business Administration (MBA)',
      short: 'MBA',
      icon: 'fa-briefcase',
      programs: 'MBA (60, Est. 1994) • Ph.D.',
      code: '110110110',
      highlight: 'Marketing, Finance, HR & Operations • Parishkriti & Prakalpakruti (19 placed in 2025-26)'
    },
    {
      name: 'Applied Science and Humanities',
      short: 'ASH',
      icon: 'fa-atom',
      programs: 'First Year Engineering (Est. 1983-84) • Ph.D.',
      code: 'CORE-FE',
      highlight: 'Engineering Physics, Chemistry, Mathematics & Communication Skills Foundation'
    }
  ];

  const ACTIVITY_PHOTOS = [
    {
      id: 'act-1',
      title: 'ITSA Presents DevSprint: Certificate & Prize Distribution',
      category: 'ITSA & Tech Clubs',
      date: '2026',
      venue: 'SSGMCE Campus Seminar Hall',
      department: 'Information Technology & CSE',
      image: '/assets/activities/itsadevsprint-ceremony.jpg',
      caption: 'Faculty mentor and student achievers displaying certificates during the ITSA DevSprint technical coding & development competition at SSGMCE, Shegaon.'
    },
    {
      id: 'act-2',
      title: 'Student Forum & Departmental Gathering',
      category: 'Campus Life',
      date: '2026',
      venue: 'SSGMCE Auditorium / Seminar Hall',
      department: 'Campus Wide',
      image: '/assets/activities/seminar-hall-gathering.jpg',
      caption: 'Students participating in the SSGMCE institutional seminar and student body ceremony.'
    },
    {
      id: 'act-3',
      title: 'SSGMCE Student Innovators & Event Cohort',
      category: 'Campus Life',
      date: '2026',
      venue: 'SSGMCE Academic Block',
      department: 'Computer Science & IT',
      image: '/assets/activities/student-cohort-team.jpg',
      caption: 'Enthusiastic SSGMCE engineering students and student coordinators celebrating a successful technical event.'
    },
    {
      id: 'act-4',
      title: 'Intel Unnati AI & Deep Learning Lab — Smart Board Session',
      category: 'AI & Deep Learning Lab',
      date: '28 Sep 2026',
      venue: 'AI & Deep Learning Lab, SSGMCE Shegaon',
      department: 'Computer Science and Engineering',
      image: '/assets/activities/ai-lab-coding-lecture.jpg',
      caption: 'Live coding demonstration and technical mentoring on AI & Deep Learning workflows inside the EdGate / Intel Unnati laboratory.'
    },
    {
      id: 'act-5',
      title: 'Hands-On Programming & AI Bootcamp Practical',
      category: 'Workshops & Seminars',
      date: '28 Sep 2026',
      venue: 'Computing Lab, SSGMCE Shegaon',
      department: 'Computer Science and Engineering',
      image: '/assets/activities/ai-lab-hands-on.jpg',
      caption: 'Students building and debugging software solutions during the practical lab session.'
    },
    {
      id: 'act-6',
      title: 'AI & Deep Learning Lab — Batch Session I',
      category: 'AI & Deep Learning Lab',
      date: '28 Sep 2026',
      venue: 'Intel Unnati AI Lab, SSGMCE Shegaon',
      department: 'Computer Science and Engineering',
      image: '/assets/activities/ai-lab-session-1.jpg',
      caption: 'Full-capacity student participation in the Artificial Intelligence & Deep Learning Solutions lab at SSGMCE.'
    },
    {
      id: 'act-7',
      title: 'AI & Deep Learning Lab — Batch Session II',
      category: 'AI & Deep Learning Lab',
      date: '28 Sep 2026',
      venue: 'Intel Unnati AI Lab, SSGMCE Shegaon',
      department: 'Computer Science and Engineering',
      image: '/assets/activities/ai-lab-session-2.jpg',
      caption: 'Interactive technical training session in the SSGMCE computing facility.'
    }
  ];

  const INITIAL_EVENTS = [
    {
      id: 'evt-1',
      title: 'Pursuit 2026: National Tech Symposium & DevSprint',
      category: 'Technical',
      department: 'Computer Science and Engineering',
      date: '2026-03-20',
      endDate: '2026-03-21',
      time: '09:30 AM - 05:30 PM',
      venue: 'Main Auditorium & Computing Lab 3',
      image: '/assets/activities/itsadevsprint-ceremony.jpg',
      description: 'Flagship national technical symposium organized by SSGMCE student chapters featuring ITSA DevSprint, 24-hr Hackathon, Paper Presentation, and algorithmic coding battles.',
      organizer: 'Dr. J. M. Patil & ISTE / ITSA Student Chapters',
      contact: 'pursuit@ssgmce.ac.in | +91-8669638081',
      capacity: 300,
      registeredCount: 245,
      fee: 'Free (College Sponsored)',
      status: 'Registration Open',
      rules: [
        'Teams of 2 to 4 students',
        'Mandatory SSGMCE / College ID verification at gate',
        'Laptops and power cords required for hackathon',
        'Verified certificates provided to all participants'
      ],
      schedule: [
        { time: '09:30 AM', title: 'Inauguration & Keynote by Industry Experts' },
        { time: '11:00 AM', title: 'Round 1: Problem Statement Reveal & DevSprint' },
        { time: '02:00 PM', title: 'Mentorship Check & Code Review' },
        { time: '04:30 PM', title: 'Grand Finale Pitching & Certificate Ceremony' }
      ]
    },
    {
      id: 'evt-2',
      title: 'Parishkriti 2026: National Management & Cultural Fest',
      category: 'Cultural',
      department: 'Master of Business Administration (MBA)',
      date: '2026-03-27',
      endDate: '2026-03-28',
      time: '10:00 AM - 09:00 PM',
      venue: 'Open Air Amphitheatre & MBA Seminar Complex',
      image: '/assets/activities/seminar-hall-gathering.jpg',
      description: 'Premier annual management and cultural gala featuring Prakalpakruti business plan contests, ad-design challenges, fine arts, music, and youth fest performances.',
      organizer: 'MBA Dept & Cultural Advisory Council',
      contact: 'parishkriti@ssgmce.ac.in | +91-8669638082',
      capacity: 800,
      registeredCount: 650,
      fee: 'Free Entry',
      status: 'Filling Fast',
      rules: [
        'Open to all enrolled engineering and management students',
        'Prior registration required for stage & management rounds',
        'Strict adherence to campus discipline guidelines'
      ],
      schedule: [
        { time: '10:00 AM', title: 'Prakalpakruti Business Plan & Case Study Pitch' },
        { time: '02:00 PM', title: 'Inter-Department Street Play & Skit' },
        { time: '06:00 PM', title: 'Battle of the Bands & Cultural Night' }
      ]
    },
    {
      id: 'evt-3',
      title: 'RoboClash: National Autonomous Bot Challenge',
      category: 'Competition',
      department: 'Mechanical Engineering',
      date: '2026-04-05',
      endDate: '2026-04-05',
      time: '10:00 AM - 04:00 PM',
      venue: 'Mechanical Workshop Arena',
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80',
      description: 'Battle of bots and autonomous line follower race testing robotics mechanics, sensor precision, and micro-controller programming.',
      organizer: 'Dr. S. P. Trikal & Robotics Club',
      contact: 'robotics@ssgmce.ac.in | +91-8669638081',
      capacity: 100,
      registeredCount: 82,
      fee: 'Free',
      status: 'Registration Open',
      rules: [
        'Bot dimensions must not exceed 30cm x 30cm',
        'Battery voltage limited to 24V DC',
        'Wireless control frequency must be pre-registered'
      ],
      schedule: [
        { time: '10:00 AM', title: 'Bot Weight & Dimension Scrutiny' },
        { time: '11:30 AM', title: 'Robo Maze & Speed Trial' },
        { time: '02:30 PM', title: 'Robo Arena Combat & Final Showdown' }
      ]
    },
    {
      id: 'evt-4',
      title: 'Intel Unnati AI & Generative Deep Learning Bootcamp',
      category: 'Workshop',
      department: 'Information Technology',
      date: '2026-04-10',
      endDate: '2026-04-10',
      time: '09:00 AM - 04:30 PM',
      venue: 'Intel Unnati AI & Deep Learning Lab, SSGMCE',
      image: '/assets/activities/ai-lab-coding-lecture.jpg',
      description: 'Intensive hands-on bootcamp inside the SSGMCE Intel Unnati AI Lab covering Foundation Models, PyTorch fine-tuning, and RAG pipelines.',
      organizer: 'Dr. S. D. Padiya (HOD IT) & CSE AI Lab',
      contact: 'it@ssgmce.ac.in | +91-8669638081',
      capacity: 120,
      registeredCount: 115,
      fee: 'Free',
      status: 'Few Seats Left',
      rules: [
        'Prerequisite: Basic Python and Machine Learning concepts',
        'Lab workstations provided at Intel Unnati AI Center'
      ],
      schedule: [
        { time: '09:00 AM', title: 'Architecture of Modern Foundation Models' },
        { time: '11:30 AM', title: 'Hands-on Fine-Tuning with LoRA & HuggingFace' },
        { time: '02:00 PM', title: 'Building Multi-Agent RAG Architectures' }
      ]
    },
    {
      id: 'evt-5',
      title: 'SSGMCE Champions Trophy: Inter-Dept Sports Meet',
      category: 'Sports',
      department: 'Campus Wide',
      date: '2026-04-15',
      endDate: '2026-04-18',
      time: '08:00 AM - 05:00 PM',
      venue: 'SSGMCE Main Cricket Ground & Sports Complex',
      image: '/assets/activities/student-cohort-team.jpg',
      description: 'Annual inter-departmental cricket and athletics championship testing sportsmanship, agility, and department pride.',
      organizer: 'Director of Physical Education & Sports Council',
      contact: 'sports@ssgmce.ac.in | +91-8669638081',
      capacity: 160,
      registeredCount: 144,
      fee: 'Free',
      status: 'Registration Open',
      rules: [
        '15 players squad per department team',
        'Standard T20 leather ball tournament format',
        'Full sports kit mandatory'
      ],
      schedule: [
        { time: '08:00 AM', title: 'Inaugural Match: CSE vs Mechanical' },
        { time: '01:30 PM', title: 'Match 2: EXTC vs Electrical (E&P)' },
        { time: '04:00 PM', title: 'Semis & Final Knockouts' }
      ]
    },
    {
      id: 'evt-6',
      title: 'ICICGR 2026: International Conference on Robotics & Comm',
      category: 'Seminar',
      department: 'Electronics and Telecommunication Engg.',
      date: '2026-04-24',
      endDate: '2026-04-25',
      time: '09:30 AM - 05:00 PM',
      venue: 'Audio-Visual Conference Center',
      image: '/assets/activities/ai-lab-hands-on.jpg',
      description: 'Prestigious research conference on innovations in wireless communication, autonomous drones, and embedded systems.',
      organizer: 'Dr. D. D. Nawgaje & EXTC Faculty',
      contact: 'icicgr@ssgmce.ac.in | +91-8669638081',
      capacity: 250,
      registeredCount: 198,
      fee: 'Free for Enrolled Students',
      status: 'Registration Open',
      rules: [
        'Open to undergraduate, postgraduate, and PhD scholars',
        'Conference proceedings distributed to registered delegates'
      ],
      schedule: [
        { time: '09:30 AM', title: 'Keynote: 6G and Autonomous Vehicle Sensing' },
        { time: '01:30 PM', title: 'Track 1 & 2 Oral Paper Presentations' },
        { time: '04:00 PM', title: 'Best Research Paper Awards' }
      ]
    },
    {
      id: 'evt-7',
      title: 'PowerGrid & Smart Energy Systems Symposium',
      category: 'Technical',
      department: 'Electrical Engineering (Electronics & Power)',
      date: '2026-05-02',
      endDate: '2026-05-02',
      time: '10:00 AM - 04:00 PM',
      venue: 'Electrical Engineering High Voltage Lab',
      image: '/assets/activities/ai-lab-session-1.jpg',
      description: 'Technical seminar and hands-on microgrid simulation challenge exploring renewable integration, EV powertrains, and smart grid protection.',
      organizer: 'Electrical Engineering Student Forum',
      contact: 'electrical@ssgmce.ac.in | +91-8669638081',
      capacity: 100,
      registeredCount: 78,
      fee: 'Free',
      status: 'Registration Open',
      rules: [
        'Individual and duo participation permitted',
        'Safety footwear required inside High Voltage Lab'
      ],
      schedule: [
        { time: '10:00 AM', title: 'Smart Grid Keynote & Lab Tour' },
        { time: '02:00 PM', title: 'MATLAB/Simulink Grid Protection Challenge' }
      ]
    },
    {
      id: 'evt-8',
      title: 'Alumni Meet 2027 & Global Mentorship Conclave',
      category: 'Seminar',
      department: 'Campus Wide',
      date: '2027-01-09',
      endDate: '2027-01-09',
      time: '08:00 AM - 03:30 PM',
      venue: 'SSGMCE Campus Convention Center',
      image: '/assets/activities/student-cohort-team.jpg',
      description: 'Join us back at the SSGMCE campus to reconnect, relive memories, and strengthen our alumni bond alongside career mentorship circles for undergraduates.',
      organizer: 'SSGMCE Alumni Association',
      contact: 'alumni@ssgmce.ac.in | +91-8669638081',
      capacity: 400,
      registeredCount: 310,
      fee: 'Free',
      status: 'Registration Open',
      rules: [
        'Pre-registration required for campus gate pass',
        'Formal college dress code for student volunteers'
      ],
      schedule: [
        { time: '08:00 AM', title: 'Alumni Welcome & Campus Heritage Walk' },
        { time: '11:00 AM', title: 'Alumni Panel: Engineering Education & Global Careers' },
        { time: '01:30 PM', title: 'Department-wise Mentorship & Networking' }
      ]
    }
  ];

  const INITIAL_REGISTRATIONS = [
    {
      id: 'REG-2026-101',
      eventId: 'evt-1',
      eventTitle: 'Pursuit 2026: National Tech Symposium & DevSprint',
      studentName: 'Rohit Pawar',
      rollNo: '23CS101',
      department: 'Computer Science and Engineering',
      year: '3rd Year B.Tech',
      email: 'rohit.pawar@ssgmce.ac.in',
      phone: '+91 98234 56789',
      type: 'Team',
      teamName: 'CodeNovas',
      teamSize: 3,
      status: 'Confirmed',
      attended: true,
      checkedInAt: '2026-03-20 09:42 AM',
      ticketCode: 'PASS-EVT1-23CS101',
      certificateId: 'CERT-PURSUIT-2026-101'
    },
    {
      id: 'REG-2026-102',
      eventId: 'evt-2',
      eventTitle: 'Parishkriti 2026: National Management & Cultural Fest',
      studentName: 'Rohit Pawar',
      rollNo: '23CS101',
      department: 'Computer Science and Engineering',
      year: '3rd Year B.Tech',
      email: 'rohit.pawar@ssgmce.ac.in',
      phone: '+91 98234 56789',
      type: 'Individual',
      teamName: '',
      teamSize: 1,
      status: 'Confirmed',
      attended: true,
      checkedInAt: '2026-03-27 10:15 AM',
      ticketCode: 'PASS-EVT2-23CS101',
      certificateId: 'CERT-PARISH-2026-102'
    },
    {
      id: 'REG-2026-103',
      eventId: 'evt-4',
      eventTitle: 'Intel Unnati AI & Generative Deep Learning Bootcamp',
      studentName: 'Rohit Pawar',
      rollNo: '23CS101',
      department: 'Computer Science and Engineering',
      year: '3rd Year B.Tech',
      email: 'rohit.pawar@ssgmce.ac.in',
      phone: '+91 98234 56789',
      type: 'Individual',
      teamName: '',
      teamSize: 1,
      status: 'Confirmed',
      attended: false,
      checkedInAt: null,
      ticketCode: 'PASS-EVT4-23CS101',
      certificateId: 'CERT-AIBOOT-2026-103'
    },
    {
      id: 'REG-2026-104',
      eventId: 'evt-1',
      eventTitle: 'Pursuit 2026: National Tech Symposium & DevSprint',
      studentName: 'Sneha Patil',
      rollNo: '22IT204',
      department: 'Information Technology',
      year: '4th Year B.Tech',
      email: 'sneha.patil@ssgmce.ac.in',
      phone: '+91 98234 56790',
      type: 'Team',
      teamName: 'ByteForce',
      teamSize: 4,
      status: 'Confirmed',
      attended: true,
      checkedInAt: '2026-03-20 09:18 AM',
      ticketCode: 'PASS-EVT1-22IT204',
      certificateId: 'CERT-PURSUIT-2026-104'
    },
    {
      id: 'REG-2026-105',
      eventId: 'evt-3',
      eventTitle: 'RoboClash: National Autonomous Bot Challenge',
      studentName: 'Aman Sharma',
      rollNo: '21ME305',
      department: 'Mechanical Engineering',
      year: 'Final Year B.Tech',
      email: 'aman.sharma@ssgmce.ac.in',
      phone: '+91 98234 56791',
      type: 'Team',
      teamName: 'IronGear',
      teamSize: 2,
      status: 'Confirmed',
      attended: true,
      checkedInAt: '2026-04-05 09:45 AM',
      ticketCode: 'PASS-EVT3-21ME305',
      certificateId: 'CERT-ROBO-2026-105'
    },
    {
      id: 'REG-2026-106',
      eventId: 'evt-6',
      eventTitle: 'ICICGR 2026: International Conference on Robotics & Comm',
      studentName: 'Pooja Deshmukh',
      rollNo: '23EE108',
      department: 'Electrical Engineering (Electronics & Power)',
      year: '3rd Year B.Tech',
      email: 'pooja.d@ssgmce.ac.in',
      phone: '+91 98234 56792',
      type: 'Individual',
      teamName: '',
      teamSize: 1,
      status: 'Confirmed',
      attended: false,
      checkedInAt: null,
      ticketCode: 'PASS-EVT6-23EE108',
      certificateId: 'CERT-ICICGR-2026-106'
    }
  ];

  const INITIAL_ANNOUNCEMENTS = [
    {
      id: 'ann-1',
      title: 'Ph.D. Pre-Defence of Mr. Nitin Metange (Mechanical Engineering)',
      priority: 'General',
      targetEventId: 'general',
      targetEventTitle: 'Mechanical Engineering',
      date: '2026-12-12',
      content: 'Ph.D. Pre-Defence of Mr. Nitin Metange for the award of Ph.D. in Mechanical Engineering on 21st December 2026 at 11:00 AM. Venue: Seminar Hall, Dept. of Mechanical Engineering, SSGMCE Shegaon.',
      author: 'Office of the Principal, SSGMCE'
    },
    {
      id: 'ann-2',
      title: 'NAAC "A+" Accreditation & TCS Top Priority College Recognition',
      priority: 'Results',
      targetEventId: 'general',
      targetEventTitle: 'Campus Wide',
      date: '2026-12-02',
      content: 'SSGMCE Shegaon has been accredited with NAAC "A+" Grade and recognized by TCS as a Top Priority Institution alongside Khelo India Gold Medal achievements.',
      author: 'IQAC & Placement Cell, SSGMCE'
    },
    {
      id: 'ann-3',
      title: 'Pursuit 2026 & ITSA DevSprint: Coding Rounds Live!',
      priority: 'Urgent',
      targetEventId: 'evt-1',
      targetEventTitle: 'Pursuit 2026',
      date: '2026-03-19',
      content: 'Problem statements for the 24-hr National Hackathon & ITSA DevSprint are live. Teams must report to Computing Lab 3 by 09:00 AM sharp with college ID cards.',
      author: 'Prof. J. M. Patil (CSE & ITSA Council)'
    },
    {
      id: 'ann-4',
      title: 'Alumni Meet 2027 Scheduled on 09 Jan 2027 at SSGMCE Campus',
      priority: 'Schedule Change',
      targetEventId: 'evt-8',
      targetEventTitle: 'Alumni Meet 2027',
      date: '2026-12-10',
      content: 'Join us back at the campus on 09 Jan 2027 (08:00 AM) to reconnect, relive memories, and strengthen our alumni bond.',
      author: 'SSGMCE Alumni Association'
    }
  ];

  function ensureSeeded(forceReset) {
    const versionMismatch = localStorage.getItem(VERSION_KEY) !== CURRENT_VERSION;
    if (forceReset || versionMismatch) {
      localStorage.setItem(EVENTS_KEY, JSON.stringify(INITIAL_EVENTS));
      localStorage.setItem(REGS_KEY, JSON.stringify(INITIAL_REGISTRATIONS));
      localStorage.setItem(ANN_KEY, JSON.stringify(INITIAL_ANNOUNCEMENTS));
      localStorage.setItem(COLLEGE_KEY, JSON.stringify(INITIAL_COLLEGE_CONFIG));
      localStorage.setItem(VERSION_KEY, CURRENT_VERSION);
    } else {
      if (!localStorage.getItem(EVENTS_KEY)) localStorage.setItem(EVENTS_KEY, JSON.stringify(INITIAL_EVENTS));
      if (!localStorage.getItem(REGS_KEY)) localStorage.setItem(REGS_KEY, JSON.stringify(INITIAL_REGISTRATIONS));
      if (!localStorage.getItem(ANN_KEY)) localStorage.setItem(ANN_KEY, JSON.stringify(INITIAL_ANNOUNCEMENTS));
      if (!localStorage.getItem(COLLEGE_KEY)) localStorage.setItem(COLLEGE_KEY, JSON.stringify(INITIAL_COLLEGE_CONFIG));
    }

    return {
      events: JSON.parse(localStorage.getItem(EVENTS_KEY)),
      registrations: JSON.parse(localStorage.getItem(REGS_KEY)),
      announcements: JSON.parse(localStorage.getItem(ANN_KEY)),
      college: JSON.parse(localStorage.getItem(COLLEGE_KEY))
    };
  }

  const FACULTY_LEADERSHIP = [
    { name: 'Dr. S. B. Somani', role: 'Principal, SSGMCE Shegaon', dept: 'Administration', email: 'principal@ssgmce.ac.in', initials: 'SS' },
    { name: 'Dr. A. S. Tale', role: 'HOD, Applied Science & Humanities', dept: 'Applied Science and Humanities', email: 'ash@ssgmce.ac.in', initials: 'AT' },
    { name: 'Dr. J. M. Patil', role: 'HOD, Computer Science & Engg.', dept: 'Computer Science and Engineering', email: 'cse@ssgmce.ac.in', initials: 'JP' },
    { name: 'Dr. S. D. Padiya', role: 'HOD, Information Technology', dept: 'Information Technology', email: 'it@ssgmce.ac.in', initials: 'SP' },
    { name: 'Dr. D. D. Nawgaje', role: 'HOD, Electronics & Telecomm.', dept: 'Electronics and Telecommunication Engg.', email: 'extc@ssgmce.ac.in', initials: 'DN' },
    { name: 'Dr. R. S. Kankale', role: 'HOD, Electrical Engg. (E&P)', dept: 'Electrical Engineering (Electronics & Power)', email: 'ee@ssgmce.ac.in', initials: 'RK' },
    { name: 'Dr. S. P. Trikal', role: 'HOD, Mechanical Engineering', dept: 'Mechanical Engineering', email: 'mech@ssgmce.ac.in', initials: 'ST' },
    { name: 'Dr. P. M. Kuchar', role: 'HOD, MBA Department', dept: 'Master of Business Administration (MBA)', email: 'mba@ssgmce.ac.in', initials: 'PK' },
    { name: 'Mr. A. V. Patil', role: 'Registrar, SSGMCE Shegaon', dept: 'Administration', email: 'registrar@ssgmce.ac.in', initials: 'AP' }
  ];

  const PRESTIGIOUS_ALUMNI = [
    { name: 'Mr. Abhay Wagh', title: 'Former Director of Technical Education (DTE), Maharashtra' },
    { name: 'Mr. Umesh Kaul', title: 'Senior Engineering Executive & Industry Leader' },
    { name: 'Mr. Nitin Wankhede', title: 'Global Technology & Enterprise Architect' },
    { name: 'Mr. Ashutosh Deuskar', title: 'Senior Vice President & Engineering Mentor' },
    { name: 'Mr. Sushil Deshmukh', title: 'Distinguished Technology & Operations Leader' },
    { name: 'Mr. Alok Tayal', title: 'Enterprise Product & Delivery Director' },
    { name: 'Dr. Rizwan Ahmed, PhD', title: 'Research Scientist & Academic Innovator' },
    { name: 'Mr. Milan Parikh', title: 'Senior Consulting & Software Architect' },
    { name: 'Navneet Singh Gill', title: 'Global Tech & Cloud Engineering Leader' },
    { name: 'Uday Sampat', title: 'Senior Industry & Management Executive' },
    { name: 'Gajanan Kale', title: 'Principal Systems & R&D Specialist' },
    { name: 'Dipak Bharuka', title: 'Senior Corporate Leader & Mentor' }
  ];

  const ACTIVITIES_CLUBS = [
    'CSESA', 'INNOVO 2025', 'Drone Club', 'GDG-SSGMCE',
    'PURSUIT', 'Parishkriti', 'Social Media Team', 'Cultural Council',
    'IEEE', 'ISTE', 'E-CELL', 'SAE',
    'Team X-Treme', 'IEI(MECH)', 'IEI(ELPO)', 'ACM',
    'MESA', 'ESSA', 'Mozilla', 'ITSA',
    'NSS', 'UBA'
  ];

  const RECRUITERS = ['TCS', 'Infosys', 'Wipro', 'Cognizant', 'Capgemini', 'HCLTech', 'Cadence', 'Zoho', 'L&T', 'Siemens', 'Accenture'];

  const OFFICIAL_INSTITUTION_DATA = {
    vision: 'To be a world class Institution of Engineering and Management education that nurtures technical and professional competence in an environment of spiritual foundation to serve the global community for sustainable, holistic development.',
    mission: [
      'To develop and sustain excellence in learning by designing and continuously upgrading courses in collaboration with industry, R&D organizations, and academic institutions.',
      'To develop technically competent and socially committed professionals and entrepreneurs with strong ethical and spiritual values.',
      'To develop state-of-the-art infrastructure and centres of excellence for quality education and impactful research with global and local relevance.',
      'To strive for Sarve Bhavantu Sukhinah - the ideal of our parent organization Shri Gajanan Maharaj Sansthan, Shegaon through symbiosis of Science and Spirituality.'
    ],
    coreValues: [
      { title: 'Personal Excellence', desc: 'Striving for the highest standards in everything we do' },
      { title: 'Accountability', desc: 'Taking responsibility for our actions and outcomes' },
      { title: 'Trustworthiness', desc: 'Building trust through transparency and integrity' },
      { title: 'Holistic Development', desc: 'Nurturing mind, body, and spirit' },
      { title: 'Creativity & Innovation', desc: 'Encouraging new ideas and approaches' }
    ],
    goals: ['Academic Independence (Autonomous from AY 2026-27)', 'Global Recognition', 'Ph.D. Research Hubs Across All Departments', 'Strong Industry Connect', 'Digital Transformation', 'Sustainable Green Campus'],
    principalMessage: {
      name: 'Dr. S. B. Somani',
      designation: 'Principal, SSGMCE, Shegaon',
      quote: 'Education is not just about acquiring knowledge, but about developing character, values, and a spirit of service to humanity.',
      body: 'On behalf of the faculty and staff, welcome to Shri Sant Gajanan Maharaj College of Engineering, Shegaon. For over four decades in the Vidarbha region, SSGMCE has nurtured scientific temper, professional competence, and social commitment through integrated academic processes, dedicated mentorship, moral values, national and international MoUs, impactful research publications, and vibrant campus & sports arenas. I extend my heartiest wishes to all students to achieve success in their future endeavours.',
      focusAreas: ['Academic Excellence', 'Innovation & Research', 'Holistic Development', 'Value-Based Education']
    },
    placements: {
      tpoName: 'Prof. Adesh B. Solanke',
      tpoEmail: 'placements@ssgmce.ac.in',
      tpoPhone: '+91-9422-926420',
      rate: '85%+',
      annualPlaced: '200+',
      avgCtc: '₹3.4 LPA',
      highestCtc: '₹15 LPA',
      companies: '50+ Companies (TCS Top Priority College 2025)',
      dept2025_26: [
        { dept: 'E&TC (EXTC)', placed: 114 },
        { dept: 'Mechanical Engg.', placed: 68 },
        { dept: 'Electrical (E&P)', placed: 60 },
        { dept: 'CSE', placed: 26 },
        { dept: 'IT', placed: 22 },
        { dept: 'MBA', placed: 19 }
      ]
    },
    accreditation: {
      naac: 'NAAC "A+" Accredited (CGPA 3.29 awarded Dec 20, 2024)',
      autonomous: 'Autonomous Institution from AY 2026-27',
      nba: 'All UG Engineering Programs NBA Accredited',
      iso: 'ISO 9001:2015 Certified | IIC 4-Star Rating | Careers360 AAA'
    },
    seatMatrix: {
      ugTotal: '420 (+42 DSE)',
      pgTotal: '132 (72 M.Tech + 60 MBA)'
    }
  };

  const NOTIFICATION_ITEMS = [
    'Ph.D. pre-defence of Mr. Nitin Metange (Mechanical Engg.) on 21 Dec 2026 at 11:00 AM',
    'SSGMCE Recruitment — Full-Time Regular Faculty & Staff Posts',
    'SGBAU Recruitment and Qualification Details',
    'Ph.D. pre-defence of Mr. Chinmay V. Patil (Mechanical Engg.)',
    'TCS Accredits SSGMCE as Top Priority College',
    'Gold Medal at Khelo India Games — SSGMCE Sports Achievement',
    'NAAC "A+" Accreditation Received — Autonomous Institution'
  ];

  global.CEMS_SEED = {
    EVENTS_KEY,
    REGS_KEY,
    ANN_KEY,
    COLLEGE_KEY,
    OFFICIAL_DEPARTMENTS,
    ACTIVITY_PHOTOS,
    FACULTY_LEADERSHIP,
    PRESTIGIOUS_ALUMNI,
    ACTIVITIES_CLUBS,
    RECRUITERS,
    OFFICIAL_INSTITUTION_DATA,
    NOTIFICATION_ITEMS,
    INITIAL_COLLEGE_CONFIG,
    INITIAL_EVENTS,
    INITIAL_REGISTRATIONS,
    INITIAL_ANNOUNCEMENTS,
    ensureSeeded
  };
})(window);

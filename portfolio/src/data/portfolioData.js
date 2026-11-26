/**
 * Centralized portfolio data for Harish Chezhiyan N.
 * All profile facts are sourced directly from the resume.
 * Optional or missing links are left null/empty so you can fill them in easily.
 */

export const portfolioData = {
  personal: {
    name: 'Harish Chezhiyan N',
    initials: 'HC',
    role: 'Billing Accountant | MERN Developer',
    tagline:
      'B.Com graduate combining real-world billing, GST compliance, and MIS reporting precision with modern React.js and Tailwind CSS front-end engineering.',
    location: 'Chennai, Tamil Nadu',
    phone: '+91 9080520448',
    phoneHref: 'tel:+919080520448',
    email: 'harishnedunchezhiyan07@gmail.com',
    linkedin: 'https://www.linkedin.com/in/harish-chezhiyan-n-269117271',
    linkedinDisplay: 'linkedin.com/in/harish-chezhiyan-n-269117271',
    github: 'https://github.com/harishchezhiyan07',
    githubDisplay: 'github.com/harishchezhiyan07',
    // Editable optional fields (add your local PDF path e.g. '/Harish_Chezhiyan_Resume.pdf' when ready)
    resumeUrl: '',
    availabilityLabel: 'Open to Accounting, Finance, Operations & Frontend Roles',
    summary:
      'Detail-oriented B.Com graduate and Billing Accountant with hands-on experience in billing, GST compliance, Tally Prime and MIS reporting. Skilled in front-end development with HTML5, CSS3, Bootstrap 5, Tailwind CSS and React.js, backed by MERN Stack training and strong analytical, communication and problem-solving skills. Seeking a role in accounting, finance or operations.',
  },

  navLinks: [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],

  highlights: [
    {
      label: 'Current Location',
      value: 'Chennai, Tamil Nadu',
    },
    {
      label: 'Industry Experience',
      value: 'TRIWAY CFS · Billing Accountant',
    },
    {
      label: 'Degree & Score',
      value: 'B.Com (General) · CGPA 7.04',
    },
    {
      label: 'Deployed Web Apps',
      value: '3 Live React Applications',
    },
  ],

  skillGroups: [
    {
      id: 'web-development',
      title: 'Web Development',
      subtitle: 'Modern responsive UI engineering & single-page applications',
      accent: 'sky',
      skills: [
        'React.js',
        'JavaScript',
        'Tailwind CSS 4',
        'React Router DOM',
        'HTML5',
        'CSS3',
        'Bootstrap 5',
      ],
    },
    {
      id: 'accounting-operations',
      title: 'Accounting & Operations',
      subtitle: 'Statutory compliance, billing accuracy & management reporting',
      accent: 'emerald',
      skills: [
        'Tally Prime',
        'Tally with GST',
        'GST Filing',
        'Billing',
        'Invoice Processing',
        'MIS Reporting',
        'MS Office (Word, Excel, PowerPoint)',
      ],
    },
  ],

  experience: [
    {
      id: 'triway-cfs',
      role: 'Billing Accountant',
      company: 'TRIWAY CFS',
      location: 'Chennai',
      period: 'Aug 2025 – Mar 2026',
      tags: ['Tally Prime', 'GST Filing', 'Invoice Processing', 'MIS Reporting'],
      responsibilities: [
        'Managed end-to-end billing operations and invoice processing using Tally Prime.',
        'Ensured accurate GST filing and compliance with statutory requirements.',
        'Coordinated with internal teams to resolve billing discrepancies and streamline workflows.',
        'Maintained financial records and generated periodic MIS reports for management review.',
      ],
    },
  ],

  projects: [
    {
      id: 'luxe-fabric',
      title: 'Luxe Fabric',
      subtitle: 'Online Laundry Booking and Management System',
      category: 'Service Booking Platform',
      summary:
        'A web-based laundry booking application enabling customers to explore services and place online service requests through responsive booking and order-management screens.',
      techStack: ['React.js', 'JavaScript', 'Tailwind CSS', 'Local Storage'],
      liveUrl: 'https://luxe-fabric-bqz1c73i2-delta-team3.vercel.app',
      // Editable: add the exact GitHub repository URL if you want a direct repo button on this card
      repoUrl: '',
      highlights: [
        'Developed a web-based laundry booking application where customers explore services and place service requests online.',
        'Created responsive booking and order-management screens to organize laundry service requests.',
      ],
    },
    {
      id: 'classora',
      title: 'Classora',
      subtitle: 'Smart Classroom Management System',
      category: 'Management Interface',
      summary:
        'A responsive classroom management application that organizes classroom information inside a centralized, component-driven interface.',
      techStack: ['React.js', 'JavaScript', 'Tailwind CSS'],
      liveUrl: 'https://gravity-swart-seven.vercel.app',
      // Editable: add the exact GitHub repository URL if you want a direct repo button on this card
      repoUrl: '',
      highlights: [
        'Built a responsive classroom management application that organizes classroom information in a centralized interface.',
        'Designed reusable React components and user-friendly pages for easy access and management.',
      ],
    },
    {
      id: 'smart-hospital-queue',
      title: 'Smart Hospital Queue Management System',
      subtitle: 'Patient Queue, Digital Token & Admin Analytics App',
      category: 'Healthcare Workflow & Analytics',
      summary:
        'A multi-workflow healthcare queue application featuring patient booking, digital tokens, simulated OTP login, live queue tracking, and an admin CRUD & analytics dashboard.',
      techStack: [
        'React.js',
        'JavaScript',
        'React Router DOM',
        'Tailwind CSS',
        'Local Storage',
        'Recharts',
      ],
      liveUrl: 'https://react-3264.vercel.app',
      // Editable: add the exact GitHub repository URL if you want a direct repo button on this card
      repoUrl: '',
      highlights: [
        'Developed patient and admin workflows for appointment booking, digital tokens, simulated OTP login, live queue tracking, wait-time estimates and emergency requests.',
        'Built admin CRUD for patients, doctors, departments, slots, bookings, notifications and feedback; used Local Storage and Recharts for analytics.',
      ],
    },
  ],

  education: [
    {
      id: 'bcom-srm',
      degree: 'Bachelor of Commerce (General)',
      institution: 'SRM Institute of Science and Technology',
      location: 'Chennai',
      period: '2022 – 2025',
      scoreLabel: 'CGPA: 7.04',
    },
  ],

  certifications: [
    {
      id: 'sla-mern',
      title: 'MERN Stack Developer Training',
      issuer: 'SLA',
      detail: 'Hands-on training in Full Stack Development',
    },
    {
      id: 'nptel-ecommerce',
      title: 'NPTEL – E-Commerce',
      issuer: 'Government of India Certification',
      detail: 'Certified coursework in E-Commerce fundamentals',
    },
  ],
}

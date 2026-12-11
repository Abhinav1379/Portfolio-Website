/**
 * Central editable data file for Abhinav Pramod Kumar's portfolio.
 *
 * Update any personal details, optional college/degree fields, project links,
 * or public contact email right here—the layout automatically adapts and only
 * displays optional fields once you fill them in.
 */

export interface HigherEducationInfo {
  /** Leave empty ("") until you are ready to display your college/university. */
  college: string;
  /** Leave empty ("") until you are ready to display your degree/program. */
  degree: string;
  /** Leave empty ("") until you are ready to display your graduation year. */
  expectedGraduationYear: string;
}

export interface SchoolEducationInfo {
  school: string;
  boardAndClasses: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  orderLabel: string;
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  /** Optional status label (e.g., "In progress"). */
  status?: string;
  /** Leave empty ("") if no public link is available yet. */
  url: string;
  linkLabel?: string;
  /** Optional live deployment URL (e.g., Vercel app). */
  liveUrl?: string;
  liveLinkLabel?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export interface PortfolioData {
  profile: {
    name: string;
    role: string;
    headline: string;
    introduction: string;
    focusAreas: string[];
  };
  education: {
    schooling: SchoolEducationInfo;
    /** Fill in college, degree, and expectedGraduationYear when ready to show them. */
    higherEducation: HigherEducationInfo;
    certifications: CertificationItem[];
    achievements: string[];
  };
  skills: SkillGroup[];
  projects: ProjectItem[];
  contact: {
    githubUrl: string;
    githubHandle: string;
    linkedinUrl: string;
    linkedinLabel: string;
    /** Fill in your public email address (e.g. "you@example.com") to display it. */
    publicEmail: string;
  };
}

export const portfolioData: PortfolioData = {
  profile: {
    name: 'Abhinav Pramod Kumar',
    role: 'Student Developer',
    headline: 'Building practical desktop tools and full-stack web applications.',
    introduction:
      'I am a student developer interested in Python, desktop automation, and web development—focused on writing clean, modular code across command-line utilities, desktop interfaces, and modern web apps.',
    focusAreas: ['Python', 'Desktop Automation', 'Web Development'],
  },
  education: {
    schooling: {
      school: 'Venkat International Public School',
      boardAndClasses: 'CBSE, Classes X and XII',
    },
    higherEducation: {
      college: '',
      degree: '',
      expectedGraduationYear: '',
    },
    certifications: [
      {
        title: 'Certified Entry-Level Python Programmer (PCEP-30-02)',
        issuer: 'Python Institute',
      },
      {
        title: 'C Certified Entry-Level Programmer (CLE-10-01)',
        issuer: 'C++ Institute',
      },
      {
        title: 'Google AI Essentials',
        issuer: 'Google',
      },
      {
        title: 'Programming, Data Structures and Algorithms Using Python',
        issuer: 'NPTEL',
      },
    ],
    achievements: [
      'Placed second at the AINEX Hackathon.',
      'Received recognition from Bangalore Sahodaya School Complex for scoring 100/100 in Class XII Computer Science.',
      'Mentored students developing projects through the Erehwon Orbit-Shift Foundation.',
      'Participated in a UI/UX hackathon at NMIT.',
      'Solved 50 LeetCode problems to practice data structures and algorithms.',
    ],
  },
  skills: [
    {
      category: 'Languages',
      items: [
        'Python',
        'SQL',
        'HTML',
        'C (foundational)',
        'JavaScript (foundational)',
      ],
    },
    {
      category: 'Tools & Interfaces',
      items: ['Git', 'GitHub', 'Tkinter', 'Google AI Studio', 'Vercel'],
    },
    {
      category: 'Computer Science',
      items: ['Data structures and algorithms (foundational)'],
    },
  ],
  projects: [
    {
      id: 'jarvis',
      orderLabel: '01',
      title: 'JARVIS',
      subtitle: 'Python · Desktop Automation',
      description:
        'Python desktop assistant with voice input, text-to-speech, and modular command routing for system monitoring and desktop automation.',
      stack: ['Python', 'Voice Input', 'Text-to-Speech', 'Desktop Automation'],
      url: 'https://github.com/Abhinav1379/Jarvis',
      linkLabel: 'View repository on GitHub',
    },
    {
      id: 'blogdex',
      orderLabel: '02',
      title: 'BlogDex',
      subtitle: 'React · Supabase · PostgreSQL',
      description:
        'React and Supabase social publishing app with authentication, posts, comments, moderation, and PostgreSQL row-level security.',
      stack: ['React', 'Supabase', 'PostgreSQL', 'Row-Level Security'],
      url: 'https://github.com/Abhinav1379/BlogDex',
      linkLabel: 'GitHub repository',
      liveUrl: 'https://blog-dex.vercel.app/',
      liveLinkLabel: 'Live Vercel app',
    },
    {
      id: 'reva-idea-lab',
      orderLabel: '03',
      title: 'REVA IDEA Lab Website',
      subtitle: 'Web Development',
      status: 'In progress',
      description:
        'An in-progress website I am contributing to, supporting web development for REVA IDEA Lab.',
      stack: ['Web Development'],
      url: '',
      linkLabel: 'View project',
    },
  ],
  contact: {
    githubUrl: 'https://github.com/Abhinav1379',
    githubHandle: 'github.com/Abhinav1379',
    linkedinUrl: 'https://www.linkedin.com/in/abhinav-pramod-kumar-b36589384',
    linkedinLabel: 'linkedin.com/in/abhinav-pramod-kumar-b36589384',
    publicEmail: '',
  },
};

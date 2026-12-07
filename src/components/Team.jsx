import React from 'react';

const CO_FOUNDER = {
  name: 'Rudravanshi Manyar',
  role: 'Co-Founder',
  displayRole: 'Co-Founder & Technology Director',
  badge: 'EXECUTIVE LEADERSHIP',
  accentColor: '#FFD700',
  primaryIcon: 'fa-solid fa-crown',
  roleIcons: [
    { icon: 'fa-solid fa-crown', label: 'Co-Founder' },
    { icon: 'fa-solid fa-compass-drafting', label: 'Enterprise Architecture' },
    { icon: 'fa-solid fa-chart-line', label: 'Global Strategy' },
    { icon: 'fa-solid fa-shield-halved', label: 'IP & Security Governance' }
  ],
  bio: 'Directs overall technical vision, executive client relationships, and high-performance cross-border architecture for enterprise clients worldwide across US, UK, UAE & APAC.',
  skillGroups: [
    {
      title: 'Executive & Systems Strategy',
      skills: ['Enterprise Architecture', 'Multi-Tenant SaaS Scoping', 'SLA & Uptime Governance', 'Mutual NDA & IP Protection']
    },
    {
      title: 'AI & Cloud Infrastructure',
      skills: ['Autonomous AI Agent Workflows', 'Enterprise RAG Systems', 'Cloud Scalability (AWS/GCP)', 'Cross-Border Delivery Systems']
    }
  ]
};

const TEAM_MEMBERS = [
  {
    name: 'Satyam Sawant',
    role: 'CTO',
    displayRole: 'Chief Technology Officer (CTO)',
    badge: 'CHIEF TECHNOLOGY OFFICER',
    tagColor: 'bg-red-600 text-white border-black',
    accentColor: '#E21818',
    primaryIcon: 'fa-solid fa-crown',
    roleIcons: [
      { icon: 'fa-solid fa-crown', label: 'Chief Technology Officer' },
      { icon: 'fa-solid fa-users-gear', label: 'Engineering Governance' },
      { icon: 'fa-solid fa-layer-group', label: 'Full Stack Architecture' },
      { icon: 'fa-solid fa-code-branch', label: 'Technical Strategy' }
    ],
    bio: 'Leads overall technology vision and engineering operations as Chief Technology Officer, architecting scalable full-stack systems, governing technical roadmaps, and overseeing delivery from frontend to cloud infrastructure.',
    skillGroups: [
      {
        title: 'CTO Leadership & Architecture',
        skills: ['Technical Governance', 'System Architecture', 'Engineering Strategy', 'Code Quality Standards', 'Delivery Oversight']
      },
      {
        title: 'Full Stack Development',
        skills: ['React.js', 'Next.js', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'MongoDB', 'Redis']
      },
      {
        title: 'DevOps & Infrastructure',
        skills: ['Docker', 'AWS/GCP', 'CI/CD Pipelines', 'Microservices', 'API Design', 'Performance Optimization']
      }
    ]
  },
  {
    name: 'Aditya Yadav',
    role: 'Technical Lead',
    displayRole: 'Technical Lead & Full Stack Developer',
    badge: 'TECHNICAL LEAD · FULL-TIME',
    tagColor: 'bg-indigo-600 text-white border-black',
    accentColor: '#4F46E5',
    primaryIcon: 'fa-solid fa-code-branch',
    roleIcons: [
      { icon: 'fa-solid fa-code-branch', label: 'Technical Lead' },
      { icon: 'fa-solid fa-layer-group', label: 'End-to-End Full Stack' },
      { icon: 'fa-solid fa-database', label: 'APIs & Databases' },
      { icon: 'fa-solid fa-list-check', label: 'Sprint Execution & Reviews' }
    ],
    bio: 'Serves as Technical Lead and full-time Full Stack Developer, driving end-to-end web application modules, RESTful API and database integrations, sprint planning, code reviews, and live production delivery.',
    skillGroups: [
      {
        title: 'Technical Leadership & Delivery',
        skills: ['Technical Lead', 'Sprint Planning', 'Code Reviews', 'Git & GitHub Workflows', 'Live Production Ownership']
      },
      {
        title: 'Full-Stack Development',
        skills: ['End-to-End Web Modules', 'Scalable Front-End UI', 'Back-End Services', 'State & Error Handling']
      },
      {
        title: 'APIs, Databases & QA',
        skills: ['RESTful APIs', 'Structured Databases', 'Endpoint & UI Verification', 'Debugging & Testing']
      }
    ]
  },
  {
    name: 'Vansh Paste',
    role: 'AI Software Developer',
    displayRole: 'AI Software Developer',
    badge: 'AI SOFTWARE ENGINEERING',
    tagColor: 'bg-purple-600 text-white border-black',
    accentColor: '#7C3AED',
    primaryIcon: 'fa-solid fa-robot',
    roleIcons: [
      { icon: 'fa-solid fa-robot', label: 'AI Software Development' },
      { icon: 'fa-solid fa-brain', label: 'Model APIs & Prompts' },
      { icon: 'fa-solid fa-gears', label: 'Automation Workflows' },
      { icon: 'fa-solid fa-code', label: 'Backend & App Modules' }
    ],
    bio: 'Full-time AI Software Developer specializing in designing and integrating AI-powered software features, automation workflows, model APIs, and intelligent application modules across live production systems.',
    skillGroups: [
      {
        title: 'AI Systems & Workflows',
        skills: ['AI Feature Integration', 'Automation Workflows', 'Intelligent App Modules', 'Prompt & Output Handling']
      },
      {
        title: 'Model APIs & Data Pipelines',
        skills: ['AI Model API Integration', 'Data Preprocessing', 'Edge-Case & Reliability Testing', 'Structured Pipelines']
      },
      {
        title: 'Backend & Application Engineering',
        skills: ['Application Logic', 'Data Handling', 'Endpoint Verification', 'Bug Fixing', 'Git & GitHub']
      }
    ]
  },
  {
    name: 'Vedant Sawant',
    role: 'MERN Stack Developer',
    displayRole: 'MERN Stack Developer',
    badge: 'MERN STACK ENGINEERING',
    tagColor: 'bg-emerald-600 text-white border-black',
    accentColor: '#059669',
    primaryIcon: 'fa-solid fa-layer-group',
    roleIcons: [
      { icon: 'fa-solid fa-layer-group', label: 'MERN Stack' },
      { icon: 'fa-brands fa-react', label: 'React.js Front-End' },
      { icon: 'fa-brands fa-node-js', label: 'Node.js & Express' },
      { icon: 'fa-solid fa-database', label: 'MongoDB & SQL' }
    ],
    bio: 'Full-time MERN Stack Developer building and maintaining scalable web applications with MongoDB, Express.js, React.js, and Node.js, delivering responsive interfaces and reliable REST API integrations.',
    skillGroups: [
      {
        title: 'MERN & Front-End UI',
        skills: ['React.js', 'Reusable UI Components', 'State & Error Handling', 'JavaScript (ES6+)', 'Tailwind CSS']
      },
      {
        title: 'Backend & API Integration',
        skills: ['Node.js', 'Express.js', 'RESTful Backend APIs', 'Postman Verification', 'Live Production Modules']
      },
      {
        title: 'Databases & Version Control',
        skills: ['MongoDB', 'Relational & NoSQL Schemas', 'Bug Fixing', 'Git & GitHub Workflows']
      }
    ]
  },
  {
    name: 'Sahil Dhobale',
    role: 'App Developer',
    displayRole: 'Mobile App Developer',
    badge: 'MOBILE APP ENGINEERING',
    tagColor: 'bg-blue-600 text-white border-black',
    accentColor: '#2563EB',
    primaryIcon: 'fa-solid fa-mobile-screen-button',
    roleIcons: [
      { icon: 'fa-solid fa-mobile-screen-button', label: 'Mobile App Development' },
      { icon: 'fa-solid fa-route', label: 'Navigation & UI Flows' },
      { icon: 'fa-solid fa-plug', label: 'API & State Integration' },
      { icon: 'fa-solid fa-wand-magic-sparkles', label: 'UI Polish & QA' }
    ],
    bio: 'Full-time Mobile App Developer building responsive mobile application screens, navigation flows, RESTful API integrations, and reliable offline/edge-state handling for production client deliverables.',
    skillGroups: [
      {
        title: 'Mobile UI & Navigation',
        skills: ['Responsive Mobile Screens', 'Navigation Flows', 'Mobile User Interfaces', 'Device UI Responsiveness']
      },
      {
        title: 'API & State Management',
        skills: ['RESTful Backend APIs', 'Application State Management', 'Loading & Error States', 'Offline & Edge-State Handling']
      },
      {
        title: 'Quality & Production Delivery',
        skills: ['Debugging & UI Polish', 'Feature Iterations', 'Client Mobile Deliverables', 'Git & GitHub Workflows']
      }
    ]
  },
  {
    name: 'Kunaal Singh',
    role: 'App Developer',
    displayRole: 'App Developer',
    badge: 'MOBILE APP ENGINEERING',
    tagColor: 'bg-blue-600 text-white border-black',
    accentColor: '#2563EB',
    primaryIcon: 'fa-solid fa-mobile-screen-button',
    roleIcons: [
      { icon: 'fa-solid fa-mobile-screen-button', label: 'Mobile App' },
      { icon: 'fa-brands fa-apple', label: 'iOS Native' },
      { icon: 'fa-brands fa-android', label: 'Android' },
      { icon: 'fa-solid fa-cloud-arrow-up', label: 'App Store Deployments' }
    ],
    bio: 'Designs and builds 60 FPS mobile apps for iOS and Android, handling native bridge integrations, offline-first data sync, biometrics, and end-to-end app store submissions.',
    skillGroups: [
      {
        title: 'Mobile Frameworks & Languages',
        skills: ['React Native', 'Flutter', 'Swift (iOS)', 'Kotlin (Android)', 'Expo EAS']
      },
      {
        title: 'Architecture & Native Modules',
        skills: ['Redux / Context', 'Biometrics (FaceID)', 'Push Notifications (FCM/APNs)', 'Camera & Maps APIs']
      },
      {
        title: 'Offline Storage & Deployment',
        skills: ['SQLite', 'Realm DB', 'WatermelonDB', 'App Store Connect', 'Google Play Console', 'Fastlane']
      }
    ]
  },
  {
    name: 'Arnold Philip',
    role: 'Sales & Operations',
    displayRole: 'Sales & Operations',
    badge: 'SALES & OPERATIONS',
    tagColor: 'bg-orange-600 text-white border-black',
    accentColor: '#EA580C',
    primaryIcon: 'fa-solid fa-briefcase',
    roleIcons: [
      { icon: 'fa-solid fa-briefcase', label: 'Sales & Operations' },
      { icon: 'fa-solid fa-chart-line', label: 'Pipeline & Revenue Ops' },
      { icon: 'fa-solid fa-handshake', label: 'Client Relations' },
      { icon: 'fa-solid fa-phone', label: 'Outreach & Coordination' }
    ],
    bio: 'Leads full-time Sales & Operations, managing client outreach, lead qualification, sales pipeline coordination, and day-to-day operational workflows alongside executive leadership.',
    skillGroups: [
      {
        title: 'Sales & Client Outreach',
        skills: ['Client Relations', 'Lead Qualification', 'Outbound Outreach', 'Pipeline Management', 'Appointment Setting']
      },
      {
        title: 'Business Operations',
        skills: ['Operational Workflows', 'Process Coordination', 'Stakeholder Management', 'Cross-Team Execution', 'Reporting & Follow-ups']
      },
      {
        title: 'Tools & Execution',
        skills: ['CRM Management', 'Google Workspace', 'MS Office Suite', 'Documentation', 'Client Onboarding']
      }
    ]
  }
];

export default function Team() {
  return (
    <section id="team" className="relative py-24 bg-white border-t-3 border-black">
      <div className="mx-auto max-w-7xl px-4 md:px-6">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="tag tag-yellow mb-3 inline-block">
            The Builders Behind Placingnes
          </span>
          <h2 className="font-tech text-4xl sm:text-6xl text-black tracking-tight leading-none mt-2">
            MEET OUR <span className="bg-red-600 text-white px-3 py-1 border-2 border-black inline-block -rotate-1">CORE TEAM</span>
          </h2>
          <p className="text-gray-700 font-bold text-sm sm:text-base mt-4 max-w-2xl mx-auto">
            Led by our Co-Founder, CTO, and Technical Lead, our full-time team includes AI software engineers, MERN &amp; full-stack developers, mobile app specialists, and sales &amp; operations leaders dedicated to delivering enterprise-grade solutions.
          </p>
        </div>

        {/* Co-Founder Feature Box (Spans Across 2 Columns on Desktop) */}
        <div className="panel bg-white text-black p-5 sm:p-7 md:p-9 border-3 border-black shadow-[6px_6px_0_#FFD700] mb-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 sm:gap-6 pb-6 border-b border-gray-200">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 w-full lg:w-auto">
              <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-yellow-400 text-black border-3 border-black flex items-center justify-center text-2xl sm:text-3xl md:text-4xl shadow-[4px_4px_0_#FFF] shrink-0">
                <i className={CO_FOUNDER.primaryIcon} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                  <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 border-2 bg-yellow-400 text-black border-black">
                    {CO_FOUNDER.badge}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {CO_FOUNDER.roleIcons.map((ri, rIdx) => (
                      <span
                        key={rIdx}
                        className="w-6 h-6 bg-gray-900 border border-gray-700 flex items-center justify-center text-[11px] text-yellow-400"
                        title={ri.label}
                      >
                        <i className={ri.icon} />
                      </span>
                    ))}
                  </div>
                </div>
                <h3 className="font-tech text-2xl sm:text-3xl text-black leading-tight">
                  Rudravanshi Manyar
                </h3>
                <p className="text-xs font-bold text-red-600 uppercase tracking-wide">
                  Co-Founder & Technology Director
                </p>
              </div>
            </div>

            <p className="text-xs text-gray-700 font-medium max-w-xl leading-relaxed">
              {CO_FOUNDER.bio}
            </p>
          </div>

          {/* Co-Founder Detailed Skill & Tech Breakdown */}
          <div className="grid md:grid-cols-2 gap-6 pt-6">
            {CO_FOUNDER.skillGroups.map((group, gIdx) => (
              <div key={gIdx} className="bg-gray-50 p-4 border border-gray-300">
                <p className="text-xs font-black uppercase text-red-600 tracking-wider mb-2.5 flex items-center gap-2">
                  <i className="fa-solid fa-angle-right text-red-500" />
                  <span>{group.title}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="text-xs font-semibold bg-white text-gray-900 px-2.5 py-1 border border-gray-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2 BOXES SIDE BY SIDE ON BIG SCREEN */}
        <div className="grid md:grid-cols-2 gap-8">
          {TEAM_MEMBERS.map((member, idx) => (
            <div
              key={idx}
              className="panel bg-white p-5 sm:p-7 md:p-8 border-3 border-black flex flex-col justify-between shadow-[6px_6px_0_#080808] hover:shadow-[9px_9px_0_#E21818] transition-all duration-200"
            >
              <div>
                {/* Header: Badge & Role Icon */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 border-2 ${member.tagColor}`}>
                    {member.badge}
                  </span>
                  <div
                    className="w-9 h-9 border-2 border-black flex items-center justify-center text-sm shadow-[2px_2px_0_#080808] shrink-0"
                    style={{ backgroundColor: member.accentColor, color: member.accentColor === '#FFD700' ? '#000' : '#FFF' }}
                    title={member.displayRole}
                  >
                    <i className={member.primaryIcon} />
                  </div>
                </div>

                {/* Profile Block with Multi-Role Indicators */}
                <div className="flex items-start sm:items-center gap-3.5 sm:gap-4 mb-4">
                  <div
                    className="w-14 h-14 sm:w-16 sm:h-16 border-3 border-black flex items-center justify-center text-xl sm:text-2xl shadow-[3px_3px_0_#080808] shrink-0"
                    style={{ backgroundColor: member.accentColor, color: member.accentColor === '#FFD700' ? '#000' : '#FFF' }}
                  >
                    <i className={member.primaryIcon} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-tech text-xl sm:text-2xl text-black leading-tight">
                      {member.name}
                    </h3>
                    <p className="text-xs font-black text-red-600 uppercase tracking-wide">
                      {member.displayRole}
                    </p>

                    {/* Multi-Icon Role Indicators */}
                    <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                      {member.roleIcons.map((ri, rIdx) => (
                        <span
                          key={rIdx}
                          className="w-6 h-6 bg-gray-100 border border-black flex items-center justify-center text-[10px] text-gray-800"
                          title={ri.label}
                        >
                          <i className={ri.icon} />
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Member Bio */}
                <p className="text-xs text-gray-700 font-medium leading-relaxed mb-5">
                  {member.bio}
                </p>

                {/* Detailed Skills & Tech Stack Section */}
                <div className="space-y-3.5 pt-4 border-t-2 border-gray-100">
                  <p className="text-[11px] font-black uppercase tracking-wider text-black flex items-center gap-2">
                    <i className="fa-solid fa-code text-red-600" />
                    <span>Technical Stack &amp; Specialization in Detail</span>
                  </p>

                  {member.skillGroups.map((group, gIdx) => (
                    <div key={gIdx} className="bg-gray-50 p-3 border border-gray-300">
                      <p className="text-[10px] font-black uppercase text-gray-600 tracking-wider mb-2">
                        {group.title}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {group.skills.map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className="text-[11px] font-bold bg-white text-gray-900 px-2 py-0.5 border border-black shadow-[1px_1px_0_#080808]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Status footer pill */}
              <div className="pt-4 mt-5 border-t border-gray-200 flex items-center justify-between text-[11px] font-bold text-gray-600">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse" />
                  <span>Active Full-Time Contributor</span>
                </span>
                <span className="uppercase text-[10px] font-black text-gray-400">Placingnes Pod</span>
              </div>
            </div>
          ))}
        </div>

        {/* Global Pod Guarantee Footer Strip */}
        <div className="mt-12 panel bg-yellow-300 p-6 border-3 border-black shadow-[6px_6px_0_#080808] flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-black text-white border-2 border-black flex items-center justify-center text-xl shrink-0">
              <i className="fa-solid fa-shield-halved" />
            </div>
            <div>
              <p className="font-tech text-xl text-black uppercase">
                Direct Engineering Access · No Intermediaries
              </p>
              <p className="text-xs font-bold text-gray-800">
                You work directly in shared Slack/Teams channels with our tech lead, full-stack builders, mobile developers, and founders.
              </p>
            </div>
          </div>
          <a
            href="#contact"
            className="btn btn-black text-xs py-3 px-6 whitespace-nowrap shadow-[3px_3px_0_#E21818]"
          >
            <span>Book Tech Architecture Call</span>
            <i className="fa-solid fa-arrow-right text-[11px]" />
          </a>
        </div>

      </div>
    </section>
  );
}

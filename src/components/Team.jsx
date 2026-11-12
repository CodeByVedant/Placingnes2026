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
    role: 'CTO & Team Lead',
    displayRole: 'CTO & Team Lead',
    badge: 'CHIEF TECHNOLOGY OFFICER & ENGINEERING LEAD',
    tagColor: 'bg-red-600 text-white border-black',
    accentColor: '#E21818',
    primaryIcon: 'fa-solid fa-crown',
    roleIcons: [
      { icon: 'fa-solid fa-crown', label: 'CTO & Team Lead' },
      { icon: 'fa-solid fa-users-gear', label: 'Engineering Leadership' },
      { icon: 'fa-solid fa-layer-group', label: 'Full Stack Architecture' },
      { icon: 'fa-solid fa-code-branch', label: 'Technical Strategy' }
    ],
    bio: 'Leads the entire engineering team as CTO, architecting scalable full-stack systems, managing technical roadmaps, and overseeing all development operations from frontend to backend infrastructure.',
    skillGroups: [
      {
        title: 'Leadership & Architecture',
        skills: ['Technical Leadership', 'Team Management', 'System Architecture', 'Code Review & Mentoring', 'Sprint Planning', 'Technical Strategy']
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
    name: 'Vedant Sawant',
    role: 'Full Stack Developer Intern',
    displayRole: 'Full Stack Developer Intern',
    badge: 'EMERGING FULL STACK TALENT',
    tagColor: 'bg-emerald-600 text-white border-black',
    accentColor: '#059669',
    primaryIcon: 'fa-solid fa-rocket',
    roleIcons: [
      { icon: 'fa-solid fa-rocket', label: 'Intern / Sprint Agility' },
      { icon: 'fa-solid fa-code-branch', label: 'Full Stack Workflows' },
      { icon: 'fa-solid fa-bolt', label: 'Rapid Feature Delivery' },
      { icon: 'fa-solid fa-bug', label: 'QA & Test Integration' }
    ],
    bio: 'Develops modular frontend components, integrates backend REST APIs, assists in test automation, and actively ships features in bi-weekly agile development cycles.',
    skillGroups: [
      {
        title: 'Frontend & UI Core',
        skills: ['JavaScript (ES6+)', 'React.js', 'HTML5 & Modern CSS', 'Tailwind CSS', 'Responsive Layouts']
      },
      {
        title: 'Backend Integration & APIs',
        skills: ['Node.js Basics', 'Express.js', 'REST API Consumption', 'CRUD Pipelines', 'Postman Testing']
      },
      {
        title: 'Databases & Workflows',
        skills: ['MongoDB', 'MySQL', 'Firebase Firestore', 'Git & GitHub Workflows', 'Agile Standups']
      }
    ]
  },
  {
    name: 'Vansh Paste',
    role: 'Cyber Analyst & Developer',
    displayRole: 'Cyber Analyst & Developer',
    badge: 'CYBERSECURITY & DEVELOPMENT',
    tagColor: 'bg-purple-600 text-white border-black',
    accentColor: '#7C3AED',
    primaryIcon: 'fa-solid fa-shield-halved',
    roleIcons: [
      { icon: 'fa-solid fa-shield-halved', label: 'Cybersecurity' },
      { icon: 'fa-solid fa-bug-slash', label: 'Vulnerability Analysis' },
      { icon: 'fa-solid fa-code', label: 'Secure Development' },
      { icon: 'fa-solid fa-lock', label: 'Security Compliance' }
    ],
    bio: 'Specializes in cybersecurity analysis, penetration testing, and secure application development. Ensures all systems meet security compliance standards while actively contributing to development sprints.',
    skillGroups: [
      {
        title: 'Cybersecurity & Analysis',
        skills: ['Penetration Testing', 'Vulnerability Assessment', 'Security Audits', 'OWASP Standards', 'Threat Modeling', 'Incident Response']
      },
      {
        title: 'Secure Development',
        skills: ['Python', 'Node.js', 'Security Automation', 'API Security', 'Authentication Systems', 'Encryption Protocols']
      },
      {
        title: 'Tools & Compliance',
        skills: ['Burp Suite', 'Metasploit', 'Wireshark', 'Nmap', 'GDPR & ISO 27001', 'Security Documentation']
      }
    ]
  },
  {
    name: 'Arnold Philip',
    role: 'Human Resources - HR',
    displayRole: 'Human Resources - Payrolls, Onboarding & Client Relations',
    badge: 'HR & BUSINESS OPERATIONS',
    tagColor: 'bg-orange-600 text-white border-black',
    accentColor: '#EA580C',
    primaryIcon: 'fa-solid fa-user-tie',
    roleIcons: [
      { icon: 'fa-solid fa-user-tie', label: 'Human Resources' },
      { icon: 'fa-solid fa-money-bill-wave', label: 'Payroll Management' },
      { icon: 'fa-solid fa-handshake', label: 'Client Relations' },
      { icon: 'fa-solid fa-phone', label: 'Cold Calling & Outreach' }
    ],
    bio: 'Manages all HR operations including payroll processing, employee onboarding, and serves as the primary liaison for client outreach. Works directly with Co-Founder Rudravanshi Manyar on cold calls, email campaigns, and client relationship management.',
    skillGroups: [
      {
        title: 'HR & Payroll Operations',
        skills: ['Payroll Processing', 'Employee Onboarding', 'Benefits Administration', 'HR Compliance', 'Performance Reviews', 'Contract Management']
      },
      {
        title: 'Client Relations & Outreach',
        skills: ['Cold Calling', 'Email Campaigns', 'Client Follow-ups', 'CRM Management', 'Lead Qualification', 'Appointment Setting']
      },
      {
        title: 'Business Operations',
        skills: ['MS Office Suite', 'Google Workspace', 'HRMS Software', 'Communication Skills', 'Stakeholder Management', 'Documentation']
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
            Led by our Co-Founder and CTO, our diverse team includes full-stack engineers, mobile specialists, cybersecurity experts, and HR professionals dedicated to delivering enterprise-grade solutions.
          </p>
        </div>

        {/* Co-Founder Feature Box (Spans Across 2 Columns on Desktop) */}
        <div className="panel bg-white text-black p-7 md:p-9 border-3 border-black shadow-[6px_6px_0_#FFD700] mb-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-6 border-b border-gray-200">
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-yellow-400 text-black border-3 border-black flex items-center justify-center text-3xl md:text-4xl shadow-[4px_4px_0_#FFF] shrink-0">
                <i className={CO_FOUNDER.primaryIcon} />
              </div>
              <div>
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

        {/* 2 BOXES SIDE BY SIDE ON BIG SCREEN (Parag, Satyam, Kunaal, Vedant) */}
        <div className="grid md:grid-cols-2 gap-8">
          {TEAM_MEMBERS.map((member, idx) => (
            <div
              key={idx}
              className="panel bg-white p-7 md:p-8 border-3 border-black flex flex-col justify-between shadow-[6px_6px_0_#080808] hover:shadow-[9px_9px_0_#E21818] transition-all duration-200"
            >
              <div>
                {/* Header: Badge & Role Icon */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 border-2 ${member.tagColor}`}>
                    {member.badge}
                  </span>
                  <div
                    className="w-9 h-9 border-2 border-black flex items-center justify-center text-sm shadow-[2px_2px_0_#080808]"
                    style={{ backgroundColor: member.accentColor, color: member.accentColor === '#FFD700' ? '#000' : '#FFF' }}
                    title={member.displayRole}
                  >
                    <i className={member.primaryIcon} />
                  </div>
                </div>

                {/* Profile Block with Multi-Role Indicators */}
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className="w-16 h-16 border-3 border-black flex items-center justify-center text-2xl shadow-[3px_3px_0_#080808] shrink-0"
                    style={{ backgroundColor: member.accentColor, color: member.accentColor === '#FFD700' ? '#000' : '#FFF' }}
                  >
                    <i className={member.primaryIcon} />
                  </div>

                  <div>
                    <h3 className="font-tech text-2xl text-black leading-tight">
                      {member.name}
                    </h3>
                    <p className="text-xs font-black text-red-600 uppercase tracking-wide">
                      {member.displayRole}
                    </p>

                    {/* Multi-Icon Role Indicators */}
                    <div className="flex items-center gap-1.5 mt-1.5">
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
                  <span>Active Sprint Contributor</span>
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

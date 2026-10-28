// Complete Services Data with Team Assignments and Delivery Process

export const servicesData = [
  {
    id: 'autonomous-ai-agents',
    vol: 'VOL.1',
    badge: 'AI CORE',
    icon: 'fa-solid fa-robot',
    title: 'Autonomous AI Agents',
    category: 'tech',
    shortDesc: 'Multi-step autonomous AI agents integrating with your internal APIs, databases, and CRMs.',
    fullDesc: 'Build intelligent autonomous AI agents that work 24/7 to automate your business workflows. Our AI agents can qualify leads, process documentation, handle customer inquiries, and execute complex multi-step tasks with human-level accuracy. Integrated with your existing systems through APIs, these agents learn and improve over time while maintaining full auditability and compliance.',
    
    teamMembers: [
      {
        name: 'Rudravanshi Manyar',
        role: 'AI Architecture Lead',
        responsibility: 'Overall AI strategy, model selection, and enterprise integration design'
      },
      {
        name: 'Parag Yadav',
        role: 'Backend Integration',
        responsibility: 'API connections, database integration, and system orchestration'
      },
      {
        name: 'Satyam Sawant',
        role: 'Full Stack Development',
        responsibility: 'Agent dashboard, monitoring interface, and user controls'
      }
    ],
    
    deliveryProcess: [
      {
        step: 1,
        title: 'Discovery & Requirements',
        description: 'Deep-dive workshops to understand your workflows, pain points, and automation opportunities',
        duration: '1-2 weeks',
        deliverables: ['Workflow Analysis Document', 'Technical Requirements Spec', 'Integration Blueprint']
      },
      {
        step: 2,
        title: 'AI Model Selection & Training',
        description: 'Choose optimal AI models (GPT-4, Claude, custom models) and fine-tune for your specific use case',
        duration: '2-3 weeks',
        deliverables: ['Model Selection Report', 'Training Dataset', 'Performance Benchmarks']
      },
      {
        step: 3,
        title: 'Agent Development & Integration',
        description: 'Build autonomous agents with tool-calling capabilities and integrate with your systems',
        duration: '3-4 weeks',
        deliverables: ['Functional AI Agents', 'API Integrations', 'Testing Documentation']
      },
      {
        step: 4,
        title: 'Testing & Optimization',
        description: 'Rigorous testing, edge case handling, and performance optimization',
        duration: '1-2 weeks',
        deliverables: ['Test Results', 'Performance Metrics', 'Optimization Report']
      },
      {
        step: 5,
        title: 'Deployment & Training',
        description: 'Production deployment, team training, and handover with full documentation',
        duration: '1 week',
        deliverables: ['Production System', 'User Training', 'Complete Documentation']
      }
    ],
    
    technologies: ['OpenAI GPT-4', 'Claude 3', 'LangChain', 'LlamaIndex', 'Python', 'FastAPI', 'Vector Databases'],
    
    metrics: [
      { label: 'Average Time Savings', value: '80%' },
      { label: 'Accuracy Rate', value: '95%+' },
      { label: 'ROI Timeline', value: '3-6 months' },
      { label: 'Uptime SLA', value: '99.9%' }
    ],
    
    useCases: [
      'Lead Qualification & Routing',
      'Customer Support Automation',
      'Document Processing & Analysis',
      'Data Entry & Validation',
      'Email Response Generation',
      'Meeting Scheduling & Coordination'
    ]
  },
  
  {
    id: 'enterprise-rag-systems',
    vol: 'VOL.2',
    badge: 'ENTERPRISE AI',
    icon: 'fa-solid fa-brain',
    title: 'Enterprise RAG Systems',
    category: 'tech',
    shortDesc: 'Retrieval-Augmented Generation (RAG) querying your proprietary company knowledge bases.',
    fullDesc: 'Transform your company knowledge into an AI-powered search and answer system. Our RAG systems can instantly query millions of documents, contracts, policies, and technical documentation to provide accurate answers in milliseconds. Built with enterprise-grade vector databases and semantic search, ensuring zero hallucinations and full compliance with data security requirements.',
    
    teamMembers: [
      {
        name: 'Rudravanshi Manyar',
        role: 'RAG Architecture Lead',
        responsibility: 'Vector database design, embedding strategy, and search optimization'
      },
      {
        name: 'Parag Yadav',
        role: 'Backend & Infrastructure',
        responsibility: 'Database setup, API development, and performance tuning'
      },
      {
        name: 'Satyam Sawant',
        role: 'Frontend & Integration',
        responsibility: 'Search interface, user experience, and system integration'
      }
    ],
    
    deliveryProcess: [
      {
        step: 1,
        title: 'Data Audit & Classification',
        description: 'Analyze your document corpus, classify data types, and plan ingestion strategy',
        duration: '1 week',
        deliverables: ['Data Inventory', 'Classification Schema', 'Ingestion Plan']
      },
      {
        step: 2,
        title: 'Vector Database Setup',
        description: 'Deploy and configure vector database (Pinecone, Qdrant, or pgvector)',
        duration: '1-2 weeks',
        deliverables: ['Database Infrastructure', 'Security Configuration', 'Backup Strategy']
      },
      {
        step: 3,
        title: 'Document Ingestion Pipeline',
        description: 'Build automated pipelines to process, chunk, and embed your documents',
        duration: '2-3 weeks',
        deliverables: ['Ingestion Pipeline', 'Processing Scripts', 'Monitoring Dashboard']
      },
      {
        step: 4,
        title: 'RAG System Development',
        description: 'Develop retrieval logic, query optimization, and answer generation',
        duration: '2-3 weeks',
        deliverables: ['RAG API', 'Query Interface', 'Testing Results']
      },
      {
        step: 5,
        title: 'Optimization & Deployment',
        description: 'Fine-tune retrieval accuracy, optimize latency, and deploy to production',
        duration: '1-2 weeks',
        deliverables: ['Production System', 'Performance Report', 'User Documentation']
      }
    ],
    
    technologies: ['OpenAI Embeddings', 'Pinecone', 'Qdrant', 'pgvector', 'LangChain', 'Python', 'PostgreSQL'],
    
    metrics: [
      { label: 'Query Response Time', value: '<100ms' },
      { label: 'Answer Accuracy', value: '98%+' },
      { label: 'Document Capacity', value: 'Millions' },
      { label: 'Concurrent Users', value: '1000+' }
    ],
    
    useCases: [
      'Internal Knowledge Base Search',
      'Customer Support Documentation',
      'Legal & Contract Analysis',
      'Technical Documentation Query',
      'Policy & Compliance Lookup',
      'Research & Development Support'
    ]
  },

  {
    id: 'custom-crm-architectures',
    vol: 'VOL.3',
    badge: 'SALES ENGINE',
    icon: 'fa-solid fa-address-book',
    title: 'Custom CRM Architectures',
    category: 'tech',
    shortDesc: 'End-to-end CRM solutions with custom automated pipelines and integrations.',
    fullDesc: 'Build a CRM system tailored to your exact sales process. From lead capture to deal closure, we create custom workflows, automated follow-ups, and integrations with your existing tools. Track customer lifetime value, sales pipeline velocity, and team performance with real-time dashboards and reporting.',
    
    teamMembers: [
      {
        name: 'Rudravanshi Manyar',
        role: 'CRM Strategy Lead',
        responsibility: 'Business process mapping, workflow design, and integration strategy'
      },
      {
        name: 'Parag Yadav',
        role: 'Backend Development',
        responsibility: 'Database architecture, API development, and automation logic'
      },
      {
        name: 'Satyam Sawant',
        role: 'Full Stack Development',
        responsibility: 'User interface, dashboards, and reporting features'
      }
    ],
    
    deliveryProcess: [
      {
        step: 1,
        title: 'Sales Process Analysis',
        description: 'Map your current sales process, identify bottlenecks, and design optimal workflows',
        duration: '1-2 weeks',
        deliverables: ['Process Flow Diagrams', 'Requirements Document', 'Integration Needs']
      },
      {
        step: 2,
        title: 'Database & Architecture Design',
        description: 'Design database schema, define relationships, and plan system architecture',
        duration: '1-2 weeks',
        deliverables: ['Database Schema', 'Architecture Blueprint', 'Security Plan']
      },
      {
        step: 3,
        title: 'Core CRM Development',
        description: 'Build contact management, deal tracking, and pipeline management features',
        duration: '4-6 weeks',
        deliverables: ['Core CRM Features', 'API Endpoints', 'Admin Panel']
      },
      {
        step: 4,
        title: 'Automation & Integration',
        description: 'Implement workflow automation and integrate with email, calendar, and other tools',
        duration: '2-3 weeks',
        deliverables: ['Automation Rules', 'Integrations', 'Email Templates']
      },
      {
        step: 5,
        title: 'Testing & Launch',
        description: 'User acceptance testing, data migration, and team training',
        duration: '1-2 weeks',
        deliverables: ['Trained Team', 'Migrated Data', 'Production System']
      }
    ],
    
    technologies: ['Node.js', 'React', 'PostgreSQL', 'Redis', 'REST APIs', 'WebSockets', 'Zapier Integration'],
    
    metrics: [
      { label: 'Sales Cycle Reduction', value: '40%' },
      { label: 'Lead Response Time', value: '<5 min' },
      { label: 'Pipeline Visibility', value: '100%' },
      { label: 'Automation Rate', value: '70%+' }
    ],
    
    useCases: [
      'B2B Sales Pipeline Management',
      'Lead Scoring & Qualification',
      'Customer Relationship Tracking',
      'Sales Team Performance Analytics',
      'Email Campaign Management',
      'Deal Forecasting & Reporting'
    ]
  },

  {
    id: 'enterprise-erp-systems',
    vol: 'VOL.4',
    badge: 'OPS ARCHITECTURE',
    icon: 'fa-solid fa-network-wired',
    title: 'Enterprise ERP Systems',
    category: 'tech',
    shortDesc: 'Mission-critical ERP platforms unifying finance, supply chain, inventory, HR, and operations.',
    fullDesc: 'Build a comprehensive ERP system that connects every aspect of your business operations. From inventory management and procurement to HR and finance, create a single source of truth that provides real-time visibility across your entire organization. Customized to your business rules and processes.',
    
    teamMembers: [
      {
        name: 'Rudravanshi Manyar',
        role: 'ERP Architecture Lead',
        responsibility: 'Enterprise architecture, module design, and integration strategy'
      },
      {
        name: 'Parag Yadav',
        role: 'Backend Lead',
        responsibility: 'Core system development, database design, and API architecture'
      },
      {
        name: 'Satyam Sawant',
        role: 'Full Stack Development',
        responsibility: 'User interfaces, reporting modules, and dashboards'
      },
      {
        name: 'Vedant Sawant',
        role: 'Development Support',
        responsibility: 'Module testing, data validation, and documentation'
      }
    ],
    
    deliveryProcess: [
      {
        step: 1,
        title: 'Enterprise Analysis',
        description: 'Comprehensive analysis of all business processes, departments, and workflows',
        duration: '2-3 weeks',
        deliverables: ['Process Documentation', 'Module Requirements', 'Integration Map']
      },
      {
        step: 2,
        title: 'System Architecture',
        description: 'Design scalable architecture, database schema, and module structure',
        duration: '2-3 weeks',
        deliverables: ['Architecture Document', 'Database Design', 'Security Framework']
      },
      {
        step: 3,
        title: 'Core Module Development',
        description: 'Build essential modules: inventory, finance, HR, procurement',
        duration: '8-12 weeks',
        deliverables: ['Core Modules', 'APIs', 'Admin Controls']
      },
      {
        step: 4,
        title: 'Integration & Workflow',
        description: 'Connect modules, implement approval workflows, and business rules',
        duration: '3-4 weeks',
        deliverables: ['Integrated System', 'Workflows', 'Approval Chains']
      },
      {
        step: 5,
        title: 'Testing & Deployment',
        description: 'Comprehensive testing, data migration, and phased rollout',
        duration: '3-4 weeks',
        deliverables: ['Production System', 'Migrated Data', 'Trained Users']
      }
    ],
    
    technologies: ['Node.js', 'React', 'PostgreSQL', 'Redis', 'Microservices', 'Docker', 'Kubernetes'],
    
    metrics: [
      { label: 'Process Efficiency', value: '+60%' },
      { label: 'Data Accuracy', value: '99%+' },
      { label: 'Real-time Updates', value: '<1 sec' },
      { label: 'User Adoption', value: '95%+' }
    ],
    
    useCases: [
      'Inventory & Supply Chain Management',
      'Financial Accounting & Reporting',
      'HR & Payroll Management',
      'Procurement & Vendor Management',
      'Production Planning & Scheduling',
      'Multi-location Operations'
    ]
  },

  {
    id: 'custom-saas-platforms',
    vol: 'VOL.5',
    badge: 'SCALABLE CLOUD',
    icon: 'fa-solid fa-cloud',
    title: 'Custom SaaS Platforms',
    category: 'tech',
    shortDesc: 'End-to-end multi-tenant SaaS development from architecture to scale.',
    fullDesc: 'Launch your SaaS product with a rock-solid foundation. We build scalable, multi-tenant platforms with automated billing, user management, and all the features your customers expect. From MVP to enterprise scale, with architecture designed to handle millions of users.',
    
    teamMembers: [
      {
        name: 'Rudravanshi Manyar',
        role: 'SaaS Architecture Lead',
        responsibility: 'Multi-tenancy design, scalability planning, and security architecture'
      },
      {
        name: 'Parag Yadav',
        role: 'Backend Lead',
        responsibility: 'API development, database design, and infrastructure setup'
      },
      {
        name: 'Satyam Sawant',
        role: 'Full Stack Development',
        responsibility: 'User dashboard, admin panel, and customer portal'
      }
    ],
    
    deliveryProcess: [
      {
        step: 1,
        title: 'Product Discovery',
        description: 'Define product features, user personas, and technical requirements',
        duration: '1-2 weeks',
        deliverables: ['Product Spec', 'Feature List', 'User Stories']
      },
      {
        step: 2,
        title: 'Architecture Design',
        description: 'Design multi-tenant architecture, database schema, and infrastructure',
        duration: '1-2 weeks',
        deliverables: ['Architecture Diagram', 'Database Schema', 'Infrastructure Plan']
      },
      {
        step: 3,
        title: 'Core Platform Development',
        description: 'Build authentication, user management, billing, and core features',
        duration: '6-10 weeks',
        deliverables: ['MVP Platform', 'Admin Dashboard', 'API Documentation']
      },
      {
        step: 4,
        title: 'Billing & Subscriptions',
        description: 'Integrate Stripe, implement subscription tiers, and payment flows',
        duration: '2-3 weeks',
        deliverables: ['Payment Integration', 'Subscription Management', 'Invoicing System']
      },
      {
        step: 5,
        title: 'Launch & Scale',
        description: 'Deploy to production, set up monitoring, and prepare for growth',
        duration: '1-2 weeks',
        deliverables: ['Live Platform', 'Monitoring Setup', 'Documentation']
      }
    ],
    
    technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'Redis', 'Stripe', 'AWS/GCP', 'Docker'],
    
    metrics: [
      { label: 'Time to Market', value: '8-12 weeks' },
      { label: 'Scalability', value: 'Millions' },
      { label: 'Uptime SLA', value: '99.95%' },
      { label: 'Payment Success', value: '98%+' }
    ],
    
    useCases: [
      'B2B SaaS Products',
      'Project Management Tools',
      'Analytics Platforms',
      'Collaboration Software',
      'Marketing Automation Tools',
      'Industry-specific Solutions'
    ]
  },

  {
    id: 'ios-android-applications',
    vol: 'VOL.6',
    badge: 'MOBILE DEV',
    icon: 'fa-solid fa-mobile-screen-button',
    title: 'iOS & Android Applications',
    category: 'tech',
    shortDesc: 'Native and cross-platform mobile apps engineered for performance and scalability.',
    fullDesc: 'Launch mobile apps that users love. We build native iOS and Android apps, or cross-platform solutions using React Native and Flutter. From consumer apps to enterprise mobile solutions, with offline support, push notifications, and seamless performance.',
    
    teamMembers: [
      {
        name: 'Kunaal Singh',
        role: 'Mobile Development Lead',
        responsibility: 'App architecture, native development, and App Store deployment'
      },
      {
        name: 'Parag Yadav',
        role: 'Backend API Development',
        responsibility: 'API endpoints, real-time features, and server infrastructure'
      },
      {
        name: 'Satyam Sawant',
        role: 'Cross-Platform Support',
        responsibility: 'React Native development and web integration'
      }
    ],
    
    deliveryProcess: [
      {
        step: 1,
        title: 'App Planning & Design',
        description: 'Define app features, user flows, and create UI/UX designs',
        duration: '1-2 weeks',
        deliverables: ['App Wireframes', 'UI Designs', 'Feature Specification']
      },
      {
        step: 2,
        title: 'Development Setup',
        description: 'Set up development environment, configure tools, and plan architecture',
        duration: '1 week',
        deliverables: ['Project Structure', 'Development Environment', 'CI/CD Pipeline']
      },
      {
        step: 3,
        title: 'Core Development',
        description: 'Build app features, implement UI, and integrate APIs',
        duration: '6-10 weeks',
        deliverables: ['Functional App', 'API Integration', 'Testing Builds']
      },
      {
        step: 4,
        title: 'Testing & Refinement',
        description: 'QA testing, bug fixes, performance optimization, and polish',
        duration: '2-3 weeks',
        deliverables: ['Tested App', 'Bug Reports', 'Performance Metrics']
      },
      {
        step: 5,
        title: 'App Store Launch',
        description: 'Submit to App Store and Google Play, handle review process',
        duration: '1-2 weeks',
        deliverables: ['Published App', 'Store Listings', 'Launch Support']
      }
    ],
    
    technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'REST APIs', 'Push Notifications'],
    
    metrics: [
      { label: 'App Performance', value: '60 FPS' },
      { label: 'Crash Rate', value: '<0.1%' },
      { label: 'App Store Rating', value: '4.5+★' },
      { label: 'Load Time', value: '<2 sec' }
    ],
    
    useCases: [
      'E-commerce Mobile Apps',
      'Social Networking Apps',
      'On-Demand Service Apps',
      'Fitness & Health Apps',
      'Enterprise Mobile Solutions',
      'Educational Apps'
    ]
  },

  {
    id: 'devops-cloud-architecture',
    vol: 'VOL.7',
    badge: 'INFRASTRUCTURE',
    icon: 'fa-solid fa-server',
    title: 'DevOps & Cloud Architecture',
    category: 'tech',
    shortDesc: 'Production cloud architecture with 99.99% high-availability guarantees.',
    fullDesc: 'Build bulletproof infrastructure that scales automatically. We set up cloud infrastructure on AWS, Google Cloud, or Azure with containerization, CI/CD pipelines, automated deployments, and comprehensive monitoring. Sleep well knowing your systems are always available.',
    
    teamMembers: [
      {
        name: 'Rudravanshi Manyar',
        role: 'Cloud Architecture Lead',
        responsibility: 'Infrastructure design, cloud strategy, and security architecture'
      },
      {
        name: 'Parag Yadav',
        role: 'DevOps Engineering',
        responsibility: 'CI/CD setup, container orchestration, and deployment automation'
      },
      {
        name: 'Satyam Sawant',
        role: 'Monitoring & Support',
        responsibility: 'Observability setup, alerting, and incident response'
      }
    ],
    
    deliveryProcess: [
      {
        step: 1,
        title: 'Infrastructure Assessment',
        description: 'Analyze current setup, identify bottlenecks, and plan migration',
        duration: '1 week',
        deliverables: ['Infrastructure Audit', 'Migration Plan', 'Cost Estimation']
      },
      {
        step: 2,
        title: 'Cloud Setup',
        description: 'Set up cloud accounts, configure networking, and security',
        duration: '1-2 weeks',
        deliverables: ['Cloud Environment', 'Security Config', 'Network Setup']
      },
      {
        step: 3,
        title: 'Container & Orchestration',
        description: 'Dockerize applications, set up Kubernetes clusters',
        duration: '2-3 weeks',
        deliverables: ['Docker Images', 'K8s Cluster', 'Deployment Manifests']
      },
      {
        step: 4,
        title: 'CI/CD Pipeline',
        description: 'Build automated testing and deployment pipelines',
        duration: '1-2 weeks',
        deliverables: ['CI/CD Pipeline', 'Automated Tests', 'Deployment Automation']
      },
      {
        step: 5,
        title: 'Monitoring & Optimization',
        description: 'Set up monitoring, logging, alerting, and optimize performance',
        duration: '1-2 weeks',
        deliverables: ['Monitoring Dashboard', 'Alerts Setup', 'Documentation']
      }
    ],
    
    technologies: ['AWS/GCP/Azure', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins/GitLab CI', 'Prometheus', 'Grafana'],
    
    metrics: [
      { label: 'Uptime SLA', value: '99.99%' },
      { label: 'Deployment Time', value: '<10 min' },
      { label: 'Auto Scaling', value: 'Yes' },
      { label: 'Recovery Time', value: '<5 min' }
    ],
    
    useCases: [
      'Microservices Architecture',
      'High-Traffic Applications',
      'Multi-Region Deployments',
      'Disaster Recovery Setup',
      'Development to Production Pipeline',
      'Infrastructure as Code'
    ]
  },

  {
    id: 'full-stack-web-engineering',
    vol: 'VOL.8',
    badge: 'WEB PLATFORMS',
    icon: 'fa-solid fa-code',
    title: 'Full-Stack Web Engineering',
    category: 'tech',
    shortDesc: 'Lightning-fast web applications built for scale and performance.',
    fullDesc: 'Build modern web applications with cutting-edge technology. From Next.js and React to Node.js backends, we create fast, responsive web apps that provide excellent user experiences. Optimized for SEO, performance, and scalability.',
    
    teamMembers: [
      {
        name: 'Satyam Sawant',
        role: 'Full Stack Lead',
        responsibility: 'Architecture, frontend development, and backend integration'
      },
      {
        name: 'Parag Yadav',
        role: 'Backend Development',
        responsibility: 'API development, database design, and server optimization'
      },
      {
        name: 'Vedant Sawant',
        role: 'Frontend Support',
        responsibility: 'Component development, styling, and testing'
      }
    ],
    
    deliveryProcess: [
      {
        step: 1,
        title: 'Requirements & Design',
        description: 'Gather requirements, create wireframes, and design user interface',
        duration: '1-2 weeks',
        deliverables: ['Requirements Doc', 'Wireframes', 'UI Designs']
      },
      {
        step: 2,
        title: 'Frontend Development',
        description: 'Build responsive UI components using React/Next.js',
        duration: '3-5 weeks',
        deliverables: ['UI Components', 'Responsive Design', 'Frontend Logic']
      },
      {
        step: 3,
        title: 'Backend Development',
        description: 'Develop APIs, database, and business logic',
        duration: '3-5 weeks',
        deliverables: ['REST APIs', 'Database Schema', 'Authentication']
      },
      {
        step: 4,
        title: 'Integration & Testing',
        description: 'Connect frontend and backend, test all features',
        duration: '2-3 weeks',
        deliverables: ['Integrated App', 'Test Results', 'Bug Fixes']
      },
      {
        step: 5,
        title: 'Deployment & Optimization',
        description: 'Deploy to production, optimize performance, SEO setup',
        duration: '1-2 weeks',
        deliverables: ['Live Website', 'Performance Report', 'SEO Setup']
      }
    ],
    
    technologies: ['Next.js', 'React', 'Node.js', 'TypeScript', 'PostgreSQL', 'TailwindCSS', 'Vercel/AWS'],
    
    metrics: [
      { label: 'Page Load Speed', value: '<1 sec' },
      { label: 'Lighthouse Score', value: '95+' },
      { label: 'SEO Performance', value: '90+' },
      { label: 'Mobile Optimized', value: '100%' }
    ],
    
    useCases: [
      'Corporate Websites',
      'Web Applications',
      'E-commerce Platforms',
      'Customer Portals',
      'Dashboards & Analytics',
      'Content Management Systems'
    ]
  },

  // GROWTH SERVICES START HERE

  {
    id: 'paid-media-meta-google-ads',
    vol: 'VOL.9',
    badge: 'PERFORMANCE',
    icon: 'fa-solid fa-bullhorn',
    title: 'Paid Media (Meta & Google Ads)',
    category: 'growth',
    shortDesc: 'Performance marketing campaigns that generate 3x to 5x verified ROAS.',
    fullDesc: 'Drive qualified traffic and sales with data-driven paid advertising. We manage campaigns across Meta (Facebook/Instagram), Google Search, YouTube, TikTok, and LinkedIn. Every dollar is tracked, tested, and optimized for maximum return on ad spend.',
    
    teamMembers: [
      {
        name: 'Rudravanshi Manyar',
        role: 'Campaign Strategy Lead',
        responsibility: 'Overall strategy, budget allocation, and performance oversight'
      },
      {
        name: 'Satyam Sawant',
        role: 'Landing Page Optimization',
        responsibility: 'Conversion-optimized landing pages and tracking setup'
      }
    ],
    
    deliveryProcess: [
      {
        step: 1,
        title: 'Market Research & Strategy',
        description: 'Analyze market, competitors, and create campaign strategy',
        duration: '1 week',
        deliverables: ['Market Analysis', 'Campaign Strategy', 'Audience Targeting']
      },
      {
        step: 2,
        title: 'Campaign Setup',
        description: 'Create ad accounts, set up tracking, build campaigns',
        duration: '1 week',
        deliverables: ['Ad Accounts', 'Tracking Pixels', 'Campaign Structure']
      },
      {
        step: 3,
        title: 'Creative Development',
        description: 'Design ads, write copy, create multiple variations',
        duration: '1-2 weeks',
        deliverables: ['Ad Creatives', 'Ad Copy', 'Landing Pages']
      },
      {
        step: 4,
        title: 'Launch & Optimization',
        description: 'Launch campaigns, monitor performance, optimize daily',
        duration: 'Ongoing',
        deliverables: ['Live Campaigns', 'Daily Reports', 'A/B Tests']
      },
      {
        step: 5,
        title: 'Scale & Reporting',
        description: 'Scale winning campaigns, detailed performance reporting',
        duration: 'Ongoing',
        deliverables: ['Scaled Campaigns', 'Monthly Reports', 'ROI Analysis']
      }
    ],
    
    technologies: ['Meta Ads Manager', 'Google Ads', 'Google Analytics', 'Conversion APIs', 'UTM Tracking', 'Looker Studio'],
    
    metrics: [
      { label: 'Average ROAS', value: '4.2x' },
      { label: 'Cost Per Lead', value: '-60%' },
      { label: 'Conversion Rate', value: '+45%' },
      { label: 'Campaign Uptime', value: '24/7' }
    ],
    
    useCases: [
      'Lead Generation Campaigns',
      'E-commerce Sales',
      'App Install Campaigns',
      'Brand Awareness',
      'Webinar Registrations',
      'B2B Lead Generation'
    ]
  },

  {
    id: 'webspace-optimization-seo',
    vol: 'VOL.10',
    badge: 'SEO MASTERY',
    icon: 'fa-solid fa-magnifying-glass-chart',
    title: 'Webspace Optimization & SEO',
    category: 'growth',
    shortDesc: 'Technical SEO and content strategy to dominate organic rankings.',
    fullDesc: 'Rank #1 on Google for your target keywords. We handle technical SEO, content strategy, link building, and on-page optimization. Our data-driven approach focuses on sustainable organic growth that compounds over time.',
    
    teamMembers: [
      {
        name: 'Rudravanshi Manyar',
        role: 'SEO Strategy Lead',
        responsibility: 'Overall SEO strategy, technical audits, and performance tracking'
      },
      {
        name: 'Satyam Sawant',
        role: 'Technical Implementation',
        responsibility: 'On-page optimization, schema markup, and site speed'
      }
    ],
    
    deliveryProcess: [
      {
        step: 1,
        title: 'SEO Audit & Analysis',
        description: 'Comprehensive technical audit, keyword research, competitor analysis',
        duration: '1-2 weeks',
        deliverables: ['SEO Audit Report', 'Keyword Strategy', 'Competitor Analysis']
      },
      {
        step: 2,
        title: 'Technical Optimization',
        description: 'Fix technical issues, improve site speed, mobile optimization',
        duration: '2-3 weeks',
        deliverables: ['Technical Fixes', 'Speed Optimization', 'Schema Markup']
      },
      {
        step: 3,
        title: 'Content Strategy',
        description: 'Create content calendar, optimize existing pages, new content',
        duration: 'Ongoing',
        deliverables: ['Content Calendar', 'Optimized Pages', 'New Content']
      },
      {
        step: 4,
        title: 'Link Building',
        description: 'Build high-quality backlinks through outreach and PR',
        duration: 'Ongoing',
        deliverables: ['Backlinks', 'Guest Posts', 'PR Mentions']
      },
      {
        step: 5,
        title: 'Monitoring & Reporting',
        description: 'Track rankings, traffic, and conversions with monthly reports',
        duration: 'Ongoing',
        deliverables: ['Ranking Reports', 'Traffic Analysis', 'ROI Reports']
      }
    ],
    
    technologies: ['Google Search Console', 'SEMrush', 'Ahrefs', 'Screaming Frog', 'Google Analytics', 'Schema.org'],
    
    metrics: [
      { label: 'Organic Traffic', value: '+250%' },
      { label: 'Keyword Rankings', value: 'Top 3' },
      { label: 'Domain Authority', value: '+35' },
      { label: 'Page Speed', value: '<2 sec' }
    ],
    
    useCases: [
      'Enterprise SEO',
      'Local SEO',
      'E-commerce SEO',
      'Content Marketing',
      'Technical SEO',
      'International SEO'
    ]
  },

  {
    id: 'celebrity-influencer-alliances',
    vol: 'VOL.11',
    badge: 'STAR POWER',
    icon: 'fa-solid fa-crown',
    title: 'Celebrity & Influencer Alliances',
    category: 'growth',
    shortDesc: 'High-profile celebrity endorsements and tier-1 creator partnerships.',
    fullDesc: 'Amplify your brand with celebrity power. We connect you with A-list celebrities and verified influencers, negotiate contracts, and execute campaigns that put your product in front of millions. From Instagram posts to full brand ambassador programs.',
    
    teamMembers: [
      {
        name: 'Rudravanshi Manyar',
        role: 'Partnership Strategy',
        responsibility: 'Celebrity selection, contract negotiation, and campaign oversight'
      }
    ],
    
    deliveryProcess: [
      {
        step: 1,
        title: 'Brand & Audience Analysis',
        description: 'Identify ideal celebrity matches based on brand values and target audience',
        duration: '1 week',
        deliverables: ['Celebrity Shortlist', 'Audience Analysis', 'Budget Plan']
      },
      {
        step: 2,
        title: 'Outreach & Negotiation',
        description: 'Contact representatives, negotiate terms, draft contracts',
        duration: '2-4 weeks',
        deliverables: ['Signed Contracts', 'Deliverables Agreement', 'Timeline']
      },
      {
        step: 3,
        title: 'Campaign Planning',
        description: 'Plan content, approval process, and distribution strategy',
        duration: '1-2 weeks',
        deliverables: ['Campaign Brief', 'Content Calendar', 'Approval Process']
      },
      {
        step: 4,
        title: 'Content Creation',
        description: 'Celebrity creates content, reviews, approvals, and revisions',
        duration: '1-2 weeks',
        deliverables: ['Approved Content', 'Usage Rights', 'Release Forms']
      },
      {
        step: 5,
        title: 'Launch & Amplification',
        description: 'Publish content, amplify reach, track engagement and ROI',
        duration: '1-2 weeks',
        deliverables: ['Published Content', 'Engagement Report', 'ROI Analysis']
      }
    ],
    
    technologies: ['Instagram', 'TikTok', 'YouTube', 'Twitter/X', 'Creator Tools', 'Analytics Platforms'],
    
    metrics: [
      { label: 'Reach', value: '10M+' },
      { label: 'Engagement Rate', value: '8%+' },
      { label: 'Brand Lift', value: '+45%' },
      { label: 'Sales Impact', value: '+250%' }
    ],
    
    useCases: [
      'Product Launches',
      'Brand Awareness Campaigns',
      'Social Media Takeovers',
      'Event Appearances',
      'Brand Ambassador Programs',
      'Content Collaborations'
    ]
  },

  {
    id: 'high-conversion-video-ads',
    vol: 'VOL.12',
    badge: 'CINEMATIC STUDIO',
    icon: 'fa-solid fa-film',
    title: 'High-Conversion Video & Ads',
    category: 'growth',
    shortDesc: 'Cinema-grade commercials and short-form content that drives sales.',
    fullDesc: 'Create video content that stops the scroll and drives action. From cinematic commercials to high-converting short-form content for social media, we handle scripting, filming, editing, and optimization for each platform.',
    
    teamMembers: [
      {
        name: 'Rudravanshi Manyar',
        role: 'Creative Direction',
        responsibility: 'Creative strategy, script approval, and final production oversight'
      }
    ],
    
    deliveryProcess: [
      {
        step: 1,
        title: 'Creative Brief & Scripting',
        description: 'Develop concept, write scripts, plan storyboards',
        duration: '1 week',
        deliverables: ['Creative Brief', 'Scripts', 'Storyboards']
      },
      {
        step: 2,
        title: 'Pre-Production',
        description: 'Cast talent, scout locations, plan shoot schedule',
        duration: '1-2 weeks',
        deliverables: ['Cast List', 'Location List', 'Shoot Schedule']
      },
      {
        step: 3,
        title: 'Production',
        description: 'Film content with professional crew and equipment',
        duration: '1-3 days',
        deliverables: ['Raw Footage', 'Behind-the-Scenes', 'B-Roll']
      },
      {
        step: 4,
        title: 'Post-Production',
        description: 'Edit footage, add motion graphics, color grading, sound design',
        duration: '1-2 weeks',
        deliverables: ['Edited Videos', 'Multiple Versions', 'Platform Optimization']
      },
      {
        step: 5,
        title: 'Distribution & Testing',
        description: 'Launch videos, A/B test variations, optimize performance',
        duration: 'Ongoing',
        deliverables: ['Published Videos', 'Performance Reports', 'Optimization']
      }
    ],
    
    technologies: ['Cinema Cameras', 'Adobe Premiere', 'After Effects', 'DaVinci Resolve', 'Motion Graphics', '3D Animation'],
    
    metrics: [
      { label: 'View Rate', value: '85%+' },
      { label: 'Engagement', value: '+120%' },
      { label: 'Conversion Rate', value: '12%+' },
      { label: 'Production Quality', value: '4K+' }
    ],
    
    useCases: [
      'TV Commercials',
      'Social Media Ads',
      'Product Demos',
      'Brand Stories',
      'Testimonials',
      'Explainer Videos'
    ]
  },

  {
    id: 'brand-identity-positioning',
    vol: 'VOL.13',
    badge: 'BRAND ARCHITECTURE',
    icon: 'fa-solid fa-palette',
    title: 'Brand Identity & Positioning',
    category: 'growth',
    shortDesc: 'Complete brand identity systems that establish category leadership.',
    fullDesc: 'Build a brand that stands out and stands for something. From logo design and brand guidelines to messaging frameworks and positioning strategy, we create comprehensive brand identities that resonate with your audience and differentiate you from competitors.',
    
    teamMembers: [
      {
        name: 'Rudravanshi Manyar',
        role: 'Brand Strategy Lead',
        responsibility: 'Brand positioning, messaging strategy, and brand architecture'
      },
      {
        name: 'Satyam Sawant',
        role: 'Design & Implementation',
        responsibility: 'Visual identity, brand guidelines, and digital implementation'
      }
    ],
    
    deliveryProcess: [
      {
        step: 1,
        title: 'Brand Discovery',
        description: 'Workshops to understand vision, values, and target audience',
        duration: '1 week',
        deliverables: ['Brand Audit', 'Competitor Analysis', 'Positioning Strategy']
      },
      {
        step: 2,
        title: 'Visual Identity',
        description: 'Create logo, color palette, typography, and visual system',
        duration: '2-3 weeks',
        deliverables: ['Logo Design', 'Color System', 'Typography', 'Brand Patterns']
      },
      {
        step: 3,
        title: 'Brand Guidelines',
        description: 'Document all brand standards and usage rules',
        duration: '1-2 weeks',
        deliverables: ['Brand Guidelines', 'Logo Variations', 'Usage Examples']
      },
      {
        step: 4,
        title: 'Messaging Framework',
        description: 'Develop brand voice, key messages, and content pillars',
        duration: '1 week',
        deliverables: ['Voice Guide', 'Message Architecture', 'Taglines']
      },
      {
        step: 5,
        title: 'Brand Implementation',
        description: 'Apply brand across website, social media, and marketing materials',
        duration: '2-3 weeks',
        deliverables: ['Website Update', 'Social Templates', 'Marketing Collateral']
      }
    ],
    
    technologies: ['Adobe Creative Suite', 'Figma', 'Brand Management Tools', 'Design Systems'],
    
    metrics: [
      { label: 'Brand Recognition', value: '+180%' },
      { label: 'Brand Consistency', value: '100%' },
      { label: 'Market Position', value: 'Top 3' },
      { label: 'Customer Recall', value: '85%+' }
    ],
    
    useCases: [
      'Startup Branding',
      'Rebranding',
      'Product Line Branding',
      'Corporate Identity',
      'Sub-brand Development',
      'Brand Refresh'
    ]
  },

  {
    id: 'social-media-dominance',
    vol: 'VOL.14',
    badge: 'VIRAL REACH',
    icon: 'fa-brands fa-instagram',
    title: 'Social Media Dominance',
    category: 'growth',
    shortDesc: 'Build organic authority and loyal followers across all platforms.',
    fullDesc: 'Grow and engage your social media audience organically. We create content strategies, manage posting schedules, engage with your community, and build genuine relationships with your followers across Instagram, LinkedIn, Twitter/X, TikTok, and YouTube.',
    
    teamMembers: [
      {
        name: 'Rudravanshi Manyar',
        role: 'Social Strategy Lead',
        responsibility: 'Content strategy, platform selection, and performance tracking'
      },
      {
        name: 'Satyam Sawant',
        role: 'Content & Community',
        responsibility: 'Content creation, scheduling, and community management'
      }
    ],
    
    deliveryProcess: [
      {
        step: 1,
        title: 'Social Audit & Strategy',
        description: 'Analyze current presence, competitors, and create strategy',
        duration: '1 week',
        deliverables: ['Social Audit', 'Content Strategy', 'Platform Plan']
      },
      {
        step: 2,
        title: 'Content Planning',
        description: 'Create content calendar, themes, and posting schedule',
        duration: '1 week',
        deliverables: ['Content Calendar', 'Content Themes', 'Posting Schedule']
      },
      {
        step: 3,
        title: 'Content Creation',
        description: 'Create posts, graphics, videos, and captions',
        duration: 'Ongoing',
        deliverables: ['Daily Content', 'Graphics', 'Videos']
      },
      {
        step: 4,
        title: 'Community Management',
        description: 'Respond to comments, engage with followers, build relationships',
        duration: 'Ongoing',
        deliverables: ['Response Management', 'Engagement', 'Community Growth']
      },
      {
        step: 5,
        title: 'Analytics & Optimization',
        description: 'Track metrics, analyze performance, optimize strategy',
        duration: 'Ongoing',
        deliverables: ['Monthly Reports', 'Performance Analysis', 'Strategy Updates']
      }
    ],
    
    technologies: ['Social Media Platforms', 'Canva', 'Buffer/Hootsuite', 'Analytics Tools', 'Video Editing Tools'],
    
    metrics: [
      { label: 'Follower Growth', value: '+400%' },
      { label: 'Engagement Rate', value: '6%+' },
      { label: 'Daily Reach', value: '100K+' },
      { label: 'Content Frequency', value: 'Daily' }
    ],
    
    useCases: [
      'Personal Branding',
      'Corporate Social Media',
      'Product Launches',
      'Community Building',
      'Thought Leadership',
      'Customer Support'
    ]
  },

  {
    id: 'global-event-management',
    vol: 'VOL.15',
    badge: 'EXPERIENTIAL',
    icon: 'fa-solid fa-calendar-check',
    title: 'Global Event Management',
    category: 'growth',
    shortDesc: 'End-to-end corporate events, product launches, and VIP experiences.',
    fullDesc: 'Create memorable events that drive business results. From intimate executive dinners to large-scale product launches and conferences, we handle everything: venue selection, logistics, branding, tech setup, and on-site management.',
    
    teamMembers: [
      {
        name: 'Rudravanshi Manyar',
        role: 'Event Strategy Lead',
        responsibility: 'Event concept, vendor management, and execution oversight'
      }
    ],
    
    deliveryProcess: [
      {
        step: 1,
        title: 'Event Planning',
        description: 'Define objectives, budget, guest list, and event format',
        duration: '1-2 weeks',
        deliverables: ['Event Brief', 'Budget Plan', 'Venue Options']
      },
      {
        step: 2,
        title: 'Logistics & Vendors',
        description: 'Book venue, hire vendors, plan catering, and tech setup',
        duration: '2-4 weeks',
        deliverables: ['Venue Contract', 'Vendor Agreements', 'Timeline']
      },
      {
        step: 3,
        title: 'Event Branding',
        description: 'Design event branding, signage, and promotional materials',
        duration: '1-2 weeks',
        deliverables: ['Event Branding', 'Signage', 'Promotional Materials']
      },
      {
        step: 4,
        title: 'Pre-Event Marketing',
        description: 'Promote event, manage registrations, send reminders',
        duration: '2-4 weeks',
        deliverables: ['Marketing Campaign', 'Registration Page', 'Email Sequences']
      },
      {
        step: 5,
        title: 'Event Execution',
        description: 'On-site management, coordinate vendors, ensure smooth operation',
        duration: '1-2 days',
        deliverables: ['Executed Event', 'Photos/Videos', 'Post-Event Report']
      }
    ],
    
    technologies: ['Event Management Software', 'Registration Platforms', 'AV Equipment', 'Live Streaming', 'Event Apps'],
    
    metrics: [
      { label: 'Attendee Satisfaction', value: '95%+' },
      { label: 'On-Time Execution', value: '100%' },
      { label: 'Lead Generation', value: '300+' },
      { label: 'Media Coverage', value: '10+ outlets' }
    ],
    
    useCases: [
      'Product Launches',
      'Corporate Conferences',
      'Executive Summits',
      'VIP Dinners',
      'Trade Shows',
      'Hybrid Events'
    ]
  },

  {
    id: 'funnel-optimization-cro',
    vol: 'VOL.16',
    badge: 'CONVERSION OPS',
    icon: 'fa-solid fa-chart-line',
    title: 'Funnel Optimization & CRO',
    category: 'growth',
    shortDesc: 'Scientific A/B testing to maximize conversion rates and reduce CAC.',
    fullDesc: 'Turn more visitors into customers. We use data-driven A/B testing, heat maps, and user behavior analysis to optimize every step of your funnel. From landing pages to checkout flows, we find and fix conversion bottlenecks.',
    
    teamMembers: [
      {
        name: 'Rudravanshi Manyar',
        role: 'CRO Strategy Lead',
        responsibility: 'Conversion strategy, test planning, and performance analysis'
      },
      {
        name: 'Satyam Sawant',
        role: 'Implementation',
        responsibility: 'Landing page development, A/B testing, and tracking setup'
      }
    ],
    
    deliveryProcess: [
      {
        step: 1,
        title: 'Funnel Analysis',
        description: 'Analyze current funnel, identify drop-off points, prioritize fixes',
        duration: '1 week',
        deliverables: ['Funnel Report', 'Conversion Analysis', 'Test Roadmap']
      },
      {
        step: 2,
        title: 'Hypothesis Development',
        description: 'Create hypotheses for improvements based on data',
        duration: '3-5 days',
        deliverables: ['Test Hypotheses', 'Priority Matrix', 'Success Metrics']
      },
      {
        step: 3,
        title: 'Test Design & Build',
        description: 'Create variations, set up A/B tests, implement tracking',
        duration: '1-2 weeks',
        deliverables: ['Test Variations', 'A/B Test Setup', 'Tracking Code']
      },
      {
        step: 4,
        title: 'Test Execution',
        description: 'Run tests, monitor results, ensure statistical significance',
        duration: '2-4 weeks',
        deliverables: ['Live Tests', 'Real-time Monitoring', 'Interim Reports']
      },
      {
        step: 5,
        title: 'Analysis & Implementation',
        description: 'Analyze results, implement winners, document learnings',
        duration: '1 week',
        deliverables: ['Test Results', 'Implemented Changes', 'Learnings Doc']
      }
    ],
    
    technologies: ['Google Optimize', 'Hotjar', 'Crazy Egg', 'Google Analytics', 'Mixpanel', 'VWO'],
    
    metrics: [
      { label: 'Conversion Rate', value: '+85%' },
      { label: 'Cart Abandonment', value: '-45%' },
      { label: 'Revenue per Visitor', value: '+70%' },
      { label: 'Customer LTV', value: '+50%' }
    ],
    
    useCases: [
      'Landing Page Optimization',
      'Checkout Flow Optimization',
      'Form Optimization',
      'Pricing Page Testing',
      'Email Optimization',
      'Mobile Optimization'
    ]
  }
];

// Helper function to get service by ID
export const getServiceById = (id) => {
  return servicesData.find(service => service.id === id);
};

// Helper function to get all services by category
export const getServicesByCategory = (category) => {
  if (category === 'all') return servicesData;
  return servicesData.filter(service => service.category === category);
};

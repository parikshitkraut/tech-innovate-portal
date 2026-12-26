/**
 * ====================================================================
 * CENTRAL WEBSITE CONFIGURATION FILE - CORPORATE & INSTITUTIONAL TRAINING
 * ====================================================================
 * Industry-Oriented Skill Development, Corporate Development & Campus Readiness
 */

export const siteConfig = {
  // 1. BRANDING & PURPOSE
  companyName: "AI Tech",
  companyShortName: "AI Tech",
  companyLegalName: "AI Tech Corporate & Institutional Training Solutions",
  tagline: "Brings Every Solution Towards You",
  subtitle: "Bridging the gap between academic education and modern industrial expectations through professional training, corporate development, and employability programs.",
  foundedYear: "2024",

  // 1B. BRAND HERITAGE — THE MEANING BEHIND "AI"
  // "AI" honors our founder's parents (NOT Artificial Intelligence).
  // Edit `meaning` or `narrative` below anytime to add their full names.
  brandStory: {
    label: "The Story Behind Our Name",
    heading: "Named With Gratitude. Built On Values.",
    meaning: "“AI” in AI Tech does not stand for Artificial Intelligence — it is a heartfelt tribute carrying the names of our beloved parents.",
    narrative: "Every program we deliver, every student we mentor, and every institution we partner with stands on the timeless values our parents taught us: honesty, discipline, humility, and the courage to keep learning. Carrying their names forward is our promise to serve every learner and institution with genuine care and excellence.",
    footnote: "“AI” proudly honours our parents’ names — not Artificial Intelligence.",
    pillars: [
      {
        title: "Rooted in Gratitude",
        desc: "A lasting tribute to our parents’ love, blessings, and lifelong support."
      },
      {
        title: "Guided by Values",
        desc: "Integrity, respect, and sincerity at the heart of every training session."
      },
      {
        title: "Sharing Knowledge",
        desc: "Turning decades of real-world experience into practical wisdom for students."
      }
    ]
  },

  // 2. MISSION & CORE OBJECTIVE
  missionStatement: "To equip students and professionals with practical, industry-aligned competencies, bridging the divide between academic curricula and actual workplace demands.",
  
  // 3. CONTACT INFORMATION
  contact: {
    email: "contact@aitech.in",
    admissionsEmail: "training@aitech.in",
    phone: "+91 90494 73739",                  // Dr. Sandeep Kale
    phoneSandeep: "+91 90494 73739",           // Dr. Sandeep Kale
    phonePravin: "+91 96075 04226",            // Trainer Pravin
    altPhone: "+91 96075 04226",
    whatsapp: "+91 90494 73739",              // Instant WhatsApp chat
    whatsappPravin: "+91 96075 04226",
    address: {
      line1: "Leo Galaxy",
      line2: "Gokul Society",
      city: "Nagpur",
      state: "Maharashtra",
      country: "India",
      pincode: "440013",
      mapUrl: "https://maps.google.com/?q=Leo+Galaxy+Gokul+Society+Nagpur"
    },
    workingHours: "Monday - Saturday: 9:00 AM - 7:00 PM (IST)",
    socials: {
      linkedin: "https://linkedin.com/company/placeholder",
      github: "https://github.com/placeholder",
      twitter: "https://twitter.com/placeholder",
      instagram: "https://instagram.com/placeholder",
      youtube: "https://youtube.com/placeholder"
    }
  },

  // 4. TRAINER PROFILE - PRAVIN
  trainer: {
    name: "Pravin",
    title: "Senior Corporate Trainer & Industry Consultant",
    experienceYears: "26 Years of Industrial Experience",
    summary: "An experienced industry professional with multidisciplinary academic qualifications and extensive industrial exposure spanning over 26 years. He brings an in-depth understanding of modern corporate requirements, industrial relations, commercial marketing, technical operations, and applied sciences.",
    image: "assets/images/founder-pravin.svg",
    initials: "P",
    phone: "+91 96075 04226",
    email: "pravin.kale@aitech.in",
    academicQualifications: [
      {
        degree: "Ph.D. in Business Administration",
        field: "Business Administration & Strategic Management",
        badge: "Doctorate",
        color: "from-amber-500 to-yellow-600"
      },
      {
        degree: "MBA in Marketing",
        field: "Commercial Strategy, Sales Management & Brand Leadership",
        badge: "Postgraduate",
        color: "from-blue-600 to-indigo-600"
      },
      {
        degree: "M.Sc. in Biotechnology and Biochemistry",
        field: "Life Sciences, Applied Biochemistry & Scientific Research",
        badge: "Postgraduate Science",
        color: "from-emerald-500 to-teal-600"
      },
      {
        degree: "MIRTM – Master in Industrial Relations and Personnel Management",
        field: "Human Resources, Labor Relations, Organizational Dynamics & Team Leadership",
        badge: "Industrial Relations",
        color: "from-purple-600 to-indigo-700"
      },
      {
        degree: "Diploma in Electrical Service",
        field: "Technical Engineering, Electrical Systems & Applied Services",
        badge: "Technical Engineering",
        color: "from-cyan-500 to-blue-600"
      }
    ],
    expertiseAreas: [
      "Business Administration & Strategy",
      "Marketing & Sales Mastery",
      "Industrial Relations & Personnel Management",
      "Biotechnology & Biochemistry Applications",
      "Technical & Engineering Education",
      "Campus Placement & Interview Grooming",
      "Corporate Leadership & Team Etiquette"
    ]
  },

  // 5. TRAINING PROGRAMS OFFERED
  programs: [
    {
      id: "soft-skills",
      name: "Soft Skills Training",
      category: "Professional Development",
      badge: "Core Essential",
      icon: "users",
      color: "from-blue-600 to-cyan-500",
      description: "Comprehensive personality transformation and workplace interpersonal competencies essential for professional success.",
      modules: [
        "Communication skills (Verbal, Non-verbal & Written)",
        "Leadership and teamwork dynamics",
        "Personality development and executive presence",
        "Professional behaviour and workplace etiquette",
        "Time management, prioritization and goal setting",
        "Problem-solving and strategic decision-making",
        "Confidence building and public speaking"
      ],
      targetAudience: "Engineering, MBA, Pharmacy, Science students, and early-career corporate executives.",
      deliveryFormat: "Interactive workshops, experiential activities, behavioral simulations, and live role-plays."
    },
    {
      id: "sales-training",
      name: "Sales Training",
      category: "Commercial Mastery",
      badge: "High Impact",
      icon: "trending-up",
      color: "from-amber-500 to-orange-600",
      description: "Master modern revenue generation, client acquisition pipelines, high-stakes negotiation, and business development.",
      modules: [
        "Modern sales techniques and structured selling strategies",
        "Customer Relationship Management (CRM) workflows",
        "Persuasion and negotiation skills",
        "Client handling, objection management & rapport building",
        "Strategic business development & pipeline management",
        "Practical sales simulations and pitch delivery"
      ],
      targetAudience: "MBA marketing students, business development executives, and sales professionals.",
      deliveryFormat: "Case-study analysis, pitch competitions, mock client negotiations, and objection handling labs."
    },
    {
      id: "marketing-training",
      name: "Marketing Training",
      category: "Commercial Mastery",
      badge: "Market-Driven",
      icon: "target",
      color: "from-purple-600 to-pink-600",
      description: "From market dynamics and branding to digital awareness, consumer psychology, and modern promotional strategy.",
      modules: [
        "Fundamentals of modern marketing & positioning",
        "Digital marketing awareness & multichannel strategy",
        "Branding, product identity and promotional campaigns",
        "Market research techniques & competitive intelligence",
        "Consumer behaviour analysis & decision triggers",
        "Contemporary go-to-market strategies"
      ],
      targetAudience: "Management graduates, aspiring brand managers, and commercial entrepreneurs.",
      deliveryFormat: "Live brand audits, market research exercises, campaign design workshops, and consumer journey mapping."
    },
    {
      id: "campus-placement",
      name: "Campus Placement & Interview Preparation",
      category: "Employability & Placements",
      badge: "Institutional Favorite",
      icon: "graduation-cap",
      color: "from-emerald-500 to-cyan-600",
      description: "Rigorous end-to-end recruitment preparation to maximize institutional placement ratios and student offer conversions.",
      modules: [
        "How to confidently face campus placement drives",
        "HR interview preparation and behavioral answers (STAR technique)",
        "Technical interview structuring & subject domain clarity",
        "Group Discussion (GD) techniques, moderation & leadership",
        "Professional Resume and CV development (ATS-optimized)",
        "Aptitude test strategies and communication preparation",
        "One-on-one simulated mock interviews with feedback",
        "Corporate interview etiquette, body language & dressing codes"
      ],
      targetAudience: "Final year and pre-final year students of Engineering, MBA, Pharmacy, and Biotechnology institutions.",
      deliveryFormat: "Simulated campus selection drives, mock HR & technical interview panels, and personalized resume reviews."
    },
    {
      id: "industry-readiness",
      name: "Industry Readiness Training",
      category: "Corporate Transition",
      badge: "Signature Program",
      icon: "zap",
      color: "from-cyan-500 to-blue-700",
      description: "Transitioning students from campus mindsets into proactive, disciplined, and high-performing corporate professionals.",
      modules: [
        "Understanding modern industrial requirements and workplace culture",
        "Adapting to fast-changing industrial environments and agile shifts",
        "Managerial expectations and accountability frameworks",
        "Industrial communication hierarchies and reporting standards",
        "Professional ethics, confidentiality and corporate compliance",
        "Team management, conflict resolution & cross-functional work",
        "Industry-oriented practical knowledge and operational excellence"
      ],
      targetAudience: "Graduating students, management trainees, and newly hired industrial personnel.",
      deliveryFormat: "Corporate cultural immersion, industrial case studies, scenario analyses, and workplace simulations."
    }
  ],

  // 6. TARGET INSTITUTIONS WE SERVE
  institutions: [
    {
      id: "engineering",
      name: "Engineering Colleges",
      category: "Technical Institutions",
      badge: "B.Tech / M.Tech / Poly",
      icon: "cpu",
      color: "from-blue-600 to-cyan-500",
      overview: "Bridging the gap between engineering theory and modern shop-floor, IT, and R&D expectations.",
      benefits: [
        "Transforming technical knowledge into clear interview communication",
        "Mastering Group Discussions and technical presentation skills",
        "Understanding corporate engineering hierarchies and agile teamwork",
        "Substantially higher conversion rates in campus placement drives",
        "Developing confidence for top-tier multinational engineering recruitments"
      ]
    },
    {
      id: "mba-management",
      name: "MBA Colleges & Management Institutes",
      category: "Business Schools",
      badge: "MBA / PGDM / BBA",
      icon: "trending-up",
      color: "from-amber-500 to-yellow-600",
      overview: "Sharpening business acumen, sales agility, executive presence, and commercial leadership.",
      benefits: [
        "Real-world sales techniques, negotiation strategies & client management",
        "Strategic understanding of market research and consumer behavior",
        "High-impact corporate presentation and executive communication skills",
        "Rigorous preparation for corporate management trainee interviews",
        "Bridging theoretical management concepts with 26 years of practical industry exposure"
      ]
    },
    {
      id: "pharmaceutical",
      name: "Pharmaceutical Colleges & Institutions",
      category: "Healthcare & Pharma",
      badge: "B.Pharm / M.Pharm / Pharm.D",
      icon: "shield",
      color: "from-emerald-500 to-teal-600",
      overview: "Aligning pharmacy graduates with pharmaceutical manufacturing, QA/QC, clinical research, and pharma sales.",
      benefits: [
        "Specialized pharma sales, medical detailing and physician communication",
        "Understanding GMP, regulatory compliance & industrial documentation etiquette",
        "Confidence building for multinational pharmaceutical placements",
        "Workplace safety, quality ethics, and industrial reporting protocols",
        "Grooming pharmacy students for both scientific and commercial career pathways"
      ]
    },
    {
      id: "biotechnology",
      name: "Biotechnology & Biochemistry Institutions",
      category: "Life Sciences",
      badge: "B.Sc / M.Sc / B.Tech Biotech",
      icon: "atom",
      color: "from-purple-600 to-indigo-600",
      overview: "Mentorship by a trainer with M.Sc. in Biotechnology & Biochemistry and 26 years of multidisciplinary industry experience.",
      benefits: [
        "Translating laboratory research skills into industrial biotechnology applications",
        "Understanding quality control, bio-industrial standards, and commercial biotech",
        "Interview preparation tailored specifically for life sciences & diagnostics recruiters",
        "Scientific presentation, technical report writing & cross-disciplinary communication",
        "Direct guidance on emerging career avenues across biotech, diagnostics & pharma"
      ]
    },
    {
      id: "professional-technical",
      name: "Other Professional & Technical Educational Institutions",
      category: "Professional Academies",
      badge: "Polytechnic / MCA / Science",
      icon: "layers",
      color: "from-cyan-500 to-blue-600",
      overview: "Custom-tailored institutional modules to enhance overall student employability and institutional accreditation metrics.",
      benefits: [
        "Curriculums customized to institutional strengths and regional industry demands",
        "Complete personality grooming, corporate etiquette and communication fluency",
        "Aptitude development, resume structuring and comprehensive mock interview drives",
        "Measurable enhancement in institutional placement statistics and student confidence",
        "Faculty development sessions and academic-industry synergy workshops"
      ]
    }
  ],

  // 7. WHY CHOOSE OUR TRAINING PILLARS
  whyChooseUs: [
    {
      id: "26-years-exp",
      title: "26 Years of Industrial Experience",
      icon: "award",
      description: "Direct mentorship grounded in over two and a half decades of actual industrial operations, leadership, and management."
    },
    {
      id: "multidisciplinary-depth",
      title: "Multidisciplinary Academic Depth",
      icon: "graduation-cap",
      description: "Led by a trainer with Ph.D. in Business Admin, MBA in Marketing, M.Sc. in Biotech/Biochem, MIRTM, and Electrical Diploma."
    },
    {
      id: "placement-success",
      title: "Proven Placement Conversion",
      icon: "target",
      description: "Structured interview preparation covering HR rounds, technical domains, GDs, and professional corporate etiquette."
    },
    {
      id: "industry-alignment",
      title: "Actual Industry Expectations",
      icon: "zap",
      description: "We eliminate the disconnect between textbook theories and what corporate hiring managers genuinely expect on day one."
    },
    {
      id: "institutional-customization",
      title: "Institution-Specific Curriculums",
      icon: "layers",
      description: "Modules tailored specifically for Engineering, MBA, Pharmacy, and Biotechnology student profiles."
    },
    {
      id: "action-oriented",
      title: "Interactive & Experiential",
      icon: "code-2",
      description: "Zero passive lecturing. Every concept is internalized through mock interviews, role-plays, case studies, and live presentations."
    }
  ],

  // 8. FREQUENTLY ASKED QUESTIONS FOR INSTITUTIONS
  faqs: [
    {
      q: "How can our college or institution arrange a training program?",
      a: "Colleges and universities can click the 'Invite Us to Your Institution' or 'Book a Training Session' buttons, fill out our simple institutional enquiry form, or reach out directly to Trainer Pravin (+91 96075 04226) or Dr. Sandeep Kale (+91 90494 73739). We customize the schedule and curriculum to your academic calendar."
    },
    {
      q: "What makes Trainer Pravin's programs uniquely effective?",
      a: "Trainer Pravin brings an extraordinary combination of 26 years of active industrial experience alongside multidisciplinary qualifications (Ph.D. in Business Administration, MBA in Marketing, M.Sc. in Biotechnology/Biochemistry, MIRTM, and Diploma in Electrical Service). This enables him to connect deeply with Engineering, MBA, and Science students alike."
    },
    {
      q: "What is the typical format and duration of the institutional workshops?",
      a: "We conduct 1-day executive bootcamps, 2-to-3 day intensive placement acceleration workshops, as well as comprehensive semester-long modular training series tailored to pre-final and final-year students."
    },
    {
      q: "Can the training be customized for specific departments (e.g., Pharmacy, Biotech, Engineering)?",
      a: "Yes! We specialize in discipline-specific training modules. For instance, pharmacy students receive pharma sales and GMP communication, while engineering students focus on technical GDs and agile team dynamics."
    },
    {
      q: "Do you provide mock interviews and individualized feedback?",
      a: "Yes. Our Campus Placement Preparation includes rigorous simulated HR and technical interview panels with structured, actionable feedback reports for every participating student."
    }
  ]
};

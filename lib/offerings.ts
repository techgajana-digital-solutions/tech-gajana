export type OfferingGroupName =
  | 'Digital Transformation Services'
  | 'Live Mentorship & Courses'
  | 'Research & Publishing'

type OfferingBase = {
  slug: string
  title: string
  path: string
  group: OfferingGroupName
  seoTitle: string
  description: string
  keywords: string[]
  intro: string
  image: {
    src: string
    width: number
    height: number
  }
  relatedSlugs: string[]
}

export type ServiceOffering = OfferingBase & {
  kind: 'service'
  challenge: string
  challengeSubtitle: string
  capabilities: { title: string; description: string }[]
  uses: string[]
  benefits: string[]
  approach: string[]
}

export type CourseOffering = OfferingBase & {
  kind: 'course'
  overview: string
  overviewSubtitle: string
  topics: string[]
  practicalLearning: string
  skills: string[]
  audience: string
}

export type ResearchOffering = OfferingBase & {
  kind: 'research'
  purpose: string
  purposeSubtitle?: string
  focusAreas: string[]
  approach: string[]
  opportunities: string[]
}

export type Offering = ServiceOffering | CourseOffering | ResearchOffering

export const offerings: Offering[] = [
  {
    kind: 'service',
    slug: 'custom-software-development',
    title: 'Custom Software Development',
    path: '/services/custom-software-development',
    image: {
      src: '/Digital Transformation Services/Custom Software Development/Custom Software Development.jpg',
      width: 735,
      height: 433,
    },
    group: 'Digital Transformation Services',
    seoTitle: 'Custom Software Development Services',
    description:
      'Explore custom software development by TechGajana for business workflows, web applications, booking portals, billing systems, and mobile solutions.',
    keywords: ['custom software development', 'business software', 'web applications', 'mobile solutions'],
    intro:
      'TechGajana develops software around a defined business need instead of asking teams to reshape their work to fit a generic tool. The starting point is understanding the workflow, users, and requirements.',
    relatedSlugs: ['saas-business-solutions'],
    challenge:
      'Disconnected tools, manual hand-offs, and rigid off-the-shelf products can make everyday processes harder to manage. A focused software project can address a specific gap while keeping the intended users and workflow in view.',
    challengeSubtitle: 'Where everyday workflows need a better fit',
    capabilities: [
      { title: 'Web and business applications', description: 'Plan an application around the information and tasks people need to complete.' },
      { title: 'Booking and billing workflows', description: 'Shape booking portals or billing systems to the requirements identified for a project.' },
      { title: 'Mobile solutions', description: 'Discuss mobile interfaces where users need to access a service or workflow on a phone.' },
    ],
    uses: ['Internal business tools', 'Customer-facing web applications', 'Booking or billing workflows'],
    benefits: ['A solution scoped to a specific workflow', 'A clearer view of required features before development', 'A digital process designed for its intended users'],
    approach: ['Discuss the problem, users, and constraints.', 'Agree on a practical scope and requirements.', 'Develop and review the software against that scope.'],
  },
  {
    kind: 'service',
    slug: 'saas-business-solutions',
    title: 'SaaS & Business Solutions',
    path: '/services/saas-business-solutions',
    image: {
      src: '/Digital Transformation Services/SaaS & Business Solutions/SaaS & Business Solutions.jpg',
      width: 1200,
      height: 676,
    },
    group: 'Digital Transformation Services',
    seoTitle: 'SaaS and Business Software Solutions',
    description:
      'Learn how TechGajana approaches SaaS and business software solutions, from clarifying product requirements to planning useful digital workflows.',
    keywords: ['SaaS solutions', 'business software solutions', 'software as a service', 'digital workflows'],
    intro:
      'SaaS and business solutions make software available through a service-oriented product or a digital workflow. TechGajana can discuss the product idea, the people it should serve, and the operational needs it should address.',
    relatedSlugs: ['custom-software-development'],
    challenge:
      'A promising software idea can be difficult to scope when user needs, day-to-day operations, and product priorities have not yet been made explicit. Early requirement definition helps connect the product concept to a real use case.',
    challengeSubtitle: 'Turning a product idea into a practical scope',
    capabilities: [
      { title: 'Product requirements', description: 'Identify intended users, core tasks, and the first set of necessary features.' },
      { title: 'Business workflow design', description: 'Map how information and work should move through a digital business process.' },
      { title: 'Solution planning', description: 'Discuss a suitable scope for a SaaS concept or a business application.' },
    ],
    uses: ['A new software product concept', 'A business process that needs a digital workflow', 'A review of requirements for an existing tool'],
    benefits: ['A more concrete product scope', 'Features connected to user needs', 'A shared understanding of proposed workflows'],
    approach: ['Share the product or business problem.', 'Clarify users, workflows, and requirements.', 'Discuss an appropriate solution scope and next steps.'],
  },
  {
    kind: 'course',
    slug: 'robotics-automation',
    title: 'Robotics & Automation',
    path: '/courses/robotics-automation',
    image: {
      src: '/Live Mentorship & Courses/Robotics & Automation/Robotics & Automation.jpg',
      width: 474,
      height: 316,
    },
    group: 'Live Mentorship & Courses',
    seoTitle: 'Robotics and Automation Learning',
    description:
      'Explore robotics and automation learning with topics including robotics fundamentals, Arduino programming, sensors, actuators, and practical projects.',
    keywords: ['robotics course', 'automation learning', 'Arduino programming', 'sensors and actuators'],
    intro:
      'Build an understanding of how code, electronics, and mechanical components work together in robotics. This learning path introduces robotics fundamentals, Arduino programming, sensors, actuators, and automation concepts.',
    relatedSlugs: ['data-analytics', 'machine-learning', 'iot-embedded-systems', 'java-development', 'game-development'],
    overview: 'The course connects basic programming and electronics concepts to how a robotic system behaves. Learners explore robotics fundamentals, Arduino programming, sensors and actuators, and automation concepts, then use practical projects to combine those ideas and observe how inputs affect a system response.',
    overviewSubtitle: 'Connecting code, electronics, and motion',
    topics: ['Robotics fundamentals', 'Arduino programming', 'Sensors and actuators', 'Automation concepts', 'Practical robotics projects'],
    practicalLearning: 'Learners can apply concepts by planning and building small robotics projects, testing how sensors and actuators affect system behaviour, and refining code through iteration.',
    skills: ['Reasoning about inputs and outputs', 'Writing and adjusting microcontroller code', 'Connecting sensors and actuators', 'Breaking an automation task into steps'],
    audience: 'Suitable for curious beginners and learners interested in programming, electronics, robotics, or automation. Prior experience is not required to ask about joining.',
  },
  {
    kind: 'course',
    slug: 'data-analytics',
    title: 'Data Analytics',
    path: '/courses/data-analytics',
    image: {
      src: '/Live Mentorship & Courses/Data Analytics/Data Analytics.jpg',
      width: 735,
      height: 428,
    },
    group: 'Live Mentorship & Courses',
    seoTitle: 'Data Analytics Learning and Mentorship',
    description:
      'Learn data analytics foundations through data cleaning, exploratory analysis, visualization, and practical analytical tools and techniques.',
    keywords: ['data analytics course', 'data analysis fundamentals', 'data cleaning', 'data visualization'],
    intro:
      'Data analytics turns raw information into a clearer basis for understanding a question. This course introduces the steps involved in preparing, exploring, and communicating data.',
    relatedSlugs: ['robotics-automation', 'machine-learning', 'iot-embedded-systems', 'java-development', 'game-development'],
    overview: 'Work through a practical analytics workflow: frame a question, inspect and prepare the available data, explore relevant patterns, and communicate observations with suitable visualizations. The course pairs core analysis and data-cleaning concepts with practice on datasets, so learners can explain how they reached an observation.',
    overviewSubtitle: 'From raw data to useful observations',
    topics: ['Data analysis fundamentals', 'Data cleaning and preparation', 'Exploratory analysis', 'Data visualization', 'Analytical tools and techniques'],
    practicalLearning: 'Practice centres on working through datasets and explaining the choices made during cleaning, analysis, and visualization rather than relying on charts without context.',
    skills: ['Preparing data for analysis', 'Choosing a useful way to explore a question', 'Creating and reading visualizations', 'Communicating data observations clearly'],
    audience: 'Open to learners who want to work more confidently with data, including students and people beginning to explore analytical work.',
  },
  {
    kind: 'course',
    slug: 'machine-learning',
    title: 'Machine Learning',
    path: '/courses/machine-learning',
    image: {
      src: '/Live Mentorship & Courses/Machine Learning/Machine Learning.jpg',
      width: 728,
      height: 409,
    },
    group: 'Live Mentorship & Courses',
    seoTitle: 'Machine Learning Fundamentals',
    description:
      'Study machine learning fundamentals, data preparation, supervised and unsupervised learning, and the concepts behind developing models.',
    keywords: ['machine learning course', 'supervised learning', 'unsupervised learning', 'model development'],
    intro:
      'Explore how machine learning uses examples and data to identify patterns and support predictions or grouping tasks. The course focuses on foundational ideas and responsible interpretation of model outputs.',
    relatedSlugs: ['robotics-automation', 'data-analytics', 'iot-embedded-systems', 'java-development', 'game-development'],
    overview: 'Start with the problem and its data, then consider which learning approach suits the task and how its result should be evaluated. The course introduces data preparation, supervised and unsupervised learning, and model-development concepts, while emphasizing that results need to be interpreted within their limits.',
    overviewSubtitle: 'From problem framing to model interpretation',
    topics: ['Machine learning fundamentals', 'Data preparation', 'Supervised learning', 'Unsupervised learning', 'Model development and evaluation concepts'],
    practicalLearning: 'Learners work through example problems, prepare data, compare learning approaches, and discuss what model results do and do not show.',
    skills: ['Recognising supervised and unsupervised tasks', 'Preparing data for a learning task', 'Understanding a basic model workflow', 'Interpreting results with appropriate limits'],
    audience: 'For learners interested in artificial intelligence and data who are ready to build on basic analytical or programming concepts. Enquire to discuss the best starting point.',
  },
  {
    kind: 'course',
    slug: 'iot-embedded-systems',
    title: 'IoT & Embedded Systems',
    path: '/courses/iot-embedded-systems',
    image: {
      src: '/Live Mentorship & Courses/IoT & Embedded Systems/IoT & Embedded Systems.jpg',
      width: 1024,
      height: 1024,
    },
    group: 'Live Mentorship & Courses',
    seoTitle: 'IoT and Embedded Systems Learning',
    description:
      'Explore IoT and embedded systems through microcontrollers, sensors, connectivity, embedded programming, and practical connected-device applications.',
    keywords: ['IoT course', 'embedded systems learning', 'microcontrollers', 'embedded programming'],
    intro:
      'Learn how embedded devices read signals, run programs, and connect to other systems. This course introduces IoT and embedded systems through microcontrollers, sensors, connectivity, and applied examples.',
    relatedSlugs: ['robotics-automation', 'data-analytics', 'machine-learning', 'java-development', 'game-development'],
    overview: 'Connect device-level programming with connected applications: consider how microcontrollers read sensor signals, run embedded logic, and communicate information. The course introduces IoT foundations, sensors and connectivity, embedded programming, and practical applications through examples of how device behaviour and data flow fit together.',
    overviewSubtitle: 'Linking devices, sensors, and applications',
    topics: ['IoT fundamentals', 'Microcontrollers', 'Sensors and connectivity', 'Embedded programming', 'Practical applications'],
    practicalLearning: 'Learners can practise mapping sensor input to device behaviour, writing embedded logic, and considering how data is communicated between devices and applications.',
    skills: ['Understanding a basic IoT system', 'Working with microcontroller concepts', 'Reasoning about sensors and connectivity', 'Writing and testing embedded logic'],
    audience: 'Designed for students and curious builders interested in electronics, connected devices, and programming systems that interact with the physical world.',
  },
  {
    kind: 'course',
    slug: 'java-development',
    title: 'Java Development',
    path: '/courses/java-development',
    image: {
      src: '/Live Mentorship & Courses/Java Development/Java Development.jpg',
      width: 236,
      height: 157,
    },
    group: 'Live Mentorship & Courses',
    seoTitle: 'Java Development and Core Java Learning',
    description:
      'Build Java development foundations with core Java concepts, object-oriented programming, problem solving, and application development practice.',
    keywords: ['Java development course', 'Core Java', 'object-oriented programming', 'Java applications'],
    intro:
      'Develop a foundation in Java by learning the language, practising object-oriented programming, and applying core concepts to small application tasks.',
    relatedSlugs: ['robotics-automation', 'data-analytics', 'machine-learning', 'iot-embedded-systems', 'game-development'],
    overview: 'Move from Java syntax and programming logic to organising code with object-oriented principles and core language features. Learners explore concepts such as collections and exceptions, then apply them by writing, running, and improving small application exercises.',
    overviewSubtitle: 'From core language concepts to small applications',
    topics: ['Java fundamentals', 'Object-oriented programming', 'Core Java concepts', 'Collections and exceptions', 'Application development'],
    practicalLearning: 'Learners practise by writing, running, and improving Java programs, using small application exercises to connect language concepts with program structure.',
    skills: ['Writing and reading Java code', 'Applying object-oriented concepts', 'Using core language features', 'Structuring a small application'],
    audience: 'Suitable for learners beginning Java or strengthening programming fundamentals. New programmers can enquire about an appropriate starting level.',
  },
  {
    kind: 'course',
    slug: 'game-development',
    title: 'Game Development',
    path: '/courses/game-development',
    image: {
      src: '/Live Mentorship & Courses/Game Development/Game Development.jpg',
      width: 736,
      height: 414,
    },
    group: 'Live Mentorship & Courses',
    seoTitle: 'Game Development Fundamentals and Projects',
    description:
      'Explore game development fundamentals, programming concepts, game mechanics, interactive development, and practical project-based learning.',
    keywords: ['game development course', 'game programming', 'game mechanics', 'interactive development'],
    intro:
      'Game development brings programming, rules, feedback, and interaction together. This course introduces the core ideas used to turn a game concept into a playable interactive experience.',
    relatedSlugs: ['robotics-automation', 'data-analytics', 'machine-learning', 'iot-embedded-systems', 'java-development'],
    overview: 'Explore how game loops, player input, rules, and feedback turn a concept into an interactive experience. The course introduces programming and game-mechanics foundations, then uses small project exercises to test behaviour and refine a playable idea.',
    overviewSubtitle: 'Turning game concepts into interactive play',
    topics: ['Game development fundamentals', 'Programming concepts', 'Game mechanics', 'Interactive development', 'Practical projects'],
    practicalLearning: 'Project exercises help learners test mechanics, respond to player input, and iterate on a small playable experience. Specific tools can be discussed during course enquiry.',
    skills: ['Breaking down a game idea into mechanics', 'Applying programming logic to interaction', 'Testing and refining game behaviour', 'Explaining design choices'],
    audience: 'For beginners and aspiring game makers interested in learning how interactive software is planned and built.',
  },
  {
    kind: 'research',
    slug: 'rd',
    title: 'R&D',
    path: '/research/rd',
    image: {
      src: '/Research & Publishing/R&D/R&D.jpg',
      width: 235,
      height: 152,
    },
    group: 'Research & Publishing',
    seoTitle: 'Research and Development at TechGajana',
    description:
      'Discover TechGajana research and development interests, including emerging technology exploration, experimentation, and prototype development.',
    keywords: ['research and development', 'technology R&D', 'emerging technology research', 'prototype development'],
    intro:
      'TechGajana describes research and development as a way to explore ideas, investigate technology, and work toward practical outcomes. Enquiries can begin with a question, a problem area, or an early concept.',
    relatedSlugs: ['rise-lab', 'publishing'],
    purpose: 'Begin with a technology question, a problem area, or an early idea. The conversation can explore relevant concepts and, where appropriate, consider experimentation or prototype development. Scope and methods depend on the subject, context, and people involved.',
    purposeSubtitle: 'Explore the question before shaping a direction',
    focusAreas: ['Artificial intelligence and machine learning', 'Robotics', 'Quantum technology', 'Blockchain', 'Environmental technology'],
    approach: ['Clarify the research question or problem.', 'Explore relevant concepts and possible approaches.', 'Discuss whether experimentation or prototype development is appropriate.'],
    opportunities: ['Discuss a research question or early idea.', 'Explore a potential collaboration around a relevant topic.', 'Ask about opportunities to learn through research-oriented work.'],
  },
  {
    kind: 'research',
    slug: 'rise-lab',
    title: 'RISE LAB',
    path: '/research/rise-lab',
    image: {
      src: '/Research & Publishing/RISE LAB/RISE LAB.jpg',
      width: 736,
      height: 736,
    },
    group: 'Research & Publishing',
    seoTitle: 'RISE LAB Research and Learning',
    description:
      'Learn about TechGajana RISE LAB, a space for exploring ideas, researching emerging technologies, experimenting, and developing prototypes.',
    keywords: ['RISE LAB', 'RISE Labs TechGajana', 'technology research lab', 'research learning opportunities'],
    intro:
      'RISE LAB is presented by TechGajana as a space for exploring ideas, conducting research, experimenting with emerging technologies, and developing prototypes.',
    relatedSlugs: ['rd', 'publishing'],
    purpose: 'The lab connects research and learning by giving people a place to investigate questions, exchange ideas, and consider how emerging technologies might be explored.',
    focusAreas: ['Artificial intelligence and machine learning', 'Robotics', 'Quantum technology', 'Blockchain', 'Environmental technology'],
    approach: ['Start with a topic, question, or learning goal.', 'Explore concepts and identify practical ways to investigate them.', 'Discuss whether an experiment, prototype, or research collaboration fits the idea.'],
    opportunities: ['Ask about participating in research-oriented learning.', 'Share an idea for exploration or prototyping.', 'Discuss a possible collaboration related to the listed areas.'],
  },
  {
    kind: 'research',
    slug: 'publishing',
    title: 'Publish',
    path: '/research/publishing',
    image: {
      src: '/Research & Publishing/Publish/Publish.jpg',
      width: 236,
      height: 157,
    },
    group: 'Research & Publishing',
    seoTitle: 'Research Publishing Support and Enquiries',
    description:
      'Find out how to enquire about research publishing with TechGajana, including sharing a topic, manuscript stage, and the support you are seeking.',
    keywords: ['research publishing', 'publish research', 'research manuscript support', 'technical publication enquiry'],
    intro:
      'Publishing makes research and technical work easier to communicate and discuss. TechGajana welcomes enquiries about research publication needs so the subject, current draft, and requested support can be understood.',
    relatedSlugs: ['rd', 'rise-lab'],
    purpose: 'Share the topic and a brief summary of the research or technical work, where the draft currently stands, and the kind of support you are seeking. This context helps shape a discussion about fit and possible next steps; the appropriate scope depends on the work and the support requested.',
    purposeSubtitle: 'Start with the topic, draft stage, and support you need',
    focusAreas: ['Research communication', 'Technical writing questions', 'Preparing a draft for discussion', 'Understanding possible submission next steps'],
    approach: ['Share the topic and a brief summary of the work.', 'Describe the manuscript stage and the specific support being sought.', 'Discuss fit and possible next steps; publication or acceptance is not guaranteed.'],
    opportunities: ['Ask a question about presenting research clearly.', 'Enquire about discussing a draft or publication need.', 'Share the topic and status of work for an initial conversation.'],
  },
]

export function getOfferingBySlug(slug: string): Offering | undefined {
  return offerings.find((offering) => offering.slug === slug)
}

export function getOfferingsByGroup(group: OfferingGroupName): Offering[] {
  return offerings.filter((offering) => offering.group === group)
}

export function getOfferingGroups() {
  const groups: OfferingGroupName[] = [
    'Digital Transformation Services',
    'Live Mentorship & Courses',
    'Research & Publishing',
  ]

  return groups.map((title) => ({
    title,
    slug: title.toLowerCase().replaceAll(/[^a-z0-9]+/g, '-').replace(/-$/, ''),
    offerings: getOfferingsByGroup(title),
  }))
}

export function getOfferingMetadata(offering: Offering) {
  const url = `https://www.techgajana.org${offering.path}`

  return {
    title: offering.seoTitle,
    description: offering.description,
    keywords: offering.keywords,
    alternates: { canonical: offering.path },
    robots: { index: true, follow: true },
    openGraph: {
      type: 'website' as const,
      url,
      siteName: 'TechGajana',
      title: `${offering.seoTitle} | TechGajana`,
      description: offering.description,
    },
    twitter: {
      card: 'summary_large_image' as const,
      title: `${offering.seoTitle} | TechGajana`,
      description: offering.description,
    },
  }
}

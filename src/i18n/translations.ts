export type Language = 'so' | 'en';

export interface AssistantFaq {
  id: string;
  question: string;
  answer: string;
}

export interface TranslationSchema {
  nav: {
    platform: string;
    cameras: string;
    apps: string;
    finance: string;
    contact: string;
    login: string;
    demo: string;
  };
  hero: {
    badge: string;
    titleStart: string;
    titleHighlight: string;
    titleEnd: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    liveLabel: string;
    liveDesc: string;
    telemetry: {
      gps: string;
      video: string;
      apps: string;
      finance: string;
    };
    metrics: Array<{ value: string; label: string }>;
  };
  pillars: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{
      id: string;
      tag: string;
      title: string;
      desc: string;
      bullets: string[];
    }>;
  };
  camerasSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabs: Array<{
      id: 'counting' | 'safety' | 'intercom' | 'gps';
      label: string;
      badge: string;
      headline: string;
      summary: string;
      stats: Array<{ label: string; value: string }>;
    }>;
  };
  appsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    roles: Array<{
      id: 'driver' | 'parent' | 'admin';
      label: string;
      badge: string;
      title: string;
      desc: string;
      features: string[];
      pages: Array<{
        tabLabel: string;
        headerTitle: string;
        statusBadge: string;
        cards: Array<{ title: string; subtitle: string; metric: string }>;
      }>;
    }>;
  };
  financeSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: Array<{
      title: string;
      desc: string;
      tag: string;
    }>;
    ledgerTitle: string;
    ledgerSubtitle: string;
    buses: Array<{
      bus: string;
      source: string;
      income: string;
      expense: string;
      profit: string;
    }>;
    workflowTitle: string;
    workflowSteps: Array<{ step: string; title: string; desc: string }>;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    infoTitle: string;
    locationLabel: string;
    locationValue: string;
    emailLabel: string;
    phonesLabel: string;
    hoursLabel: string;
    hoursValue: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    schoolLabel: string;
    schoolPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    interestLabel: string;
    interests: string[];
    messageLabel: string;
    messagePlaceholder: string;
    sendWhatsapp: string;
    sendEmail: string;
    submitOnline: string;
    sentSuccess: string;
  };
  assistant: {
    prompts: string[];
    headerTitle: string;
    headerStatus: string;
    welcomeMessage: string;
    quickQuestionsTitle: string;
    faqs: AssistantFaq[];
    contactPromptTitle: string;
    contactPromptDesc: string;
    openFormBtn: string;
    namePlaceholder: string;
    orgPlaceholder: string;
    phonePlaceholder: string;
    notePlaceholder: string;
    submitToSystem: string;
    sendWhatsappBtn: string;
    submittedNotice: string;
    submittedLocalNotice: string;
  };
  footer: {
    tagline: string;
    platformTitle: string;
    companyTitle: string;
    rights: string;
    builtFor: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  en: {
    nav: {
      platform: 'Platform',
      cameras: 'AI Cameras & GPS',
      apps: 'Mobile Apps',
      finance: 'Bus Finance',
      contact: 'Contact',
      login: 'Client Login',
      demo: 'Request Demo',
    },
    hero: {
      badge: 'RAAD Systems • School Bus Tracking • Mogadishu, Somalia',
      titleStart: 'Smart ',
      titleHighlight: 'Bus Fleet, AI Cameras',
      titleEnd: ' & Per-Bus Finance',
      subtitle:
        'One unified platform combining live GPS tracking for every bus, smart AI cameras (people counting, inside driver monitoring & outside incident alerts), two-way driver-to-management Intercom, automated parent home-arrival messages, mobile apps, and exact per-bus income tracking.',
      ctaPrimary: 'Request a Live Demo',
      ctaSecondary: 'Open Dashboard',
      liveLabel: 'Live Operations • RAAD Platform',
      liveDesc: 'Monitor every bus location, AI camera alerts, intercom voice, and passenger counts live.',
      telemetry: {
        gps: 'All-Bus Live GPS',
        video: 'Smart AI Cameras',
        apps: 'Intercom & Parent Alerts',
        finance: 'Per-Bus Income',
      },
      metrics: [
        { value: 'AI Cameras', label: 'Counting, Driver & Road Safety' },
        { value: 'Intercom + SMS', label: 'Live Voice & Home Arrival Alerts' },
        { value: 'Per-Bus P&L', label: 'Revenue & Cost per Vehicle' },
      ],
    },
    pillars: {
      eyebrow: 'Core Capabilities',
      title: 'Smart AI Cameras, Intercom & GPS Built for Every Bus Fleet',
      subtitle:
        'Complete visibility over passenger counts, driver behavior, external road incidents, parent arrival messages, and per-bus profitability.',
      items: [
        {
          id: 'counting',
          tag: '01 • AI CAMERAS',
          title: 'Smart AI Cameras & People Counting',
          desc: 'We install smart AI cameras on every bus to count students and passengers entering or exiting while watching both inside the bus and outside on the road.',
          bullets: [
            'Accurate automatic counting of passengers boarding & exiting',
            'Inside cabin & outside road AI monitoring in real time',
            'Cross-check passenger headcount with collected bus income',
          ],
        },
        {
          id: 'safety',
          tag: '02 • INSTANT ALERTS',
          title: 'Inside Violations & Outside Incident Alerts',
          desc: 'Management receives instant alerts whenever an issue happens inside the bus or outside on the road—zero blind spots.',
          bullets: [
            'Instant alert if driver is smoking, sleeping, or making an error',
            'Immediate notification for outside accidents or pedestrian impact',
            'Automatic video evidence saved for every safety event',
          ],
        },
        {
          id: 'intercom',
          tag: '03 • INTERCOM & PARENTS',
          title: 'Two-Way Intercom & Parent Home Alerts',
          desc: 'Built-in Intercom lets management talk directly to the driver anytime, while parents receive automatic messages when the bus approaches or reaches home.',
          bullets: [
            'Two-way voice Intercom between driver and fleet management',
            'Automated alert to parents when the bus nears or arrives at home',
            'Instant confirmation when students board or exit the bus',
          ],
        },
        {
          id: 'gps',
          tag: '04 • LIVE FLEET GPS',
          title: 'Live GPS Tracking for Every Bus',
          desc: 'See where every bus in your fleet is right now on one live map with speed, route progress, and stop ETAs.',
          bullets: [
            'All active buses displayed together on one live map',
            'Speeding, route deviation, and geofence alerts',
            'Complete daily trip history and distance logs',
          ],
        },
      ],
    },
    camerasSection: {
      eyebrow: 'Platform Preview',
      title: 'See How Smart AI Cameras, Intercom & GPS Work Together',
      subtitle:
        'Select each module below to explore our animated 3D AI cameras, instant safety alerts, Intercom, and live multi-bus GPS map.',
      tabs: [
        {
          id: 'counting',
          label: 'AI People Counting',
          badge: 'AI PASSENGER COUNTER',
          headline: 'Know exactly how many people are on every bus at all times',
          summary:
            'Our smart AI camera counts students and passengers entering and exiting automatically so administrators always have verified headcounts.',
          stats: [
            { label: 'Onboard Now', value: '34 Passengers' },
            { label: 'Boarded / Exited', value: '+42 / -8' },
            { label: 'AI Accuracy', value: '99.2% Live' },
          ],
        },
        {
          id: 'safety',
          label: 'Inside & Outside Alerts',
          badge: 'AI SAFETY ALERTS',
          headline: 'Instant alerts for driver violations and external road incidents',
          summary:
            'Receive real-time alerts if the driver smokes, falls asleep, or makes a mistake inside—or if an outside accident or pedestrian collision occurs.',
          stats: [
            { label: 'Cabin Monitor', value: 'Smoke / Sleep Guard' },
            { label: 'Exterior AI', value: 'Crash & Impact Alert' },
            { label: 'Alert Speed', value: 'Instant Push' },
          ],
        },
        {
          id: 'intercom',
          label: 'Intercom & Home Alerts',
          badge: 'INTERCOM + PARENT SMS',
          headline: 'Direct driver voice Intercom & automated parent arrival alerts',
          summary:
            'Talk directly with the driver through the onboard Intercom anytime, while parents automatically receive messages when the bus is nearing or arrives at home.',
          stats: [
            { label: 'Intercom Audio', value: '2-Way Clear Voice' },
            { label: 'Parent Alert', value: 'Approaching / Arrived' },
            { label: 'Response', value: 'Real-Time Sync' },
          ],
        },
        {
          id: 'gps',
          label: 'All-Bus GPS Map',
          badge: 'LIVE FLEET MAP',
          headline: 'Track where every bus in your fleet is in real time',
          summary:
            'Dispatchers and school admins monitor every vehicle on one unified map with live speed, assigned driver, and arrival times.',
          stats: [
            { label: 'Active Fleet', value: '18 / 20 Active' },
            { label: 'Avg Speed', value: '36 km/h' },
            { label: 'Location Sync', value: 'Live Updates' },
          ],
        },
      ],
    },
    appsSection: {
      eyebrow: '3D Mobile Experience',
      title: 'Inside the RAAD Mobile App: Driver, Parent & Org Admin',
      subtitle:
        'Explore the interactive 3D phone screens to see the exact pages available for Drivers, Parents, and Organization Admins.',
      roles: [
        {
          id: 'driver',
          label: 'Driver',
          badge: 'DRIVER APP',
          title: 'Screens Built for the Driver',
          desc: 'Drivers view their active trip route, upcoming stops, student/passenger check-in list, and two-way Intercom connection with management.',
          features: [
            'One-tap Start & End Trip controls',
            'Direct voice Intercom connection with fleet management',
            'Ordered stop list with automatic parent arrival triggers',
          ],
          pages: [
            {
              tabLabel: 'Trip',
              headerTitle: 'Morning Trip • Bus #04',
              statusBadge: 'ACTIVE',
              cards: [
                { title: 'Next Stop: KM4', subtitle: '400m • Parent alert auto-sent', metric: '6 Students' },
                { title: 'Total Onboard', subtitle: 'AI Counter + Manifest', metric: '22 / 24' },
                { title: 'Intercom Channel', subtitle: 'Control room connected', metric: 'Ready' },
              ],
            },
            {
              tabLabel: 'Manifest',
              headerTitle: 'Boarding List • KM4',
              statusBadge: 'CHECK-IN',
              cards: [
                { title: 'Ahmed Omar', subtitle: 'Home alert sent • 06:40 AM', metric: 'Boarded ✓' },
                { title: 'Halima Hassan', subtitle: 'Home alert sent • 06:41 AM', metric: 'Boarded ✓' },
                { title: 'Abdiqani Mohamed', subtitle: 'Approaching home stop', metric: 'Notified' },
              ],
            },
            {
              tabLabel: 'Safety',
              headerTitle: 'Onboard Bus AI & Voice',
              statusBadge: 'ONLINE',
              cards: [
                { title: 'Live GPS', subtitle: 'Maka Al-Mukarama Rd', metric: '38 km/h' },
                { title: 'AI Safety Cameras', subtitle: 'Inside & outside active', metric: 'Normal' },
                { title: 'Intercom Hardware', subtitle: 'Two-way voice ready', metric: 'Active' },
              ],
            },
          ],
        },
        {
          id: 'parent',
          label: 'Parent',
          badge: 'PARENT APP',
          title: 'Screens Built for Parents',
          desc: 'Parents receive automatic messages when the bus is approaching or arrives at their home, track the bus live, and confirm safe boarding.',
          features: [
            'Automatic message when the bus nears or reaches home',
            'Live bus map with real-time arrival countdown',
            'Instant boarding & safe school drop-off alerts',
          ],
          pages: [
            {
              tabLabel: 'Live Map',
              headerTitle: 'Bus #04 • Near Your Home',
              statusBadge: 'ARRIVING',
              cards: [
                { title: 'Bus Approaching Home', subtitle: 'Arriving at your gate in 2 mins', metric: '35 km/h' },
                { title: 'Ahmed Omar', subtitle: 'Boarded safely at 06:42 AM', metric: 'Onboard' },
                { title: 'Driver: Mohamed', subtitle: 'AI Cameras: All Normal', metric: 'Verified' },
              ],
            },
            {
              tabLabel: 'Alerts',
              headerTitle: 'Home & Boarding Messages',
              statusBadge: 'LIVE ALERTS',
              cards: [
                { title: 'Bus Approaching Home', subtitle: 'Message sent 2 mins before stop', metric: '06:39 AM' },
                { title: 'Bus Arrived at Home', subtitle: 'Waiting at pickup point', metric: '06:41 AM' },
                { title: 'Child Boarded Safely', subtitle: 'Verified by AI camera & driver', metric: '06:42 AM' },
              ],
            },
            {
              tabLabel: 'Student',
              headerTitle: 'Student & Bus Profile',
              statusBadge: 'ACTIVE',
              cards: [
                { title: 'Ahmed Omar', subtitle: 'Grade 6 • Route B-12', metric: 'Bus #04' },
                { title: 'Home Pickup Alerts', subtitle: 'SMS & App notifications enabled', metric: 'On' },
                { title: 'School Transport Desk', subtitle: 'Direct support access', metric: '24/7' },
              ],
            },
          ],
        },
        {
          id: 'admin',
          label: 'Org Admin',
          badge: 'ORG ADMIN APP',
          title: 'Screens Built for Org Admins',
          desc: 'School directors and bus owners monitor every bus, receive instant smoking/sleeping/accident alerts, call drivers via Intercom, and track per-bus revenue.',
          features: [
            'Instant alerts for smoking, sleeping, or outside accidents',
            'One-tap Intercom voice call to any bus driver',
            'Per-bus income, expenses & net profit on mobile',
          ],
          pages: [
            {
              tabLabel: 'Fleet',
              headerTitle: 'All Active Buses',
              statusBadge: '18 ONLINE',
              cards: [
                { title: 'Bus #01 • Hodan Route', subtitle: '34 Passengers • Intercom Ready', metric: '38 km/h' },
                { title: 'Bus #04 • KM4 Route', subtitle: '22 Students • AI Cameras OK', metric: '32 km/h' },
                { title: 'Bus #07 • Wadajir', subtitle: '40 Passengers • In Transit', metric: '41 km/h' },
              ],
            },
            {
              tabLabel: 'Revenue',
              headerTitle: 'Per-Bus Revenue (This Month)',
              statusBadge: 'PROFIT +74%',
              cards: [
                { title: 'Bus #01 • Net Profit', subtitle: 'Income $2,450 • Cost $610', metric: '+$1,840' },
                { title: 'Bus #04 • Net Profit', subtitle: 'Income $1,980 • Cost $490', metric: '+$1,490' },
                { title: 'Bus #07 • Net Profit', subtitle: 'Income $2,820 • Cost $720', metric: '+$2,100' },
              ],
            },
            {
              tabLabel: 'AI Alerts',
              headerTitle: 'Instant Safety & Incident Feed',
              statusBadge: '24/7 GUARD',
              cards: [
                { title: 'Cabin Violation Monitor', subtitle: 'Smoking, sleep & phone check', metric: '0 Violations' },
                { title: 'Exterior Road & Impact', subtitle: 'Accident & pedestrian watch', metric: 'All Clear' },
                { title: 'AI People Counter', subtitle: 'Passenger count synced to ledger', metric: '99.2% Sync' },
              ],
            },
          ],
        },
      ],
    },
    financeSection: {
      eyebrow: 'Per-Bus Financial Control',
      title: 'Know Exactly What Every Bus Earns & Spends',
      subtitle:
        'Management gets complete financial clarity per vehicle — whether income comes from school students, private contracts, or other transport revenue.',
      cards: [
        {
          tag: 'PER-BUS INCOME',
          title: 'Track Revenue Generated by Every Bus',
          desc: 'See how much money each individual bus brings in daily or monthly—whether from school transport fees or other passenger income.',
        },
        {
          tag: 'FUEL & MAINTENANCE',
          title: 'Bus-Specific Expenses & Upkeep',
          desc: 'Log fuel, repairs, tires, and driver costs directly against each bus so management knows true operating costs.',
        },
        {
          tag: 'NET PROFIT PER BUS',
          title: 'Real-Time Profitability & Headcount Match',
          desc: 'Compare every bus side-by-side by net profit and match collected income against AI passenger counts.',
        },
      ],
      ledgerTitle: 'Example: Per-Bus Income & Profit Breakdown',
      ledgerSubtitle: 'Management sees income, expenses, and net profit for each individual bus at a glance.',
      buses: [
        {
          bus: 'Bus #01 (34 Seats)',
          source: 'School Students + Contract',
          income: '$2,450',
          expense: '$610',
          profit: '+$1,840',
        },
        {
          bus: 'Bus #04 (28 Seats)',
          source: 'School Students',
          income: '$1,980',
          expense: '$490',
          profit: '+$1,490',
        },
        {
          bus: 'Bus #07 (45 Seats)',
          source: 'Shuttle & Other Income',
          income: '$2,820',
          expense: '$720',
          profit: '+$2,100',
        },
      ],
      workflowTitle: 'Get Started in 3 Simple Steps',
      workflowSteps: [
        {
          step: '01',
          title: 'Install GPS, Intercom & AI Cameras',
          desc: 'We equip your buses with GPS trackers, two-way Intercom hardware, and smart AI cameras.',
        },
        {
          step: '02',
          title: 'Configure Fleet & Bus Accounts',
          desc: 'We set up your buses, routes, drivers, parent home-alert zones, and per-bus income tracking.',
        },
        {
          step: '03',
          title: 'Go Live on Web & Mobile',
          desc: 'Admins, drivers, and parents start operating live on app.raadsystems.tech and mobile.',
        },
      ],
    },
    contact: {
      eyebrow: 'Get in Touch',
      title: 'Ready to Modernize Your School or Bus Fleet?',
      subtitle:
        'Contact our Mogadishu team today for a live demo of our AI cameras, Intercom, parent home-arrival alerts, GPS tracking, and per-bus financial tracking.',
      infoTitle: 'Direct Contact & Office Details',
      locationLabel: 'Location',
      locationValue: 'Mogadishu, Somalia',
      emailLabel: 'Official Email',
      phonesLabel: 'Phone & WhatsApp',
      hoursLabel: 'Business Hours',
      hoursValue: 'Saturday – Thursday: 8:00 AM – 6:00 PM',
      formTitle: 'Request a Demo or Quote',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Abdirahman Mohamed',
      schoolLabel: 'School / Bus Company Name',
      schoolPlaceholder: 'e.g. Al-Noor Academy or City Transport',
      phoneLabel: 'Phone / WhatsApp Number',
      phonePlaceholder: '+252 61 ...',
      interestLabel: 'Area of Interest',
      interests: [
        'Full RAAD Platform (AI Cameras + Intercom + GPS + Bus Finance)',
        'Smart AI Cameras & Instant Incident Alerts',
        'Intercom + Parent Home-Arrival Messages & GPS',
        'Per-Bus Revenue & Expense Tracking',
      ],
      messageLabel: 'Project Details',
      messagePlaceholder: 'Number of buses or what you need...',
      sendWhatsapp: 'Send via WhatsApp',
      sendEmail: 'Send via Email',
      submitOnline: 'Send to RAAD System',
      sentSuccess:
        'Thank you! Your request is ready — click "Send via WhatsApp" if direct system sync is not enabled yet so our team sees it immediately.',
    },
    assistant: {
      prompts: [
        'Chat with us 👋',
        'Ask about AI Cameras 🤖',
        'Intercom & Parent Alerts 🎙️',
        'Request a Free Demo ✨',
      ],
      headerTitle: 'RAAD Assistant (AI Agent)',
      headerStatus: 'Online & Ready to Help',
      welcomeMessage:
        'Hello! I am the RAAD AI Assistant. Tap any question below for an instant answer, or send your details directly to our team.',
      quickQuestionsTitle: 'Quick Questions (Tap one):',
      faqs: [
        {
          id: 'cameras',
          question: 'What do your AI cameras and alerts detect?',
          answer:
            'We install smart AI cameras that count passengers entering/exiting and watch both inside and outside the bus. Management gets instant alerts if a driver smokes, sleeps, or makes an error inside—or if an outside accident or pedestrian impact happens.',
        },
        {
          id: 'intercom',
          question: 'Do you support Intercom & parent home messages?',
          answer:
            'Yes! Every bus can include a two-way Intercom so management and the driver can speak directly anytime, and parents automatically receive a message when the school bus is approaching or arrives at their home.',
        },
        {
          id: 'finance',
          question: 'How do I track revenue for each bus?',
          answer:
            'Every bus has its own financial ledger: track all incoming revenue (whether from school students or other transport income), fuel & maintenance costs, and net profit directly from the Org Admin app.',
        },
        {
          id: 'start',
          question: 'How do I book a live demo or get pricing?',
          answer:
            'Fill in your name, school/fleet name, and phone number below to send directly to RAAD, or tap WhatsApp (+252 61 764 7621) to reach our Mogadishu team right now.',
        },
      ],
      contactPromptTitle: 'Send Directly to RAAD Team',
      contactPromptDesc: 'Enter your contact details so our team sees your inquiry and reaches out.',
      openFormBtn: 'Contact RAAD / Send Details',
      namePlaceholder: 'Your full name',
      orgPlaceholder: 'School or bus company name',
      phonePlaceholder: 'Phone / WhatsApp (+252...)',
      notePlaceholder: 'Number of buses or message...',
      submitToSystem: 'Send to RAAD System',
      sendWhatsappBtn: 'Send via WhatsApp',
      submittedNotice: 'Your inquiry has been sent to the RAAD system! Our team will contact you shortly.',
      submittedLocalNotice:
        'Details captured! Tap "Send via WhatsApp" below so our team receives it immediately.',
    },
    footer: {
      tagline:
        'Modern fleet platform for live all-bus GPS tracking, smart AI cameras, two-way Intercom, parent arrival alerts, and per-bus revenue management.',
      platformTitle: 'Platform',
      companyTitle: 'Contact',
      rights: 'All rights reserved.',
      builtFor: 'Built for schools and bus fleets in Somalia & beyond.',
    },
  },
  so: {
    nav: {
      platform: 'Nidaamka',
      cameras: 'Kaamirooyinka & GPS',
      apps: 'Mobile Apps',
      finance: 'Dakhliga Basaska',
      contact: 'La Xiriir',
      login: 'Gal Nidaamka',
      demo: 'Dalbo Demo',
    },
    hero: {
      badge: 'RAAD Systems • La Socodka Baska Dugsiga • Muqdisho',
      titleStart: 'Maamulka Casriga ah ee ',
      titleHighlight: 'Basaska & Kaamirooyinka AI',
      titleEnd: ' + Xisaabinta Dakhliga',
      subtitle:
        'Hal nidaam oo isku xira GPS-ka dhammaan basaska, kaamirooyin AI ah (tirinta dadka, ilaalinta gudaha & dhacdooyinka dibadda), qalabka Intercom oo darawalka & maamulka ku wada hadlaan, fariimaha waalidka marka baska guriga soo gaaro, iyo xisaabinta dakhliga bas walba.',
      ctaPrimary: 'Dalbo Demo Bilaash ah',
      ctaSecondary: 'Gal Dashboard-ka',
      liveLabel: 'Kormeer Toos ah • Nidaamka RAAD',
      liveDesc: 'La soco meesha bas walba marayo, digniinaha kaamirooyinka AI, Intercom-ka, iyo tirada rakaabka.',
      telemetry: {
        gps: 'GPS-ka Dhammaan Basaska',
        video: 'Kaamirooyin AI ah',
        apps: 'Intercom & Fariinta Waalidka',
        finance: 'Dakhliga Bas Walba',
      },
      metrics: [
        { value: 'AI Cameras', label: 'Tirinta Dadka, Gudaha & Dibadda' },
        { value: 'Intercom + SMS', label: 'Wadahadal Toos ah & Fariinta Guriga' },
        { value: 'Per-Bus P&L', label: 'Dakhliga & Kharashka Bas Kasta' },
      ],
    },
    pillars: {
      eyebrow: 'Awoodaha Nidaamka RAAD',
      title: 'Kaamirooyin AI ah, Intercom & GPS Loogu Talagalay Basaskaaga',
      subtitle:
        'Maamulku wuxuu helayaa kormeer buuxa oo ku saabsan badqabka ardayda iyo rakaabka, dhaqdhaqaaqa darawalka, dhacdooyinka waddada, iyo lacagta bas walba.',
      items: [
        {
          id: 'counting',
          tag: '01 • AI CAMERAS',
          title: 'Kaamirooyin AI ah & Tirinta Dadka',
          desc: 'Basaska waxaan ku xirnaa kaamirooyin AI ah oo si otomaatig ah u tiriya dadka ama ardayda soo fuula iyo kuwa ka dega, iyagoo ilaaliya gudaha iyo dibadda baska.',
          bullets: [
            'Tirinta tooska ah ee ardayda ama rakaabka soo gala & kuwa baxa',
            'Kaamirooyin AI ah oo kormeera gudaha baska iyo waddada dibadda',
            'Isbarbardhigga tirada dadka raacay & lacagta bas walba soo gashay',
          ],
        },
        {
          id: 'safety',
          tag: '02 • DIGNIIN DEGDEG AH',
          title: 'Digniinta Khaladaadka Gudaha & Shilalka Dibadda',
          desc: 'Mar walba oo wax ka dhacaan baska gudihiisa ama bannaankiisa, fariin digniin ah ayaa isla markiiba u soo dhacaysa maamulka.',
          bullets: [
            'Fariin haddii darawalku sigaar cabo, hurdo, ama qalad kale sameeyo',
            'Digniin degdeg ah haddii dibadda shil ka dhaco ama qof la dardaro',
            'Kaydinta caddeymaha muuqaalka marka dhacdo la diiwaangeliyo',
          ],
        },
        {
          id: 'intercom',
          tag: '03 • INTERCOM & WAALIDKA',
          title: 'Qalabka Intercom & Fariinta Waalidka ee Guriga',
          desc: 'Basku wuxuu leeyahay qalab Intercom ah oo darawalka iyo maamulku ku wada hadlaan waqti kasta, waalidkuna wuxuu helaa fariin marka baska gurigooda soo gaaro ama ku soo dhowaado.',
          bullets: [
            'Intercom toos ah oo ay ku wada hadlaan darawalka & maamulka baska',
            'Fariin u dhacaysa waalidka marka basku soo dhow yahay ama guriga yimaado',
            'Xaqiijinta degdegga ah marka ardaygu baska raaco ama ka dego',
          ],
        },
        {
          id: 'gps',
          tag: '04 • LIVE FLEET GPS',
          title: 'La Socodka GPS-ka Dhammaan Basaska',
          desc: 'Arag khariidad nool oo muujinaysa halka ay kala joogaan dhammaan basaskaaga, xawaaraha, joogsiyada, iyo waqtiga ay gaarayaan.',
          bullets: [
            'Dhammaan basaska hal khariidad gudaheed (Live Fleet Map)',
            'Digniinno xawaare-dhaaf ah iyo ka-leexasho jidka ah',
            'Taariikhda safarrada maalin kasta & masaafada la jaray',
          ],
        },
      ],
    },
    camerasSection: {
      eyebrow: 'Kormeerka Nidaamka',
      title: 'Arag Sida Kaamirooyinka AI, Intercom & GPS-ku u Shaqeeyaan',
      subtitle:
        'Dooro qayb kasta oo hoose si aad u aragto muuqaalka 3D iyo xogta tooska ah ee kaamirooyinka AI, digniinaha, Intercom-ka, iyo khariidadda basaska.',
      tabs: [
        {
          id: 'counting',
          label: 'Tirinta Dadka (AI)',
          badge: 'AI PASSENGER COUNTER',
          headline: 'Ogoow tirada saxda ah ee saaran bas walba waqti kasta',
          summary:
            'Kaamirada AI ee saaran albaabka baska waxay si otomaatig ah u tirisaa ardayda iyo rakaabka soo fuula ama ka dega.',
          stats: [
            { label: 'Saaran Hadda', value: '34 Rakaab' },
            { label: 'Soo Fuulay / Degay', value: '+42 / -8' },
            { label: 'Saxnaanta AI', value: '99.2% Live' },
          ],
        },
        {
          id: 'safety',
          label: 'Digniinta Gudaha & Dibadda',
          badge: 'AI SAFETY ALERTS',
          headline: 'Fariin degdeg ah haddii qalad gudaha ka dhaco ama shil dibadda ah',
          summary:
            'Maamulka waxaa u soo dhacaysa fariin haddii darawalku sigaar cabo, hurdo, ama qalad sameeyo — iyo haddii bannaanka shil ama qof la dardaray ka dhaco.',
          stats: [
            { label: 'Gudaha Baska', value: 'Sigaar / Hurdo Check' },
            { label: 'Dibadda Baska', value: 'Shil & Dhacdo Guard' },
            { label: 'Ogeysiiska', value: 'Fariin Degdeg ah' },
          ],
        },
        {
          id: 'intercom',
          label: 'Intercom & Fariinta Guriga',
          badge: 'INTERCOM + WAALIDKA',
          headline: 'Wadahadal toos ah (Intercom) & ogeysiiska baska marka uu guriga gaaro',
          summary:
            'Darawalka iyo maamulka baska waxay ku wada hadlaan qalabka Intercom-ka, waalidiintana waxaa u dhacaysa fariin marka baska gurigooda ku soo dhow yahay ama yimaado.',
          stats: [
            { label: 'Qalabka Intercom', value: 'Cod Toos ah (2-Way)' },
            { label: 'Fariinta Waalidka', value: 'Soo Dhow / Yimid' },
            { label: 'Xiriirka', value: 'Live Sync' },
          ],
        },
        {
          id: 'gps',
          label: 'GPS-ka Basaska',
          badge: 'LIVE FLEET MAP',
          headline: 'Arag halka ay kala joogaan dhammaan basaskaaga hal mar',
          summary:
            'Xafiiska maamulka wuxuu si toos ah u arkaa bas kasta halka uu marayo, xawaarihiisa, cidda kaxaysa, iyo waqtiga uu gaarayo goobta.',
          stats: [
            { label: 'Basaska Socda', value: '18 / 20 Active' },
            { label: 'Xawaaraha Celcelis', value: '36 km/h' },
            { label: 'Cusboonaysiinta', value: 'Live Sync' },
          ],
        },
      ],
    },
    appsSection: {
      eyebrow: 'Mobile Apps (3D Experience)',
      title: 'Hal Nidaam oo Mobile ah: Darawalka, Waalidka & Maamulka',
      subtitle:
        'Dooro doorka aad rabto si aad uga dhex aragto taleefanka qaab 3D ah bogagga u soo baxaya Darawalka, Waalidka, iyo Maamulka (Org Admin).',
      roles: [
        {
          id: 'driver',
          label: 'Darawalka (Driver)',
          badge: 'DRIVER APP',
          title: 'Bogagga u Soo Baxaya Darawalka',
          desc: 'Darawalku wuxuu taleefankiisa ka arkaa safarka u qorshaysan, joogsiyada xiga, liiska ardayda/rakaabka, iyo xiriirka Intercom-ka ee maamulka.',
          features: [
            'Bilow & Dhammee safarka hal gujin (Start / End Trip)',
            'Wadahadal Intercom ah oo lala yeesho maamulka baska',
            'Fariin otomaatig ah oo waalidka u baxda marka guriga la gaaro',
          ],
          pages: [
            {
              tabLabel: 'Safarka',
              headerTitle: 'Safarka Subaxda • Bus #04',
              statusBadge: 'SOCDA',
              cards: [
                { title: 'Joogsiga Xiga: KM4', subtitle: '400m • Fariinta waalidka way baxday', metric: '6 Arday' },
                { title: 'Wadarta Saaran', subtitle: 'Kaamirada AI + Liiska', metric: '22 / 24' },
                { title: 'Qalabka Intercom', subtitle: 'Xafiiska maamulka wuu xiran yahay', metric: 'Diyaar' },
              ],
            },
            {
              tabLabel: 'Ardayda',
              headerTitle: 'Liiska Fuulitaanka • KM4',
              statusBadge: 'CHECK-IN',
              cards: [
                { title: 'Axmed Cumar', subtitle: 'Fariinta guriga way baxday • 06:40 AM', metric: 'Fuulay ✓' },
                { title: 'Xaliimo Xasan', subtitle: 'Fariinta guriga way baxday • 06:41 AM', metric: 'Fuushay ✓' },
                { title: 'Cabdiqani Maxamed', subtitle: 'Gurigooda waa lagu soo dhow yahay', metric: 'La Ogeysiiyay' },
              ],
            },
            {
              tabLabel: 'Kaamiro',
              headerTitle: 'Xaaladda Qalabka Baska',
              statusBadge: 'ONLINE',
              cards: [
                { title: 'GPS Tracker', subtitle: 'Maka Al-Mukarama Rd', metric: '38 km/h' },
                { title: 'Kaamirooyinka AI', subtitle: 'Gudaha & Dibadda way shaqaynayaan', metric: 'Active' },
                { title: 'Qalabka Intercom', subtitle: 'Wadahadal toos ah oo diyaar ah', metric: 'Active' },
              ],
            },
          ],
        },
        {
          id: 'parent',
          label: 'Waalidka (Parent)',
          badge: 'PARENT APP',
          title: 'Bogagga u Soo Baxaya Waalidka',
          desc: 'Waalidku wuxuu helaa fariin marka baska gurigooda soo gaaro ama ku soo dhowaado, wuxuuna toos khariidadda uga arkaa baska ilmihiisa.',
          features: [
            'Fariin ku soo dhacaysa marka baska guriga yimaado ama soo dhow yahay',
            'Khariidad toos ah oo muujinaysa meesha basku marayo',
            'Ogeysiis degdeg ah marka ilmuhu baska raaco ama ka dego',
          ],
          pages: [
            {
              tabLabel: 'Khariidad',
              headerTitle: 'Baska #04 • Gurigiina Ayuu Soo Gaaray',
              statusBadge: 'SOO DHOW',
              cards: [
                { title: 'Basku Waa Soo Dhow Yahay', subtitle: '2 daqiiqo ayuu guriga ku imaanayaa', metric: '35 km/h' },
                { title: 'Axmed Cumar', subtitle: 'Wuu fuulay baska 06:42 AM', metric: 'Saaran' },
                { title: 'Darawalka: Maxamed', subtitle: 'Kaamirooyinka AI: Caadi', metric: 'Verified' },
              ],
            },
            {
              tabLabel: 'Fariimaha',
              headerTitle: 'Fariimaha Guriga & Fuulitaanka',
              statusBadge: 'LIVE ALERTS',
              cards: [
                { title: 'Basku wuu soo dhow yahay', subtitle: '2 daqiiqo ka hor gurigiina', metric: '06:39 AM' },
                { title: 'Basku guriga wuu yimid', subtitle: 'Albaabka guriga ayuu taagan yahay', metric: '06:41 AM' },
                { title: 'Ilmahaagu baska wuu raacay', subtitle: 'Xaqiijin kaamiro AI & darawal', metric: '06:42 AM' },
              ],
            },
            {
              tabLabel: 'Ilmaha',
              headerTitle: 'Xogta Ardayga & Baska',
              statusBadge: 'ACTIVE',
              cards: [
                { title: 'Axmed Cumar', subtitle: 'Fasalka 6aad • Route B-12', metric: 'Bus #04' },
                { title: 'Ogeysiiska Guriga', subtitle: 'SMS & App fariimo way furan yihiin', metric: 'On' },
                { title: 'Xiriirka Dugsiga', subtitle: 'Wac xafiiska gaadiidka', metric: '24/7' },
              ],
            },
          ],
        },
        {
          id: 'admin',
          label: 'Maamulka (Org Admin)',
          badge: 'ORG ADMIN APP',
          title: 'Bogagga u Soo Baxaya Maamulka (Org Admin)',
          desc: 'Maamulaha wuxuu helaa fariimaha haddii darawal sigaar cabo, hurdo, ama shil dibadda ka dhaco, wuxuuna darawalka kala hadlaa Intercom-ka isagoo eegaya dakhliga bas walba.',
          features: [
            'Fariin degdeg ah: sigaar cabid, hurdo, qalad darawal, ama shil dibadda ah',
            'Hal gujin oo Intercom loogala hadlo darawalka baska',
            'Dakhliga iyo kharashka bas kasta oo toos looga arko mobile-ka',
          ],
          pages: [
            {
              tabLabel: 'Basaska',
              headerTitle: 'Xaaladda Dhammaan Basaska',
              statusBadge: '18 ONLINE',
              cards: [
                { title: 'Bus #01 • Hodan Route', subtitle: '34 Rakaab • Intercom Diyaar', metric: '38 km/h' },
                { title: 'Bus #04 • KM4 Route', subtitle: '22 Arday • Kaamirooyin AI OK', metric: '32 km/h' },
                { title: 'Bus #07 • Wadajir', subtitle: '40 Rakaab • Safar Socda', metric: '41 km/h' },
              ],
            },
            {
              tabLabel: 'Dakhliga',
              headerTitle: 'Dakhliga Bas Walba (Bishan)',
              statusBadge: 'PROFIT +74%',
              cards: [
                { title: 'Bus #01 • Dakhli & Faa’iido', subtitle: 'Dakhli $2,450 • Kharash $610', metric: '+$1,840' },
                { title: 'Bus #04 • Dakhli & Faa’iido', subtitle: 'Dakhli $1,980 • Kharash $490', metric: '+$1,490' },
                { title: 'Bus #07 • Dakhli & Faa’iido', subtitle: 'Dakhli $2,820 • Kharash $720', metric: '+$2,100' },
              ],
            },
            {
              tabLabel: 'Digniinaha',
              headerTitle: 'Fariimaha Gudaha & Dibadda (AI)',
              statusBadge: '24/7 GUARD',
              cards: [
                { title: 'Kormeerka Darawalka', subtitle: 'Sigaar cabid, hurdo & qaladaad', metric: '0 Khalad' },
                { title: 'Dhacdooyinka Dibadda', subtitle: 'Shil ama qof la dardaro', metric: 'Nabad' },
                { title: 'Tirinta Rakaabka AI', subtitle: 'Dhammaan basaska waa sax', metric: '99.2% Sync' },
              ],
            },
          ],
        },
      ],
    },
    financeSection: {
      eyebrow: 'Maamulka Dakhliga Basaska',
      title: 'Ogoow Bas Walba Waxa Ka Soo Gala & Waxa Ka Baxa',
      subtitle:
        'Xoogga waxaan saarnay in maamulku si cad u ogaado lacagta bas walba soo saaro — ha ahaato lacagta ardayda dugsiga ama dakhli kale oo gaadiid — iyo kharashkiisa.',
      cards: [
        {
          tag: 'PER-BUS INCOME',
          title: 'Dakhliga Bas Kasta (Arday ama Rakaab Kale)',
          desc: 'Maamulku wuxuu si gaar ah u arkaa bas walba lacagta ka soo gasha bishii ama maalintii, ha ahaato bas qaada arday dugsi ama mid shaqooyin kale qabta.',
        },
        {
          tag: 'FUEL & MAINTENANCE',
          title: 'Kharashka Shidaalka, Dayactirka & Darawalka',
          desc: 'Diiwaangeli shidaalka, adeegga dayactirka, iyo kharash kasta adigoo ku xiraya baska gaarka ah si aysan lacagtu isku qasmin.',
        },
        {
          tag: 'NET PROFIT PER BUS',
          title: 'Faa’iidada Saafiga ah & Warbixinta Maamulka',
          desc: 'Isbarbardhig basaska midka ugu wax-soo-saarka badan iyo midka kharashka badan, adigoo xitaa la barbar dhigaya tirada dadka kaamiradu tirisay.',
        },
      ],
      ledgerTitle: 'Tusaale: Warbixinta Dakhliga Bas Walba (Live P&L)',
      ledgerSubtitle: 'Maamulku wuxuu isla markiiba arkaa dakhliga, kharashka, iyo faa’iidada bas kasta.',
      buses: [
        {
          bus: 'Bus #01 (34 Seats)',
          source: 'Ardayda Dugsiga + Qandaraas',
          income: '$2,450',
          expense: '$610',
          profit: '+$1,840',
        },
        {
          bus: 'Bus #04 (28 Seats)',
          source: 'Ardayda Dugsiga',
          income: '$1,980',
          expense: '$490',
          profit: '+$1,490',
        },
        {
          bus: 'Bus #07 (45 Seats)',
          source: 'Rakaab & Safarro Gaar ah',
          income: '$2,820',
          expense: '$720',
          profit: '+$2,100',
        },
      ],
      workflowTitle: 'Sida Nidaamka Loogu Xiro 3 Tallaabo',
      workflowSteps: [
        {
          step: '01',
          title: 'Rakibidda GPS, Intercom & Kaamirooyin AI',
          desc: 'Waxaan basaskaaga ku rakibnaa GPS, qalabka Intercom-ka, iyo kaamirooyinka AI ee tirinta & ilaalinta.',
        },
        {
          step: '02',
          title: 'Dejinta Basaska & Fariimaha Waalidka',
          desc: 'Waxaan ku xirnaa bas kasta waddadiisa, guryaha waalidiinta, iyo xisaabaadka dakhliga.',
        },
        {
          step: '03',
          title: 'Bilowga & Kormeerka Tooska ah',
          desc: 'Maamulka, darawallada, iyo waalidiinta ayaa ka bilaaba isticmaalka app.raadsystems.tech & mobile.',
        },
      ],
    },
    contact: {
      eyebrow: 'Nala Soo Xiriir',
      title: 'Diyaar ma u tahay inaad casriyeyso Dugsigaaga ama basaskaaga?',
      subtitle:
        'Nala soo xiriir maanta si aan kuu tusno Demo toos ah oo ku saabsan kaamirooyinka AI, Intercom-ka, fariimaha waalidka, GPS-ka, iyo dakhliga basaskaaga.',
      infoTitle: 'Xogta Xafiiska & Xiriirka Tooska ah',
      locationLabel: 'Goobta',
      locationValue: 'Muqdisho, Soomaaliya',
      emailLabel: 'Email-ka Rasmiga ah',
      phonesLabel: 'Telefoon & WhatsApp',
      hoursLabel: 'Saacadaha Shaqada',
      hoursValue: 'Sabti – Khamiis: 8:00 AM – 6:00 PM',
      formTitle: 'Dalbo Demo ama Warbixin',
      nameLabel: 'Magacaaga Buuxa',
      namePlaceholder: 'Tusaale: Cabdiraxmaan Maxamed',
      schoolLabel: 'Magaca Dugsiga / Shirkadda Basaska',
      schoolPlaceholder: 'Tusaale: Al-Nuur Academy ama Shirkadda Gaadiidka',
      phoneLabel: 'Lambarka Telefoonka / WhatsApp',
      phonePlaceholder: '+252 61 ...',
      interestLabel: 'Adeegga aad danaynayso',
      interests: [
        'Dhammaan RAAD Platform (Kaamirooyin AI + Intercom + GPS + Dakhliga)',
        'Kaamirooyinka AI & Digniinaha Gudaha/Dibadda',
        'Qalabka Intercom, Fariinta Waalidka & GPS',
        'Xisaabinta Dakhliga & Kharashka Bas Walba',
      ],
      messageLabel: 'Faahfaahin Kooban',
      messagePlaceholder: 'Tirada basaska ama waxa aad u baahan tahay...',
      sendWhatsapp: 'Ku Dir WhatsApp',
      sendEmail: 'Ku Dir Email',
      submitOnline: 'U Dir Shirkadda',
      sentSuccess:
        'Mahadsanid! Xogtaada waa la diyaariyay — haddii aadan toos ugu xirnayn server-ka, riix "Ku Dir WhatsApp" si kooxdu isla markiiba u aragto.',
    },
    assistant: {
      prompts: [
        'Nala soo xiriir 👋',
        'Waydii Kaamirooyinka AI 🤖',
        'Intercom & Fariinta Waalidka 🎙️',
        'Dalbo Demo Bilaash ah ✨',
      ],
      headerTitle: 'Kaaliyaha RAAD (AI Agent)',
      headerStatus: 'Diyaar u ah inuu ku caawiyo',
      welcomeMessage:
        'Salaan! Waxaan ahay kaaliyaha RAAD. Taabo mid ka mid ah su’aalaha hoose si aad u hesho jawaab degdeg ah, ama xogtaada toos ugu dir shirkadda.',
      quickQuestionsTitle: 'Su’aalaha Diyaarsan (Taabo mid):',
      faqs: [
        {
          id: 'cameras',
          question: 'Maxay qabtaan kaamirooyinka AI iyo digniinaha?',
          answer:
            'Waxaan ku xirnaa kaamirooyin AI ah oo tiriya dadka soo fuula/baxa, ilaaliya gudaha & dibadda baska. Maamulka waxaa u soo dhacaysa fariin haddii darawalku sigaar cabo, hurdo, ama qalad sameeyo — iyo haddii bannaanka shil ama qof la dardaray ka dhaco.',
        },
        {
          id: 'intercom',
          question: 'Ma leeyahay Intercom & fariimaha waalidka?',
          answer:
            'Haa! Basku wuxuu leeyahay qalab Intercom ah oo darawalka & maamulku toos ugu wada hadlaan, iyo fariin u dhacda waalidka marka baska gurigooda soo gaaro ama ku soo dhow yahay.',
        },
        {
          id: 'finance',
          question: 'Sideen ku ogaan karaa dakhliga bas walba?',
          answer:
            'Nidaamka RAAD wuxuu bas kasta u sameeyaa xisaab u gaar ah: wuxuu diiwaangeliyaa dakhliga ka soo gala (ha ahaato arday dugsi ama rakaab kale), kharashka shidaalka & dayactirka, iyo faa’iidada saafiga ah.',
        },
        {
          id: 'start',
          question: 'Sideen u bilaabaa ama Demo u dalbadaa?',
          answer:
            'Buuxi xogta kooban ee hoose si aad toos ugu soo dirto shirkadda RAAD (ama WhatsApp-keenna +252 61 764 7621), kooxdeenna Muqdisho ayaa isla maanta kugula soo xiriiraysa.',
        },
      ],
      contactPromptTitle: 'Toos ugu dir Shirkadda RAAD',
      contactPromptDesc: 'Geli magacaaga iyo lambarkaaga si maamulka shirkaddu u helo fariintaada.',
      openFormBtn: 'La Xiriir Kooxda / Dir Xogtaada',
      namePlaceholder: 'Magacaaga buuxa',
      orgPlaceholder: 'Magaca dugsiga ama shirkadda basaska',
      phonePlaceholder: 'Telefoon / WhatsApp (+252...)',
      notePlaceholder: 'Tirada basaska ama fariintaada...',
      submitToSystem: 'U Dir Nidaamka Shirkadda',
      sendWhatsappBtn: 'Toos ugu Dir WhatsApp',
      submittedNotice: 'Xogtaada si guul ah ayaa loogu diray nidaamka shirkadda RAAD! Kooxdu way kula soo xiriiri doontaa.',
      submittedLocalNotice:
        'Xogtaada waa la diiwaangeliyay! Fadlan riix "Toos ugu Dir WhatsApp" si kooxdu isla ilbiriqsigan u aragto.',
    },
    footer: {
      tagline:
        'Nidaamka casriga ah ee GPS-ka basaska, kaamirooyinka AI, qalabka Intercom, fariimaha waalidka, iyo xisaabinta dakhliga bas walba.',
      platformTitle: 'Nidaamka',
      companyTitle: 'Xiriirka',
      rights: 'Dhammaan xuquuqdu way dhowran tahay.',
      builtFor: 'Loo dhisay dugsiyada & shirkadaha basaska Soomaaliya.',
    },
  },
};

export type Language = 'so' | 'en';

export interface TranslationSchema {
  nav: {
    platform: string;
    showcase: string;
    apps: string;
    erp: string;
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
      erp: string;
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
  showcase3d: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabs: Array<{
      id: 'gps' | 'video' | 'apps' | 'erp';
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
    parentCard: {
      badge: string;
      title: string;
      desc: string;
      features: string[];
      mockStatus: string;
      mockEta: string;
      mockNotice: string;
    };
    driverCard: {
      badge: string;
      title: string;
      desc: string;
      features: string[];
      mockTrip: string;
      mockBoarded: string;
      mockNextStop: string;
    };
  };
  erpSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: Array<{
      title: string;
      desc: string;
      tag: string;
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
  footer: {
    tagline: string;
    platformTitle: string;
    companyTitle: string;
    connectTitle: string;
    rights: string;
    builtFor: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  so: {
    nav: {
      platform: 'Nidaamka',
      showcase: '3D Muuqaal',
      apps: 'Mobile Apps',
      erp: 'School ERP',
      contact: 'La Xiriir',
      login: 'Gal Nidaamka',
      demo: 'Dalbo Demo',
    },
    hero: {
      badge: 'RAAD Platform • Muqdisho, Soomaaliya',
      titleStart: 'Maamulka Casriga ah ee ',
      titleHighlight: 'Basaska Dugsiyada',
      titleEnd: ' & Nidaamka School ERP',
      subtitle:
        'Hal nidaam oo isku xira GPS-ka tooska ah (JT808), kaamirooyinka baska (JT1078), App-yada Waalidka iyo Darawalka, iyo maamulka maaliyadda & ardayda ee dugsiga.',
      ctaPrimary: 'Dalbo Demo Bilaash ah',
      ctaSecondary: 'Gal Dashboard-ka',
      liveLabel: 'Xog Toos ah • 3D Telematics',
      liveDesc: 'La soco meesha basku marayo, xawaaraha, iyo kaamirooyinka gudaha ilbiriqsi kasta.',
      telemetry: {
        gps: 'GPS JT808 Toos ah',
        video: 'Kaamirooyin JT1078',
        apps: 'App-ka Waalidka & Darawalka',
        erp: 'School ERP & Maaliyad',
      },
      metrics: [
        { value: 'JT808 / JT1078', label: 'Heerka Telematics & Fiidiyowga' },
        { value: '24/7', label: 'La Socod & Ogeysiis Toos ah' },
        { value: '4-in-1', label: 'Web, Mobile, GPS & ERP Hal Meel' },
      ],
    },
    pillars: {
      eyebrow: 'Awoodaha Muhiimka ah',
      title: 'Dhammaan Adeegyada ay Shirkadda RAAD Bixiso',
      subtitle:
        'Waxaan u dhisnay dugsiyada iyo shirkadaha gaadiidka ardayda nidaam sugan, degdeg ah, oo waalidka siiya kalsooni buuxda.',
      items: [
        {
          id: 'gps',
          tag: '01 • TELEMATICS',
          title: 'La Socodka GPS-ka Basaska (JT808)',
          desc: 'Arag meel kasta oo uu basku marayo waqtiga dhabta ah, xawaaraha, jidadka (routes), iyo xuduudaha amniga (geofencing).',
          bullets: [
            'Cusboonaysiin toos ah (Real-time map & WebSocket)',
            'Digniinno xawaare-dhaaf iyo leexasho jidka ah',
            'Taariikhda safarrada iyo warbixinnada joogsiga',
          ],
        },
        {
          id: 'video',
          tag: '02 • LIVE VIDEO',
          title: 'Kaamirooyinka Tooska ah ee Baska (JT1078)',
          desc: 'Daawo muuqaalka gudaha iyo dibadda baska si toos ah (Live Stream & Playback) adigoo jooga xafiiska maamulka dugsiga.',
          bullets: [
            'Ilaa 4 kanaal oo kaamiro ah hal bas gudihiis',
            'Dib-u-daawasho (Playback) marka baaritaan loo baahdo',
            'Amni adag oo u gaar ah maamulka la oggolaaday',
          ],
        },
        {
          id: 'apps',
          tag: '03 • MOBILE APPS',
          title: 'App-ka Waalidka & App-ka Darawalka',
          desc: 'Labo adeeg oo ku jira hal app oo casri ah: waalidku wuxuu helaa ogeysiis marka ardaygu raaco ama ka dego baska, darawalkuna wuxuu maamulaa liiska ardayda.',
          bullets: [
            'Ogeysiis degdeg ah: "Basku wuxuu soo jiraa 3 daqiiqo"',
            'Xaqiijinta fuulitaanka & degitaanka ardayga',
            'Liiska joogsiyada & waddada darawalka (Turn-by-turn)',
          ],
        },
        {
          id: 'erp',
          tag: '04 • SCHOOL ERP',
          title: 'Maamulka Dugsiga & Maaliyadda (School ERP)',
          desc: 'Maamul diiwaanka ardayda, fasallada, waalidiinta, biilasha (Invoices), lacag-bixinta, dakhliga iyo kharashka dugsiga hal dashboard.',
          bullets: [
            'Qorshaha lacagta ardayda (Fee Plans) & rasiidyada',
            'Xisaabinta dakhliga bas kasta & kharashyada shidaalka',
            'Kala-soocidda deymaha dhiman (Partial payments & balances)',
          ],
        },
      ],
    },
    showcase3d: {
      eyebrow: 'Tijaabo Isdhexgal 3D ah',
      title: 'Arag Sida Nidaamka RAAD u Shaqeeyo',
      subtitle:
        'Riix qaybaha hoose si aad u aragto shaashadaha nool ee xarumaha maamulka, gaadiidka, iyo xisaabaadka dugsiga.',
      tabs: [
        {
          id: 'gps',
          label: 'GPS Tracking (JT808)',
          badge: 'LIVE MAP • MOGADISHU',
          headline: 'La socodka tooska ah ee dhammaan basaska dugsiga',
          summary:
            'Kormeer boqollaal bas hal khariidad gudaheed. Ogoow baska soo daahay, kan joogsiga maraya, iyo waqtiga uu dugsiga gaarayo.',
          stats: [
            { label: 'Basaska Nool', value: '24 / 24 Online' },
            { label: 'Xawaaraha Celcelis', value: '38 km/h' },
            { label: 'Xawaaraha Xogta', value: '< 1.2s Latency' },
          ],
        },
        {
          id: 'video',
          label: 'Live Video (JT1078)',
          badge: '4CH MDVR • ENCRYPTED',
          headline: 'Kaamirooyin toos ah oo kormeera badqabka ardayda',
          summary:
            'Kaamirooyinka ku xiran baska waxay si toos ah ugu soo dirayaan muuqaalka qolka maamulka iyagoo adeegsanaya borotokoolka JT1078.',
          stats: [
            { label: 'Kanaalada Baska', value: '4 HD Cameras' },
            { label: 'Borotokoolka', value: 'JT/T 1078 Relay' },
            { label: 'Kaydinta', value: 'Live + Playback' },
          ],
        },
        {
          id: 'apps',
          label: 'Parent & Driver Apps',
          badge: 'ANDROID & IOS',
          headline: 'Xiriir joogto ah oo u dhexeeya dugsiga, darawalka & waalidka',
          summary:
            'Waalidku uma baahna inuu waco darawalka subax kasta. App-ka ayaa si toos ah ugu sheegaya halka basku marayo iyo marka ardaygu soo fuulo.',
          stats: [
            { label: 'Ogeysiiska Waalidka', value: 'Instant Push' },
            { label: 'Hubinta Ardayga', value: 'Check-In / Out' },
            { label: 'Darawalka', value: 'Route Manifest' },
          ],
        },
        {
          id: 'erp',
          label: 'School ERP & Finance',
          badge: 'DECIMAL PRECISION',
          headline: 'Xisaabaadka ardayda, biilasha & maamulka dugsiga oo sax ah',
          summary:
            'Laga bilaabo diiwaangelinta ardayga iyo fasallada ilaa soo saarista biilasha, lacag-qabashada qayb-qaybta ah, iyo warbixinnada dakhliga iyo kharashka.',
          stats: [
            { label: 'Biilasha Bishan', value: '94.6% Collected' },
            { label: 'Dakhliga Basaska', value: 'Per-Bus P&L' },
            { label: 'Kharashaadka', value: 'Fuel & Maint.' },
          ],
        },
      ],
    },
    appsSection: {
      eyebrow: 'Mobile Ecosystem',
      title: 'Hal App oo U Adeega Waalidka & Darawalka',
      subtitle:
        'Naqshad sahlan oo qof walba fahmi karo, ku shaqaysa internet-ka caadiga ah ee mobile-ka, isla markaana ku hadasha Soomaali iyo Ingiriisi.',
      parentCard: {
        badge: 'WAALIDKA (PARENT)',
        title: 'Nabadgelyo & Xog Ogaal Buuxa',
        desc: 'Ka daawo khariidadda halka uu marayo baska ilmahaagu, hel ogeysiis markuu soo dhowaado, ogowna waqtiga saxda ah ee uu dugsiga galo.',
        features: [
          'Daawo baska ilmahaaga oo ku socda khariidad toos ah',
          'Ogeysiis degdeg ah marka la qaado ama la dejiyo ardayga',
          'La soco biilasha dugsiga & taariikhda lacag-bixinta',
        ],
        mockStatus: 'Baska #04 • Waddada Maka Al-Mukarama',
        mockEta: 'Wuxuu ku soo gaarayaa 3 daqiiqo gudahood',
        mockNotice: 'Axmed Cumar wuu fuulay baska • 06:42 AM',
      },
      driverCard: {
        badge: 'DARAWALKA (DRIVER)',
        title: 'Hawl Fudud & Nidaam Cad',
        desc: 'Darawalku wuxuu si fudud u arkaa joogsiyada u harsan, liiska ardayda la qaadayo, iyo kuwa fasaxa qaatay.',
        features: [
          'Liiska ardayda joogsi kasta (Pickup & Drop-off)',
          'Hal gujin oo lagu xaqiijiyo ardayga fuulay / degay',
          'Bilaabidda & dhammaystirka safarka (Start / End Trip)',
        ],
        mockTrip: 'Safarka Subaxda • Route B-12',
        mockBoarded: '18 / 20 Arday ayaa saaran',
        mockNextStop: 'Joogsiga Xiga: Isgoyska KM4 (400m)',
      },
    },
    erpSection: {
      eyebrow: 'School ERP & Finance',
      title: 'Maamulka Dugsiga iyo Xisaabaadka oo Isku Dhafan',
      subtitle:
        'Halkii aad u isticmaali lahayd Excel ama buugaag kala go’an, RAAD wuxuu isku xiraa diiwaanka ardayda, gaadiidka, iyo lacagaha dugsiga.',
      cards: [
        {
          tag: 'STUDENTS & CLASSES',
          title: 'Diiwaanka Ardayda & Fasallada',
          desc: 'Ku xir arday kasta fasalkiisa, waalidkiisa, iyo baska uu raaco iyadoo taariikhdu kaydsan tahay.',
        },
        {
          tag: 'INVOICING & FEES',
          title: 'Biilasha & Lacag-bixinta',
          desc: 'Soo saar biilasha bisha ama simistarka, diiwaangeli lacag-bixinta buuxda ama qaybta (partial), una dir rasiid waalidka.',
        },
        {
          tag: 'INCOME & EXPENSE',
          title: 'Dakhliga & Kharashka Dugsiga',
          desc: 'La soco dakhliga basaska, kharashka shidaalka, dayactirka, iyo mushaharka iyadoo leh caddeyn & sabab.',
        },
      ],
      workflowTitle: 'Sida Dugsigaaga Loogu Xiro 3 Tallaabo',
      workflowSteps: [
        {
          step: '01',
          title: 'Rakibidda Qalabka',
          desc: 'Waxaan basaska ku xirnaa GPS (JT808) iyo kaamirooyinka (JT1078) haddii aad u baahan tahay.',
        },
        {
          step: '02',
          title: 'Diiwaangelinta Dugsiga',
          desc: 'Waxaan soo gelinaa liiska ardayda, waalidiinta, jidadka basaska, iyo qorshaha lacagaha.',
        },
        {
          step: '03',
          title: 'Bilowga & Tababarka',
          desc: 'Maamulka, darawallada, iyo waalidiinta ayaa bilaaba isticmaalka app.raadsystems.tech.',
        },
      ],
    },
    contact: {
      eyebrow: 'Nala Soo Xiriir',
      title: 'Diyaar ma u tahay inaad casriyeyso Dugsigaaga?',
      subtitle:
        'Nala soo xiriir maanta si aan kuu tusno Demo toos ah ama aan uga wada hadalno baahida dugsigaaga.',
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
      schoolLabel: 'Magaca Dugsiga / Shirkadda',
      schoolPlaceholder: 'Tusaale: Al-Nuur Academy',
      phoneLabel: 'Lambarka Telefoonka / WhatsApp',
      phonePlaceholder: '+252 61 ...',
      interestLabel: 'Adeegga aad danaynayso',
      interests: [
        'Dhammaan RAAD Platform (GPS + Video + Apps + ERP)',
        'GPS Bus Tracking & Parent App',
        'Kaamirooyinka Basaska (JT1078 Live Video)',
        'School ERP & Maamulka Maaliyadda',
      ],
      messageLabel: 'Faahfaahin Kooban',
      messagePlaceholder: 'Tirada basaska ama ardayda dugsigaaga...',
      sendWhatsapp: 'Ku Dir WhatsApp',
      sendEmail: 'Ku Dir Email',
      submitOnline: 'Gudbi Codsi',
      sentSuccess: 'Waad ku mahadsan tahay! Codsigaaga waa la diyaariyay — fadlan ku dhammaystir WhatsApp ama Email haddii aadan toos u dirin.',
    },
    footer: {
      tagline:
        'Nidaamka casriga ah ee la socodka basaska dugsiyada, fiidiyowga tooska ah, iyo maamulka maaliyadda dugsiyada.',
      platformTitle: 'Nidaamka',
      companyTitle: 'Xiriirka',
      connectTitle: 'Degdeg u Gal',
      rights: 'Dhammaan xuquuqdu way dhowran tahay.',
      builtFor: 'Loo dhisay dugsiyada & gaadiidka Soomaaliya.',
    },
  },
  en: {
    nav: {
      platform: 'Platform',
      showcase: '3D Showcase',
      apps: 'Mobile Apps',
      erp: 'School ERP',
      contact: 'Contact',
      login: 'Client Login',
      demo: 'Request Demo',
    },
    hero: {
      badge: 'RAAD Platform • Mogadishu, Somalia',
      titleStart: 'Intelligent ',
      titleHighlight: 'School Bus Tracking',
      titleEnd: ' & Complete School ERP',
      subtitle:
        'One unified platform combining real-time GPS telematics (JT808), live onboard video (JT1078), Parent & Driver mobile apps, and School ERP & Finance.',
      ctaPrimary: 'Request a Live Demo',
      ctaSecondary: 'Open Dashboard',
      liveLabel: 'Live Stream • 3D Telematics',
      liveDesc: 'Monitor vehicle coordinates, speed telemetry, and onboard video feeds in real time.',
      telemetry: {
        gps: 'Live JT808 GPS',
        video: 'JT1078 Live Video',
        apps: 'Parent & Driver Apps',
        erp: 'School ERP & Finance',
      },
      metrics: [
        { value: 'JT808 / JT1078', label: 'Industrial Telematics & Video' },
        { value: '24/7', label: 'Real-Time Tracking & Alerts' },
        { value: '4-in-1', label: 'Web, Mobile, GPS & ERP Unified' },
      ],
    },
    pillars: {
      eyebrow: 'Core Capabilities',
      title: 'Everything Your School & Fleet Operations Need',
      subtitle:
        'Built for schools and student transportation operators who demand safety, operational visibility, and financial accuracy.',
      items: [
        {
          id: 'gps',
          tag: '01 • TELEMATICS',
          title: 'Real-Time GPS Bus Tracking (JT808)',
          desc: 'Track every school bus live on the map with speed telemetry, route adherence, geofence alerts, and trip playback.',
          bullets: [
            'Sub-second WebSocket map updates',
            'Speeding, idle, and route-deviation alerts',
            'Full trip history and stop verification',
          ],
        },
        {
          id: 'video',
          tag: '02 • LIVE VIDEO',
          title: 'Live Onboard Bus Cameras (JT1078)',
          desc: 'Stream live interior and road-facing camera feeds or review recorded footage directly from the admin control room.',
          bullets: [
            'Multi-channel MDVR camera feeds per bus',
            'On-demand live relay & historical playback',
            'Role-scoped security & organization isolation',
          ],
        },
        {
          id: 'apps',
          tag: '03 • MOBILE APPS',
          title: 'Parent & Driver Mobile Apps',
          desc: 'Keep parents informed with instant arrival and boarding alerts while empowering drivers with clear digital trip manifests.',
          bullets: [
            'Instant push alerts: "Bus arriving in 3 minutes"',
            'Student boarding & drop-off confirmation',
            'Ordered route stops & live driver manifest',
          ],
        },
        {
          id: 'erp',
          tag: '04 • SCHOOL ERP',
          title: 'School ERP & Finance Management',
          desc: 'Manage student enrollment, classes, fee plans, invoices, partial payments, and per-bus income & expenses in one system.',
          bullets: [
            'Automated student fee plans & invoicing',
            'Per-bus transport revenue & fuel/maintenance expenses',
            'Exact decimal accounting & balance tracking',
          ],
        },
      ],
    },
    showcase3d: {
      eyebrow: 'Interactive 3D Preview',
      title: 'Explore Every Layer of the RAAD Platform',
      subtitle:
        'Switch between modules below to inspect how RAAD unites fleet hardware, mobile apps, and school finance.',
      tabs: [
        {
          id: 'gps',
          label: 'GPS Tracking (JT808)',
          badge: 'LIVE MAP • MOGADISHU',
          headline: 'Real-time visibility across every active school bus',
          summary:
            'Monitor your entire fleet on one map. Spot delays early, confirm stop arrivals, and keep parents updated automatically.',
          stats: [
            { label: 'Active Fleet', value: '24 / 24 Online' },
            { label: 'Avg Speed', value: '38 km/h' },
            { label: 'Sync Latency', value: '< 1.2s Live' },
          ],
        },
        {
          id: 'video',
          label: 'Live Video (JT1078)',
          badge: '4CH MDVR • ENCRYPTED',
          headline: 'Onboard video surveillance built for student safety',
          summary:
            'Connect JT1078 MDVR terminals to stream live video into your control center and replay incidents whenever needed.',
          stats: [
            { label: 'Bus Channels', value: '4 HD Cameras' },
            { label: 'Protocol', value: 'JT/T 1078 Relay' },
            { label: 'Retention', value: 'Live + Playback' },
          ],
        },
        {
          id: 'apps',
          label: 'Parent & Driver Apps',
          badge: 'ANDROID & IOS',
          headline: 'Seamless coordination between school, driver, and parents',
          summary:
            'Parents see live bus ETA and boarding timestamps on their phone, while drivers check off stops in one tap.',
          stats: [
            { label: 'Parent Alerts', value: 'Instant Push' },
            { label: 'Student Status', value: 'Boarded / Dropped' },
            { label: 'Driver Flow', value: 'Digital Manifest' },
          ],
        },
        {
          id: 'erp',
          label: 'School ERP & Finance',
          badge: 'DECIMAL PRECISION',
          headline: 'Student records, invoicing, and transport P&L in one ledger',
          summary:
            'Replace spreadsheets with structured student records, fee plans, partial payments, and organization income/expense analytics.',
          stats: [
            { label: 'Monthly Collection', value: '94.6% Paid' },
            { label: 'Bus Analytics', value: 'Per-Bus P&L' },
            { label: 'Expense Tracking', value: 'Fuel & Maint.' },
          ],
        },
      ],
    },
    appsSection: {
      eyebrow: 'Mobile Ecosystem',
      title: 'Dedicated Experiences for Parents & Drivers',
      subtitle:
        'Designed for low-bandwidth mobile networks with bilingual Somali & English support and instant notifications.',
      parentCard: {
        badge: 'PARENT VIEW',
        title: 'Peace of Mind Every Morning',
        desc: 'Track your child’s bus live on the map, receive arrival alerts before pickup, and confirm safe arrival at school.',
        features: [
          'Live bus map & real-time arrival countdown',
          'Instant boarding & drop-off notifications',
          'View student fee invoices & payment history',
        ],
        mockStatus: 'Bus #04 • Maka Al-Mukarama Rd',
        mockEta: 'Arriving at your stop in 3 mins',
        mockNotice: 'Ahmed Omar boarded the bus • 06:42 AM',
      },
      driverCard: {
        badge: 'DRIVER VIEW',
        title: 'Focused, Tap-Simple Workflow',
        desc: 'Drivers follow a clear ordered stop list, mark student boarding in one tap, and trigger trip milestones effortlessly.',
        features: [
          'Ordered pickup & drop-off stop manifest',
          'One-tap student boarding verification',
          'Start / End Trip & emergency dispatch alerts',
        ],
        mockTrip: 'Morning Run • Route B-12',
        mockBoarded: '18 / 20 Students Boarded',
        mockNextStop: 'Next Stop: KM4 Junction (400m)',
      },
    },
    erpSection: {
      eyebrow: 'School ERP & Finance',
      title: 'School Administration & Finance Without Spreadsheets',
      subtitle:
        'RAAD connects transportation operations directly to student billing, fee plans, and financial reporting.',
      cards: [
        {
          tag: 'STUDENTS & CLASSES',
          title: 'Student & Guardian Directory',
          desc: 'Maintain complete student profiles, grade assignments, guardian contacts, and assigned bus routes.',
        },
        {
          tag: 'INVOICING & FEES',
          title: 'Fee Plans, Invoices & Receipts',
          desc: 'Generate recurring tuition or transport invoices, record full or partial payments, and track outstanding balances.',
        },
        {
          tag: 'INCOME & EXPENSE',
          title: 'Organization Income & Expenses',
          desc: 'Log fuel, vehicle maintenance, and operational expenses linked to specific buses for crystal-clear profitability.',
        },
      ],
      workflowTitle: 'Go Live in 3 Simple Steps',
      workflowSteps: [
        {
          step: '01',
          title: 'Hardware & GPS Setup',
          desc: 'We configure JT808 GPS trackers and JT1078 onboard cameras on your school buses.',
        },
        {
          step: '02',
          title: 'School Data Onboarding',
          desc: 'We import your students, guardians, routes, classes, and fee structures.',
        },
        {
          step: '03',
          title: 'Launch & Training',
          desc: 'Your admins, drivers, and parents go live on app.raadsystems.tech and mobile.',
        },
      ],
    },
    contact: {
      eyebrow: 'Get in Touch',
      title: 'Ready to Transform Your School Operations?',
      subtitle:
        'Contact our Mogadishu team today for a live product walkthrough, hardware consultation, or custom quote.',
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
      schoolLabel: 'School / Organization Name',
      schoolPlaceholder: 'e.g. Al-Noor Academy',
      phoneLabel: 'Phone / WhatsApp Number',
      phonePlaceholder: '+252 61 ...',
      interestLabel: 'Area of Interest',
      interests: [
        'Full RAAD Platform (GPS + Video + Apps + ERP)',
        'GPS Bus Tracking & Parent App',
        'Onboard Bus Cameras (JT1078 Live Video)',
        'School ERP & Finance Module',
      ],
      messageLabel: 'Project Details',
      messagePlaceholder: 'Number of buses, students, or questions...',
      sendWhatsapp: 'Send via WhatsApp',
      sendEmail: 'Send via Email',
      submitOnline: 'Submit Request',
      sentSuccess: 'Thank you! Your inquiry is ready — send directly via WhatsApp or Email below for an immediate response.',
    },
    footer: {
      tagline:
        'Next-generation school bus GPS tracking, live video monitoring, mobile apps, and School ERP & Finance.',
      platformTitle: 'Platform',
      companyTitle: 'Contact',
      connectTitle: 'Quick Access',
      rights: 'All rights reserved.',
      builtFor: 'Built for schools and fleet operators in Somalia & beyond.',
    },
  },
};

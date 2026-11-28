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
      id: 'counting' | 'adas' | 'dms' | 'gps';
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
      badge: 'RAAD Platform • Muqdisho, Soomaaliya',
      titleStart: 'Maamulka Casriga ah ee ',
      titleHighlight: 'Basaska & Kaamirooyinka AI',
      titleEnd: ' + Xisaabinta Dakhliga',
      subtitle:
        'Hal nidaam oo buuxa oo isku xira GPS-ka dhammaan basaska halka ay kala joogaan, kaamirooyinka casriga ah (tirinta dadka, ka hortagga shilalka ADAS, ilaalinta darawalka), App-yada Darawalka, Waalidka & Maamulka, iyo ogaanshaha dakhliga ka soo gala bas walba.',
      ctaPrimary: 'Dalbo Demo Bilaash ah',
      ctaSecondary: 'Gal Dashboard-ka',
      liveLabel: 'Kormeer Toos ah • Nidaamka RAAD',
      liveDesc: 'La soco meesha bas walba marayo, kaamirooyinka AI, iyo tirada rakaabka ilbiriqsi kasta.',
      telemetry: {
        gps: 'GPS-ka Dhammaan Basaska',
        video: 'Kaamirooyin AI & ADAS',
        apps: 'Driver • Parent • Admin',
        finance: 'Dakhliga Bas Walba',
      },
      metrics: [
        { value: 'AI Cameras', label: 'Tirinta Dadka, ADAS & Darawalka' },
        { value: 'Live GPS', label: 'Meesha Bas Walba Marayo 24/7' },
        { value: 'Per-Bus P&L', label: 'Dakhliga & Kharashka Bas Kasta' },
      ],
    },
    pillars: {
      eyebrow: 'Awoodaha Nidaamka RAAD',
      title: 'Teknoolajiyad Casri ah oo Ilaalisa Badqabka & Dakhliga Basaskaaga',
      subtitle:
        'Waxaa loo dhisay dugsiyada iyo shirkadaha basaska si maamulku u helo xog dhab ah oo ku saabsan badqabka, dhaqdhaqaaqa, iyo lacagta bas walba.',
      items: [
        {
          id: 'counting',
          tag: '01 • AI PASSENGER COUNT',
          title: 'Kaamirada Tirisa Dadka / Ardayda',
          desc: 'Kaamiro AI ah oo si toos ah u tirisa qof kasta oo baska soo fuula ama ka dega albaabka, iyadoo diiwaangelinaysa tirada saxda ah ee saaran.',
          bullets: [
            'Tirinta tooska ah ee rakaabka ama ardayda soo gala & kuwa baxa',
            'Isbarbardhigga tirada dadka raacay & lacagta soo xarootay',
            'Digniin haddii qof ku haro baska dhammaadka safarka',
          ],
        },
        {
          id: 'adas',
          tag: '02 • ADAS ROAD SAFETY',
          title: 'Kaamirada ADAS ee Wadada & Shilalka',
          desc: 'Kaamiro horay u jeedda oo akhrida waddada, ogaata halista shilalka ka hor intaysan dhicin, kana digta u dhowaanshaha baabuurta kale.',
          bullets: [
            'Digniin degdeg ah haddii baabuurka hore si kedis ah u istaago',
            'Ogaanshaha ka-bixidda haadka waddada (Lane Departure)',
            'Kaydinta dhacdooyinka waddada iyo caddeymaha shilalka',
          ],
        },
        {
          id: 'dms',
          tag: '03 • DRIVER MONITORING',
          title: 'Kaamirada Ilaalisa Darawalka',
          desc: 'Kaamiro AI ah oo la socota feejignaanta darawalka inta uu gaariga kaxaynayo si loo ilaaliyo nolosha ardayda iyo rakaabka.',
          bullets: [
            'Ogaanshaha hurdada, daalka, iyo indho-is-qabsiga darawalka',
            'Digniin marka darawalku taleefan ku hadlo ama jeesto',
            'Warbixinta hab-dhaqanka wadista darawal kasta',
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
      title: 'Arag Sida Kaamirooyinka AI & GPS-ka u Shaqeeyaan',
      subtitle:
        'Dooro qayb kasta oo hoose si aad u aragto muuqaalka 3D iyo xogta tooska ah ee kaamirooyinka casriga ah iyo khariidadda basaska.',
      tabs: [
        {
          id: 'counting',
          label: 'Tirinta Dadka (AI)',
          badge: 'AI PASSENGER COUNTER',
          headline: 'Ogoow tirada saxda ah ee saaran bas walba waqti kasta',
          summary:
            'Kaamirada saaran albaabka baska waxay si otomaatig ah u tirisaa ardayda iyo rakaabka soo fuula ama ka dega, taasoo ka hortagta khalad iyo lunsasho.',
          stats: [
            { label: 'Saaran Hadda', value: '34 Rakaab' },
            { label: 'Soo Fuulay / Degay', value: '+42 / -8' },
            { label: 'Saxnaanta AI', value: '99.2% Live' },
          ],
        },
        {
          id: 'adas',
          label: 'Kaamirada ADAS (Wadada)',
          badge: 'ADAS COLLISION GUARD',
          headline: 'Ka hortagga shilalka & ogaanshaha dhacdooyinka waddada',
          summary:
            'Kaamirada ADAS waxay cabbirtaa fogaanta baabuurta kale, xarriiqda waddada, iyo khataraha soo wajaha baska iyadoo siinaysa digniin degdeg ah.',
          stats: [
            { label: 'Fogaanta Hore', value: '18.4m Safe' },
            { label: 'Xaaladda Haadka', value: 'Centered' },
            { label: 'Dhacdooyinka', value: 'Auto-Clipped' },
          ],
        },
        {
          id: 'dms',
          label: 'Ilaalinta Darawalka',
          badge: 'DRIVER SAFETY AI',
          headline: 'Hubi in darawalku feejigan yahay safar kasta',
          summary:
            'Nidaamku wuxuu isla markiiba ogaadaa haddii darawalku hurdo dareemo, taleefan isticmaalo, ama uu ka jeesto waddada, wuxuuna u diraa digniin maamulka.',
          stats: [
            { label: 'Feejignaanta', value: '98% Focused' },
            { label: 'Taleefan / Jeedis', value: '0 Alerts' },
            { label: 'Xaaladda', value: 'Active Monitor' },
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
          desc: 'Darawalku wuxuu taleefankiisa ka arkaa safarka u qorshaysan, joogsiyada xiga, liiska ardayda/rakaabka la qaadayo, iyo xaaladda kaamirooyinka.',
          features: [
            'Bilow & Dhammee safarka hal gujin (Start / End Trip)',
            'Liiska joogsiyada iyo tirada ardayda joogsi kasta',
            'Xaqiijinta fuulitaanka & degitaanka rakaabka',
          ],
          pages: [
            {
              tabLabel: 'Safarka',
              headerTitle: 'Safarka Subaxda • Bus #04',
              statusBadge: 'SOCDA',
              cards: [
                { title: 'Joogsiga Xiga: KM4', subtitle: '400m • 2 daqiiqo', metric: '6 Arday' },
                { title: 'Wadarta Saaran', subtitle: 'Kaamirada AI + Liiska', metric: '22 / 24' },
                { title: 'Waddada Route B-12', subtitle: 'Hodan -> Dugsiga', metric: 'On Time' },
              ],
            },
            {
              tabLabel: 'Ardayda',
              headerTitle: 'Liiska Fuulitaanka • KM4',
              statusBadge: 'CHECK-IN',
              cards: [
                { title: 'Axmed Cumar', subtitle: 'Waalid: Cumar Cali', metric: 'Fuulay ✓' },
                { title: 'Xaliimo Xasan', subtitle: 'Waalid: Xasan Nuur', metric: 'Fuushay ✓' },
                { title: 'Cabdiqani Maxamed', subtitle: 'Joogsiga Taleex', metric: 'Sugaya' },
              ],
            },
            {
              tabLabel: 'Kaamiro',
              headerTitle: 'Xaaladda Qalabka Baska',
              statusBadge: 'ONLINE',
              cards: [
                { title: 'GPS Tracker', subtitle: 'Maka Al-Mukarama Rd', metric: '38 km/h' },
                { title: 'Kaamirada ADAS & Darawal', subtitle: 'Feejignaan Wanaagsan', metric: 'Active' },
                { title: 'Kaamirada Tirinta', subtitle: 'Albaabka Baska', metric: '22 Inside' },
              ],
            },
          ],
        },
        {
          id: 'parent',
          label: 'Waalidka (Parent)',
          badge: 'PARENT APP',
          title: 'Bogagga u Soo Baxaya Waalidka',
          desc: 'Waalidku wuxuu toos uga arkaa taleefanka meesha uu marayo baska ilmihiisu saaran yahay, ogeysiisyada imaanshaha, iyo taariikhda safarka.',
          features: [
            'Khariidad toos ah oo muujinaysa meesha basku marayo',
            'Ogeysiis degdeg ah marka ilmuhu baska raaco ama ka dego',
            'Taariikhda safarrada subax & galab oo kaydsan',
          ],
          pages: [
            {
              tabLabel: 'Khariidad',
              headerTitle: 'Baska #04 • Meesha uu Marayo',
              statusBadge: '3 MIN ETA',
              cards: [
                { title: 'Waddada Maka Al-Mukarama', subtitle: 'Ku soo dhowaada guriga', metric: '35 km/h' },
                { title: 'Axmed Cumar', subtitle: 'Wuu fuulay baska 06:42 AM', metric: 'Saaran' },
                { title: 'Darawalka: Maxamed', subtitle: 'Badqabka ADAS: Hagaagsan', metric: 'Verified' },
              ],
            },
            {
              tabLabel: 'Ogeysiis',
              headerTitle: 'Ogeysiisyada Tooska ah',
              statusBadge: 'LIVE ALERTS',
              cards: [
                { title: 'Basku wuu soo dhow yahay', subtitle: '2 daqiiqo ayuu ku soo gaarayaa', metric: '06:39 AM' },
                { title: 'Ilmahaagu baska wuu raacay', subtitle: 'Xaqiijin kaamiro & darawal', metric: '06:42 AM' },
                { title: 'Wuxuu gaaray dugsiga', subtitle: 'Si nabad ah ayuu u degay', metric: '07:10 AM' },
              ],
            },
            {
              tabLabel: 'Ilmaha',
              headerTitle: 'Xogta Ardayga & Baska',
              statusBadge: 'ACTIVE',
              cards: [
                { title: 'Axmed Cumar', subtitle: 'Fasalka 6aad • Route B-12', metric: 'Bus #04' },
                { title: 'Subax & Galab', subtitle: 'Qaadis & Soo celin joogto ah', metric: 'Mon–Sat' },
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
          desc: 'Maamulaha dugsiga ama shirkadda wuxuu gacanta ku hayaa dhammaan basaska, kaamirooyinka AI, digniinaha wadada, iyo dakhliga bas walba.',
          features: [
            'Tirada basaska socda & meesha mid walba joogo',
            'Dakhliga iyo kharashka bas kasta oo toos looga arko mobile-ka',
            'Digniinaha kaamirooyinka (ADAS, Darawal, & Tirada Dadka)',
          ],
          pages: [
            {
              tabLabel: 'Basaska',
              headerTitle: 'Xaaladda Dhammaan Basaska',
              statusBadge: '18 ONLINE',
              cards: [
                { title: 'Bus #01 • Hodan Route', subtitle: '34 Rakaab • GPS Active', metric: '38 km/h' },
                { title: 'Bus #04 • KM4 Route', subtitle: '22 Arday • Kaamirooyin OK', metric: '32 km/h' },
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
              tabLabel: 'AI Alerts',
              headerTitle: 'Digniinaha Kaamirooyinka AI',
              statusBadge: 'SAFE FLEET',
              cards: [
                { title: 'Tirinta Rakaabka', subtitle: 'Dhammaan basaska isku mid', metric: '99.2% Sync' },
                { title: 'Kaamirada ADAS', subtitle: 'Hal digniin oo bareeg kedis ah', metric: 'Bus #09' },
                { title: 'Ilaalinta Darawalka', subtitle: 'Dhammaan darawalladu way feejigan yihiin', metric: '100% OK' },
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
          title: 'Rakibidda GPS & Kaamirooyinka AI',
          desc: 'Waxaan basaskaaga ku rakibnaa GPS iyo kaamirooyinka tirinta dadka, ADAS, iyo ilaalinta darawalka.',
        },
        {
          step: '02',
          title: 'Dejinta Basaska & Kooxda',
          desc: 'Waxaan ku xirnaa bas kasta waddadiisa, darawalkiisa, iyo qoondada xisaabaadka maamulka.',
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
        'Nala soo xiriir maanta si aan kuu tusno Demo toos ah ama aan uga wada hadalno qalabka kaamirooyinka AI, GPS-ka, iyo nidaamka maamulka basaskaaga.',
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
        'Dhammaan RAAD Platform (Kaamirooyinka AI + GPS + Apps + Dakhliga)',
        'Kaamirooyinka AI (Tirinta Dadka, ADAS & Darawal)',
        'La Socodka GPS-ka Basaska & App-ka Waalidka/Darawalka',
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
        'Xisaabi Dakhliga Bas Walba 💰',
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
          question: 'Sidee u shaqeeyaan kaamirooyinka casriga ah ee AI?',
          answer:
            'Waxaan bixinaa 3 nooc oo kaamirooyin AI ah: (1) Kaamira tirisa dadka/ardayda soo fuula iyo kuwa dega, (2) Kaamira ADAS ah oo ka digta shilalka iyo khataraha waddada, iyo (3) Kaamira ilaalisa feejignaanta darawalka (hurdo ama taleefan).',
        },
        {
          id: 'finance',
          question: 'Sideen ku ogaan karaa dakhliga bas walba?',
          answer:
            'Nidaamka RAAD wuxuu bas kasta u sameeyaa xisaab u gaar ah: wuxuu diiwaangeliyaa dakhliga ka soo gala (ha ahaato arday dugsi ama rakaab kale), kharashka shidaalka & dayactirka, iyo faa’iidada saafiga ah — waxaadna ka arki kartaa app-ka Maamulka.',
        },
        {
          id: 'apps',
          question: 'Yaa isticmaali kara Mobile App-ka?',
          answer:
            'App-ku wuxuu leeyahay bogag u gaar ah 3 qof: Darawalka (liiska safarka & ardayda), Waalidka (meesha basku marayo & ogeysiis), iyo Maamulka / Org Admin (dhammaan basaska, kaamirooyinka & dakhliga).',
        },
        {
          id: 'start',
          question: 'Sideen u bilaabaa ama Demo u dalbadaa?',
          answer:
            'Aad bay u fududahay! Buuxi xogta kooban ee hoose si aad toos ugu soo dirto shirkadda RAAD (ama WhatsApp-keenna +252 61 764 7621), kooxdeenna Muqdisho ayaa isla maanta kugula soo xiriiraysa.',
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
        'Nidaamka casriga ah ee la socodka GPS-ka basaska, kaamirooyinka AI, mobile apps-ka, iyo xisaabinta dakhliga bas walba.',
      platformTitle: 'Nidaamka',
      companyTitle: 'Xiriirka',
      rights: 'Dhammaan xuquuqdu way dhowran tahay.',
      builtFor: 'Loo dhisay dugsiyada & shirkadaha basaska Soomaaliya.',
    },
  },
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
      badge: 'RAAD Platform • Mogadishu, Somalia',
      titleStart: 'Smart ',
      titleHighlight: 'Bus Fleet, AI Cameras',
      titleEnd: ' & Per-Bus Finance',
      subtitle:
        'One unified platform combining real-time GPS tracking across all buses, intelligent AI cameras (passenger counting, ADAS collision warning, driver monitoring), Driver/Parent/Admin mobile apps, and exact income tracking for every bus.',
      ctaPrimary: 'Request a Live Demo',
      ctaSecondary: 'Open Dashboard',
      liveLabel: 'Live Operations • RAAD Platform',
      liveDesc: 'Track every bus location, AI safety alerts, and passenger counts in real time.',
      telemetry: {
        gps: 'All-Bus Live GPS',
        video: 'AI Cameras & ADAS',
        apps: 'Driver • Parent • Admin',
        finance: 'Per-Bus Income',
      },
      metrics: [
        { value: 'AI Cameras', label: 'People Count, ADAS & Driver Safety' },
        { value: 'Live GPS', label: 'Every Bus Location 24/7' },
        { value: 'Per-Bus P&L', label: 'Revenue & Cost per Vehicle' },
      ],
    },
    pillars: {
      eyebrow: 'Core Capabilities',
      title: 'Smart AI Vision & GPS Built for Every School & Bus Fleet',
      subtitle:
        'Give management complete visibility into passenger counts, road safety, driver alertness, and exact per-bus profitability.',
      items: [
        {
          id: 'counting',
          tag: '01 • AI PASSENGER COUNT',
          title: 'AI People & Student Counting Camera',
          desc: 'Smart door-mounted AI camera automatically counts every student or passenger boarding and exiting the bus in real time.',
          bullets: [
            'Accurate live count of passengers entering & exiting',
            'Cross-check onboard headcount against bus revenue',
            'Zero-left-behind end-of-trip safety verification',
          ],
        },
        {
          id: 'adas',
          tag: '02 • ADAS ROAD SAFETY',
          title: 'ADAS Road & Collision Detection Camera',
          desc: 'Forward-facing AI vision monitors traffic ahead, warns of imminent collisions, and records road incidents automatically.',
          bullets: [
            'Forward collision & sudden-braking alerts',
            'Lane departure and unsafe distance monitoring',
            'Automatic incident video evidence for road events',
          ],
        },
        {
          id: 'dms',
          tag: '03 • DRIVER MONITORING',
          title: 'AI Driver Monitoring Camera',
          desc: 'In-cabin AI camera monitors driver attentiveness throughout every trip to keep students and passengers safe.',
          bullets: [
            'Drowsiness, fatigue, and eye-closure detection',
            'Phone usage and distraction alerts in real time',
            'Per-driver safety score and behavior history',
          ],
        },
        {
          id: 'gps',
          tag: '04 • LIVE FLEET GPS',
          title: 'Live GPS Tracking for Every Bus',
          desc: 'See where every single bus in your fleet is right now on one live map with speed, route progress, and stop ETAs.',
          bullets: [
            'All active buses displayed together on one live map',
            'Speeding, route deviation, and geofence alerts',
            'Complete daily trip logs and distance reports',
          ],
        },
      ],
    },
    camerasSection: {
      eyebrow: 'Platform Preview',
      title: 'See How Smart AI Cameras & Live GPS Work Together',
      subtitle:
        'Select each module below to inspect the animated 3D camera sensors and live multi-bus GPS map.',
      tabs: [
        {
          id: 'counting',
          label: 'People Counting (AI)',
          badge: 'AI PASSENGER COUNTER',
          headline: 'Know exactly how many people are on every bus at all times',
          summary:
            'Our AI doorway camera counts passengers entering and exiting automatically so administrators always have verified headcounts.',
          stats: [
            { label: 'Onboard Now', value: '34 Passengers' },
            { label: 'Boarded / Exited', value: '+42 / -8' },
            { label: 'AI Accuracy', value: '99.2% Live' },
          ],
        },
        {
          id: 'adas',
          label: 'ADAS Road Camera',
          badge: 'ADAS COLLISION GUARD',
          headline: 'Prevent accidents and detect road incidents early',
          summary:
            'Forward ADAS vision measures distance to vehicles ahead, tracks road lanes, and triggers instant alerts before accidents happen.',
          stats: [
            { label: 'Headway Distance', value: '18.4m Safe' },
            { label: 'Lane Status', value: 'Centered' },
            { label: 'Road Events', value: 'Auto-Clipped' },
          ],
        },
        {
          id: 'dms',
          label: 'Driver Monitoring',
          badge: 'DRIVER SAFETY AI',
          headline: 'Protect passengers by keeping drivers alert on every trip',
          summary:
            'Detects driver fatigue, drowsiness, phone use, or distraction and alerts both the cab and fleet management immediately.',
          stats: [
            { label: 'Alertness Score', value: '98% Focused' },
            { label: 'Distractions', value: '0 Alerts' },
            { label: 'Status', value: 'Active Monitor' },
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
          desc: 'Drivers view their active trip route, upcoming stops, student/passenger check-in list, and live AI camera & GPS status.',
          features: [
            'One-tap Start & End Trip controls',
            'Ordered stop list with expected passenger count',
            'Quick boarding & drop-off confirmation',
          ],
          pages: [
            {
              tabLabel: 'Trip',
              headerTitle: 'Morning Trip • Bus #04',
              statusBadge: 'ACTIVE',
              cards: [
                { title: 'Next Stop: KM4', subtitle: '400m • 2 mins away', metric: '6 Students' },
                { title: 'Total Onboard', subtitle: 'AI Counter + Manifest', metric: '22 / 24' },
                { title: 'Route B-12', subtitle: 'Hodan -> Campus', metric: 'On Time' },
              ],
            },
            {
              tabLabel: 'Manifest',
              headerTitle: 'Boarding List • KM4',
              statusBadge: 'CHECK-IN',
              cards: [
                { title: 'Ahmed Omar', subtitle: 'Parent: Omar Ali', metric: 'Boarded ✓' },
                { title: 'Halima Hassan', subtitle: 'Parent: Hassan Nur', metric: 'Boarded ✓' },
                { title: 'Abdiqani Mohamed', subtitle: 'Taleex Stop', metric: 'Waiting' },
              ],
            },
            {
              tabLabel: 'Safety',
              headerTitle: 'Onboard Bus Sensors',
              statusBadge: 'ONLINE',
              cards: [
                { title: 'Live GPS', subtitle: 'Maka Al-Mukarama Rd', metric: '38 km/h' },
                { title: 'ADAS & Driver AI', subtitle: 'All systems normal', metric: 'Active' },
                { title: 'People Counter', subtitle: 'Doorway AI Sensor', metric: '22 Inside' },
              ],
            },
          ],
        },
        {
          id: 'parent',
          label: 'Parent',
          badge: 'PARENT APP',
          title: 'Screens Built for Parents',
          desc: 'Parents watch their child’s bus live on the map, receive instant boarding & arrival notifications, and review trip history.',
          features: [
            'Live bus map with arrival countdown',
            'Instant boarding & drop-off push alerts',
            'Daily morning & afternoon trip history',
          ],
          pages: [
            {
              tabLabel: 'Live Map',
              headerTitle: 'Bus #04 • Live Location',
              statusBadge: '3 MIN ETA',
              cards: [
                { title: 'Maka Al-Mukarama Rd', subtitle: 'Approaching pickup stop', metric: '35 km/h' },
                { title: 'Ahmed Omar', subtitle: 'Boarded at 06:42 AM', metric: 'Onboard' },
                { title: 'Driver: Mohamed', subtitle: 'ADAS Safety: Normal', metric: 'Verified' },
              ],
            },
            {
              tabLabel: 'Alerts',
              headerTitle: 'Real-Time Notifications',
              statusBadge: 'LIVE ALERTS',
              cards: [
                { title: 'Bus Approaching Stop', subtitle: 'Arriving in 2 minutes', metric: '06:39 AM' },
                { title: 'Child Boarded Safely', subtitle: 'Verified by driver & camera', metric: '06:42 AM' },
                { title: 'Arrived at School', subtitle: 'Dropped off safely', metric: '07:10 AM' },
              ],
            },
            {
              tabLabel: 'Student',
              headerTitle: 'Student & Bus Profile',
              statusBadge: 'ACTIVE',
              cards: [
                { title: 'Ahmed Omar', subtitle: 'Grade 6 • Route B-12', metric: 'Bus #04' },
                { title: 'Pickup Schedule', subtitle: 'Morning & Afternoon runs', metric: 'Mon–Sat' },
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
          desc: 'School directors and fleet owners monitor every bus, view AI camera safety alerts, and inspect per-bus revenue & profit on the go.',
          features: [
            'Live overview of all active buses & routes',
            'Per-bus income, expenses & net profit on mobile',
            'Instant AI camera alerts (ADAS, Driver & Headcount)',
          ],
          pages: [
            {
              tabLabel: 'Fleet',
              headerTitle: 'All Active Buses',
              statusBadge: '18 ONLINE',
              cards: [
                { title: 'Bus #01 • Hodan Route', subtitle: '34 Passengers • GPS Live', metric: '38 km/h' },
                { title: 'Bus #04 • KM4 Route', subtitle: '22 Students • Cameras OK', metric: '32 km/h' },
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
              headerTitle: 'AI Camera Safety Feed',
              statusBadge: 'SAFE FLEET',
              cards: [
                { title: 'Passenger Counting', subtitle: 'All buses synchronized', metric: '99.2% Sync' },
                { title: 'ADAS Road Camera', subtitle: '1 sudden-brake alert logged', metric: 'Bus #09' },
                { title: 'Driver Monitoring', subtitle: 'All drivers alert & focused', metric: '100% OK' },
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
          title: 'Install GPS & Smart AI Cameras',
          desc: 'We equip your buses with GPS trackers plus People Counting, ADAS, and Driver Monitoring cameras.',
        },
        {
          step: '02',
          title: 'Configure Fleet & Bus Accounts',
          desc: 'We set up your buses, routes, drivers, and per-bus income/expense tracking.',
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
        'Contact our Mogadishu team today for a live demo of our AI cameras, all-bus GPS tracking, mobile apps, and per-bus financial tracking.',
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
        'Full RAAD Platform (AI Cameras + GPS + Apps + Bus Finance)',
        'Smart AI Cameras (People Count, ADAS & Driver Safety)',
        'All-Bus GPS Tracking & Mobile Apps',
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
        'Track Per-Bus Income 💰',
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
          question: 'How do your smart AI cameras work?',
          answer:
            'RAAD provides 3 smart AI cameras: (1) People Counting camera for students/passengers entering and exiting, (2) ADAS road camera for collision warnings and road events, and (3) Driver Monitoring camera for drowsiness & distraction alerts.',
        },
        {
          id: 'finance',
          question: 'How do I track revenue for each bus?',
          answer:
            'Every bus has its own financial ledger: track all incoming revenue (whether from school students or other transport income), fuel & maintenance costs, and net profit directly from the Org Admin app.',
        },
        {
          id: 'apps',
          question: 'Who gets access to the mobile app?',
          answer:
            'The RAAD app adapts to 3 roles: Driver (trips, stops & passenger list), Parent (live bus map & boarding alerts), and Org Admin (all buses, AI camera alerts & per-bus revenue).',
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
        'Modern fleet platform for live all-bus GPS tracking, smart AI cameras, mobile apps, and per-bus revenue management.',
      platformTitle: 'Platform',
      companyTitle: 'Contact',
      rights: 'All rights reserved.',
      builtFor: 'Built for schools and bus fleets in Somalia & beyond.',
    },
  },
};

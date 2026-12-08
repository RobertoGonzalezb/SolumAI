import { AI_PAGE_HREF } from '../config'

export type Lang = 'es' | 'en'

export interface Cta {
  label: string
  href: string
  kind: 'primary' | 'secondary'
}

export interface ActCopy {
  eyebrow: string
  headline: string
  body?: string
  bullets?: string[]
  steps?: string[]
  ctas?: Cta[]
}

export interface CaseStudyCopy {
  eyebrow: string
  meta: string
  headline: string
  labels: [string, string, string]
  problem: string
  approach: string
  result: string
}

export interface Translation {
  meta: { title: string; description: string }
  nav: {
    cta: string
    ctaShort: string
    links: { label: string; href: string }[]
    skip: string
    langSwitch: string
  }
  actRail: string[]
  acts: ActCopy[]
  stats: {
    title: string
    intro: string
    sourceLabel: string
    items: { value: string; text: string; source: string; url: string }[]
  }
  nodes: {
    hint: string
    close: string
    sample: string
    agents: { name: string; tech: string; summary: string; steps: string[] }
    rag: {
      name: string
      tech: string
      summary: string
      askLabel: string
      docsLabel: string
      answerLabel: string
      questions: { q: string; docs: { title: string; snippet: string }[]; answer: string }[]
    }
    vectors: {
      name: string
      tech: string
      summary: string
      note: string
      dragHint: string
      nearestLabel: string
      scoreLabel: string
      queryLabel: string
      phrases: Record<string, string>
    }
    privateAi: {
      name: string
      tech: string
      summary: string
      bullets: string[]
      fineTuning: string
      officeLabel: string
      cloudLabel: string
      modelLabel: string
      docsLabel: string
    }
  }
  calculator: {
    title: string
    intro: string
    jobValue: string
    margin: string
    extraJobs: string
    leads: string
    profit: string
    cost: string
    costDetail: string
    net: string
    breakEven: string
    breakEvenUnit: string
    context: string
    note: string
  }
  fieldAi: {
    title: string
    intro: string
    priceOnRequest: string
    items: { name: string; what: string; steps?: string[]; price?: string }[]
    note: string
    ctaCall: string
    ctaMore: string
  }
  offer: {
    title: string
    intro: string
    items: { name: string; price: string; what: string; includes?: string[] }[]
    founding: string
    cta: string
  }
  caseStudy: CaseStudyCopy
  caseStudyNamed: CaseStudyCopy & { linkLabel: string }
  caseStudyFraming: string
  caseStudyCta: { text: string; button: string }
  method: {
    title: string
    intro: string
    items: { name: string; text: string }[]
  }
  about: {
    title: string
    statement: string
    body: string
    facts: { label: string; value: string }[]
  }
  faq: {
    title: string
    items: { q: string; a: string }[]
  }
  contact: {
    heading: string
    sub: string
    calTitle: string
    calFallback: string
    calFallbackLink: string
    directPrefix: string
  }
  footer: {
    tagline: string
    location: string
    email: string
    booking: string
  }
}

// Fuentes de las cifras de la sección de números (revisadas el 7 dic 2026).
const SRC_SERVICETITAN = 'https://www.servicetitan.com/blog/speed-to-lead-ai-virtual-agent'
const SRC_ROOFERS = 'https://www.rooferscoffeeshop.com/post/fast-response-wins-more-roofing-jobs'

export const translations: Record<Lang, Translation> = {
  en: {
    meta: {
      title: 'Solum AI — AI for Utah general contractors, builders and trades',
      description:
        'Lead follow-up, websites, job-site video and Field AI agents for Utah general contractors, builders and trades. Every inquiry answered in 60 seconds, in English or Spanish.',
    },
    nav: {
      cta: 'Get a free lead audit',
      ctaShort: 'Free audit',
      links: [
        { label: 'What you get', href: '#oferta' },
        { label: 'Case study', href: '#caso-de-estudio' },
        { label: 'How we work', href: '#metodo' },
        { label: 'About', href: '#nosotros' },
        { label: 'AI systems', href: AI_PAGE_HREF },
      ],
      skip: 'Skip to content',
      langSwitch: 'Ver en español',
    },
    actRail: ['The problem', 'One system', 'AI agents', 'Website & video', 'Free audit'],
    acts: [
      {
        eyebrow: 'For Utah general contractors, builders and trades',
        headline: "Every lead answered in 60 seconds, even when you're on the job site.",
        body: 'Solum sets up and runs your website, lead follow-up and job-site video, in English and Spanish, connected to the tools you already use.',
        ctas: [
          { label: 'Get a free lead audit', href: '#contacto', kind: 'primary' },
          { label: 'See what you get', href: '#oferta', kind: 'secondary' },
        ],
      },
      {
        eyebrow: '02 · One system',
        headline: 'Your website, phone, texts and CRM working as one system, with one owner: us.',
        body: 'Setup, monitoring and a monthly report under one agreement. No juggling five apps or three vendors.',
      },
      {
        eyebrow: '03 · AI agents',
        headline: "The work keeps moving while you're on site.",
        bullets: [
          'Every web inquiry answered within 60 seconds',
          'Trades confirmed 3 days before they’re due, with your approval',
          'Follow-ups that keep going until the homeowner replies',
        ],
      },
      {
        eyebrow: '04 · Website and video',
        headline: 'A website that books estimates, and video that shows your work.',
        bullets: [
          'Your real projects in a gallery that loads fast on a phone',
          'An estimate form people actually finish',
          '8 job-site reels a month, in English and Spanish',
        ],
      },
      {
        eyebrow: '05 · Free lead audit',
        headline: 'Find out how fast your business really answers.',
        steps: [
          'Book 30 minutes, free.',
          'We check your website, Google profile and how leads reach you.',
          'With your OK, we send a test inquiry and time your reply together.',
          'You keep the results and a list of what to fix first, whether or not you hire us.',
        ],
        ctas: [{ label: 'Get a free lead audit', href: '#contacto', kind: 'primary' }],
      },
    ],
    stats: {
      title: 'Why speed wins jobs',
      intro: 'Homeowners contact several builders at once. The first one to answer usually gets the job.',
      sourceLabel: 'Source',
      items: [
        {
          value: '50%',
          text: 'of contractors answer a new lead within the first hour.',
          source: 'ServiceTitan 2026 Residential Survey',
          url: SRC_SERVICETITAN,
        },
        {
          value: '42 h',
          text: 'is how long the average roofing contractor takes to respond.',
          source: 'JobNimbus 2026 benchmarks, via RoofersCoffeeShop',
          url: SRC_ROOFERS,
        },
        {
          value: '78%',
          text: 'of customers hire the first company that responds.',
          source: 'RoofersCoffeeShop',
          url: SRC_ROOFERS,
        },
      ],
    },
    nodes: {
      hint: 'Click or tap a symbol to see how it works',
      close: 'Close',
      sample: 'Sample data, not a real project',
      agents: {
        name: 'AI agent',
        tech: 'AI agents · Trade Confirmation Agent',
        summary:
          'An agent that reads your schedule and confirms every trade before they’re due, with the superintendent’s approval.',
        steps: [
          '3 days before framing on Lot 12, it texts the super: “Confirm framing for Thursday? Reply YES.”',
          'The super replies YES, and the agent confirms with the framing sub and the lumber supplier',
          'No reply? A reminder the day before. Still nothing? The agent calls the super',
          'Every answer is logged on the schedule. Nothing goes out without approval',
        ],
      },
      rag: {
        name: 'Answers from your documents',
        tech: 'RAG · retrieval-augmented generation',
        summary:
          'Before it answers, the AI looks up the right passages in your own documents, so it quotes your schedule and your warranty instead of guessing.',
        askLabel: 'Pick a question',
        docsLabel: 'Passages it found',
        answerLabel: 'Answer',
        questions: [
          {
            q: 'When will the drywall be done?',
            docs: [
              { title: 'Daily log · Mar 12', snippet: 'Tape and texture complete on the main level. Basement drywall hangs next week.' },
              { title: 'Project schedule', snippet: 'Basement drywall: Mar 18–22. Paint starts Mar 25.' },
            ],
            answer:
              'Main-level drywall is done. The basement is scheduled for March 18–22, and paint starts March 25. [1][2]',
          },
          {
            q: 'Do you finish basements?',
            docs: [
              { title: 'Services', snippet: 'We finish basements: framing, egress windows, drywall, flooring and bathrooms.' },
              { title: 'FAQ', snippet: 'Most basement finishes take 6–8 weeks after permits.' },
            ],
            answer:
              'Yes: framing, egress windows, drywall, flooring and bathrooms. Most basements take 6–8 weeks after permits. [1][2]',
          },
          {
            q: 'What does the warranty cover?',
            docs: [
              { title: 'Warranty', snippet: '1-year workmanship warranty on all labor. Manufacturer warranties pass to the owner.' },
              { title: 'Warranty claims', snippet: 'Submit claims through the portal or by phone. We reply within 2 business days.' },
            ],
            answer:
              'Workmanship is covered for one year, and manufacturer warranties transfer to you. Claims go through the portal or by phone, with a reply within 2 business days. [1][2]',
          },
        ],
      },
      vectors: {
        name: 'How the AI finds the right answer',
        tech: 'Vector embeddings · X, Y, Z',
        summary:
          'Every phrase becomes a list of numbers, a vector. Phrases that mean similar things land close together, so the AI picks the passages nearest to the question.',
        note: 'Simplified to 3 dimensions so you can see it. Real models use hundreds to thousands.',
        dragHint: 'Drag to turn the chart',
        nearestLabel: 'Closest passages',
        scoreLabel: 'match',
        queryLabel: 'Question',
        phrases: {
          drywall: 'Drywall schedule',
          texture: 'Daily log: tape and texture',
          timeline: 'Project timeline',
          basement: 'Basement finishing',
          remodel: 'Remodel services',
          egress: 'Egress windows',
          warranty: '1-year workmanship warranty',
          claims: 'Warranty claims',
          roof: 'Roof leak repair',
        },
      },
      privateAi: {
        name: 'Private AI',
        tech: 'Local LLM · fine-tuning',
        summary:
          'An AI model installed on a computer in your office. It answers from your plans, contracts and daily logs, and none of them leave the building.',
        bullets: [
          'Runs on your own hardware, not a cloud service',
          'Your documents stay in your office',
          'Keeps working if the internet goes down',
          'No per-user AI subscription',
        ],
        fineTuning:
          "Fine-tuning: when your own examples can teach the model something documents can't, we train it on them. Most businesses don't need it, and we'll tell you if you don't.",
        officeLabel: 'Your office',
        cloudLabel: 'Cloud AI',
        modelLabel: 'AI model',
        docsLabel: 'Plans, contracts, logs',
      },
    },
    calculator: {
      title: 'Does it pay for itself?',
      intro: 'Move the numbers to match your business: profit from the extra jobs, minus what the Lead System costs.',
      jobValue: 'Average job value',
      margin: 'Your profit margin',
      extraJobs: 'Extra jobs won per year from faster replies',
      leads: 'New leads per month',
      profit: 'Extra profit per year',
      cost: 'Lead System, first year',
      costDetail: '{setup} setup + 12 × {monthly}',
      net: 'What you keep',
      breakEven: 'Break-even',
      breakEvenUnit: '{n} jobs a year',
      context: 'That is {jobs} of your {leads} leads a year.',
      note: 'A calculator, not a promise: results depend on your market and your follow-up.',
    },
    fieldAi: {
      title: 'Field AI for general contractors',
      intro: 'Agents that coordinate the people around your schedule: subs, suppliers, inspectors and your own team. Built around how your superintendents already work.',
      priceOnRequest: 'Priced after a technical call',
      items: [
        {
          name: 'Trade Confirmation Agent',
          what: 'Reads your schedule and confirms every trade before it’s due, with the superintendent’s approval.',
          steps: [
            '3 days out: asks the super to approve the confirmation',
            'Approved: confirms with the sub and the supplier',
            'No answer: a reminder the day before, then a phone call',
          ],
        },
        {
          name: 'Inspection & Supplier Coordinator',
          what: 'Drafts city inspection requests and delivery confirmations from the schedule. The super approves each one with one tap before anything is sent.',
        },
        {
          name: 'Jobsite Note-taker',
          what: 'Agendas for pre-con, owner and trade meetings, then a transcript with decisions and who committed to what, by when. Trades get a copy as a record. Recording is always announced.',
        },
        {
          name: 'Private Construction AI',
          what: 'A local AI model on your own hardware that answers from every plan, contract, spec and daily log, and runs your agents. Your data never leaves the building.',
          price: 'From $100,000',
        },
      ],
      note: 'Every Field AI project starts with a technical call and one agent on one project, measured before it grows.',
      ctaCall: 'Book a technical call',
      ctaMore: 'See all AI systems',
    },
    offer: {
      title: 'What you get',
      intro: 'Start with a free audit. Keep only what pays for itself.',
      items: [
        {
          name: 'Lead audit',
          price: 'Free',
          what: 'A 30-minute review of your website, Google profile and how leads reach you. With your OK, we send a test inquiry and time your reply together.',
        },
        {
          name: 'Lead System',
          price: '$750 setup + $297/mo',
          what: 'Every lead gets an answer, day or night.',
          includes: [
            'Every web inquiry answered within 60 seconds, in English or Spanish',
            'A text back on every missed call',
            'Follow-ups until the homeowner replies',
            'Leads sent to Buildertrend, JobTread or your spreadsheet',
            'A monthly report: response time, leads and booked estimates',
          ],
        },
        {
          name: 'Website that books estimates',
          price: '$2,500 + $99/mo',
          what: 'A site that turns visitors into estimate requests.',
          includes: [
            'Your real projects in a fast gallery',
            'An estimate form built to finish on a phone',
            'Connected to your Lead System',
            'Hosting and updates included',
          ],
        },
        {
          name: 'Job-site video',
          price: '$450/mo',
          what: 'Proof of your work, every week, without filming yourself.',
          includes: [
            '8 reels a month from your own photos and clips',
            'English and Spanish versions',
            'Ready for Instagram, Facebook and TikTok',
          ],
        },
      ],
      founding:
        'Founding offer: the first 3 builders pay 40% less on setup, in exchange for letting us publish their results.',
      cta: 'Get a free lead audit',
    },
    caseStudy: {
      eyebrow: 'Case study',
      meta: 'Independent health insurance advisory · Santiago, Chile',
      headline:
        'How a health insurance advisor went from no website to a system that captures and organizes every quote request on its own.',
      labels: ['The problem', 'The approach', 'The result'],
      problem:
        'An independent advisor with over 20 years in health insurance depended entirely on referrals and direct contact. With no website of her own, there was no way to capture a quote request outside of a call or a message.',
      approach:
        'We built her site from scratch, with a quote flow designed for a visitor to leave their details in under a minute. We connected it to the tools she already used to manage clients, so every request lands organized in the right place, not lost between WhatsApp, email, and scattered notes.',
      result:
        "Today every quote request is captured and organized on its own, with nothing to chase by hand. And the change isn't just operational: a well-built site makes an independent practice look established and serious to a client who's comparing options.",
    },
    caseStudyNamed: {
      eyebrow: 'Case study',
      meta: 'Vida Salud · Independent health insurance advisory · Santiago, Chile',
      headline:
        'How Vida Salud went from no website to a system that captures and organizes every quote request on its own.',
      labels: ['The problem', 'The approach', 'The result'],
      problem:
        "Vida Salud is Viviana Joustra's advisory practice, with over 20 years of experience in health insurance. She depended entirely on referrals and direct contact: with no website of her own, there was no way to capture a quote request outside of a call or a message.",
      approach:
        'We built vidasaludisapre.cl from scratch, with a quote flow designed for a visitor to leave their details in under a minute. We connected it to the tools she already used to manage clients, so every request lands organized in the right place, not lost between WhatsApp, email, and scattered notes.',
      result:
        "Today every quote request is captured and organized on its own, with nothing for Viviana to chase by hand. And the change isn't just operational: a well-built site makes an independent advisor look established and serious to a client who's comparing options.",
      linkLabel: 'View the site:',
    },
    caseStudyFraming:
      'Not a builder, but the same problem: inquiries scattered across WhatsApp, email and notes.',
    caseStudyCta: {
      text: 'Are leads slipping through the cracks like this?',
      button: 'Get a free lead audit',
    },
    method: {
      title: 'How we work',
      intro: "Four rules we don't break.",
      items: [
        {
          name: 'Fits the tools you already use',
          text: 'We connect to Buildertrend, JobTread, Google Sheets and your phone. Your crew learns nothing new.',
        },
        {
          name: 'Measured from day one',
          text: 'Before we start, we time how fast you answer a lead today. Every month you see that number again.',
        },
        {
          name: 'One owner, not a ticket',
          text: 'You deal directly with the person who builds and runs your system.',
        },
        {
          name: 'Built for the job site',
          text: 'Everything works from a phone, in English and Spanish, for owners who are on site all day.',
        },
      ],
    },
    about: {
      title: "Who's behind it",
      statement: 'Solum is run by Roberto González, who comes from construction, not marketing.',
      body: 'He ran a shop and its crew for five years, worked as an assistant superintendent intern on Utah County homes, and studied construction management at BYU. He builds Solum’s systems himself, so the person you talk to is the person who sets up yours.',
      facts: [
        { label: 'Field', value: 'Assistant Superintendent intern, Bach Homes (2025)' },
        { label: 'Shop', value: '5 years running a shop and its crew, Don Porter Construction' },
        { label: 'Education', value: 'Construction Management, Brigham Young University (BYU)' },
        { label: 'Teaching', value: 'Teaching assistant, Construction Scheduling, BYU' },
        { label: 'Certification', value: 'Procore' },
        { label: 'Languages', value: 'English and Spanish' },
        { label: 'Based in', value: 'Provo, Utah' },
      ],
    },
    faq: {
      title: 'Questions contractors ask',
      items: [
        {
          q: 'Do I have to switch from Buildertrend or JobTread?',
          a: 'No. We connect to the tools you already use, including Buildertrend, JobTread, Google Sheets and your phone.',
        },
        {
          q: 'What does the free lead audit include?',
          a: 'A 30-minute call. We review your website, your Google profile and how leads reach you. With your OK, we send a test inquiry and time your reply together. You keep the results either way.',
        },
        {
          q: 'Who pays for the texting and phone tools?',
          a: 'You do, directly, usually under $50 a month. That way the accounts and your phone number always stay yours.',
        },
        {
          q: 'What if a homeowner writes in Spanish?',
          a: 'The system answers in Spanish, and so do we.',
        },
        {
          q: 'Who will I be talking to?',
          a: 'Roberto, the person who builds and runs your system. No salespeople, no hand-offs.',
        },
        {
          q: 'Do you build AI outside construction?',
          a: 'Yes. Construction comes first, but we build agents, meeting records, document AI and private models for any kind of business. See the AI systems page.',
        },
        {
          q: 'Do you work outside Utah County?',
          a: "We focus on Utah County so we can meet in person. If you're elsewhere in Utah, we can set everything up remotely.",
        },
      ],
    },
    contact: {
      heading: 'Book your free lead audit',
      sub: "30 minutes. You'll see how fast your business really answers a new lead, and what to fix first.",
      calTitle: 'Solum AI booking calendar',
      calFallback: 'Calendar not loading?',
      calFallbackLink: 'Open it on Cal.com',
      directPrefix: 'Prefer to write?',
    },
    footer: {
      tagline: 'Websites, lead follow-up and job-site video for Utah builders.',
      location: 'Provo, Utah',
      email: 'Email',
      booking: 'Free lead audit',
    },
  },
  es: {
    meta: {
      title: 'Solum AI — IA para contratistas, constructores y oficios de Utah',
      description:
        'Seguimiento de clientes, sitios web, video de obra y agentes de IA de obra para contratistas generales, constructores y oficios de Utah. Cada consulta respondida en 60 segundos, en inglés o español.',
    },
    nav: {
      cta: 'Pedir auditoría gratuita',
      ctaShort: 'Auditoría',
      links: [
        { label: 'Qué incluye', href: '#oferta' },
        { label: 'Caso', href: '#caso-de-estudio' },
        { label: 'Cómo trabajamos', href: '#metodo' },
        { label: 'Nosotros', href: '#nosotros' },
        { label: 'Sistemas de IA', href: AI_PAGE_HREF },
      ],
      skip: 'Saltar al contenido',
      langSwitch: 'View in English',
    },
    actRail: ['El problema', 'Un sistema', 'Agentes de IA', 'Sitio y video', 'Auditoría'],
    acts: [
      {
        eyebrow: 'Para contratistas generales, constructores y oficios de Utah',
        headline: 'Cada consulta respondida en 60 segundos, aunque estés en la obra.',
        body: 'Solum instala y opera tu sitio web, el seguimiento de clientes y el video de obra, en inglés y español, conectado a las herramientas que ya usas.',
        ctas: [
          { label: 'Pedir auditoría gratuita', href: '#contacto', kind: 'primary' },
          { label: 'Ver qué incluye', href: '#oferta', kind: 'secondary' },
        ],
      },
      {
        eyebrow: '02 · Un solo sistema',
        headline: 'Tu sitio, teléfono, mensajes y CRM funcionando como un solo sistema, con un dueño: nosotros.',
        body: 'Instalación, monitoreo y un reporte mensual en un mismo acuerdo. Sin hacer malabares con cinco apps ni tres proveedores.',
      },
      {
        eyebrow: '03 · Agentes de IA',
        headline: 'El trabajo sigue avanzando mientras tú estás en la obra.',
        bullets: [
          'Cada consulta web respondida en menos de 60 segundos',
          'Oficios confirmados 3 días antes de su fecha, con tu aprobación',
          'Seguimientos automáticos hasta que el cliente responda',
        ],
      },
      {
        eyebrow: '04 · Sitio y video',
        headline: 'Un sitio que agenda presupuestos y video que muestra tu trabajo.',
        bullets: [
          'Tus proyectos reales en una galería rápida en el celular',
          'Un formulario de presupuesto que la gente sí termina',
          '8 videos de obra al mes, en inglés y español',
        ],
      },
      {
        eyebrow: '05 · Auditoría gratuita',
        headline: 'Descubre qué tan rápido responde de verdad tu negocio.',
        steps: [
          'Agendas 30 minutos, sin costo.',
          'Revisamos tu sitio, tu perfil de Google y cómo te llegan las consultas.',
          'Con tu permiso, enviamos una consulta de prueba y medimos tu respuesta juntos.',
          'Te quedas con los resultados y la lista de qué arreglar primero, nos contrates o no.',
        ],
        ctas: [{ label: 'Pedir auditoría gratuita', href: '#contacto', kind: 'primary' }],
      },
    ],
    stats: {
      title: 'Por qué la rapidez gana obras',
      intro: 'Los clientes contactan a varios constructores a la vez. El primero que responde suele quedarse con el trabajo.',
      sourceLabel: 'Fuente',
      items: [
        {
          value: '50%',
          text: 'de los contratistas responde una consulta nueva dentro de la primera hora.',
          source: 'ServiceTitan 2026 Residential Survey',
          url: SRC_SERVICETITAN,
        },
        {
          value: '42 h',
          text: 'tarda en promedio un contratista de techos en responder.',
          source: 'JobNimbus 2026, vía RoofersCoffeeShop',
          url: SRC_ROOFERS,
        },
        {
          value: '78%',
          text: 'de los clientes contrata a la primera empresa que responde.',
          source: 'RoofersCoffeeShop',
          url: SRC_ROOFERS,
        },
      ],
    },
    nodes: {
      hint: 'Haz clic o toca un símbolo para ver cómo funciona',
      close: 'Cerrar',
      sample: 'Datos de ejemplo, no un proyecto real',
      agents: {
        name: 'Agente de IA',
        tech: 'Agentes de IA · Agente de confirmación de oficios',
        summary:
          'Un agente que lee tu calendario de obra y confirma cada oficio antes de su fecha, con la aprobación del superintendente.',
        steps: [
          '3 días antes de la estructura del Lote 12, le escribe al super: “¿Confirmo estructura para el jueves? Responde SÍ.”',
          'El super responde SÍ y el agente confirma con el subcontratista y el proveedor de madera',
          '¿Sin respuesta? Un recordatorio el día antes. ¿Nada todavía? El agente llama al super',
          'Cada respuesta queda registrada en el calendario. Nada sale sin aprobación',
        ],
      },
      rag: {
        name: 'Respuestas desde tus documentos',
        tech: 'RAG · generación aumentada por recuperación',
        summary:
          'Antes de responder, la IA busca los párrafos correctos en tus propios documentos, así cita tu calendario y tu garantía en vez de adivinar.',
        askLabel: 'Elige una pregunta',
        docsLabel: 'Párrafos que encontró',
        answerLabel: 'Respuesta',
        questions: [
          {
            q: '¿Cuándo estará listo el drywall?',
            docs: [
              { title: 'Reporte diario · 12 mar', snippet: 'Cinta y textura terminadas en el piso principal. El drywall del sótano se instala la próxima semana.' },
              { title: 'Calendario de obra', snippet: 'Drywall del sótano: 18–22 mar. Pintura desde el 25 mar.' },
            ],
            answer:
              'El drywall del piso principal está listo. El sótano está programado para el 18–22 de marzo y la pintura empieza el 25. [1][2]',
          },
          {
            q: '¿Terminan sótanos?',
            docs: [
              { title: 'Servicios', snippet: 'Terminamos sótanos: estructura, ventanas de egreso, drywall, pisos y baños.' },
              { title: 'Preguntas frecuentes', snippet: 'La mayoría de los sótanos toma 6–8 semanas después de los permisos.' },
            ],
            answer:
              'Sí: estructura, ventanas de egreso, drywall, pisos y baños. La mayoría toma 6–8 semanas después de los permisos. [1][2]',
          },
          {
            q: '¿Qué cubre la garantía?',
            docs: [
              { title: 'Garantía', snippet: 'Garantía de mano de obra de 1 año. Las garantías del fabricante pasan al dueño.' },
              { title: 'Reclamos de garantía', snippet: 'Envía tu reclamo por el portal o por teléfono. Respondemos en 2 días hábiles.' },
            ],
            answer:
              'La mano de obra tiene garantía de un año y las garantías del fabricante pasan a ti. Los reclamos van por el portal o por teléfono, con respuesta en 2 días hábiles. [1][2]',
          },
        ],
      },
      vectors: {
        name: 'Cómo encuentra la IA la respuesta',
        tech: 'Embeddings vectoriales · X, Y, Z',
        summary:
          'Cada frase se convierte en una lista de números, un vector. Las frases que significan algo parecido quedan cerca, así la IA elige los párrafos más cercanos a la pregunta.',
        note: 'Simplificado a 3 dimensiones para poder verlo. Los modelos reales usan cientos o miles.',
        dragHint: 'Arrastra para girar el gráfico',
        nearestLabel: 'Párrafos más cercanos',
        scoreLabel: 'coincidencia',
        queryLabel: 'Pregunta',
        phrases: {
          drywall: 'Calendario de drywall',
          texture: 'Reporte: cinta y textura',
          timeline: 'Cronograma del proyecto',
          basement: 'Terminación de sótanos',
          remodel: 'Servicios de remodelación',
          egress: 'Ventanas de egreso',
          warranty: 'Garantía de 1 año',
          claims: 'Reclamos de garantía',
          roof: 'Reparación de goteras',
        },
      },
      privateAi: {
        name: 'IA privada',
        tech: 'LLM local · fine-tuning',
        summary:
          'Un modelo de IA instalado en un computador de tu oficina. Responde desde tus planos, contratos y reportes diarios, y nada de eso sale del edificio.',
        bullets: [
          'Funciona en tu propio equipo, no en un servicio en la nube',
          'Tus documentos se quedan en tu oficina',
          'Sigue funcionando si se cae internet',
          'Sin suscripción de IA por usuario',
        ],
        fineTuning:
          'Fine-tuning: cuando tus propios ejemplos pueden enseñarle al modelo algo que los documentos no, lo entrenamos con ellos. La mayoría de los negocios no lo necesita, y te lo diremos si es tu caso.',
        officeLabel: 'Tu oficina',
        cloudLabel: 'IA en la nube',
        modelLabel: 'Modelo de IA',
        docsLabel: 'Planos, contratos, reportes',
      },
    },
    calculator: {
      title: '¿Se paga solo?',
      intro: 'Ajusta los números a tu negocio: la ganancia de las obras extra, menos lo que cuesta el Sistema de respuesta.',
      jobValue: 'Valor promedio de una obra',
      margin: 'Tu margen de ganancia',
      extraJobs: 'Obras extra al año por responder más rápido',
      leads: 'Consultas nuevas al mes',
      profit: 'Ganancia extra al año',
      cost: 'Sistema de respuesta, primer año',
      costDetail: '{setup} instalación + 12 × {monthly}',
      net: 'Lo que te queda',
      breakEven: 'Punto de equilibrio',
      breakEvenUnit: '{n} obras al año',
      context: 'Son {jobs} de tus {leads} consultas al año.',
      note: 'Una calculadora, no una promesa: el resultado depende de tu mercado y de tu seguimiento.',
    },
    fieldAi: {
      title: 'IA de obra para contratistas generales',
      intro: 'Agentes que coordinan a las personas alrededor de tu calendario: subcontratistas, proveedores, inspectores y tu propio equipo. Hechos según cómo ya trabajan tus superintendentes.',
      priceOnRequest: 'Precio después de una llamada técnica',
      items: [
        {
          name: 'Agente de confirmación de oficios',
          what: 'Lee tu calendario y confirma cada oficio antes de su fecha, con la aprobación del superintendente.',
          steps: [
            '3 días antes: pide al super aprobar la confirmación',
            'Aprobado: confirma con el subcontratista y el proveedor',
            'Sin respuesta: recordatorio el día antes y luego una llamada',
          ],
        },
        {
          name: 'Coordinador de inspecciones y proveedores',
          what: 'Prepara solicitudes de inspección a la ciudad y confirmaciones de entrega desde el calendario. El super aprueba cada una con un toque antes de enviarla.',
        },
        {
          name: 'Notas de obra con IA',
          what: 'Agendas para reuniones de preconstrucción, con el dueño y con oficios; luego la transcripción con decisiones y quién se comprometió a qué y para cuándo. Los oficios reciben copia como registro. La grabación siempre se anuncia.',
        },
        {
          name: 'IA privada de construcción',
          what: 'Un modelo de IA local en tu propio equipo que responde desde cada plano, contrato, especificación y reporte diario, y opera tus agentes. Tus datos nunca salen del edificio.',
          price: 'Desde $100,000',
        },
      ],
      note: 'Cada proyecto de IA de obra empieza con una llamada técnica y un agente en un proyecto, medido antes de crecer.',
      ctaCall: 'Agendar llamada técnica',
      ctaMore: 'Ver todos los sistemas de IA',
    },
    offer: {
      title: 'Qué incluye',
      intro: 'Empieza con una auditoría gratuita. Quédate solo con lo que se paga solo.',
      items: [
        {
          name: 'Auditoría de consultas',
          price: 'Gratis',
          what: 'Revisamos en 30 minutos tu sitio, tu perfil de Google y cómo te llegan las consultas. Con tu permiso, enviamos una consulta de prueba y medimos tu respuesta juntos.',
        },
        {
          name: 'Sistema de respuesta',
          price: '$750 instalación + $297/mes',
          what: 'Cada cliente potencial recibe respuesta, de día o de noche.',
          includes: [
            'Cada consulta web respondida en menos de 60 segundos, en inglés o español',
            'Un mensaje de texto en cada llamada perdida',
            'Seguimientos hasta que el cliente responda',
            'Clientes enviados a Buildertrend, JobTread o tu planilla',
            'Un reporte mensual: tiempo de respuesta, consultas y presupuestos agendados',
          ],
        },
        {
          name: 'Sitio que agenda presupuestos',
          price: '$2,500 + $99/mes',
          what: 'Un sitio que convierte visitas en solicitudes de presupuesto.',
          includes: [
            'Tus proyectos reales en una galería rápida',
            'Un formulario de presupuesto pensado para el celular',
            'Conectado a tu Sistema de respuesta',
            'Hosting y actualizaciones incluidos',
          ],
        },
        {
          name: 'Video de obra',
          price: '$450/mes',
          what: 'Prueba de tu trabajo cada semana, sin tener que grabarte.',
          includes: [
            '8 videos al mes con tus propias fotos y clips',
            'Versiones en inglés y español',
            'Listos para Instagram, Facebook y TikTok',
          ],
        },
      ],
      founding:
        'Oferta fundadores: los primeros 3 constructores pagan 40% menos de instalación, a cambio de permitirnos publicar sus resultados.',
      cta: 'Pedir auditoría gratuita',
    },
    caseStudy: {
      eyebrow: 'Caso de estudio',
      meta: 'Asesoría independiente de seguros de salud · Santiago, Chile',
      headline:
        'Cómo una asesora de seguros de salud pasó de no tener sitio web a un sistema que capta y organiza cada cotización sola.',
      labels: ['El problema', 'El enfoque', 'El resultado'],
      problem:
        'Una asesora independiente con más de 20 años en seguros de salud dependía por completo de referidos y contacto directo. Sin sitio propio, no había forma de captar una cotización fuera de una llamada o un mensaje.',
      approach:
        'Construimos su sitio desde cero, con un flujo de cotización pensado para que un visitante deje sus datos en menos de un minuto. Lo conectamos a las herramientas que ella ya usaba para gestionar clientes, para que cada solicitud llegue organizada al lugar correcto, no perdida entre WhatsApp, correo y notas sueltas.',
      result:
        'Hoy cada cotización se captura y se organiza sola, sin perseguir nada a mano. Y el cambio no es solo operativo: un sitio bien construido hace que una práctica independiente se vea establecida y seria frente a un cliente que está comparando opciones.',
    },
    caseStudyNamed: {
      eyebrow: 'Caso de estudio',
      meta: 'Vida Salud · Asesoría independiente de Isapre · Santiago, Chile',
      headline:
        'Cómo Vida Salud pasó de no tener sitio web a un sistema que capta y organiza cada cotización sola.',
      labels: ['El problema', 'El enfoque', 'El resultado'],
      problem:
        'Vida Salud es la asesoría de Viviana Joustra, con más de 20 años de trayectoria en seguros de salud. Dependía por completo de referidos y contacto directo: sin sitio propio, no había forma de captar una cotización fuera de una llamada o un mensaje.',
      approach:
        'Construimos vidasaludisapre.cl desde cero, con un flujo de cotización pensado para que un visitante deje sus datos en menos de un minuto. Lo conectamos a las herramientas que ella ya usaba para gestionar clientes, para que cada solicitud llegue organizada al lugar correcto, no perdida entre WhatsApp, correo y notas sueltas.',
      result:
        'Hoy cada cotización se captura y se organiza sola, sin que Viviana tenga que perseguir nada a mano. Y el cambio no es solo operativo: un sitio bien construido hace que una asesora independiente se vea establecida y seria frente a un cliente que está comparando opciones.',
      linkLabel: 'Ver el sitio:',
    },
    caseStudyFraming:
      'No es una constructora, pero tenía el mismo problema: consultas perdidas entre WhatsApp, correo y notas sueltas.',
    caseStudyCta: {
      text: '¿Se te escapan consultas así?',
      button: 'Pedir auditoría gratuita',
    },
    method: {
      title: 'Cómo trabajamos',
      intro: 'Cuatro reglas que no rompemos.',
      items: [
        {
          name: 'Usa lo que ya tienes',
          text: 'Nos conectamos a Buildertrend, JobTread, Google Sheets y tu teléfono. Tu equipo no aprende nada nuevo.',
        },
        {
          name: 'Medido desde el primer día',
          text: 'Antes de empezar medimos cuánto tardas hoy en responder. Cada mes vuelves a ver ese número.',
        },
        {
          name: 'Un responsable, no un ticket',
          text: 'Hablas directo con quien instala y opera tu sistema.',
        },
        {
          name: 'Hecho para la obra',
          text: 'Todo funciona desde el celular, en inglés y español, para dueños que pasan el día en terreno.',
        },
      ],
    },
    about: {
      title: 'Quién está detrás',
      statement: 'Solum lo dirige Roberto González, que viene de la construcción, no del marketing.',
      body: 'Dirigió un taller y su equipo durante cinco años, trabajó como practicante de asistente de superintendente en casas del condado de Utah y estudió Construction Management en BYU. Él mismo construye los sistemas de Solum: quien te atiende es quien instala el tuyo.',
      facts: [
        { label: 'Obra', value: 'Practicante de asistente de superintendente, Bach Homes (2025)' },
        { label: 'Taller', value: '5 años a cargo de un taller y su equipo, Don Porter Construction' },
        { label: 'Formación', value: 'Construction Management, Brigham Young University (BYU)' },
        { label: 'Docencia', value: 'Ayudante del curso de Programación de Obras, BYU' },
        { label: 'Certificación', value: 'Procore' },
        { label: 'Idiomas', value: 'Inglés y español' },
        { label: 'Base', value: 'Provo, Utah' },
      ],
    },
    faq: {
      title: 'Preguntas de contratistas',
      items: [
        {
          q: '¿Tengo que dejar Buildertrend o JobTread?',
          a: 'No. Nos conectamos a las herramientas que ya usas, incluidos Buildertrend, JobTread, Google Sheets y tu teléfono.',
        },
        {
          q: '¿Qué incluye la auditoría gratuita?',
          a: 'Una llamada de 30 minutos. Revisamos tu sitio, tu perfil de Google y cómo te llegan las consultas. Con tu permiso, enviamos una consulta de prueba y medimos tu respuesta juntos. Te quedas con los resultados en cualquier caso.',
        },
        {
          q: '¿Quién paga las herramientas de mensajes y teléfono?',
          a: 'Tú, directamente; normalmente menos de $50 al mes. Así las cuentas y tu número siempre son tuyos.',
        },
        {
          q: '¿Y si el cliente escribe en español?',
          a: 'El sistema responde en español, y nosotros también.',
        },
        {
          q: '¿Con quién voy a hablar?',
          a: 'Con Roberto, quien instala y opera tu sistema. Sin vendedores ni traspasos.',
        },
        {
          q: '¿Hacen IA fuera de la construcción?',
          a: 'Sí. La construcción va primero, pero construimos agentes, registros de reuniones, IA sobre documentos y modelos privados para cualquier negocio. Mira la página de sistemas de IA.',
        },
        {
          q: '¿Trabajan fuera del condado de Utah?',
          a: 'Nos enfocamos en el condado de Utah para reunirnos en persona. Si estás en otra parte de Utah, lo instalamos todo a distancia.',
        },
      ],
    },
    contact: {
      heading: 'Agenda tu auditoría gratuita',
      sub: '30 minutos. Verás qué tan rápido responde tu negocio a una consulta nueva y qué arreglar primero.',
      calTitle: 'Agenda de Solum AI',
      calFallback: '¿No carga la agenda?',
      calFallbackLink: 'Ábrela en Cal.com',
      directPrefix: '¿Prefieres escribir?',
    },
    footer: {
      tagline: 'Sitios web, seguimiento de clientes y video de obra para constructores de Utah.',
      location: 'Provo, Utah',
      email: 'Correo',
      booking: 'Auditoría gratuita',
    },
  },
}

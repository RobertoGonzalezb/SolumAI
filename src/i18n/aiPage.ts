import { HOME_HREF } from '../config'
import type { Lang } from './translations'

export interface AiPageCopy {
  meta: { title: string; description: string }
  nav: {
    links: { label: string; href: string }[]
    cta: string
    ctaShort: string
    skip: string
  }
  hero: {
    eyebrow: string
    title: string
    body: string
    ctaPrimary: string
    ctaSecondary: string
  }
  systems: {
    title: string
    intro: string
    priceOnRequest: string
    items: { name: string; what: string; examples: string[]; price?: string }[]
  }
  llm: {
    title: string
    price: string
    lead: string
    includesLabel: string
    includes: string[]
    whenTitle: string
    when: string
    diagram: { office: string; model: string; docs: string; cloud: string }
  }
  process: {
    title: string
    intro: string
    steps: { name: string; text: string }[]
  }
  principles: {
    title: string
    intro: string
    items: { name: string; text: string }[]
  }
  industries: {
    title: string
    items: { name: string; text: string }[]
    homeLink: string
  }
  contact: { heading: string; sub: string }
  footerTagline: string
}

export const aiPageCopy: Record<Lang, AiPageCopy> = {
  en: {
    meta: {
      title: 'Solum AI — AI systems for any business',
      description:
        'AI agents that act with your approval, meeting records, answers from your own documents and private LLMs on your own hardware. Private LLM systems from $100,000.',
    },
    nav: {
      links: [
        { label: 'Systems', href: '#sistemas' },
        { label: 'Private LLM', href: '#llm-privado' },
        { label: 'How it works', href: '#proceso' },
        { label: 'Construction', href: HOME_HREF },
      ],
      cta: 'Book a technical call',
      ctaShort: 'Book a call',
      skip: 'Skip to content',
    },
    hero: {
      eyebrow: 'AI systems for any business',
      title: 'AI that works inside your business, not beside it.',
      body: 'Agents that act with your approval, a record of every meeting, answers from your own documents, and private models that keep your data in-house. Designed and built by one accountable engineer.',
      ctaPrimary: 'Book a technical call',
      ctaSecondary: 'See Private LLM',
    },
    systems: {
      title: 'What we build',
      intro: 'Four kinds of systems. Each one starts with a single workflow and proves itself before it grows.',
      priceOnRequest: 'Scoped after a technical call',
      items: [
        {
          name: 'AI agents that act with approval',
          what: 'Agents watch a schedule, an inbox or a CRM, prepare the next step and ask the right person to approve it before anything goes out.',
          examples: [
            'Construction: confirm every trade 3 days ahead, remind, then call the superintendent',
            'Service businesses: follow up on every quote until the client answers',
            'Operations: chase suppliers, deliveries and inspections on schedule',
          ],
        },
        {
          name: 'Meeting and conversation records',
          what: 'An agenda before the meeting; after it, the transcript, decisions and commitments, sent to everyone who was there.',
          examples: [
            'Jobsite: pre-construction, owner and trade meetings, with a record for each trade',
            'Sales and client calls: who promised what, and by when',
            'Recording is always announced to everyone in the conversation',
          ],
        },
        {
          name: 'Answers from your own documents',
          what: 'An assistant that searches your contracts, specs, procedures and records, answers in plain words and shows the passage it used.',
          examples: [
            'Construction: specs, RFIs, submittals and daily logs',
            'Professional services: policies, client files and procedures',
            'Every answer cites its source, so people can check it',
          ],
        },
        {
          name: 'Private LLM',
          what: 'A language model running on hardware you control, connected to your documents and your agents. Nothing leaves your building.',
          examples: [
            'Hardware, model, document search and agents, installed and tested',
            'Fine-tuning on your own examples when it’s worth it',
            'Training for your team, monitoring and updates',
          ],
          price: 'From $100,000',
        },
      ],
    },
    llm: {
      title: 'Private LLM',
      price: 'From $100,000',
      lead: 'For companies whose documents can’t go to a public AI service: contracts, bids, designs, client records.',
      includesLabel: 'What’s included',
      includes: [
        'Hardware sized to your team, in your office or your private cloud',
        'An open model selected and tested on your own tasks',
        'Search across your documents, with the source on every answer',
        'Agents connected to your systems, with approvals and an audit log',
        'Fine-tuning when your examples can teach what documents can’t',
        'Team training, monitoring and updates',
      ],
      whenTitle: 'When it makes sense',
      when: 'Your data can’t leave your control, or you use AI at a volume where owning the hardware beats paying per use. If neither is true, a cloud setup costs less, and we’ll tell you so.',
      diagram: { office: 'Your company', model: 'Private model', docs: 'Your documents', cloud: 'Public AI' },
    },
    process: {
      title: 'How an engagement works',
      intro: 'Small first, measured always.',
      steps: [
        { name: 'Technical call', text: '30 minutes on your workflows, your data and the systems you use. Free.' },
        {
          name: 'Discovery and design',
          text: 'We map one workflow end to end: data, approvals, people, and the number it should move.',
        },
        { name: 'Pilot', text: 'One agent or system, live on real work, measured against that number.' },
        {
          name: 'Rollout and support',
          text: 'More workflows on the same foundation, with monitoring, updates and training.',
        },
      ],
    },
    principles: {
      title: 'Built to be trusted',
      intro: 'The rules every system follows, whatever the industry.',
      items: [
        {
          name: 'A person approves',
          text: 'Agents prepare and propose. Anything that reaches a client, a supplier or a government office waits for approval.',
        },
        {
          name: 'Your data, your rules',
          text: 'Cloud, private cloud or your own hardware: you decide where data lives, and we document it.',
        },
        {
          name: 'Every action logged',
          text: 'Each message, call and decision is recorded, so you can see what an agent did and why.',
        },
        {
          name: 'Recording is announced',
          text: 'Meeting and call records start with a clear notice to everyone in the conversation.',
        },
      ],
    },
    industries: {
      title: 'Where we start',
      items: [
        { name: 'Construction', text: 'General contractors, builders and trades. Our home market.' },
        { name: 'Professional services', text: 'Advisors, insurance and offices that run on documents and client follow-up.' },
        { name: 'Any operation', text: 'Teams that run on schedules, documents and people to coordinate.' },
      ],
      homeLink: 'See Solum for construction',
    },
    contact: {
      heading: 'Book a technical call',
      sub: 'Thirty minutes about one workflow you’d like to hand to AI. You leave with a clear next step, whether or not we work together.',
    },
    footerTagline: 'AI systems that hold up real operations.',
  },
  es: {
    meta: {
      title: 'Solum AI — Sistemas de IA para cualquier negocio',
      description:
        'Agentes de IA que actúan con tu aprobación, registros de reuniones, respuestas desde tus documentos y LLM privados en tu propio equipo. Sistemas de LLM privado desde $100,000.',
    },
    nav: {
      links: [
        { label: 'Sistemas', href: '#sistemas' },
        { label: 'LLM privado', href: '#llm-privado' },
        { label: 'Cómo funciona', href: '#proceso' },
        { label: 'Construcción', href: HOME_HREF },
      ],
      cta: 'Agendar llamada técnica',
      ctaShort: 'Agendar',
      skip: 'Saltar al contenido',
    },
    hero: {
      eyebrow: 'Sistemas de IA para cualquier negocio',
      title: 'IA que trabaja dentro de tu negocio, no al lado.',
      body: 'Agentes que actúan con tu aprobación, un registro de cada reunión, respuestas desde tus propios documentos y modelos privados que mantienen tus datos en casa. Diseñados y construidos por un ingeniero responsable de principio a fin.',
      ctaPrimary: 'Agendar llamada técnica',
      ctaSecondary: 'Ver LLM privado',
    },
    systems: {
      title: 'Qué construimos',
      intro: 'Cuatro tipos de sistemas. Cada uno empieza con un solo flujo de trabajo y se prueba antes de crecer.',
      priceOnRequest: 'Alcance definido tras una llamada técnica',
      items: [
        {
          name: 'Agentes de IA que actúan con aprobación',
          what: 'Los agentes vigilan un calendario, un correo o un CRM, preparan el siguiente paso y piden aprobación a la persona correcta antes de enviar nada.',
          examples: [
            'Construcción: confirmar cada oficio 3 días antes, recordar y luego llamar al superintendente',
            'Empresas de servicios: seguir cada cotización hasta que el cliente responda',
            'Operaciones: perseguir proveedores, entregas e inspecciones a tiempo',
          ],
        },
        {
          name: 'Registros de reuniones y conversaciones',
          what: 'Una agenda antes de la reunión; después, la transcripción, las decisiones y los compromisos, enviados a todos los presentes.',
          examples: [
            'Obra: reuniones de preconstrucción, con el dueño y con oficios, con un registro para cada oficio',
            'Ventas y llamadas con clientes: quién prometió qué y para cuándo',
            'La grabación siempre se anuncia a todos en la conversación',
          ],
        },
        {
          name: 'Respuestas desde tus propios documentos',
          what: 'Un asistente que busca en tus contratos, especificaciones, procedimientos y registros, responde en palabras simples y muestra el párrafo que usó.',
          examples: [
            'Construcción: especificaciones, RFIs, submittals y reportes diarios',
            'Servicios profesionales: políticas, expedientes y procedimientos',
            'Cada respuesta cita su fuente, para que se pueda revisar',
          ],
        },
        {
          name: 'LLM privado',
          what: 'Un modelo de lenguaje en equipos que tú controlas, conectado a tus documentos y tus agentes. Nada sale de tu edificio.',
          examples: [
            'Equipo, modelo, búsqueda en documentos y agentes, instalados y probados',
            'Fine-tuning con tus propios ejemplos cuando vale la pena',
            'Capacitación para tu equipo, monitoreo y actualizaciones',
          ],
          price: 'Desde $100,000',
        },
      ],
    },
    llm: {
      title: 'LLM privado',
      price: 'Desde $100,000',
      lead: 'Para empresas cuyos documentos no pueden ir a un servicio público de IA: contratos, licitaciones, diseños, expedientes de clientes.',
      includesLabel: 'Qué incluye',
      includes: [
        'Equipo dimensionado para tu empresa, en tu oficina o tu nube privada',
        'Un modelo abierto seleccionado y probado en tus propias tareas',
        'Búsqueda en tus documentos, con la fuente en cada respuesta',
        'Agentes conectados a tus sistemas, con aprobaciones y registro de auditoría',
        'Fine-tuning cuando tus ejemplos enseñan lo que los documentos no',
        'Capacitación, monitoreo y actualizaciones',
      ],
      whenTitle: 'Cuándo tiene sentido',
      when: 'Tus datos no pueden salir de tu control, o usas IA a un volumen en que tener el equipo propio sale más barato que pagar por uso. Si no es tu caso, una solución en la nube cuesta menos, y te lo diremos.',
      diagram: { office: 'Tu empresa', model: 'Modelo privado', docs: 'Tus documentos', cloud: 'IA pública' },
    },
    process: {
      title: 'Cómo trabajamos un proyecto',
      intro: 'Primero en pequeño, siempre medido.',
      steps: [
        { name: 'Llamada técnica', text: '30 minutos sobre tus flujos de trabajo, tus datos y los sistemas que usas. Gratis.' },
        {
          name: 'Diagnóstico y diseño',
          text: 'Mapeamos un flujo de principio a fin: datos, aprobaciones, personas y el número que debe mover.',
        },
        { name: 'Piloto', text: 'Un agente o sistema funcionando sobre trabajo real, medido contra ese número.' },
        {
          name: 'Despliegue y soporte',
          text: 'Más flujos sobre la misma base, con monitoreo, actualizaciones y capacitación.',
        },
      ],
    },
    principles: {
      title: 'Hecho para confiar',
      intro: 'Las reglas que sigue cada sistema, en cualquier industria.',
      items: [
        {
          name: 'Una persona aprueba',
          text: 'Los agentes preparan y proponen. Todo lo que llega a un cliente, un proveedor o una oficina de gobierno espera aprobación.',
        },
        {
          name: 'Tus datos, tus reglas',
          text: 'Nube, nube privada o tu propio equipo: tú decides dónde viven los datos y lo dejamos documentado.',
        },
        {
          name: 'Cada acción registrada',
          text: 'Cada mensaje, llamada y decisión queda registrado, para que veas qué hizo un agente y por qué.',
        },
        {
          name: 'La grabación se anuncia',
          text: 'Los registros de reuniones y llamadas empiezan con un aviso claro a todos en la conversación.',
        },
      ],
    },
    industries: {
      title: 'Dónde empezamos',
      items: [
        { name: 'Construcción', text: 'Contratistas generales, constructores y oficios. Nuestro mercado principal.' },
        { name: 'Servicios profesionales', text: 'Asesores, seguros y oficinas que viven de documentos y seguimiento a clientes.' },
        { name: 'Cualquier operación', text: 'Equipos que funcionan con calendarios, documentos y personas que coordinar.' },
      ],
      homeLink: 'Ver Solum para construcción',
    },
    contact: {
      heading: 'Agenda una llamada técnica',
      sub: 'Treinta minutos sobre un flujo de trabajo que te gustaría pasarle a la IA. Sales con un siguiente paso claro, trabajemos juntos o no.',
    },
    footerTagline: 'Sistemas de IA que sostienen operaciones reales.',
  },
}

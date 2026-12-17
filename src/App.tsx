import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MapPin,
  MessageCircle,
  ZoomIn,
  Globe,
  Check,
  ExternalLink,
} from "lucide-react";

const WHATSAPP_URL = "https://wa.me/13474809563";
const INSTAGRAM_URL = "https://www.instagram.com/kingdavid_tattoo/";
const STUDIO_ADDRESS = "5227 Broadway, Bronx, NY 10463, United States";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=5227+Broadway,+Bronx,+NY+10463";

type Lang = "EN" | "ES";

// --- Custom Brand & Social Icons ---
const KingDavidLogo = ({ compact = false }: { compact?: boolean }) => (
  <a href="#home" className="flex items-center gap-3 group">
    <div className="w-10 h-10 rounded-sm border border-[#A3A8B3]/40 bg-[#17191E] flex items-center justify-center group-hover:border-[#9E1B2B] transition-colors">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="#F5F6F8"
        strokeWidth="1.6"
        className="w-5 h-5"
        aria-hidden="true"
      >
        <path d="M4 18L7 7L12 13L17 7L20 18H4Z" />
        <line x1="4" y1="20.5" x2="20" y2="20.5" stroke="#C42337" />
      </svg>
    </div>
    <div className="flex flex-col leading-none">
      <span
        className={`font-heading font-bold tracking-[0.18em] uppercase text-[#F5F6F8] ${
          compact ? "text-xs" : "text-sm sm:text-base"
        }`}
      >
        KING DAVID TATTOO
      </span>
      <span className="text-[9px] font-body uppercase tracking-[0.24em] text-[#A3A8B3] mt-1">
        @kingdavid_tattoo
      </span>
    </div>
  </a>
);

const InstagramIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

// --- Types ---
type CategoryKey =
  | "All Work"
  | "Coverups"
  | "Full Color"
  | "Black & Grey"
  | "Full Sleeves"
  | "Leg Pieces"
  | "Large Projects";

interface PortfolioPiece {
  id: number;
  titleEn: string;
  titleEs: string;
  category: CategoryKey;
  image: string;
  noteEn: string;
  noteEs: string;
}

// --- Data ---
const PORTFOLIO_ITEMS: PortfolioPiece[] = [
  {
    id: 1,
    titleEn: "Full-Color Custom Composition",
    titleEs: "Composición Personalizada a Todo Color",
    category: "Full Color",
    image:
      "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&w=1000&q=80",
    noteEn: "Representative tattoo photography placeholder — replace with @kingdavid_tattoo work.",
    noteEs: "Imagen de referencia — reemplazar con obra real de @kingdavid_tattoo.",
  },
  {
    id: 2,
    titleEn: "Coverup Transformation Concept",
    titleEs: "Concepto de Transformación Coverup",
    category: "Coverups",
    image:
      "https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&w=1000&q=80",
    noteEn: "Representative tattoo photography placeholder — replace with @kingdavid_tattoo coverup work.",
    noteEs: "Imagen de referencia — reemplazar con obra coverup de @kingdavid_tattoo.",
  },
  {
    id: 3,
    titleEn: "Full Sleeve Flow & Shading",
    titleEs: "Manga Completa y Sombras",
    category: "Full Sleeves",
    image:
      "https://images.unsplash.com/photo-1568515045052-f9a854d70bfd?auto=format&fit=crop&w=1000&q=80",
    noteEn: "Representative tattoo photography placeholder — replace with @kingdavid_tattoo sleeve work.",
    noteEs: "Imagen de referencia — reemplazar con manga de @kingdavid_tattoo.",
  },
  {
    id: 4,
    titleEn: "Detailed Black & Grey Study",
    titleEs: "Estudio Detallado en Blanco y Negro",
    category: "Black & Grey",
    image:
      "https://images.unsplash.com/photo-1590246814883-57764fe842a6?auto=format&fit=crop&w=1000&q=80",
    noteEn: "Representative tattoo photography placeholder — replace with @kingdavid_tattoo black & grey work.",
    noteEs: "Imagen de referencia — reemplazar con obra en blanco y negro de @kingdavid_tattoo.",
  },
  {
    id: 5,
    titleEn: "Large Leg Piece Placement",
    titleEs: "Pieza Grande en la Pierna",
    category: "Leg Pieces",
    image:
      "https://images.unsplash.com/photo-1580130732478-4e339fb33746?auto=format&fit=crop&w=1000&q=80",
    noteEn: "Representative tattoo photography placeholder — replace with @kingdavid_tattoo leg piece.",
    noteEs: "Imagen de referencia — reemplazar con pieza en pierna de @kingdavid_tattoo.",
  },
  {
    id: 6,
    titleEn: "Multi-Session Large Project",
    titleEs: "Proyecto de Gran Escala",
    category: "Large Projects",
    image:
      "https://images.unsplash.com/photo-1562962230-16e4623d3636?auto=format&fit=crop&w=1000&q=80",
    noteEn: "Representative tattoo photography placeholder — replace with @kingdavid_tattoo large project.",
    noteEs: "Imagen de referencia — reemplazar con proyecto grande de @kingdavid_tattoo.",
  },
];

const CATEGORIES: CategoryKey[] = [
  "All Work",
  "Coverups",
  "Full Color",
  "Black & Grey",
  "Full Sleeves",
  "Leg Pieces",
  "Large Projects",
];

const COPY = {
  EN: {
    nav: [
      { label: "Home", href: "#home" },
      { label: "Portfolio", href: "#portfolio" },
      { label: "Specialties", href: "#specialties" },
      { label: "About David", href: "#about" },
      { label: "Booking", href: "#booking" },
      { label: "FAQ", href: "#faq" },
    ],
    navCta: "BOOK A CONSULTATION",
    heroLabel: "NEW YORK TATTOO ARTIST",
    heroTitle: "ART THAT BECOMES PART OF YOU.",
    heroSub:
      "Custom coverups, full-color tattoos, and large-scale artwork designed with precision, creativity, and a vision unique to you.",
    heroPrimary: "BOOK A FREE CONSULTATION",
    heroSecondary: "EXPLORE THE PORTFOLIO",
    heroLoc: "BRONX, NEW YORK · SERVING NY & NJ",
    specHeading: "BUILT AROUND YOUR VISION.",
    specSub:
      "Design feasibility is always discussed during your free consultation based on skin, placement, and concept.",
    specs: [
      {
        title: "COVERUP TATTOOS",
        desc: "Some tattoos deserve a second chance. David specializes in transforming existing tattoos into new custom artwork, including challenging coverup projects that require thoughtful design and planning.",
        cta: "DISCUSS A COVERUP",
        href: "#coverups",
        image:
          "https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&w=900&q=80",
      },
      {
        title: "FULL-COLOR TATTOOS",
        desc: "Bold colors. Intricate details. Custom compositions. Explore full-color tattoo artwork designed to make a statement.",
        cta: "EXPLORE COLOR WORK",
        href: "#portfolio",
        image:
          "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&w=900&q=80",
      },
      {
        title: "LARGE-SCALE PROJECTS",
        desc: "Big ideas deserve thoughtful execution. From full sleeves to large leg pieces, explore custom tattoo projects designed around the body and the client's vision.",
        cta: "PLAN A LARGE PROJECT",
        href: "#large-scale",
        image:
          "https://images.unsplash.com/photo-1568515045052-f9a854d70bfd?auto=format&fit=crop&w=900&q=80",
      },
    ],
    portHeading: "THE ART SPEAKS FOR ITSELF.",
    portSub:
      "Explore selected tattoo work, custom designs, coverups, and large-scale projects.",
    portNote:
      "* Representative placeholder photography shown until David's portfolio images are added.",
    portCtaPrompt: "READY TO CREATE YOUR NEXT PIECE?",
    portCtaBtn: "START YOUR CONSULTATION",
    covHeading: "GIVE OLD INK A NEW STORY.",
    covDesc:
      "Not every tattoo turns out the way you imagined. David works with clients looking to transform existing tattoos through carefully considered coverup concepts and custom artwork.",
    covBullets: [
      "Assessment of existing tattoos",
      "Custom design concepts",
      "Consideration of placement and skin coverage",
      "Creative approaches to challenging coverups",
      "Consultation before starting the project",
    ],
    covNote:
      "Coverup possibilities depend on the existing tattoo, placement, size, colors, and skin condition. A consultation is required to discuss suitable options.",
    covCta: "LET'S DISCUSS YOUR COVERUP",
    lgHeading: "THINK BIG. DESIGN WITH PURPOSE.",
    lgSub:
      "Large-scale tattoo projects require a strong concept, thoughtful placement, and a cohesive artistic direction. Explore the possibilities of building a custom piece around your vision.",
    lgItems: [
      "Full sleeves",
      "Leg pieces",
      "Large custom compositions",
      "Multi-session projects",
    ],
    lgNote:
      "Project scope, sessions, pricing, and scheduling are discussed during your free consultation.",
    lgCta: "PLAN YOUR NEXT PROJECT",
    aboutHeading: "MEET THE ARTIST BEHIND THE INK.",
    aboutP1:
      "David Hernández, known as King David Tattoo, is a New York tattoo artist focused on creating custom artwork that reflects each client's vision.",
    aboutP2:
      "Specializing in coverups, full-color tattoos, and large-scale projects, David approaches every concept with attention to placement, composition, and detail.",
    aboutP3:
      "Whether you're considering transforming an existing tattoo or planning an entirely new piece, the process starts with understanding your ideas and exploring what is possible.",
    aboutHighlights: [
      "Custom tattoo concepts",
      "Free consultations",
      "English and Spanish communication",
    ],
    consultHeading: "YOUR IDEA. OUR FIRST CONVERSATION.",
    consultSub:
      "Every great tattoo starts with a conversation. Before committing to a design, discuss your vision, placement, and project possibilities directly with David.",
    consultTopics: [
      "Their tattoo idea and inspiration",
      "Existing tattoos requiring coverup work",
      "Preferred placement",
      "Approximate project size",
      "Color preferences",
      "Large-scale project concepts",
      "Design suitability and next steps",
    ],
    consultBadge: "START WITH A FREE CONSULTATION.",
    consultDisclaimer:
      "A consultation does not mean a tattoo appointment is automatically confirmed.",
    consultCta: "MESSAGE DAVID",
    stepsHeading: "FROM IDEA TO INK.",
    steps: [
      {
        step: "STEP 01",
        title: "START THE CONVERSATION",
        desc: 'DM the word "TATTOO" on Instagram or message David on WhatsApp.',
      },
      {
        step: "STEP 02",
        title: "FREE CONSULTATION",
        desc: "Discuss your concept, existing tattoo if applicable, placement, size, and preferred style.",
      },
      {
        step: "STEP 03",
        title: "SECURE YOUR BOOKING",
        desc: "A $300 non-refundable deposit is required to secure a booking. Confirm payment instructions and applicable booking details directly with David.",
      },
      {
        step: "STEP 04",
        title: "BRING YOUR IDEA TO LIFE",
        desc: "Once the details and appointment are confirmed, prepare for your custom tattoo session.",
      },
    ],
    bookHeading: "LET'S CREATE SOMETHING PERSONAL.",
    bookSub:
      "Have an idea, need a coverup, or planning a large-scale tattoo? Get in touch with David and start with a free consultation.",
    bookWhatsappBtn: "BOOK THROUGH WHATSAPP",
    bookIgBtn: 'DM "TATTOO" ON INSTAGRAM',
    bookAreaNote:
      "Serving the Bronx, Manhattan, the greater New York area, and New Jersey.",
    mapLinkLabel: "Open Studio Address in Google Maps",
    igHeading: "FOLLOW THE ART. DISCOVER THE PROCESS.",
    igSub:
      "Explore recent work, tattoo transformations, full-color pieces, and large-scale projects.",
    igFollowBtn: "FOLLOW @KINGDAVID_TATTOO",
    igNote:
      "* Representative portfolio images shown; connect or update with live @kingdavid_tattoo work.",
    faqHeading: "FREQUENTLY ASKED QUESTIONS",
    faqs: [
      {
        q: "Does David offer free consultations?",
        a: "Yes. Free consultations are available so clients can discuss concepts and explore how designs may fit their skin and placement.",
      },
      {
        q: "Does David specialize in coverups?",
        a: "Yes. Coverup tattoos are one of his specialties. Each existing tattoo must be assessed to determine suitable design possibilities.",
      },
      {
        q: "Does David do full-color tattoos?",
        a: "Yes. Full-color tattoo artwork is one of his main specialties.",
      },
      {
        q: "Does David take on large projects?",
        a: "Yes. His work includes large-scale projects such as full sleeves and leg pieces.",
      },
      {
        q: "How do I book an appointment?",
        a: 'DM "TATTOO" on Instagram or contact David through WhatsApp at 347-480-9563.',
      },
      {
        q: "Is there a booking deposit?",
        a: "A $300 non-refundable deposit is required to secure a booking. Contact David directly for payment instructions and booking details.",
      },
      {
        q: "Where is the studio located?",
        a: "The studio address provided is 5227 Broadway, Bronx, NY 10463.",
      },
      {
        q: "What areas does David serve?",
        a: "David serves the Bronx, Manhattan, the broader New York area, and New Jersey.",
      },
      {
        q: "Can I bring my own tattoo inspiration?",
        a: "Yes. Share your reference images and ideas during the consultation so the concept and its suitability can be discussed.",
      },
    ],
    finalTitle: "YOUR NEXT TATTOO STARTS HERE.",
    finalSub:
      "Bring your ideas. Discuss your vision. Create something that stays with you.",
    finalPrimary: "BOOK YOUR FREE CONSULTATION",
    finalSecondary: "FOLLOW @KINGDAVID_TATTOO",
    footerTagline: "Custom coverups. Full-color artwork. Large-scale projects.",
    footerQuick: "Quick Links",
    footerStudio: "Studio",
    footerContact: "Contact",
    footerArea: "Service Area",
    footerAreaList: "Bronx · Manhattan · New York · New Jersey",
    copyright: "© 2026 King David Tattoo. All rights reserved.",
  },
  ES: {
    nav: [
      { label: "Inicio", href: "#home" },
      { label: "Portafolio", href: "#portfolio" },
      { label: "Especialidades", href: "#specialties" },
      { label: "Sobre David", href: "#about" },
      { label: "Reservas", href: "#booking" },
      { label: "Preguntas", href: "#faq" },
    ],
    navCta: "AGENDA TU CONSULTA",
    heroLabel: "ARTISTA DEL TATUAJE EN NUEVA YORK",
    heroTitle: "EL ARTE QUE LLEVAS CONTIGO.",
    heroSub:
      "Coverups personalizados, tatuajes a todo color y proyectos de gran escala creados alrededor de tu visión.",
    heroPrimary: "AGENDA TU CONSULTA GRATIS",
    heroSecondary: "EXPLORAR EL PORTAFOLIO",
    heroLoc: "BRONX, NUEVA YORK · SIRVIENDO NY Y NJ",
    specHeading: "CREADO EN TORNO A TU VISIÓN.",
    specSub:
      "La viabilidad del diseño siempre se conversa durante tu consulta gratuita según la piel, ubicación y concepto.",
    specs: [
      {
        title: "TATUAJES COVERUP",
        desc: "Algunos tatuajes merecen una segunda oportunidad. David se especializa en transformar tatuajes existentes en nuevas obras personalizadas, incluyendo proyectos coverup exigentes que requieren diseño y planificación.",
        cta: "CONVERSAR SOBRE UN COVERUP",
        href: "#coverups",
        image:
          "https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&w=900&q=80",
      },
      {
        title: "TATUAJES A TODO COLOR",
        desc: "Colores intensos, detalles precisos y composiciones personalizadas. Explora tatuajes a todo color diseñados para destacar.",
        cta: "VER TRABAJO A COLOR",
        href: "#portfolio",
        image:
          "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&w=900&q=80",
      },
      {
        title: "PROYECTOS DE GRAN ESCALA",
        desc: "Las grandes ideas merecen una ejecución cuidadosa. Desde mangas completas hasta piezas grandes en la pierna, explora proyectos diseñados para el cuerpo y tu visión.",
        cta: "PLANEAR UN PROYECTO GRANDE",
        href: "#large-scale",
        image:
          "https://images.unsplash.com/photo-1568515045052-f9a854d70bfd?auto=format&fit=crop&w=900&q=80",
      },
    ],
    portHeading: "EL ARTE HABLA POR SÍ SOLO.",
    portSub:
      "Explora trabajos seleccionados, diseños personalizados, coverups y proyectos de gran escala.",
    portNote:
      "* Imágenes de referencia mostradas hasta agregar las fotografías del portafolio de David.",
    portCtaPrompt: "¿LISTO PARA CREAR TU PRÓXIMA PIEZA?",
    portCtaBtn: "INICIA TU CONSULTA",
    covHeading: "DALE UNA NUEVA HISTORIA A TU TINTA.",
    covDesc:
      "No todo tatuaje queda como imaginabas. David trabaja con clientes que buscan transformar tatuajes existentes mediante conceptos coverup bien pensados y arte personalizado.",
    covBullets: [
      "Evaluación del tatuaje existente",
      "Conceptos de diseño personalizados",
      "Consideración de ubicación y cobertura en piel",
      "Enfoques creativos para coverups exigentes",
      "Consulta previa antes de iniciar el proyecto",
    ],
    covNote:
      "Las opciones de coverup dependen del tatuaje actual, ubicación, tamaño, colores y condición de la piel. Se requiere una consulta para evaluar alternativas adecuadas.",
    covCta: "HABLEMOS DE TU COVERUP",
    lgHeading: "PIENSA EN GRANDE. DISEÑA CON PROPÓSITO.",
    lgSub:
      "Los proyectos de gran escala requieren un concepto sólido, ubicación cuidadosa y dirección artística cohesiva. Explora cómo construir una pieza personalizada en torno a tu visión.",
    lgItems: [
      "Mangas completas",
      "Piezas en la pierna",
      "Composiciones grandes personalizadas",
      "Proyectos en múltiples sesiones",
    ],
    lgNote:
      "El alcance del proyecto, sesiones, precios y agenda se conversan durante tu consulta gratuita.",
    lgCta: "PLANEA TU PRÓXIMO PROYECTO",
    aboutHeading: "CONOCE AL ARTISTA DETRÁS DE LA TINTA.",
    aboutP1:
      "David Hernández, conocido como King David Tattoo, es un tatuador de Nueva York enfocado en crear obras personalizadas que reflejan la visión de cada cliente.",
    aboutP2:
      "Especializado en coverups, tatuajes a todo color y proyectos de gran escala, David aborda cada idea con atención a la ubicación, composición y detalle.",
    aboutP3:
      "Ya sea que quieras transformar un tatuaje existente o planificar una pieza nueva, el proceso comienza escuchando tus ideas y explorando lo que es posible.",
    aboutHighlights: [
      "Conceptos personalizados",
      "Consultas gratuitas",
      "Atención en inglés y español",
    ],
    consultHeading: "TU IDEA. NUESTRA PRIMERA CONVERSACIÓN.",
    consultSub:
      "Todo gran tatuaje comienza con una conversación. Antes de decidir un diseño, conversa sobre tu visión, ubicación y posibilidades directamente con David.",
    consultTopics: [
      "Tu idea e inspiración del tatuaje",
      "Tatuajes existentes para coverup",
      "Ubicación preferida",
      "Tamaño aproximado del proyecto",
      "Preferencias de color",
      "Conceptos de gran escala",
      "Viabilidad del diseño y próximos pasos",
    ],
    consultBadge: "COMIENZA CON UNA CONSULTA GRATIS.",
    consultDisclaimer:
      "Una consulta no significa que una cita de tatuaje quede confirmada automáticamente.",
    consultCta: "ESCRIBIR A DAVID",
    stepsHeading: "DE LA IDEA A LA TINTA.",
    steps: [
      {
        step: "PASO 01",
        title: "INICIA LA CONVERSACIÓN",
        desc: 'Envía la palabra "TATTOO" por mensaje directo en Instagram o escribe a David por WhatsApp.',
      },
      {
        step: "PASO 02",
        title: "CONSULTA GRATUITA",
        desc: "Conversa sobre tu concepto, tatuaje previo si aplica, ubicación, tamaño y estilo preferido.",
      },
      {
        step: "PASO 03",
        title: "ASEGURA TU RESERVA",
        desc: "Se requiere un depósito no reembolsable de $300 para asegurar la reserva. Confirma las instrucciones de pago y detalles directamente con David.",
      },
      {
        step: "PASO 04",
        title: "HAZ REALIDAD TU IDEA",
        desc: "Una vez confirmados los detalles y la cita, prepárate para tu sesión de tatuaje personalizada.",
      },
    ],
    bookHeading: "CREEMOS ALGO PERSONAL.",
    bookSub:
      "¿Tienes una idea, necesitas un coverup o planeas un tatuaje de gran escala? Contacta a David y comienza con una consulta gratuita.",
    bookWhatsappBtn: "RESERVAR POR WHATSAPP",
    bookIgBtn: 'ENVÍA "TATTOO" EN INSTAGRAM',
    bookAreaNote:
      "Sirviendo al Bronx, Manhattan, el área metropolitana de Nueva York y Nueva Jersey.",
    mapLinkLabel: "Ver dirección del estudio en Google Maps",
    igHeading: "SIGUE EL ARTE. DESCUBRE EL PROCESO.",
    igSub:
      "Explora trabajos recientes, transformaciones, piezas a todo color y proyectos de gran escala.",
    igFollowBtn: "SEGUIR A @KINGDAVID_TATTOO",
    igNote:
      "* Imágenes de referencia mostradas; actualízalas con el trabajo real de @kingdavid_tattoo.",
    faqHeading: "PREGUNTAS FRECUENTES",
    faqs: [
      {
        q: "¿David ofrece consultas gratuitas?",
        a: "Sí. Las consultas gratuitas están disponibles para conversar sobre conceptos y explorar cómo los diseños se adaptan a tu piel y ubicación.",
      },
      {
        q: "¿David se especializa en coverups?",
        a: "Sí. Los tatuajes coverup son una de sus especialidades. Cada tatuaje existente debe evaluarse para determinar opciones adecuadas.",
      },
      {
        q: "¿David realiza tatuajes a todo color?",
        a: "Sí. El trabajo a todo color es una de sus especialidades principales.",
      },
      {
        q: "¿David acepta proyectos grandes?",
        a: "Sí. Su trabajo incluye proyectos de gran escala como mangas completas y piezas en la pierna.",
      },
      {
        q: "¿Cómo reservo una cita?",
        a: 'Envía "TATTOO" por DM en Instagram o contacta a David por WhatsApp al 347-480-9563.',
      },
      {
        q: "¿Hay depósito para reservar?",
        a: "Se requiere un depósito no reembolsable de $300 para asegurar la reserva. Contacta a David directamente para instrucciones de pago y detalles.",
      },
      {
        q: "¿Dónde está ubicado el estudio?",
        a: "La dirección del estudio proporcionada es 5227 Broadway, Bronx, NY 10463.",
      },
      {
        q: "¿Qué zonas atiende David?",
        a: "David atiende el Bronx, Manhattan, el área de Nueva York y Nueva Jersey.",
      },
      {
        q: "¿Puedo llevar mi propia inspiración?",
        a: "Sí. Comparte tus imágenes de referencia e ideas durante la consulta para conversar sobre el concepto y su viabilidad.",
      },
    ],
    finalTitle: "TU PRÓXIMO TATUAJE COMIENZA AQUÍ.",
    finalSub:
      "Trae tus ideas. Conversa sobre tu visión. Crea algo que quede contigo.",
    finalPrimary: "AGENDA TU CONSULTA GRATIS",
    finalSecondary: "SEGUIR A @KINGDAVID_TATTOO",
    footerTagline:
      "Coverups personalizados. Arte a todo color. Proyectos de gran escala.",
    footerQuick: "Enlaces",
    footerStudio: "Estudio",
    footerContact: "Contacto",
    footerArea: "Área de Servicio",
    footerAreaList: "Bronx · Manhattan · Nueva York · Nueva Jersey",
    copyright: "© 2026 King David Tattoo. Todos los derechos reservados.",
  },
};

export function App() {
  const [lang, setLang] = useState<Lang>("EN");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCat, setActiveCat] = useState<CategoryKey>("All Work");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const t = COPY[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const visibleItems =
    activeCat === "All Work"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCat);

  const activeLightboxItem =
    lightboxIdx !== null && visibleItems[lightboxIdx]
      ? visibleItems[lightboxIdx]
      : null;

  const stepPrev = () => {
    if (lightboxIdx === null || visibleItems.length === 0) return;
    setLightboxIdx(
      (lightboxIdx - 1 + visibleItems.length) % visibleItems.length
    );
  };

  const stepNext = () => {
    if (lightboxIdx === null || visibleItems.length === 0) return;
    setLightboxIdx((lightboxIdx + 1) % visibleItems.length);
  };

  return (
    <div className="min-h-screen bg-[#070708] text-[#F5F6F8] selection:bg-[#9E1B2B] selection:text-white overflow-x-clip">
      {/* 1. Sticky Navigation Bar */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b ${
          scrolled
            ? "bg-[#070708]/95 backdrop-blur-md border-[#262A33] py-3.5 shadow-2xl"
            : "bg-transparent border-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between gap-3">
          <div className="hidden sm:block">
            <KingDavidLogo />
          </div>
          <div className="sm:hidden">
            <KingDavidLogo compact />
          </div>

          <nav className="hidden xl:flex items-center gap-6">
            {t.nav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-body text-xs uppercase tracking-[0.15em] text-[#A3A8B3] hover:text-[#F5F6F8] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            {/* EN | ES Toggle */}
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center rounded-sm bg-[#17191E] border border-[#262A33] p-0.5 font-body text-[11px] font-semibold"
            >
              {(["EN", "ES"] as Lang[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`px-2.5 py-1 rounded-sm transition-colors ${
                    lang === code
                      ? "bg-[#9E1B2B] text-white"
                      : "text-[#A3A8B3] hover:text-[#F5F6F8]"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#9E1B2B] hover:bg-[#C42337] text-white font-body text-xs font-semibold uppercase tracking-[0.14em] px-4 py-2.5 rounded-sm transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{t.navCta}</span>
            </a>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(lang === "EN" ? "ES" : "EN")}
              aria-label="Switch language between English and Spanish"
              className="inline-flex items-center gap-1 bg-[#17191E] border border-[#262A33] text-[#F5F6F8] font-body text-[11px] font-semibold px-2.5 py-1.5 rounded-sm"
            >
              <Globe className="w-3 h-3 text-[#C42337]" />
              <span>{lang}</span>
            </button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#9E1B2B] text-white font-body text-[11px] font-semibold uppercase tracking-wider px-3 py-2 rounded-sm"
            >
              WhatsApp
            </a>
            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#F5F6F8] hover:text-[#C42337]"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[#111215] border-b border-[#262A33] overflow-hidden"
            >
              <div className="px-6 py-6 flex flex-col gap-3">
                {t.nav.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-body text-sm uppercase tracking-[0.14em] text-[#A3A8B3] hover:text-[#F5F6F8] py-2 border-b border-[#262A33]"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-2 bg-[#9E1B2B] text-white font-body text-xs font-semibold uppercase tracking-[0.14em] py-3.5 rounded-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.navCta}</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&w=1920&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070708] via-[#070708]/85 to-[#070708]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070708] via-transparent to-[#070708]/60" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
            className="max-w-3xl"
          >
            <p className="font-body text-xs font-semibold uppercase tracking-[0.24em] text-[#C42337] mb-4">
              {t.heroLabel}
            </p>

            <h1 className="font-heading font-bold uppercase text-4xl sm:text-6xl lg:text-7xl leading-[1.03] text-[#F5F6F8] mb-6">
              {t.heroTitle}
            </h1>

            <p className="font-body text-base sm:text-lg text-[#A3A8B3] max-w-xl leading-relaxed mb-8">
              {t.heroSub}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#9E1B2B] hover:bg-[#C42337] text-white font-body text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-7 py-4 rounded-sm transition-all"
              >
                <span>{t.heroPrimary}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center gap-2 bg-[#17191E]/90 hover:bg-[#20232B] border border-[#262A33] text-[#F5F6F8] font-body text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-7 py-4 rounded-sm transition-all"
              >
                {t.heroSecondary}
              </a>
            </div>

            <p className="font-body text-xs uppercase tracking-[0.2em] text-[#A3A8B3] flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#C42337]" />
              <span>{t.heroLoc}</span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* 3. Signature Specialties */}
      <section
        id="specialties"
        className="py-24 bg-[#111215] border-y border-[#262A33]"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="max-w-2xl mb-14">
            <h2 className="font-heading font-bold uppercase text-3xl sm:text-5xl text-[#F5F6F8]">
              {t.specHeading}
            </h2>
            <p className="font-body text-sm text-[#A3A8B3] mt-3 leading-relaxed">
              {t.specSub}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {t.specs.map((spec) => (
              <article
                key={spec.title}
                className="group rounded-sm bg-[#17191E] border border-[#262A33] hover:border-[#9E1B2B] overflow-hidden flex flex-col transition-all"
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src={spec.image}
                    alt={spec.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-heading font-bold uppercase text-2xl text-[#F5F6F8]">
                    {spec.title}
                  </h3>
                  <p className="font-body text-sm text-[#A3A8B3] mt-3 leading-relaxed flex-1">
                    {spec.desc}
                  </p>
                  <a
                    href={spec.href}
                    className="mt-6 pt-4 border-t border-[#262A33] inline-flex items-center justify-between font-body text-xs font-semibold uppercase tracking-[0.15em] text-[#C42337] hover:text-[#F5F6F8] transition-colors"
                  >
                    <span>{spec.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Tattoo Portfolio — The Main Attraction */}
      <section id="portfolio" className="py-24 bg-[#070708]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <h2 className="font-heading font-bold uppercase text-3xl sm:text-5xl text-[#F5F6F8]">
                {t.portHeading}
              </h2>
              <p className="font-body text-sm sm:text-base text-[#A3A8B3] mt-2.5 max-w-xl">
                {t.portSub}
              </p>
              <p className="font-body text-xs text-[#A3A8B3]/75 mt-1.5">
                {t.portNote}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCat(cat);
                    setLightboxIdx(null);
                  }}
                  className={`font-body text-xs px-3.5 py-2 rounded-sm border transition-all ${
                    activeCat === cat
                      ? "bg-[#9E1B2B] border-[#9E1B2B] text-white font-semibold"
                      : "bg-[#17191E] border-[#262A33] text-[#A3A8B3] hover:text-[#F5F6F8]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {visibleItems.map((piece, i) => (
              <motion.div
                layout
                key={piece.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                onClick={() => setLightboxIdx(i)}
                className="break-inside-avoid group relative rounded-sm overflow-hidden bg-[#17191E] border border-[#262A33] cursor-pointer"
              >
                <img
                  src={piece.image}
                  alt={lang === "EN" ? piece.titleEn : piece.titleEs}
                  loading="lazy"
                  className={`w-full object-cover group-hover:scale-105 transition-transform duration-500 ${
                    i % 2 === 0 ? "h-80" : "h-96"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070708] via-[#070708]/20 to-transparent" />
                <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-sm bg-[#070708]/85 border border-[#262A33] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4 text-[#F5F6F8]" />
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="font-body text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C42337]">
                    {piece.category}
                  </span>
                  <h3 className="font-heading font-semibold text-xl text-[#F5F6F8] mt-0.5">
                    {lang === "EN" ? piece.titleEn : piece.titleEs}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-14 p-8 rounded-sm bg-[#111215] border border-[#262A33] flex flex-col sm:flex-row items-center justify-between gap-6">
            <h3 className="font-heading font-bold uppercase text-2xl sm:text-3xl text-[#F5F6F8]">
              {t.portCtaPrompt}
            </h3>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-2 bg-[#9E1B2B] hover:bg-[#C42337] text-white font-body text-xs font-semibold uppercase tracking-[0.15em] px-7 py-3.5 rounded-sm transition-all"
            >
              <span>{t.portCtaBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox with Prev / Next Navigation */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-50 bg-[#070708]/95 backdrop-blur-md flex items-center justify-center p-4"
          >
            <button
              type="button"
              aria-label="Close lightbox"
              onClick={() => setLightboxIdx(null)}
              className="absolute top-6 right-6 p-2 rounded-sm bg-[#17191E] border border-[#262A33] text-[#F5F6F8] hover:text-[#C42337]"
            >
              <X size={22} />
            </button>

            {visibleItems.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous piece"
                  onClick={(e) => {
                    e.stopPropagation();
                    stepPrev();
                  }}
                  className="absolute left-4 sm:left-8 p-2.5 rounded-sm bg-[#17191E] border border-[#262A33] text-[#F5F6F8] hover:border-[#9E1B2B]"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  type="button"
                  aria-label="Next piece"
                  onClick={(e) => {
                    e.stopPropagation();
                    stepNext();
                  }}
                  className="absolute right-4 sm:right-8 p-2.5 rounded-sm bg-[#17191E] border border-[#262A33] text-[#F5F6F8] hover:border-[#9E1B2B]"
                >
                  <ChevronRight size={22} />
                </button>
              </>
            )}

            <motion.div
              key={activeLightboxItem.id}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full rounded-sm overflow-hidden bg-[#17191E] border border-[#262A33]"
            >
              <img
                src={activeLightboxItem.image}
                alt={
                  lang === "EN"
                    ? activeLightboxItem.titleEn
                    : activeLightboxItem.titleEs
                }
                className="w-full max-h-[75vh] object-cover"
              />
              <div className="p-5">
                <span className="font-body text-[10px] uppercase tracking-widest text-[#C42337]">
                  {activeLightboxItem.category}
                </span>
                <p className="font-heading font-bold text-2xl text-[#F5F6F8]">
                  {lang === "EN"
                    ? activeLightboxItem.titleEn
                    : activeLightboxItem.titleEs}
                </p>
                <p className="font-body text-xs text-[#A3A8B3] mt-1">
                  {lang === "EN"
                    ? activeLightboxItem.noteEn
                    : activeLightboxItem.noteEs}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5. Coverup Transformations */}
      <section
        id="coverups"
        className="py-24 bg-[#111215] border-y border-[#262A33]"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <img
              src="https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&w=1000&q=80"
              alt="Custom coverup tattoo transformation"
              loading="lazy"
              className="w-full h-[440px] object-cover rounded-sm border border-[#262A33]"
            />
          </div>

          <div className="lg:col-span-6">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-[#C42337]">
              Coverup Specialty
            </span>
            <h2 className="font-heading font-bold uppercase text-3xl sm:text-5xl text-[#F5F6F8] mt-2 leading-[1.04]">
              {t.covHeading}
            </h2>
            <p className="font-body text-sm sm:text-base text-[#A3A8B3] mt-4 leading-relaxed">
              {t.covDesc}
            </p>

            <ul className="mt-6 space-y-2.5 font-body text-sm text-[#F5F6F8]">
              {t.covBullets.map((b) => (
                <li key={b} className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#C42337] shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <p className="font-body text-xs text-[#A3A8B3] mt-5 leading-relaxed bg-[#17191E] border border-[#262A33] p-3.5 rounded-sm">
              {t.covNote}
            </p>

            <div className="mt-7">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#9E1B2B] hover:bg-[#C42337] text-white font-body text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] px-8 py-4 rounded-sm transition-all"
              >
                <span>{t.covCta}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Large-Scale Tattoo Projects */}
      <section id="large-scale" className="py-24 bg-[#070708]">
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-[#C42337]">
              Sleeves &amp; Large Compositions
            </span>
            <h2 className="font-heading font-bold uppercase text-3xl sm:text-5xl text-[#F5F6F8] mt-2 leading-[1.04]">
              {t.lgHeading}
            </h2>
            <p className="font-body text-sm sm:text-base text-[#A3A8B3] mt-4 leading-relaxed">
              {t.lgSub}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6 font-body text-sm">
              {t.lgItems.map((item) => (
                <div
                  key={item}
                  className="p-3.5 rounded-sm bg-[#17191E] border border-[#262A33] text-[#F5F6F8]"
                >
                  {item}
                </div>
              ))}
            </div>

            <p className="font-body text-xs text-[#A3A8B3] mt-5">
              {t.lgNote}
            </p>

            <div className="mt-7">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#9E1B2B] hover:bg-[#C42337] text-white font-body text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] px-8 py-4 rounded-sm transition-all"
              >
                <span>{t.lgCta}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1568515045052-f9a854d70bfd?auto=format&fit=crop&w=900&q=80"
              alt="Large sleeve tattoo composition"
              loading="lazy"
              className="w-full h-96 object-cover rounded-sm border border-[#262A33]"
            />
            <img
              src="https://images.unsplash.com/photo-1580130732478-4e339fb33746?auto=format&fit=crop&w=900&q=80"
              alt="Large leg piece tattoo framing"
              loading="lazy"
              className="w-full h-96 object-cover rounded-sm border border-[#262A33] mt-6"
            />
          </div>
        </div>
      </section>

      {/* 7. About the Artist — David Hernández */}
      <section
        id="about"
        className="py-24 bg-[#111215] border-y border-[#262A33]"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <img
              src="https://images.unsplash.com/photo-1590246814883-57764fe842a6?auto=format&fit=crop&w=900&q=80"
              alt="David Hernández — King David Tattoo"
              loading="lazy"
              className="w-full h-[430px] object-cover rounded-sm border border-[#262A33]"
            />
          </div>

          <div className="lg:col-span-7">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-[#C42337]">
              David Hernández · King David Tattoo
            </span>
            <h2 className="font-heading font-bold uppercase text-3xl sm:text-5xl text-[#F5F6F8] mt-2 leading-[1.04]">
              {t.aboutHeading}
            </h2>
            <div className="space-y-4 font-body text-sm sm:text-base text-[#A3A8B3] mt-5 leading-relaxed">
              <p>{t.aboutP1}</p>
              <p>{t.aboutP2}</p>
              <p>{t.aboutP3}</p>
            </div>

            <div className="flex flex-wrap gap-3 mt-7 font-body text-xs font-semibold uppercase tracking-wider">
              {t.aboutHighlights.map((h) => (
                <span
                  key={h}
                  className="px-4 py-2 rounded-sm bg-[#17191E] border border-[#262A33] text-[#F5F6F8]"
                >
                  {h}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. The Consultation Experience */}
      <section className="py-24 bg-[#070708]">
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-[#C42337]">
              {t.consultBadge}
            </span>
            <h2 className="font-heading font-bold uppercase text-3xl sm:text-5xl text-[#F5F6F8] mt-2 leading-[1.04]">
              {t.consultHeading}
            </h2>
            <p className="font-body text-sm sm:text-base text-[#A3A8B3] mt-4 leading-relaxed">
              {t.consultSub}
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-6 font-body text-sm text-[#F5F6F8]">
              {t.consultTopics.map((topic) => (
                <li
                  key={topic}
                  className="flex items-center gap-2.5 p-3 rounded-sm bg-[#17191E] border border-[#262A33]"
                >
                  <Check className="w-4 h-4 text-[#C42337] shrink-0" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>

            <p className="font-body text-xs text-[#A3A8B3] mt-5">
              {t.consultDisclaimer}
            </p>

            <div className="mt-7">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#9E1B2B] hover:bg-[#C42337] text-white font-body text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] px-8 py-4 rounded-sm transition-all"
              >
                <span>{t.consultCta}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <img
              src="https://images.unsplash.com/photo-1562962230-16e4623d3636?auto=format&fit=crop&w=900&q=80"
              alt="Custom tattoo planning and studio detail"
              loading="lazy"
              className="w-full h-[420px] object-cover rounded-sm border border-[#262A33]"
            />
          </div>
        </div>
      </section>

      {/* 9. How Booking Works */}
      <section className="py-24 bg-[#111215] border-y border-[#262A33]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <h2 className="font-heading font-bold uppercase text-3xl sm:text-5xl text-[#F5F6F8] mb-12">
            {t.stepsHeading}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.steps.map((s) => (
              <div
                key={s.step}
                className="p-6 rounded-sm bg-[#17191E] border border-[#262A33] hover:border-[#9E1B2B] transition-colors"
              >
                <span className="font-body text-xs font-bold uppercase tracking-[0.2em] text-[#C42337]">
                  {s.step}
                </span>
                <h3 className="font-heading font-bold uppercase text-xl text-[#F5F6F8] mt-2">
                  {s.title}
                </h3>
                <p className="font-body text-xs sm:text-sm text-[#A3A8B3] mt-2.5 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Booking & Contact Section */}
      <section id="booking" className="py-24 bg-[#070708]">
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-[#C42337]">
              WhatsApp &amp; Instagram Booking
            </span>
            <h2 className="font-heading font-bold uppercase text-3xl sm:text-5xl text-[#F5F6F8] mt-2 leading-[1.04]">
              {t.bookHeading}
            </h2>
            <p className="font-body text-sm sm:text-base text-[#A3A8B3] mt-4 max-w-xl leading-relaxed">
              {t.bookSub}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-[#9E1B2B] hover:bg-[#C42337] text-white font-body text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] px-8 py-4 rounded-sm transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.bookWhatsappBtn} (347-480-9563)</span>
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#17191E] hover:bg-[#20232B] border border-[#262A33] text-[#F5F6F8] font-body text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] px-8 py-4 rounded-sm transition-all"
              >
                <InstagramIcon className="w-4 h-4 text-[#C42337]" />
                <span>{t.bookIgBtn}</span>
              </a>
            </div>

            <p className="font-body text-xs text-[#A3A8B3] mt-6">
              {t.bookAreaNote}
            </p>
          </div>

          <div className="lg:col-span-5 p-7 rounded-sm bg-[#17191E] border border-[#262A33]">
            <div className="flex items-center gap-2 text-[#C42337] font-body text-xs font-semibold uppercase tracking-[0.2em] mb-3">
              <MapPin className="w-4 h-4" />
              <span>{t.footerStudio}</span>
            </div>
            <p className="font-heading font-bold text-2xl text-[#F5F6F8]">
              {STUDIO_ADDRESS}
            </p>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.15em] text-[#C42337] hover:text-[#F5F6F8] transition-colors"
            >
              <span>{t.mapLinkLabel}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* 11. Instagram Integration */}
      <section className="py-20 bg-[#111215] border-y border-[#262A33]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.22em] text-[#C42337]">
                <InstagramIcon className="w-4 h-4" />
                <span>@kingdavid_tattoo</span>
              </div>
              <h2 className="font-heading font-bold uppercase text-3xl sm:text-5xl text-[#F5F6F8] mt-2">
                {t.igHeading}
              </h2>
              <p className="font-body text-sm text-[#A3A8B3] mt-2 max-w-xl">
                {t.igSub}
              </p>
              <p className="font-body text-xs text-[#A3A8B3]/75 mt-1">
                {t.igNote}
              </p>
            </div>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-2 bg-[#17191E] hover:bg-[#9E1B2B] border border-[#262A33] hover:border-[#9E1B2B] text-white font-body text-xs font-semibold uppercase tracking-[0.15em] px-6 py-3.5 rounded-sm transition-all"
            >
              <InstagramIcon className="w-4 h-4" />
              <span>{t.igFollowBtn}</span>
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {PORTFOLIO_ITEMS.slice(0, 4).map((tile) => (
              <a
                key={tile.id}
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative h-64 rounded-sm overflow-hidden bg-[#17191E] border border-[#262A33]"
              >
                <img
                  src={tile.image}
                  alt={lang === "EN" ? tile.titleEn : tile.titleEs}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070708]/90 via-transparent to-transparent" />
                <span className="absolute bottom-3.5 left-4 right-4 font-body text-xs text-[#F5F6F8]">
                  {lang === "EN" ? tile.titleEn : tile.titleEs}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 12. FAQ Section */}
      <section id="faq" className="py-24 bg-[#070708]">
        <div className="max-w-3xl mx-auto px-5 md:px-8">
          <h2 className="font-heading font-bold uppercase text-3xl sm:text-5xl text-[#F5F6F8] text-center mb-12">
            {t.faqHeading}
          </h2>

          <div className="space-y-3">
            {t.faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-sm bg-[#17191E] border border-[#262A33] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-5 text-left"
                  >
                    <span className="font-heading font-semibold text-lg sm:text-xl text-[#F5F6F8] pr-4">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#C42337] shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 font-body text-sm text-[#A3A8B3] leading-relaxed border-t border-[#262A33] pt-4">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 13. Final Call-to-Action Section */}
      <section className="relative py-28 overflow-hidden border-t border-[#262A33]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1590246814883-57764fe842a6?auto=format&fit=crop&w=1920&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-[#070708]/85" />
        <div className="relative z-10 max-w-4xl mx-auto px-5 md:px-8 text-center">
          <h2 className="font-heading font-bold uppercase text-4xl sm:text-6xl text-[#F5F6F8] leading-[1.03]">
            {t.finalTitle}
          </h2>
          <p className="font-body text-base sm:text-lg text-[#A3A8B3] mt-4">
            {t.finalSub}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#9E1B2B] hover:bg-[#C42337] text-white font-body text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] px-8 py-4 rounded-sm transition-all"
            >
              <span>{t.finalPrimary}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#17191E] hover:bg-[#20232B] border border-[#262A33] text-[#F5F6F8] font-body text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] px-8 py-4 rounded-sm transition-all"
            >
              <InstagramIcon className="w-4 h-4 text-[#C42337]" />
              <span>{t.finalSecondary}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 14. Footer */}
      <footer className="bg-[#070708] border-t border-[#262A33] pt-16 pb-10">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#262A33]">
            <div>
              <KingDavidLogo />
              <p className="font-body text-xs text-[#A3A8B3] leading-relaxed mt-4">
                {t.footerTagline}
              </p>
            </div>

            <div>
              <h4 className="font-body font-semibold uppercase text-xs tracking-[0.2em] text-[#F5F6F8] mb-4">
                {t.footerQuick}
              </h4>
              <ul className="space-y-2.5 font-body text-xs text-[#A3A8B3]">
                {t.nav.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="hover:text-[#F5F6F8] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-body font-semibold uppercase text-xs tracking-[0.2em] text-[#F5F6F8] mb-4">
                {t.footerStudio}
              </h4>
              <p className="font-body text-xs text-[#A3A8B3] leading-relaxed">
                5227 Broadway
                <br />
                Bronx, NY 10463
                <br />
                United States
              </p>
            </div>

            <div>
              <h4 className="font-body font-semibold uppercase text-xs tracking-[0.2em] text-[#F5F6F8] mb-4">
                {t.footerContact}
              </h4>
              <ul className="space-y-2 font-body text-xs text-[#A3A8B3]">
                <li>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F5F6F8] transition-colors"
                  >
                    WhatsApp: 347-480-9563
                  </a>
                </li>
                <li>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F5F6F8] transition-colors"
                  >
                    Instagram: @kingdavid_tattoo
                  </a>
                </li>
                <li className="pt-2 text-[#A3A8B3]/80">
                  <span className="block font-semibold uppercase text-[10px] tracking-[0.18em] text-[#C42337] mb-0.5">
                    {t.footerArea}
                  </span>
                  {t.footerAreaList}
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-xs text-[#A3A8B3]">
            <p>{t.copyright}</p>
            <p>David Hernández · King David Tattoo</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Booking Button */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message David on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 bg-[#9E1B2B] hover:bg-[#C42337] text-white font-body text-xs font-semibold uppercase tracking-wider px-4 py-3 rounded-sm shadow-2xl transition-transform hover:scale-105"
      >
        <MessageCircle className="w-4 h-4" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}

export default App;
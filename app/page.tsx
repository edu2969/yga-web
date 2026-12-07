import AIPanel from "@/components/AIPanel";
import CrystalSeed from "@/components/CrystalSeed";
import Image from "next/image";

const productInfoSections = [
  {
    id: "sg-metroruma",
    imagenes_marco: ["/brands/brand_2.png"],
    imgen_logo: "",
    titulo: "SG MetroRuma",
    texto:
      "Potencie al máximo sus sistemas de trato de madera, con gestión de producción y reporte en pantalla/celular.",
    subtexto: "Todo el panel de tu negocio, en tu celular o computadora.",
  },
  {
    id: "partysuite",
    imagenes_marco: ["/brands/brand_2_1.png", "/brands/brand_2_2.png", "/brands/brand_2_3.png",
      "/brands/brand_2_4.png", "/brands/brand_2_5.png", "/brands/brand_2_6.png",
      "/brands/brand_2_7.png", "/brands/brand_2_8.png"
    ],
    imgen_logo: "",
    titulo: "PartySuite",
    texto:
      "Gestione todo respecto a sus listas de invitados. En puerta, y con su rut u otro documento, revisa la asistencia de forma rápida, pudiendo chequear además, que tan efectivo es tu equipo en sus inscripciones.",
    subtexto: "Con ésto, las listas ordenadas, registradas y claras.",
  },
  {
    id: "WEB-dev",
    imagenes_marco: ["/brands/brand_3_1.png", "/brands/brand_3_2.png", "/brands/brand_3_3.png",
      "/brands/brand_3_6.png", "/brands/brand_3_7.png", "/brands/brand_3_8.png"
    ],
    imgen_logo: "",
    titulo: "WEB corporativos",
    texto:
      "Su acceso o vitrina desde la WEB la gestionamos y concretamos.",
    subtexto: "Acceda de forma eficiente y con estilo a su sitio corporativo. Permita que sus clientes lo encuentren.",
  },
  {
    id: "mathi-app",
    imagenes_marco: ["/brands/brand_4_1.png", "/brands/brand_4_2.png"],
    imgen_logo: "",
    titulo: "Mathi-App",
    texto:
      "Aprende matemáticas de forma interactiva y dinámica.",
    subtexto: "La educación matemática para todos.",
  },
  {
    id: "actionium",
    imagenes_marco: ["/brands/brand_5_1.png", "/brands/brand_5_2.png", "/brands/brand_5_3.png",
      "/brands/brand_5_4.png"
    ],
    imgen_logo: "",
    titulo: "Actionium",
    texto:
      "Gestiona tu cartera del futuro con herramientas de inversión y análisis inteligente. Actionium te proporciona insights en tiempo real para tomar decisiones financieras informadas.",
    subtexto: "Gestiona tu negocio del futuro.",
  },
  {
    id: "hardinero",
    imagenes_marco: ["/brands/brand_7_1.png", "/brands/brand_7_2.png", "/brands/brand_7_3.png",
      "/brands/brand_7_4.png", "/brands/brand_7_5.png", "/brands/brand_7_6.png"
    ],
    imgen_logo: "",
    titulo: "Hardinero",
    texto:
      "Domótica avanzada para cultivos inteligentes. Hardinero automatiza el control de temperatura, humedad, riego y nutrientes para optimizar la producción agrícola.",
    subtexto: "Agricultura inteligente y sostenible con tecnología IoT.",
  },
  {
    id: "womex",
    imagenes_marco: ["/brands/brand_1.png"],
    imgen_logo: "",
    titulo: "WOMEX",
    texto:
      "Gestione su negocio de comercio nacional/internacional. WOMEX consolida toda la información desde su acuerdo (contrato), pasando por el transporte, estadías, pagos y otros. Sea notificado en tiempo real de información crítica para su negocio.",
    subtexto:
      "Experimente la reportabilidad en tiempo real y ahorre decidiendo mejor respecto a sus clientes y productos críticos.",
  }
];

const quickPromptInfoSections = [
  {
    id: "who-we-are-1",
    marco: 2,
    layout: "vertical",
    nodo: <CrystalSeed size={200} className="who-we-are-crystal" />,
    titulo: "yGa Tecnologías",
    texto:
      "Años de desarrollo de sistemas de diversa escala e índole, nos inspira a resolver sus necesidades de manejo de la información.",
  },
  {
    id: "who-we-are-2",
    marco: 2,
    layout: "vertical",
    nodo: (
      <Image
        src="/yga-logo.png"
        alt="yGa"
        width={340}
        height={340}
        className="who-we-are-logo"
      />
    ),
    titulo: "Tecnologías al alcance",
    texto:
      "Experimente una solución para usted y no una solución para el mercado. Consideramos y mejoramos como hace usted las cosas.",
  },
  {
    id: "who-we-are-3",
    marco: 2,
    layout: "vertical",
    nodo: <Image
        src="/garantia.png"
        alt="yGa"
        width={340}
        height={340}
        className="who-we-are-logo"
      />,
    titulo: "Garantía de éxito",
    texto:
      "Cada proyecto es un desafío único. Cuénte con nuestra guía. Le ayudamos a simplificar toda complejidad en su negocio.",
  },
  {
    id: "who-we-are-4",
    marco: 2,
    layout: "vertical",
    nodo: (
      <Image
        src="/config.png"
        alt="yGa"
        width={340}
        height={340}
        className="who-we-are-logo"
      />
    ),
    titulo: "yGa",
    texto:
      "Flexibilidad en ajustes. En el tiempo, identificamos mejoras, y lo ayudamos a concretarlas a tiempo.",
  },
];

export default function Home() {
  return (
    <AIPanel
      sections={productInfoSections as never[]}
      quickPromptSections={quickPromptInfoSections as never[]}
    />
  );
}
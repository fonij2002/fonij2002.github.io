interface Product {
  title: string;
  description: string;
  href: string;
  image?: string;
  imageAlt?: string;
  tags: string[];
}

const base = import.meta.env.BASE_URL;

const productImage = (filename: string) => `${base}images/products/${filename}`;

const products: Product[] = [
  {
    title: "Tech Dictionary",
    description:
      "An open-source tech dictionary that turns my personal learning notes into plain-English explanations of concepts across programming, AI, and DevOps. Built for curious learners and product builders.",
    href: "https://fonij2002.github.io/tech-dictionary/",
    image: productImage("tech-dictionary.png"),
    imageAlt: "Tech Dictionary — an open-source programming and technology knowledge base",
    tags: ["Open Source", "Programming", "AI", "DevOps"],
  },
  {
    title: "Easy Starters",
    description:
      "A collection of opinionated, production-ready software foundations. Reusable templates for web apps, APIs, mobile applications, browser extensions, Python services, bots, and documentation sites.",
    href: "https://fonijbuild.github.io/easy-starters/",
    image: productImage("easy-starters.png"),
    imageAlt: "Easy Starters — production-ready software project templates",
    tags: ["Software Architecture", "TypeScript", "Python", "Developer Tools", "Open Source"],
  },
  {
    title: "Open-Source Software Alternative Finder",
    description:
      "Find and compare practical open-source alternatives to proprietary software based on platform, setup, use case, and trade-offs. Built to help people choose the right tools for their workflows.",
    href: "https://fonij2002.github.io/go-open-source/",
    image: productImage("go-open-source.png"),
    imageAlt: "Open-Source Software Alternative Finder — discover and compare open-source tools",
    tags: ["Open Source", "Product Engineering", "Software Discovery"],
  },
  {
    title: "Organizational Brain",
    description:
      "An AI-powered workflow platform that translates natural-language requests into structured operations within Odoo 19. Designed to make business workflows easier to interact with through AI.",
    href: "https://github.com/fonij2002/organizational-brain",
    tags: ["AI", "Odoo 19", "Django", "React Native", "Expo", "PostgreSQL"],
  },
];

export function getProducts(): Product[] {
  return products;
}


export interface Project {
  title: string;
  description: string;
  technologies: string[];
  images?: string[];
}

export const projects: Project[] = [
  {
    title: "Portfolio Website",
    description:
      "A personal portfolio website to showcase my skills, projects, and experiences. Built with React and TailwindCSS.",
    technologies: ["React.js", "TailwindCSS", "JavaScript"],
    images: [
      "https://i.imgur.com/O0Xqc0U.jpeg",
      "https://i.imgur.com/4s9pQML.jpeg",
      "https://i.imgur.com/juvm1ca.jpeg",
      "https://i.imgur.com/rNdWJB9.jpeg",
      "https://i.imgur.com/hX0GaHt.jpeg",
    ],
  },
  {
    title: "E-Konek",
    description:
      "A documentation-sharing platform for uploading and sharing PDFs with messages or subjects. Built using React.js with a focus on UI design and API integration.",
    technologies: ["React.js", "MySQL", "TailwindCSS"],
    images: [
      "https://i.imgur.com/6U0Vmvv.jpeg",
      "https://i.imgur.com/3VKKj1p.jpeg",
      "https://i.imgur.com/Bocgaeu.jpeg",
      "https://i.imgur.com/BCoOeNQ.jpeg",
      "https://i.imgur.com/Bzm6Uze.jpeg",
    ],
  },
  {
    title: "GoTryke",
    description:
      "Web storefront for a delivery app where users can log in, sign up, and view their transaction history. Responsible for UI design and integrating APIs for authentication and data management.",
    technologies: ["React.js", "MySQL"],
    images: [
      "https://i.imgur.com/OVLBjSU.jpeg",
      "https://i.imgur.com/qMZmaTF.jpeg",
      "https://i.imgur.com/5nYfh7i.jpeg",
      "https://i.imgur.com/otTdpqN.jpeg",
    ],
  },
  {
    title: "Dashride",
    description:
      "Built the front-end authentication system for a delivery app, including signup, login, OTP verification, and forgot password using React Native and API integration.",
    technologies: ["React Native", "MySQL"],
    images: [
      "https://i.imgur.com/z6zxMz6.png",
      "https://i.imgur.com/N1Pf16k.png",
      "https://i.imgur.com/ZvVMQqq.png",
    ],
  },
  {
    title: "Admin Platform",
    description:
      "An admin platform for managing affiliate and user accounts, with features like account activation/deactivation and viewing account details or past referrals. Worked on UI design, API integration for data fetching, and state management.",
    technologies: ["React.js", "MySQL", "TailwindCSS"],
    images: [
      "https://i.imgur.com/jVNuh3f.png",
      "https://i.imgur.com/Sfhagvr.png",
      "https://i.imgur.com/z3c2cdn.png",
      "https://i.imgur.com/zLu015w.png",
    ],
  },
  {
    title: "Time Tracker App",
    description:
      "An Electron JS-based app for tracking employee time in and time out, along with task status monitoring. Worked on user login/signup, verification, and API integration for fetching user data.",
    technologies: ["Electron.js"],
    images: [
      "https://i.imgur.com/wBkr1SM.png",
      "https://i.imgur.com/QkKdH3Y.png",
      "https://i.imgur.com/UO8noRS.png",
    ],
  },
  {
    title: "Hando",
    description:
      "Developed a WordPress site by recreating a ThemeForest template using Elementor. Emphasized precision in layout reproduction and maintaining responsive design across devices.",
    technologies: ["WordPress", "Elementor"],
    images: [
      "https://i.imgur.com/VNcejMG.jpeg",
      "https://i.imgur.com/ULbyjrY.jpeg",
      "https://i.imgur.com/6hhOibN.jpeg",
      "https://i.imgur.com/LLGP53Z.jpeg",
    ],
  },
  {
    title: "FourPaws",
    description:
      "Recreated a WordPress website template using Elementor based on a design from ThemeForest. Focused on accurately replicating the layout and styling to match the original template.",
    technologies: ["WordPress", "Elementor"],
    images: [
      "https://i.imgur.com/br3U3y1.jpeg",
      "https://i.imgur.com/0axY2f6.jpeg",
      "https://i.imgur.com/zHmC9WV.jpeg",
      "https://i.imgur.com/RMiMCga.jpeg",
    ],
  },
  {
    title: "Perfa",
    description:
      "Developed custom Shopify homepage and product page templates using reusable sections and blocks, featuring modern, conversion-focused designs to enhance the customer shopping experience. Implemented SEO-friendly content and optimized scripts and images to improve page performance and loading speed.",
    technologies: ["Shopify", "Liquid"],
    images: [
      "https://i.imgur.com/Ez0XVsn.jpeg",
      "https://i.imgur.com/QBpOMI0.jpeg",
      "https://i.imgur.com/iuNsr4K.jpeg",
      "https://i.imgur.com/hnp3900.jpeg",
      "https://i.imgur.com/nfzA13X.jpeg",
    ],
  },
  {
    title: "Aero",
    description:
      "Customized a Shopify theme by creating custom sections and blocks, adding functional quantity selectors, building a product comparison section, and modifying the cart drawer. Worked on both the design and functionality to make the storefront more flexible and easier for customers to use.",
    technologies: ["Shopify", "Liquid"],
    images: [
      "https://i.imgur.com/LbLNJrO.jpeg",
      "https://i.imgur.com/nk1aiA4.jpeg",
      "https://i.imgur.com/VHzCx73.jpeg",
      "https://i.imgur.com/Vu80a5S.jpeg",
    ],
  },
  {
    title: "Shopify Inventory Monitor",
    description:
      "Built a PHP-based inventory monitoring system that tracks Shopify product availability and sends email notifications when products go out of stock or become available again. Integrated Shopify webhooks and GraphQL API to monitor inventory changes, with automated email notifications through SendGrid. Also developed a settings page for managing monitored brands and deployed the system to Render for staging before moving it to production.",
    technologies: ["PHP", "Shopify API", "GraphQL", "SendGrid", "Render"],
  },
];

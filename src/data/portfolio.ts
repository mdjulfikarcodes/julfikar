export const portfolio = {
  name: "Md Julfikar Ali",
  initials: "MJA",
  designation: "MERN Stack Developer",
  location: "Bangladesh",
  shortIntro:
    "I build responsive, accessible, and user-friendly web experiences with modern frontend technologies.",
  about:
    "I am a dedicated MERN Stack Developer who enjoys turning ideas into clean, useful digital experiences. My journey started with the fundamentals of the web and grew into building full-stack applications using React, Next.js, Node.js, and MongoDB. I enjoy solving problems, learning new tools, and improving the small details that make a product easy to use. Alongside my studies and internship, I love exploring design inspiration and spending quality time with my family and friends.",
  email: "julfikar0034@gmail.com",
  emailSubject: "Project inquiry — via your portfolio",
  emailBody:
    "Hi Julfikar,\r\n\r\nI found your portfolio and would like to talk about a project.\r\n\r\nWhat I have in mind:\r\n\r\n\r\nTimeline / budget (optional):\r\n\r\nThanks,\r\n",
  phone: "+8801701-862958",
  whatsapp: "8801701862958",
  whatsappDisplay: "+880 1701-862958",
  resumePath: "/resume.pdf",
  socials: {
    github: "https://github.com/mdjulfikarcodes",
    linkedin: "https://www.linkedin.com/in/md-julfikar-ali/",
    facebook: "https://www.facebook.com/mdjulfikarrabby",
  },
  skills: [
    { category: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React.js", "Next.js"] },
    { category: "Backend", items: ["Node.js", "Express.js", "REST APIs", "JWT Authentication"] },
    { category: "Database", items: ["MongoDB"] },
    { category: "Styling", items: ["Tailwind CSS", "Shadcn UI", "Responsive Design"] },
    { category: "Tools & Workflow", items: ["Git", "GitHub", "VS Code", "Postman", "Vercel"] }
  ],
  education: [
    {
      degree: "Diploma in Computer Science & Technology",
      institution: "Greenland Polytechnic Institute",
      year: "Ongoing (Expected 2026)",
      detail: "Currently pursuing a Diploma in CSE. Also doing an Industrial Internship to gain practical industry experience."
    }
  ],
  experience: [
    {
      role: "Independent Web Developer",
      company: "Self-Employed",
      period: "Present",
      detail: "Designed and built full-stack web applications, focusing on responsive UI layouts, secure authentication, REST API integration, and reusable component architecture."
    }
  ],
  projects: [
    {
      slug: "salonbook",
      name: "SalonBook",
      category: "Salon Appointment Platform",
      image: "/projects/SalonBook.svg",
      description: "A full-stack salon booking platform with separate customer and admin dashboards, featuring secure JWT authentication, service management, appointment booking, and Stripe payments.",
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Shadcn UI", "Better Auth", "Stripe", "Express.js", "MongoDB"],
      liveUrl: "https://salonbook-client-chi.vercel.app/",
      repoUrl: "https://github.com/mdjulfikarcodes/salonbook-client",
      challenges: [
        "Implemented robust role-based access control (RBAC) to keep Admin and Customer dashboards secure.",
        "Integrated Stripe Checkout and handled webhook verification to update payment statuses securely.",
        "Handled image uploads efficiently by sending base64 data to the backend via ImgBB API."
      ],
      improvements: [
        "Add automated email notifications for appointment confirmations and cancellations.",
        "Implement real-time appointment slot availability using WebSockets.",
        "Add an advanced analytics dashboard for salon owners to track revenue trends."
      ]
    },
    {
      slug: "creativo",
      name: "Creativo",
      category: "Studio Marketplace",
      image: "/projects/Creativo.svg",
      description: "A full-stack, peer-to-peer marketplace for the creative industry, connecting studio hosts with creators. Features secure authentication, booking management, and analytics dashboards.",
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Express.js", "MongoDB", "Better Auth", "JWT"],
      liveUrl: "https://creativo-frontend-one.vercel.app/",
      repoUrl: "https://github.com/mdjulfikarcodes/creativo-client",
      challenges: [
        "Solved cross-domain session persistence between Vercel and Render using HTTPOnly cookies.",
        "Engineered a custom MongoDB query to prevent double-booking by checking overlapping time slots.",
        "Handled Next.js Edge Runtime limitations by moving heavy session validation to client-side React hooks.",
        "Fixed MongoDB ObjectId vs String mismatch to ensure accurate dashboard statistics."
      ],
      improvements: [
        "Add a real-time chat system between hosts and creators.",
        "Integrate a location-based map view for browsing studios.",
        "Implement a recommendation engine based on user search history."
      ]
    },
    {
      slug: "bazar-dor",
      name: "BazarDor",
      category: "Market Price Dashboard",
      image: "/projects/BazarDor.svg",
      description: "A Bengali-first platform for tracking daily market prices. Features real-time price tickers, market-wise price comparisons, and secure authentication.",
      tech: ["Next.js 16", "TypeScript", "Tailwind CSS", "DaisyUI", "Better Auth", "MongoDB"],
      liveUrl: "https://bazar-dor.vercel.app/",
      repoUrl: "https://github.com/mdjulfikarcodes/bazar-dor",
      challenges: [
        "Building a fully Bengali-first UI with Bangla numbers and Noto Sans Bengali font.",
        "Managing session authentication with Google and GitHub OAuth using Better Auth.",
        "Implementing a real-time price ticker (Marquee) to show daily price changes dynamically."
      ],
      improvements: [
        "Add a user-specific wishlist to track favorite products.",
        "Implement a historical price chart using a charting library.",
        "Add push notifications when a specific product's price drops."
      ]
    }
  ]
};

export const emailHref = `mailto:${portfolio.email}?subject=${encodeURIComponent(
  portfolio.emailSubject
)}&body=${encodeURIComponent(portfolio.emailBody)}`;

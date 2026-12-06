/* ============================================================
   SARAH'S WEBSITE CONTENT — edit ONLY this file for text/settings.
   Keep the quotes "like this" and the commas at line ends.
   Photos: put files in the assets folder, then change the file name here.
   Leave an image as "" (empty) to show a labeled placeholder.
   ============================================================ */
const SITE = {

  /* ---------- COLORS & FONTS ---------- */
  theme: {
    ivory: "#F7F4EF", beige: "#D9CFC2", blue: "#A9B9C8",
    charcoal: "#343B45", white: "#FFFFFF", gold: "#C9A24B",
    headingFont: "Fraunces", bodyFont: "DM Sans"   // any Google Font name
  },

  /* ---------- SHOW / HIDE SECTIONS (true = show, false = hide) ---------- */
  show: { about:true, experience:true, services:true, tools:true, portfolio:true,
          certifications:true, education:true, testimonials:false, contact:true },

  /* ---------- PAGE INFO (browser tab + Google/social preview) ---------- */
  meta: {
    title: "Sarah Margareth Reyes | Administrative & Operations Support VA",
    description: "Reliable virtual assistance for smoother workflows and everyday business operations. Available for remote administrative support."
  },

  /* ---------- HERO ---------- */
  hero: {
    firstName: "Sarah Margareth", lastName: "Reyes",
    title: "VA | Administrative & Operations Support",
    headline: "Your Reliable Partner in Administrative & Operations Support",
    intro: "Reliable virtual assistance for smoother workflows and everyday business operations.",
    availability: "Available for Remote Administrative Support",
    button: "Let's Work Together",
    portrait: "",              // e.g. "assets/photos/headshot.jpg"
    background: "",            // optional blurred workspace photo
    marquee: ["Administrative Support","Operations Support","Document Management","Virtual Assistance","Research & Reporting"]
  },

  /* ---------- ABOUT ---------- */
  about: {
    heading: "About me",
    text: "I'm a detail-oriented professional with experience in virtual assistance, administrative coordination, and business operations. I'm skilled in loan file review, document management, client communication, and records organization. I'm comfortable with Microsoft Office, Google Workspace, and Canva, and I adapt easily to different business needs.",
    traits: ["Organized and detail-oriented","Reliable and dependable","Proactive and resourceful","Friendly and easy to work with"],
    photo1: "", photo2: "", background: ""
  },

  /* ---------- EXPERIENCE (add/remove/reorder blocks) ---------- */
  experience: {
    heading: "Experience",
    items: [
      { dates: "Nov–Dec 2026", role: "Setup Specialist / Account Manager", org: "WMB – Wholesale Mortgage Banking",
        points: ["Reviewed wholesale mortgage loan submissions for completeness and accuracy.",
                 "Identified missing documents, incorrect information, and discrepancies in borrower files.",
                 "Organized and verified loan documentation based on submission requirements.",
                 "Gained practical exposure to wholesale mortgage banking processes, loan documentation, and file requirements."] },
      { dates: "Feb–May 2026", role: "Administrative Support Intern", org: "Vision 2000 Feedmills Corp.",
        points: ["Provided administrative support across different departments.",
                 "Assisted with document organization, data entry, and records management.",
                 "Supported inventory monitoring, purchasing-related tasks, and report preparation.",
                 "Used Excel and Canva for administrative documents and presentations."] },
      { dates: "Dec 2025–Feb 2026", role: "Freelance Administrative Assistant", org: "Academic & Research Support",
        points: ["Assisted international student clients with organizing and reviewing academic and application documents.",
                 "Managed client records and coordinated document submissions.",
                 "Provided administrative support for thesis and research documentation."] }
    ]
  },

  /* ---------- SERVICES (add/remove/reorder blocks; layout alternates automatically) ---------- */
  services: {
    heading: "Services",
    items: [
      { title: "Administrative Support", image: "", points: ["General virtual assistance","Email and calendar management","Client communication and coordination","Day-to-day administrative tasks"] },
      { title: "Documentation & Records Management", image: "", points: ["Document preparation and organization","Data entry","File review and documentation","Records management"] },
      { title: "Operations & Business Support", image: "", points: ["Administrative coordination","Daily operational assistance","Task and activity monitoring","General business support"] },
      { title: "Research & Reporting", image: "", points: ["Information gathering","Research assistance","Report preparation","Presentation development"] },
      { title: "Specialized Support", image: "", points: ["Mortgage and loan documentation support","Basic Canva design","Document checking and organization"] }
    ]
  },

  /* ---------- TOOLS (logo = file in assets/logos, e.g. "word.svg") ---------- */
  tools: {
    heading: "Tools I work with",
    groups: [
      { name: "Microsoft Office", items: [ {n:"Microsoft Word",logo:""}, {n:"Microsoft Excel",logo:""} ] },
      { name: "Google Workspace", items: [ {n:"Google Docs",logo:""}, {n:"Google Sheets",logo:""}, {n:"Google Drive",logo:""}, {n:"Gmail",logo:""}, {n:"Google Calendar",logo:""}, {n:"Google Meet",logo:""} ] },
      { name: "Communication", items: [ {n:"Microsoft Teams",logo:""}, {n:"Zoom",logo:""} ] },
      { name: "Design & Editing", items: [ {n:"Canva",logo:""}, {n:"CapCut",logo:""} ] }
    ]
  },

  /* ---------- PORTFOLIO (add/remove/reorder; up to 6 images each) ---------- */
  portfolio: {
    heading: "Sample projects",
    label: "SELF-CREATED SAMPLE PROJECT",
    items: [
      { title: "Administrative & Operations Support",
        text: "A self-created sample project showing how daily activities, tasks, deadlines, follow-ups, and administrative records can be organized and monitored.",
        skills: ["Administrative organization","Data entry","Task monitoring","Records management"],
        images: ["","",""] },
      { title: "Document Management & Verification",
        text: "A self-created sample project showing how submitted, missing, and pending documents can be monitored and organized.",
        skills: ["Document organization","File review","Attention to detail","Records management"],
        images: ["","",""] },
      { title: "Information Research & Presentation Development",
        text: "A self-created sample project showing how information gathered from provided sources can be organized into clear summaries and professional presentation slides.",
        skills: ["Information gathering","Content organization","Presentation preparation","Basic Canva or PowerPoint"],
        images: ["","",""] }
    ]
  },

  /* ---------- CERTIFICATIONS (date: "" = hidden until you fill it in) ---------- */
  certifications: {
    heading: "Certifications",
    items: [
      { name: "Customer Relationship Management", issuer: "Coursera", date: "", image: "" },
      { name: "Teamwork Skills: Communicating Effectively in Groups", issuer: "Coursera", date: "", image: "" },
      { name: "Business Email", issuer: "HP", date: "", image: "" }
    ]
  },

  /* ---------- EDUCATION ---------- */
  education: {
    heading: "Education",
    degree: "Bachelor of Science in Business Administration",
    major: "Major in Operations Management",
    school: "Lyceum of the Philippines University – Batangas"
  },

  /* ---------- TESTIMONIALS (hidden; set show.testimonials true when you have REAL ones) ---------- */
  testimonials: { heading: "Kind words", items: [ /* { quote:"", name:"", company:"", photo:"" } */ ] },

  /* ---------- CONTACT & RESUME ---------- */
  contact: {
    heading: "Let's work together",
    message: "Looking for someone reliable to help keep your business organized and running smoothly? I'd be happy to support your team with your administrative and day-to-day operational needs.",
    email: "",                 // e.g. "sarah@example.com"
    whatsapp: "",              // digits with country code, e.g. "639171234567"
    background: ""
  },
  resume: { file: "assets/resume.pdf", button: "Download my resume" }  // upload a PDF with this exact name
};

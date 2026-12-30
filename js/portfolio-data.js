/* ==========================================================================
   Portfolio Configuration & Archive Manifest — Sai Karthik Kumar
   ========================================================================== */

window.SITE_CONFIG = {
  brandName: "Karthik",
  fullName: "Sai Karthik Kumar",
  role: "Graphic & Visual Designer",
  availability: "Available for Select Design Projects",
  email: "saikarthikgudivada@gmail.com",
  tools: "Adobe Photoshop, Adobe Illustrator, Figma",
  heroIntro:
    "Curated graphic design portfolio by Sai Karthik Kumar — bringing together brand logos, business cards, realistic mockups, vector illustrations, poster compositions, icon marks, and web page concepts.",
  aboutParagraph1:
    "I am Sai Karthik Kumar, a graphic designer focused on creating clean, memorable visual systems across brand identity, print collateral, vector illustration, and digital interfaces.",
  aboutParagraph2:
    "Every piece presented on this website comes directly from my original design archive, organized by discipline so each artwork can be inspected in its true proportions and context.",
  disciplines: [
    "Brand & Logo Design",
    "Business Cards & Print",
    "Presentation Mockups",
    "Vector Illustration",
    "Poster Design",
    "Iconography",
    "Web Interface Concepts"
  ],
  socials: [
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/sai-karthik-kumar-977956433?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    }
    // Add more social profiles anytime:
    // { label: "Behance", url: "https://www.behance.net/your-profile" },
    // { label: "Instagram", url: "https://www.instagram.com/your-profile" }
  ]
};

window.ASSET_ROOT = "./assets/Karthik";

window.PORTFOLIO_CATEGORIES = [
  {
    id: "cards-mockups",
    folderName: "Cards & Mockups",
    title: "Cards & Mockups",
    layout: "masonry",
    isTransparent: false,
    description:
      "Business card fronts, backs, and staged real-world brand presentation mockups exploring print finish, hierarchy, and tactile branding.",
    items: [
      { file: "mockup rr.jpg", title: "Rolls-Royce — Presentation Mockup", note: "Staged brand card presentation mockup.", featured: true },
      { file: "rolls royce fc psd img.jpg", title: "Rolls-Royce — Card Front Design", note: "Flat front-view business card layout." },
      { file: "mockup tech.jpg", title: "Tech Identity — Presentation Mockup", note: "Modern technology stationery mockup." },
      { file: "mockup res.jpg", title: "Restaurant — Brand Mockup", note: "Hospitality identity presentation mockup." },
      { file: "moukup ven.jpg", title: "VEN — Brand Mockup", note: "Identity collateral presentation mockup." },
      { file: "moukup hes.jpg", title: "HES — Brand Mockup", note: "Brand stationery mockup view." },
      { file: "herbal bc front view img.jpg", title: "Herbal Brand — Business Card Front", note: "Front-view botanical business card layout." },
      { file: "card b3 bc img.jpg", title: "Business Card — B3 (Back)", note: "Print business card reverse layout." },
      { file: "card b4 fc img.jpg", title: "Business Card — B4 (Front)", note: "Print business card front layout." },
      { file: "card b5  fc img.jpg", title: "Business Card — B5 (Front)", note: "Print business card front layout." },
      { file: "card d3 fc img.jpg", title: "Business Card — D3 (Front)", note: "Print business card front layout." }
    ]
  },
  {
    id: "logos",
    folderName: "Logos",
    title: "Logos",
    layout: "studio",
    isTransparent: true,
    description:
      "Original brand marks, wordmarks, and monogram explorations displayed on adjustable studio surfaces to preserve full legibility.",
    items: [
      { file: "sk logo.png", title: "SK — Monogram Logo", note: "Original monogram mark.", featured: true },
      { file: "CAFE.png", title: "Cafe — Brand Logo", note: "Hospitality brand mark." },
      { file: "LEO LOGO.png", title: "Leo — Brand Logo", note: "Emblem and typography identity." },
      { file: "organic.png", title: "Organic — Brand Logo", note: "Nature-inspired brand identity." }
    ]
  },
  {
    id: "web-pages",
    folderName: "Web pages",
    title: "Web pages",
    layout: "web",
    isTransparent: false,
    description:
      "Hero sections and landing page design concepts spanning footwear, gaming hardware, culinary storytelling, and flagship consumer tech.",
    items: [
      { file: "asus rog.jpg", title: "ASUS ROG — Web Concept", note: "Gaming hardware landing page concept.", featured: true },
      { file: "air jordens.jpg", title: "Air Jordan — Web Concept", note: "Footwear showcase landing page layout." },
      { file: "mac book web design.jpg", title: "MacBook — Product Web Design", note: "Minimal product showcase web layout." },
      { file: "biriyani.jpg", title: "Biryani — Culinary Web Concept", note: "Food & hospitality landing page layout." },
      { file: "flipkart aero.jpg", title: "Flipkart Aero — Web Concept", note: "E-commerce promotional web page design." }
    ]
  },
  {
    id: "vectors",
    folderName: "Vectors",
    title: "Vectors",
    layout: "masonry",
    isTransparent: true,
    description:
      "Custom vector illustrations and character compositions rendered cleanly with full original aspect ratios.",
    items: [
      { file: "cow boy.png", title: "Cowboy — Vector Artwork", note: "Detailed character vector illustration.", featured: true },
      { file: "wolf.png", title: "Wolf — Vector Illustration", note: "Stylized wildlife vector artwork." },
      { file: "friends.png", title: "Friends — Vector Illustration", note: "Character group vector illustration." },
      { file: "BM VS SM.png", title: "BM vs SM — Vector Illustration", note: "Dynamic duo vector artwork." }
    ]
  },
  {
    id: "posters",
    folderName: "Posters",
    title: "Posters",
    layout: "spotlight",
    isTransparent: true,
    description:
      "Large-format graphic poster design presented without cropping to preserve compositional framing and visual rhythm.",
    items: [
      { file: "SP.png", title: "SP — Poster Design", note: "Standalone graphic poster composition.", featured: true }
    ]
  },
  {
    id: "icons",
    folderName: "Icons",
    title: "Icons",
    layout: "studio",
    isTransparent: true,
    description:
      "Scalable icon and symbol craft presented in a dedicated specimen frame with light and dark surface inspection.",
    items: [
      { file: "logo.png", title: "Icon Mark — Logo Concept", note: "Standalone icon specimen.", featured: true }
    ]
  }
];

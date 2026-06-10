const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ---- NEWS DATA ----
const articles = [
  // INDIA
  {
    id: 1,
    category: "india",
    title: "PM Modi Invites Bangladesh PM Tarique Rahman to Visit India",
    summary:
      "Prime Minister Narendra Modi extended a formal invitation to Bangladesh's Prime Minister Tarique Rahman to visit India, aiming to strengthen bilateral ties between the two neighboring nations.",
    source: "NewsOnAir",
    date: "June 10, 2026",
    image: "https://picsum.photos/seed/india1/600/340",
    readTime: "3 min",
  },
  {
    id: 2,
    category: "india",
    title: "President Murmu Reviews International Fleet Review 2026 in Andhra Pradesh",
    summary:
      "President Droupadi Murmu presided over the International Fleet Review 2026 at the Andhra Pradesh coast, with naval vessels from over 30 countries participating in the grand maritime display.",
    source: "NewsOnAir",
    date: "June 10, 2026",
    image: "https://picsum.photos/seed/india2/600/340",
    readTime: "4 min",
  },
  {
    id: 3,
    category: "india",
    title: "Union Minister Says India to Lead Deep-Tech Sector in Next Decade",
    summary:
      "Union Education Minister Dharmendra Pradhan expressed confidence that India will not only meet its own technological needs, but also support all emerging economies in the Global South over the coming decade.",
    source: "NewsOnAir",
    date: "June 9, 2026",
    image: "https://picsum.photos/seed/india3/600/340",
    readTime: "5 min",
  },
  {
    id: 4,
    category: "india",
    title: "Budget Session of Parliament Concludes; Key Bills Passed",
    summary:
      "The Budget Session of Parliament concluded with the passage of the Appropriation Bill 2026. The Rajya Sabha also passed the Andhra Pradesh Reorganisation (Amendment) Bill during the final day of proceedings.",
    source: "NewsOnAir",
    date: "June 8, 2026",
    image: "https://picsum.photos/seed/india4/600/340",
    readTime: "4 min",
  },

  // WORLD
  {
    id: 5,
    category: "world",
    title: "Japanese PM Sanae Takaichi Resigns Amid Political Pressure",
    summary:
      "Japanese Prime Minister Sanae Takaichi announced her resignation, triggering a leadership race within the Liberal Democratic Party. The move comes amid growing criticism over economic policy and diplomatic challenges.",
    source: "Reuters",
    date: "June 10, 2026",
    image: "https://picsum.photos/seed/world1/600/340",
    readTime: "4 min",
  },
  {
    id: 6,
    category: "world",
    title: "Russia's First Deputy PM Denis Manturov Visits New Delhi",
    summary:
      "First Deputy Prime Minister of Russia Denis Manturov arrived in New Delhi for high-level meetings with NSA Ajit Doval, Finance Minister Nirmala Sitharaman, and External Affairs Minister S. Jaishankar.",
    source: "ANI",
    date: "June 9, 2026",
    image: "https://picsum.photos/seed/world2/600/340",
    readTime: "3 min",
  },
  {
    id: 7,
    category: "world",
    title: "G7 Summit: India to Showcase Deep-Tech Innovations in France",
    summary:
      "India is set to display cutting-edge deep-tech innovations at the G7 Summit in France as part of the India-France Year of Innovation. The event marks a major step in India's push for global technology leadership.",
    source: "The Hindu",
    date: "June 8, 2026",
    image: "https://picsum.photos/seed/world3/600/340",
    readTime: "5 min",
  },

  // SPORTS
  {
    id: 8,
    category: "sports",
    title: "FIFA World Cup 2026 Trophy Unveiled in India During Three-Day Tour",
    summary:
      "The FIFA World Cup 2026 trophy kicked off its Indian leg of a global tour, drawing massive crowds in Mumbai and Delhi. The trophy tour celebrates India's growing passion for football ahead of the North America-hosted tournament.",
    source: "NewsOnAir",
    date: "June 10, 2026",
    image: "https://picsum.photos/seed/sports1/600/340",
    readTime: "3 min",
  },
  {
    id: 9,
    category: "sports",
    title: "ICC T20 World Cup: India Set to Face Netherlands in Group A Clash",
    summary:
      "The Indian cricket team gears up for their Group A match against the Netherlands in the ICC Men's T20 World Cup. Fans are expecting a dominant performance from the Indian side led by Rohit Sharma.",
    source: "BCCI",
    date: "June 10, 2026",
    image: "https://picsum.photos/seed/sports2/600/340",
    readTime: "4 min",
  },
  {
    id: 10,
    category: "sports",
    title: "BCCI Releases Full List of Finalised Players for IPL 2026 Auction",
    summary:
      "The Board of Control for Cricket in India has published the complete list of players shortlisted for the upcoming IPL 2026 mega auction. Over 800 players from 30 countries have registered, making it the biggest auction in IPL history.",
    source: "BCCI",
    date: "June 9, 2026",
    image: "https://picsum.photos/seed/sports3/600/340",
    readTime: "5 min",
  },

  // TECHNOLOGY
  {
    id: 11,
    category: "tech",
    title: "Ixigo Acquires Majority Stake in Brevistay for Rs 65.69 Crore",
    summary:
      "Travel tech platform Ixigo has acquired a majority stake in hotel booking platform Brevistay for Rs 65.69 crore, while also investing in two AI startups to accelerate its technology-led expansion strategy.",
    source: "Entrackr",
    date: "June 5, 2026",
    image: "https://picsum.photos/seed/tech1/600/340",
    readTime: "3 min",
  },
  {
    id: 12,
    category: "tech",
    title: "India-AI Impact Summit 2026 Concludes in New Delhi",
    summary:
      "The five-day India-AI Impact Summit 2026 wrapped up in New Delhi. Hailed as the first-ever global AI summit hosted in the Global South, the event positioned India as a key convenor in shaping the worldwide artificial intelligence agenda.",
    source: "NewsOnAir",
    date: "June 8, 2026",
    image: "https://picsum.photos/seed/tech2/600/340",
    readTime: "4 min",
  },
  {
    id: 13,
    category: "tech",
    title: "Lumiq Set to Raise Rs 50 Crore in Series B from Bajaj Finserv and Info Edge",
    summary:
      "Data analytics startup Lumiq is in advanced stages of closing a Rs 50 crore Series B funding round with participation from Bajaj Finserv and Info Edge, according to sources close to the deal.",
    source: "Entrackr",
    date: "June 6, 2026",
    image: "https://picsum.photos/seed/tech3/600/340",
    readTime: "3 min",
  },

  // BUSINESS
  {
    id: 14,
    category: "business",
    title: "India's Sports Technology Market Poised for Multibillion-Dollar Growth",
    summary:
      "A new industry analysis highlights that India's sports technology sector is on track for massive expansion, driven by Fantasy Sports platforms, digital ticketing, and a digitally savvy fan base that increasingly consumes content on multiple screens simultaneously.",
    source: "IBEF",
    date: "June 7, 2026",
    image: "https://picsum.photos/seed/biz1/600/340",
    readTime: "5 min",
  },
  {
    id: 15,
    category: "business",
    title: "Zepto Responds to Reports Linking It to ED's Parimatch Probe",
    summary:
      "Quick-commerce startup Zepto issued a formal statement responding to reports connecting it to the Enforcement Directorate's ongoing investigation into Parimatch's operations in India, calling the claims misleading.",
    source: "Entrackr",
    date: "June 5, 2026",
    image: "https://picsum.photos/seed/biz2/600/340",
    readTime: "3 min",
  },
  {
    id: 16,
    category: "business",
    title: "Panthera Growth Partners Leads $30 Million Series B in Innefu Labs",
    summary:
      "Cybersecurity and AI firm Innefu Labs has closed a $30 million Series B funding round led by Panthera Growth Partners, fueling the company's expansion into government security contracts and enterprise AI deployments.",
    source: "Entrackr",
    date: "June 5, 2026",
    image: "https://picsum.photos/seed/biz3/600/340",
    readTime: "4 min",
  },
];

// ---- ROUTES ----

// Get all articles (with optional category filter)
app.get("/api/news", (req, res) => {
  const { category } = req.query;
  if (category && category !== "all") {
    const filtered = articles.filter((a) => a.category === category);
    return res.json(filtered);
  }
  res.json(articles);
});

// Get single article
app.get("/api/news/:id", (req, res) => {
  const article = articles.find((a) => a.id === parseInt(req.params.id));
  if (!article) return res.status(404).json({ error: "Article not found" });
  res.json(article);
});

// Get categories
app.get("/api/categories", (req, res) => {
  res.json([
    { id: "all", label: "All News" },
    { id: "india", label: "India" },
    { id: "world", label: "World" },
    { id: "sports", label: "Sports" },
    { id: "tech", label: "Technology" },
    { id: "business", label: "Business" },
  ]);
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`BharatBuzz backend running at http://localhost:${PORT}`);
});

/* Update this file with verified details before publishing. Use empty arrays for sections you cannot substantiate yet. */
window.PORTFOLIO = {
  name: "Shubhanshu Ambshta",
  role: "Electronics & Communication Engineering student",
  location: "Amritsar / Ludhiana, Punjab, India",
  about: "I study Electronics & Communication Engineering at Guru Nanak Dev University, Amritsar. I built CircuitCheck for KiCad reviews and Raze to show how network protocols work. I’m interested in research that connects AI and electronics.",
  seeking: "internships and research opportunities in AI and software engineering",
  links: { instagram: "https://www.instagram.com/shubh.an.shu/", resume: "#", email: "shubhanshuambashta@gmail.com", linkedin: "https://www.linkedin.com/in/shubhanshu-ambshta/", github: "https://github.com/shubhanshuambashta-code" },
  skills: [
    { area: "Software", items: ["React", "TypeScript", "Python", "FastAPI", "Git"] },
    { area: "Project work", items: ["Browser extensions", "KiCad", "Geospatial visualization"] }
  ],
  projects: [
    {
      title: "CircuitCheck",
      category: "Electronics",
      description: "Review KiCad schematics and trace findings back to components and connections. Companion tools handle circuit simulator exports.",
      details: {
        features: [
          "KiCad workspace: review schematics and inspect the components and connections behind each finding.",
          "Tinkercad Circuits: inspect connectivity in an exported EAGLE board file.",
          "Wokwi: check an open project or import its diagram.json, then export proposed edits as a Wokwi diagram.",
          "Other simulator workflows: review Falstad/CircuitJS circuits and import exported data from SimulIDE, Proteus, or LTspice."
        ],
        stack: ["React", "TypeScript", "Python", "FastAPI", "KiCad CLI", "Chromium extension"]
      },
      year: "2026",
      source: "https://github.com/shubhanshuambashta-code/circuit-check",
      related: [
        { label: "Earlier KiCad version", url: "https://github.com/shubhanshuambashta-code/circuitcheck" },
        { label: "Tinkercad extension", url: "https://github.com/shubhanshuambashta-code/circuitcheck-tinkercad-extension" }
      ]
    },
    {
      title: "BhumiDrishti",
      category: "Geospatial",
      description: "Our Smart India Hackathon 2026 prototype maps land parcels and flags acquisition risks using demonstration data.",
      details: {
        features: [
          "Interactive map of land parcels",
          "Critical, High, and Monitor risk classifications",
          "Risk explanations and suggested next steps",
          "Dashboard for tracking parcel risk",
          "CSV and GeoJSON data ingestion",
          "Fallback architecture for prototype demonstrations"
        ],
        stack: ["React 18", "TypeScript", "Leaflet.js", "Chart.js", "Node.js", "Express", "PostgreSQL", "PostGIS", "Python", "Pandas", "GeoPandas", "Scikit-learn", "FastAPI", "Docker"],
        note: "We explored how land records, satellite data, and court documents could inform future versions."
      },
      year: "2026",
      demo: "https://shubhanshuambashta-code.github.io/BhumiDrishti/",
      source: "https://github.com/shubhanshuambashta-code/BhumiDrishti",
    },
    {
      title: "ProofPath AI",
      category: "Applied AI",
      description: "Turns documents from a consumer complaint into a timeline, source-linked claims, and an editable draft.",
      details: {
        features: ["Extracts evidence from text documents and supported uploads.", "Separates source-supported claims from unverified or contradicted claims.", "Checks quoted excerpts against the source text."],
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zod"]
      },
      year: "2026",
      source: "https://github.com/shubhanshuambashta-code/ProofPathAI"
    },
    {
      title: "Raze",
      category: "Networking",
      description: "Step through network exchanges and inspect the packet headers as they change.",
      details: {
        features: ["Step through animated protocol exchanges.", "Inspect packet and frame headers.", "Explore Ethernet, DNS, TCP, TLS, NAT, and more."],
        stack: ["React", "React Router", "Tailwind CSS", "Vite"]
      },
      year: "2026",
      source: "https://github.com/shubhanshuambashta-code/raze"
    },
    {
      title: "ESP32 Embedded Systems Journey",
      category: "Embedded systems",
      description: "Three ESP32 experiments: an LED status indicator, a Wi-Fi signal scanner, and an analog sensor prototype.",
      details: {
        features: ["Built an LED status indicator and a Wi-Fi RSSI scanner.", "Documented wiring, source code, and test results.", "Explored ADC readings and a Python classifier. The ADC reading needs further validation."],
        stack: ["ESP32", "GPIO", "Wi-Fi", "ADC", "Python"]
      },
      year: "2026",
      source: "https://github.com/shubhanshuambashta-code/ESP32-Embedded-Systems-Journey"
    },
    {
      title: "Touchy Desktop",
      category: "Desktop software",
      description: "A screen-aware desktop assistant that explains what is on screen and highlights the next step in an app.",
      details: {
        features: ["Ask questions about the current screen and get contextual guidance.", "Use a configured AI provider or a local Ollama model."],
        stack: ["Node.js", "Python", "Ollama"]
      },
      year: "2026",
      source: "https://github.com/shubhanshuambashta-code/Touchy-desktop"
    },
    {
      title: "Axiom",
      category: "Applied AI",
      description: "An evidence retrieval workspace and API that help AI agents find sources and return cited passages from web pages and PDFs.",
      details: {
        features: [
          "Search for sources, inspect their outlines, and open relevant passages.",
          "Ask a question or inspect a specific web page or text-layer PDF in the browser workspace.",
          "Connect AI clients to the retrieval tools through MCP."
        ],
        stack: ["Python", "FastAPI", "MCP"]
      },
      year: "2026",
      demo: "https://axiom-evidence-workspace.vercel.app/",
      source: "https://github.com/shubhanshuambashta-code/AXIOM"
    },
    {
      title: "ChessWin",
      category: "Browser extension",
      description: "ChessWin is a Chromium side panel for private chess practice that mirrors the board and shows Stockfish move suggestions.",
      tags: ["Browser extension"],
      details: {
        features: [
          "Shows suggested moves in chess notation and plain English, with a preview of the likely reply.",
          "Includes a local demo for practicing on a board you control.",
          "Fair-play warning: ChessWin is prohibited on Chess.com, Lichess, and other competitive chess sites. Use it only for private practice where engine assistance is explicitly allowed."
        ],
        stack: ["Chromium", "JavaScript", "Stockfish"]
      },
      year: "2026",
      source: "https://github.com/shubhanshuambashta-code/ChessWin"
    }
  ],
  certifications: [
    {
      title: "Hacknauts 2.0 — Third Place",
      issuer: "Guru Nanak Dev Engineering College (GNDEC), Ludhiana",
      date: "November 2026",
      type: "Award certificate",
      url: "https://lnkd.in/p/g6yn3yfi"
    },
    {
      title: "AI-Powered Precision Agriculture with LLMs and IoT",
      issuer: "Guru Nanak Dev University, Amritsar",
      date: "September 2026",
      type: "Workshop participation",
      url: "https://www.linkedin.com/posts/shubhanshu-ambshta-89438a264_artificialintelligence-iot-precisionagriculture-activity-7505885667273367552-5CSs"
    },
    {
      title: "Non-Conventional Substrates for Antenna Design",
      issuer: "IETE Chandigarh",
      date: "September 2026",
      type: "Webinar participation",
      url: "https://www.linkedin.com/posts/shubhanshu-ambshta-89438a264_certificate-of-participation-iete-technical-activity-7505517054339448832-4Psu"
    }
  ],
  achievements: [
    {
      title: "Hacknauts 2.0",
      placement: "3rd",
      scope: "National-level hackathon",
      description: "Guru Nanak Dev Engineering College, Ludhiana · November 2026"
    }
  ]
};

/** @param {string} title */
export function projectAnchor(title) {
  return "project-" + title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
}

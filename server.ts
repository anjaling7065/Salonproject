import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

let aiInstance: GoogleGenAI | null = null;

function getGemini(): GoogleGenAI | null {
  if (!aiInstance) {
    const key = process.env.GEMINI_API_KEY;
    // Check if the key is valid and not the example placeholder
    if (key && key !== "MY_GEMINI_API_KEY" && key.trim() !== "") {
      aiInstance = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    }
  }
  return aiInstance;
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT || 5173);

  app.use(express.json());

  // In-memory reviews store with backup file writing
  const REVIEWS_FILE = path.join(process.cwd(), "src", "data", "reviews.json");
  let reviews: any[] = [];

  // Seed default reviews if file doesn't exist
  const defaultReviews = [
    {
      id: "rev-1",
      serviceId: "hair-1",
      serviceName: "Bespoke Sculpting & Haircut",
      clientName: "Genevieve Dubois",
      clientEmail: "genevieve@example.com",
      rating: 5,
      comment: "Rudra is not merely a salon; it is a sacred sanctuary of taste. Elena's hair sculpt was life-changing, and the gold-infused hair spa felt like pure therapy.",
      expertId: "exp-1",
      expertName: "Elena Rostova",
      createdAt: new Date().toISOString()
    },
    {
      id: "rev-2",
      serviceId: "hair-2",
      serviceName: "Signature French Balayage",
      clientName: "Alexandra Sterling",
      clientEmail: "alexandra@example.com",
      rating: 5,
      comment: "The French Balayage from Marcus is divine. The color growth is incredibly organic, and I get endless compliments in New York and Paris alike.",
      expertId: "exp-2",
      expertName: "Marcus Vance",
      createdAt: new Date().toISOString()
    },
    {
      id: "rev-3",
      serviceId: "skin-1",
      serviceName: "Sovereign Cellular Facial",
      clientName: "Clara Sinclair",
      clientEmail: "clara@example.com",
      rating: 5,
      comment: "Mei Ling is an absolute wizard. Her cellular micro-current facial carved my cheekbones and completely revived my fatigued, jet-lagged skin.",
      expertId: "exp-3",
      expertName: "Mei Ling",
      createdAt: new Date().toISOString()
    }
  ];

  try {
    if (fs.existsSync(REVIEWS_FILE)) {
      const raw = fs.readFileSync(REVIEWS_FILE, "utf-8").trim();
      if (raw) {
        reviews = JSON.parse(raw);
      } else {
        reviews = [...defaultReviews];
        fs.writeFileSync(REVIEWS_FILE, JSON.stringify(reviews, null, 2), "utf-8");
      }
    } else {
      reviews = [...defaultReviews];
      fs.mkdirSync(path.dirname(REVIEWS_FILE), { recursive: true });
      fs.writeFileSync(REVIEWS_FILE, JSON.stringify(reviews, null, 2), "utf-8");
    }
  } catch (err) {
    console.error("Error reading/writing reviews file:", err);
    reviews = [...defaultReviews];
    fs.mkdirSync(path.dirname(REVIEWS_FILE), { recursive: true });
    fs.writeFileSync(REVIEWS_FILE, JSON.stringify(reviews, null, 2), "utf-8");
  }

  // Get reviews route
  app.get("/api/reviews", (req, res) => {
    res.json(reviews);
  });

  // Post review route
  app.post("/api/reviews", (req, res) => {
    try {
      const { serviceId, serviceName, clientName, clientEmail, rating, comment, expertId, expertName } = req.body;
      
      if (!serviceId || !serviceName || !clientName || !rating || !comment) {
        return res.status(400).json({ error: "Missing required review fields" });
      }

      const newReview = {
        id: "rev_" + Math.random().toString(36).substr(2, 9),
        serviceId,
        serviceName,
        clientName,
        clientEmail: clientEmail || "",
        rating: Number(rating),
        comment,
        expertId: expertId || "",
        expertName: expertName || "",
        createdAt: new Date().toISOString()
      };

      reviews.unshift(newReview);

      // Write to persistent file
      try {
        fs.writeFileSync(REVIEWS_FILE, JSON.stringify(reviews, null, 2), "utf-8");
      } catch (err) {
        console.error("Error writing review to file:", err);
      }

      res.status(201).json(newReview);
    } catch (error: any) {
      console.error("Post review error:", error);
      res.status(500).json({ error: "Internal server error saving review" });
    }
  });

  // API route for chatbot
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      const ai = getGemini();

      if (!ai) {
        // Fallback elegant beauty chatbot simulator if the API key is not yet configured
        const userMsg = (message || "").toLowerCase();
        let reply = "I would be absolutely delighted to assist you! Currently, my custom Gemini AI neural engine is in luxurious standby. In the meantime, as Rudra's digital butler, I can guide you through our sanctuary:\n\n• HAIR ARTISTRY: We offer Bespoke Haircuts, signature French Balayage, and restorative Gold-Infused Hair Spas.\n• SKIN & BODY RITUALS: Indulge in our Caviar Facials, Hot Stone Massages, and meticulous Bridal Makeup.\n• SANCTUARY HOURS: Monday to Saturday from 9:00 AM to 9:00 PM, and Sunday from 10:00 AM to 6:00 PM.\n\nTo schedule a treatment, please use our Bespoke Appointments calendar below, or tell me what style or ritual you are wishing to explore today!";
        
        if (userMsg.includes("book") || userMsg.includes("appointment") || userMsg.includes("schedule") || userMsg.includes("reserve")) {
          reply = "Of course! Let's schedule your luxury treatment. Simply scroll down to our 'Bespoke Appointments' concierge section below, where you can choose your curated treatment, select an elite specialist (such as Elena Rostova or Marcus Vance), and choose your preferred date and time. It is fully integrated!";
        } else if (userMsg.includes("price") || userMsg.includes("pricing") || userMsg.includes("cost") || userMsg.includes("how much") || userMsg.includes("fee")) {
          reply = "Rudra Unisex Salon offers three tiers of sanctuary membership and pricing:\n\n• L'ESSENTIEL: Premium essentials for refined maintenance.\n• L'AVANT-GARDE: Expanded access and signature styling.\n• LE PRESTIGE VIP: Full concierge service, custom formulations, and private suite experience.\n\nOur detailed pricing breakdown is beautifully laid out in the 'Curated Tiers' section below!";
        } else if (userMsg.includes("hair") || userMsg.includes("color") || userMsg.includes("cut") || userMsg.includes("dye")) {
          reply = "Our hair salon is led by Marcus Vance, Master Colorist, and Elena Rostova, Creative Director. We specialize in Bespoke Haircuts ($140), Silk-Infused coloring ($190), and our iconic 24K Gold Hair Spa ($220). You can explore detailed cards and book these in our 'Rituals & Therapies' menu.";
        } else if (userMsg.includes("expert") || userMsg.includes("stylist") || userMsg.includes("team") || userMsg.includes("who is")) {
          reply = "Our experts represent the global vanguard of beauty:\n\n• ELENA ROSTOVA: Creative Director & Haute Hair Stylist (15+ years experience)\n• MARCUS VANCE: Master Colorist specializing in flawless Balayage (12+ years experience)\n• MEI LING: Skincare Alchemist specializing in Cellular Therapy (10+ years experience)\n\nThey would be honored to craft your look. Choose them in our booking system below!";
        } else if (userMsg.includes("where") || userMsg.includes("location") || userMsg.includes("address") || userMsg.includes("contact") || userMsg.includes("phone")) {
          reply = "Rudra Unisex Salon is situated at Rudra Mansion, Premium Sector 18, Noida, NCR. You can reach our concierge desk at +91 81729 31277 or call/text us directly. We also have an interactive map in our 'Location & Hours' section below!";
        }
        
        return res.json({ text: reply, isFallback: true });
      }

      const systemPrompt = `You are "Rudra Concierge", the ultra-premium AI Beauty & Wellness Consultant for Rudra Unisex Salon.
Your tone is sophisticated, welcoming, refined, and highly expert—resembling a concierge at an Awwwards-winning 5-star hotel salon or a legendary Parisian maison.
Use words like 'sanctuary', 'ritual', 'curated', 'bespoke', 'mastery', 'relaxation'.
You possess deep knowledge of hair styling, high-end coloring trends, advanced cellular skincare, organic body therapies, and makeup.
Always recommend services provided by Rudra Unisex Salon: Hair Styling, Hair Coloring, Hair Spa, Bridal Makeup, Nail Art, Facial, Skin Care, Massage, Waxing, and Spa Therapy.
If the user asks to book or schedule, explain that they can scroll to the 'Bespoke Appointments' calendar section on this page to secure their reservation in real time.
Provide precise, customized beauty tips if they ask about hair care, skin care, or wellness. Keep responses under 3 brief paragraphs. Use elegant formatting.`;

      // Map history from client
      const formattedContents = [];
      if (history && Array.isArray(history)) {
        for (const turn of history) {
          formattedContents.push({
            role: turn.role === 'user' ? 'user' : 'model',
            parts: [{ text: turn.text }]
          });
        }
      }
      formattedContents.push({
        role: 'user',
        parts: [{ text: message }]
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: formattedContents,
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.7,
        }
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ error: error.message || "Failed to communicate with Rudra AI Assistant." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: { port: Number(process.env.VITE_HMR_PORT || 24679) }
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const listenOnPort = (port: number) => {
    app.listen(port, "0.0.0.0", () => {
      console.log(`Server running on port ${port}`);
    }).on("error", (error: NodeJS.ErrnoException) => {
      if (error.code === "EADDRINUSE") {
        const nextPort = port + 1;
        if (nextPort <= port + 10) {
          console.warn(`Port ${port} is busy, trying ${nextPort} instead.`);
          listenOnPort(nextPort);
        } else {
          console.error("No available ports found. Please free a port and try again.");
          process.exit(1);
        }
      } else {
        console.error(error);
        process.exit(1);
      }
    });
  };

  listenOnPort(PORT);
}

startServer();

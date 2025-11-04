import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const LANGUAGE_ENDPOINT = process.env.LANGUAGE_ENDPOINT;
const LANGUAGE_KEY = process.env.LANGUAGE_KEY;
const TRANSLATOR_ENDPOINT = process.env.TRANSLATOR_ENDPOINT;
const TRANSLATOR_KEY = process.env.TRANSLATOR_KEY;
const TRANSLATOR_REGION = process.env.TRANSLATOR_REGION;

app.post("/analizar", async (req, res) => {
  const { texto } = req.body;
  if (!texto) return res.status(400).json({ error: "Texto vacío" });

  try {
    // Detectar idioma
    const langRes = await fetch(
      `${LANGUAGE_ENDPOINT}/language/:analyze-text?api-version=2022-05-01`,
      {
        method: "POST",
        headers: {
          "Ocp-Apim-Subscription-Key": LANGUAGE_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          kind: "LanguageDetection",
          analysisInput: { documents: [{ id: "1", text: texto }] },
        }),
      }
    );
    const langData = await langRes.json();
    const idioma = langData.results.documents[0].detectedLanguage.iso6391Name;

    // Peticiones paralelas
    const [tradRes, sentRes] = await Promise.all([
      fetch(
        `${TRANSLATOR_ENDPOINT}/translate?api-version=3.0&from=${idioma}&to=es`,
        {
          method: "POST",
          headers: {
            "Ocp-Apim-Subscription-Key": TRANSLATOR_KEY,
            "Ocp-Apim-Subscription-Region": TRANSLATOR_REGION,
            "Content-Type": "application/json",
          },
          body: JSON.stringify([{ Text: texto }]),
        }
      ),
      fetch(
        `${LANGUAGE_ENDPOINT}/language/:analyze-text?api-version=2022-05-01`,
        {
          method: "POST",
          headers: {
            "Ocp-Apim-Subscription-Key": LANGUAGE_KEY,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            kind: "SentimentAnalysis",
            analysisInput: {
              documents: [{ id: "1", text: texto, language: idioma }],
            },
          }),
        }
      ),
    ]);

    const [tradData, sentData] = await Promise.all([
      tradRes.json(),
      sentRes.json(),
    ]);

    const traduccion = tradData[0].translations[0].text;
    const sentiment = sentData.results.documents[0].sentiment;
    const confidence =
      sentData.results.documents[0].confidenceScores[sentiment];

    res.json({ language: idioma, translation: traduccion, sentiment, confidence });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error procesando texto" });
  }
});
app.get("/bot-config", (req, res) => {
  res.json({ secret: process.env.BOT_SECRET });
});

app.listen(3000, () => console.log("✅ Servidor en http://localhost:3000"));

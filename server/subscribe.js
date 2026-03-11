import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";

dotenv.config();

const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:3000",
  "https://workandbrew.app",
  "https://www.workandbrew.app",
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) return callback(null, true);
      return callback(new Error("CORS blocked origin"));
    },
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
  })
);

app.use(express.json({ limit: "10kb" }));

app.use(
  "/subscribe",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 30,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

// Root test route so browser doesn't show "Cannot GET /"
app.get("/", (req, res) => {
  res.status(200).send("Work & Brew API working");
});

async function verifyRecaptchaV2(token, remoteip) {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) throw new Error("Missing RECAPTCHA_SECRET_KEY");

  const params = new URLSearchParams();
  params.append("secret", secret);
  params.append("response", token);
  if (remoteip) params.append("remoteip", remoteip);

  const resp = await fetch("https://www.google.com/recaptcha/api/siteverify", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: params.toString(),
  });

  return await resp.json();
}

app.post("/subscribe", async (req, res) => {
  const { email, captchaToken } = req.body;

  const normalizedEmail = String(email || "").trim().toLowerCase();
  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(normalizedEmail);

  if (!isValidEmail) {
    return res.status(400).json({
      error: "Please enter a valid email address.",
    });
  }

  if (!captchaToken) {
    return res.status(400).json({
      error: "Please complete the captcha.",
    });
  }

  try {
    const verify = await verifyRecaptchaV2(captchaToken, req.ip);

    if (!verify?.success) {
      return res.status(403).json({
        error: "Human verification failed.",
      });
    }

    const brevoKey = process.env.BREVO_API_KEY;
    if (!brevoKey) throw new Error("Missing BREVO_API_KEY");

    const brevoResp = await fetch("https://api.brevo.com/v3/contacts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-key": brevoKey,
      },
      body: JSON.stringify({
        email: normalizedEmail,
        listIds: [5],
      }),
    });

    const data = await brevoResp.json().catch(() => ({}));

    if (!brevoResp.ok) {
      if (data.code === "duplicate_parameter") {
        return res.status(409).json({
          error: "Already on the list! ☕️",
          event: "waitlist_signup_duplicate_email",
        });
      }

      console.error("Brevo error:", brevoResp.status, data);
      return res.status(502).json({
        error: "Subscription service error. Try again.",
      });
    }

    return res.status(200).json({
      success: true,
    });
  } catch (error) {
    console.error("Subscribe error:", error);
    return res.status(500).json({
      error: "Server error. Please try again.",
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
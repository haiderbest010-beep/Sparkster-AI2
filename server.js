import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(express.json());
app.use(express.static(".")); // serve index.html

const API_KEY = process.env.OPENAI_API_KEY;
const API_BASE = "https://api.openai.com/v1";
const MODEL = "gpt-4o-mini";

app.post("/api/chat", async (req, res) => {
    const userMessage = req.body.message;
    try {
        const response = await fetch(`${API_BASE}/chat/completions`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${API_KEY}`,
            },
            body: JSON.stringify({
                model: MODEL,
                messages: [{ role: "user", content: userMessage }],
            }),
        });
        const data = await response.json();
        res.json({ reply: data.choices[0].message.content });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on port ${port}`));

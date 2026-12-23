import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import {
    generateContent,
    summarizeContent,
} from "./services/aiService.js";

dotenv.config();

const app = express();
const PORT = 300;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("AI Backend Service Running");
});

app.post("/generate", async (req, res, next) => {
    try {
        const { prompt } = req.body;

        if (typeof prompt !== "string" || !prompt.trim()) {
            return res.status(400).json({
                error: "A prompt is required.",
            });
        }

        const response = await generateContent(prompt.trim());

        res.json({
            response: response,
        });
    } catch (error) {
        next(error);
    }
});

app.post("/summarize", async (req, res, next) => {
    try {
        const { content } = req.body;

        if (typeof content !== "string" || !content.trim()) {
            return res.status(400).json({
                error: "Content is required.",
            });
        }

        const summary = await summarizeContent(content.trim());

        res.json({
            summary: summary,
        });
    } catch (error) {
        next(error);
    }
});

app.post("/email", async (req, res, next) => {
    try {
        const { topic } = req.body;

        if (typeof topic !== "string" || !topic.trim()) {
            return res.status(400).json({
                error: "An email topic is required.",
            });
        }

        const email = await generateContent(
            `Write a professional email about:\n\n${topic.trim()}`
        );

        res.json({
            email: email,
        });
    } catch (error) {
        next(error);
    }
});

app.post("/code-explain", async (req, res, next) => {
    try {
        const { code } = req.body;

        if (typeof code !== "string" || !code.trim()) {
            return res.status(400).json({
                error: "Code is required.",
            });
        }

        const explanation = await generateContent(
            `Explain the following code:\n\n${code.trim()}`
        );

        res.json({
            explanation: explanation,
        });
    } catch (error) {
        next(error);
    }
});

// Handle requests to routes that do not exist.
app.use((req, res) => {
    res.status(404).json({
        error: "Route not found.",
    });
});

// Central error handler for AI/API and server errors.
app.use((error, req, res, next) => {
    console.error("Request error:", error.message);

    res.status(500).json({
        error: "The request could not be completed.",
        details: error.message,
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

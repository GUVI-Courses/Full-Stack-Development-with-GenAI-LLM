import express from "express";
import dotenv from "dotenv";
import Groq from "groq-sdk";
import { retrieveDocument } from "./retriever.js";
import cors from "cors";

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());

const groq = new Groq({
    apiKey:process.env.GROQ_API_KEY
});

app.post("/ask", async(req , res) => {
    const queryEmbedding = [
        0.20,
        -0.50,
        0.80
    ];

    const document = retrieveDocument(queryEmbedding);
    const prompt = `Answer the following question using only the provided context.
    Context:
    ${document.text}
    Question:
    ${req.body.question}`;

    const completion = await groq.chat.completions.create({
        model:"llama-3.3-70b-versatile",
        messages:[
            {
                role:"user",
                content:prompt
            }
        ]
    });

    res.json({
        answer:
        completion.choices[0].message.content
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
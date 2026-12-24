    import express from "express";
    import dotenv from "dotenv";
    import Groq from "groq-sdk";
    import { getCurrentTime, getCurrentDate } from "./tools.js";
    
    dotenv.config();

    const app = express();

    app.use(express.json());

    const groq = new Groq({
        apiKey:process.env.GROQ_API_KEY 
    });

    app.post("/ask", async(req , res) => {
        const question = req.body.question;
        if(question.toLowerCase().includes("time")){
            const currentDate = getCurrentDate();

            const currentTime = getCurrentTime();
            
            return res.json({
                answer:
                `Today's date is ${currentDate} and the current time is ${currentTime}.`
            });
        }

        if(question.toLowerCase().includes("date")){
            return res.json({
                answer:
                `Today's date is ${getCurrentDate()}.`
            });
        }

        if(question.toLowerCase().includes("time")){
            return res.json({
                answer:
                `The current time is ${getCurrentTime()}.`
            });
        }

        const completion = 
        await groq.chat.completions.create({
            model:"llama-3.3-70b-versatile",
            messages:[
                {
                    role:"user",
                    content:question 
                }
            ]
        });

        res.json({
            answer:
            completion.choices[0].message.content   
        });
    });

    app.listen(3000,() => {
        console.log("Server running on port 3000");
    });
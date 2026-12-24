import { useState } from "react";

function App(){

    const [question, setQuestion] = useState("");
    const [answer, setAnswer] = useState("");
    const [loading, setLoading] = useState(false);

    async function askQuestion(){

        setLoading(true);

        const response = await fetch("http://localhost:3000/ask",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({
                question
            })

        });

        const data = await response.json();

        setAnswer(data.answer);

        setLoading(false);

    }

    return(

        <div>

            <h1>AI Knowledge Assistant</h1>

            <input
                type="text"
                placeholder="Ask your question..."
                value={question}
                onChange={(e)=>setQuestion(e.target.value)}
            />

            <button onClick={askQuestion} disabled = {loading}>
                Ask
            </button>

            {
                loading && <p>Generating response...</p>
            }

            <h3>Response</h3>

            <p>{answer}</p>

        </div>

    );

}

export default App;
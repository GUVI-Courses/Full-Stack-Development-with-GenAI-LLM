import { useState} from "react";
function App(){
  const [question,setQuestion] = useState("");

  const [answer,setAnswer] = useState("");

  async function askQuestion(){
    const response = await fetch(
      "http://localhost:3000/ask",
      {
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify({
          question
        })
      }
    );
    const data = await response.json();
    setAnswer(data.answer);
  }
  return(
    <div>
      <h1>RAG Demo</h1>
      <textarea value={question} onChange={(event) => setQuestion(event.target.value)
            }
            ></textarea>
            <br/>
            <button onClick={askQuestion}>
              ASK AI
            </button>
            <h2>Answer</h2>
            <p>{answer}</p>
    </div>
  );
}

export default App;

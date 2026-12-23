import { useState } from "react";

const API_URL = "http://localhost:300";

const features = [
    { id: "generate", label: "AI Chat" },
    { id: "summarize", label: "Summarize" },
    { id: "email", label: "Email" },
    { id: "code-explain", label: "Explain Code" },
];

const fieldConfig = {
    generate: {
        label: "Message",
        placeholder: "Ask the AI something...",
        key: "prompt",
        button: "Send",
        resultKey: "response",
    },
    summarize: {
        label: "Content to summarize",
        placeholder: "Paste the content you want summarized...",
        key: "content",
        button: "Summarize",
        resultKey: "summary",
    },
    email: {
        label: "Email topic",
        placeholder: "Example: Leave application for two days...",
        key: "topic",
        button: "Generate email",
        resultKey: "email",
    },
    "code-explain": {
        label: "Code",
        placeholder: "Paste your code here...",
        key: "code",
        button: "Explain code",
        resultKey: "explanation",
    },
};

function Chatbot() {
    const [feature, setFeature] = useState("generate");
    const [message, setMessage] = useState("");
    const [response, setResponse] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const config = fieldConfig[feature];

    async function sendRequest(event) {
        event.preventDefault();

        if (!message.trim()) {
            setError("Please enter some text before continuing.");
            setResponse("");
            return;
        }

        setLoading(true);
        setError("");
        setResponse("");

        try {
            const result = await fetch(`${API_URL}/${feature}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    [config.key]: message.trim(),
                }),
            });

            const data = await result.json();

            if (!result.ok) {
                throw new Error(data.details || data.error || "Request failed.");
            }

            setResponse(data[config.resultKey] || "No response was returned.");
        } catch (requestError) {
            setError(
                requestError.message ||
                "Unable to connect to the backend server."
            );
        } finally {
            setLoading(false);
        }
    }

    function changeFeature(nextFeature) {
        setFeature(nextFeature);
        setMessage("");
        setResponse("");
        setError("");
    }

    return (
        <main className="page">
            <section className="chat-card">
                <header className="header">
                    <p className="eyebrow">AI FULL STACK APPLICATION</p>
                    <h1>AI Assistant</h1>
                    <p className="subtitle">
                        Generate responses, summarize content, write emails,
                        and understand code.
                    </p>
                </header>

                <nav className="feature-tabs" aria-label="AI features">
                    {features.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            className={feature === item.id ? "tab active" : "tab"}
                            onClick={() => changeFeature(item.id)}
                        >
                            {item.label}
                        </button>
                    ))}
                </nav>

                <form onSubmit={sendRequest}>
                    <label htmlFor="message">{config.label}</label>
                    <textarea
                        id="message"
                        value={message}
                        onChange={(event) => setMessage(event.target.value)}
                        placeholder={config.placeholder}
                        rows={feature === "code-explain" ? 8 : 5}
                    />

                    <button className="send-button" type="submit" disabled={loading}>
                        {loading ? "Working..." : config.button}
                    </button>
                </form>

                {error && (
                    <section className="result error" role="alert">
                        <h2>Something went wrong</h2>
                        <p>{error}</p>
                    </section>
                )}

                {response && (
                    <section className="result" aria-live="polite">
                        <h2>Response</h2>
                        <p className="response-text">{response}</p>
                    </section>
                )}
            </section>
        </main>
    );
}

export default Chatbot;

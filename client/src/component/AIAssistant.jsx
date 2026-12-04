
import { useState } from "react";

function AIAssistant() {

    const [question, setQuestion] = useState("");
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);

    const askQuestion = async (e) => {
        e.preventDefault();

        if (!question.trim()) {
            return;
        }

        const userQuestion = question.trim();

        setMessages((prev) => [
            ...prev,
            { type: "user", text: userQuestion }
        ]);

        setQuestion("");
        setLoading(true);

        try {
            const response = await fetch("http://localhost:5000/ask/ask", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    question: userQuestion
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to get response");
            }

            setMessages((prev) => [
                ...prev,
                { type: "ai", text: data.answer }
            ]);

        } catch (error) {

            setMessages((prev) => [
                ...prev,
                { type: "ai", text: error.message }
            ]);

        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            maxWidth: "800px",
            margin: "40px auto",
            padding: "20px",
            fontFamily: "Arial"
        }}>

            <h1 style={{ textAlign: "center", color: "#2563eb" }}>
                Gemini AI Assistant
            </h1>

            <p style={{ textAlign: "center", color: "#666" }}>
                Ask your questions and get AI-powered answers
            </p>

            <div style={{
                height: "450px",
                overflowY: "auto",
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "15px",
                backgroundColor: "#f9fafb"
            }}>

                {messages.length === 0 && (
                    <h3 style={{ textAlign: "center", marginTop: "180px" }}>
                        Hello! How can I help you?
                    </h3>
                )}

                {messages.map((message, index) => (
                    <div
                        key={index}
                        style={{
                            padding: "12px",
                            margin: "10px 0",
                            borderRadius: "8px",
                            backgroundColor:
                                message.type === "user" ? "#dbeafe" : "#e5e7eb",
                            marginLeft:
                                message.type === "user" ? "auto" : "0",
                            maxWidth: "75%",
                            overflowWrap: "anywhere"
                        }}
                    >
                        <strong>
                            {message.type === "user" ? "You" : "Gemini"}
                        </strong>

                        <p style={{ whiteSpace: "pre-wrap" }}>
                            {message.text}
                        </p>
                    </div>
                ))}

                {loading && (
                    <p style={{ color: "#2563eb" }}>
                        Gemini is thinking...
                    </p>
                )}

            </div>

            <form
                onSubmit={askQuestion}
                style={{
                    display: "flex",
                    gap: "10px",
                    marginTop: "15px"
                }}
            >

                <input
                    type="text"
                    placeholder="Ask anything..."
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    style={{
                        flex: 1,
                        padding: "14px",
                        border: "1px solid #ccc",
                        borderRadius: "8px"
                    }}
                />

                <button
                    type="submit"
                    disabled={loading || !question.trim()}
                    style={{
                        padding: "12px 25px",
                        backgroundColor: "#2563eb",
                        color: "white",
                        border: "none",
                        borderRadius: "8px",
                        cursor: "pointer"
                    }}
                >
                    {loading ? "Sending..." : "Send"}
                </button>

            </form>

        </div>
    );
}

export default AIAssistant;

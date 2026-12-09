
import { useState, useEffect, useRef } from "react";
import { askAI } from "../services/StudentApi";

function AIChat() {
    const [question, setQuestion] = useState("");
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, loading]);

    const handleSend = async () => {
        if (!question.trim() || loading) return;

        const userQuestion = question.trim();

        setMessages(prev => [
            ...prev,
            { role: "user", text: userQuestion }
        ]);

        setQuestion("");
        setLoading(true);

        try {
            const response = await askAI(userQuestion);

            setMessages(prev => [
                ...prev,
                { role: "ai", text: response.answer }
            ]);
        } catch (error) {
            const message = error.response?.status === 401
                ? "Please login first to use AI Chat."
                : error.response?.data?.message || "Unable to connect. Please try again.";

            setMessages(prev => [
                ...prev,
                { role: "ai", text: message }
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const clearChat = () => {
        setMessages([]);
        setQuestion("");
    };

    return (
        <div className="flex-1 min-h-screen bg-gray-100 p-4 md:p-8">
            <div className="max-w-4xl mx-auto bg-white rounded-xl shadow p-4 md:p-6">

                <div className="flex justify-between items-center mb-5">
                    <div>
                        <h1 className="text-2xl font-bold">AI Chat</h1>
                        <p className="text-gray-500 text-sm">
                            Ask anything and get AI answers
                        </p>
                    </div>

                    <button
                        onClick={clearChat}
                        className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-300"
                    >
                        New Chat
                    </button>
                </div>

                <div
                    className="h-[55vh] overflow-y-auto border rounded-lg p-4 space-y-4"
                    aria-live="polite"
                >
                    {messages.length === 0 && (
                        <p className="text-center text-gray-400 mt-20">
                            Hello! How can I help you today?
                        </p>
                    )}

                    {messages.map((message, index) => (
                        <div
                            key={index}
                            className={`flex ${
                                message.role === "user"
                                    ? "justify-end"
                                    : "justify-start"
                            }`}
                        >
                            <div
                                className={`max-w-[85%] p-3 rounded-lg whitespace-pre-wrap break-words ${
                                    message.role === "user"
                                        ? "bg-blue-600 text-white"
                                        : "bg-gray-200 text-gray-800"
                                }`}
                            >
                                {message.text}
                            </div>
                        </div>
                    ))}

                    {loading && (
                        <p className="text-gray-500" role="status">
                            AI is typing...
                        </p>
                    )}

                    <div ref={bottomRef} />
                </div>

                <div className="flex gap-2 mt-4">
                    <textarea
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Type your question..."
                        rows="2"
                        aria-label="Type your question"
                        className="flex-1 border rounded-lg p-3 resize-none focus:outline-blue-500"
                    />

                    <button
                        onClick={handleSend}
                        disabled={loading || !question.trim()}
                        className="bg-blue-600 text-white px-5 rounded-lg disabled:bg-gray-400"
                    >
                        Send
                    </button>
                </div>

                <p className="text-xs text-gray-400 mt-2">
                    Press Enter to send. Shift + Enter for a new line.
                </p>
            </div>
        </div>
    );
}

export default AIChat;

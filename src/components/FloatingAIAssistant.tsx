import React, { useState } from "react";
import { Bot, X, Send, Sparkles } from "lucide-react";

interface Message {
    role: "assistant" | "user";
    text: string;
}

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

export default function FloatingAIAssistant() {
    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const [messages, setMessages] = useState<Message[]>([
        {
            role: "assistant",
            text:
                "👋 Hi! I'm AskMe AI.\n\n" +
                "I can help you plan trips, estimate budgets, suggest hotels, " +
                "weather, hidden gems and much more.",
        },
    ]);

    async function sendMessage() {
        const userMessage = message.trim();

        if (!userMessage || loading) {
            return;
        }

        setMessages((prev) => [
            ...prev,
            {
                role: "user",
                text: userMessage,
            },
        ]);

        setMessage("");
        setLoading(true);

        try {
            if (!API_URL) {
                throw new Error("API URL is not configured");
            }

            const response = await fetch(`${API_URL}/api/chat`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    message: userMessage,
                }),
            });

            const rawText = await response.text();

            let data: {
                success?: boolean;
                answer?: string;
                message?: string;
            };

            try {
                data = JSON.parse(rawText);
            } catch {
                throw new Error(
                    `Invalid server response (${response.status})`
                );
            }

            if (!response.ok) {
                throw new Error(
                    data.message || `Server error: ${response.status}`
                );
            }

            if (data.success && data.answer) {
                setMessages((prev) => [
                    ...prev,
                    {
                        role: "assistant",
                        text: data.answer as string,
                    },
                ]);
            } else {
                setMessages((prev) => [
                    ...prev,
                    {
                        role: "assistant",
                        text:
                            data.message ||
                            "❌ AI couldn't answer your question.",
                    },
                ]);
            }
        } catch (error) {
            console.error("AI Assistant Error:", error);

            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    text:
                        "🚨 Unable to connect to the AI server.\n\n" +
                        "Please try again in a moment.",
                },
            ]);
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            {/* Floating AI Button */}
            <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-label={
                    isOpen ? "Close AskMe AI" : "Open AskMe AI"
                }
                className="fixed bottom-6 right-6 z-[9999] flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-sky-600 to-cyan-500 text-white shadow-2xl transition-all duration-300 hover:scale-110"
            >
                {isOpen ? <X size={28} /> : <Bot size={30} />}
            </button>

            {/* Chat Window */}
            {isOpen && (
                <div className="fixed bottom-28 right-6 z-[9999] w-[380px] max-w-[calc(100vw-24px)] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">

                    {/* Header */}
                    <div className="bg-gradient-to-r from-sky-600 to-cyan-500 p-5 text-white">
                        <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
                                <Sparkles size={24} />
                            </div>

                            <div>
                                <h2 className="text-lg font-bold">
                                    AskMe AI
                                </h2>

                                <p className="text-sm opacity-90">
                                    Your Personal Travel Assistant
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Messages */}
                    <div className="h-80 space-y-4 overflow-y-auto bg-slate-50 p-5">
                        {messages.map((msg, index) => (
                            <div
                                key={`${msg.role}-${index}`}
                                className={`max-w-[85%] whitespace-pre-wrap rounded-2xl p-4 shadow ${msg.role === "assistant"
                                        ? "bg-white text-slate-800"
                                        : "ml-auto bg-sky-600 text-white"
                                    }`}
                            >
                                {msg.text}
                            </div>
                        ))}

                        {loading && (
                            <div className="w-fit rounded-2xl bg-white p-4 shadow">
                                🤖 Typing...
                            </div>
                        )}
                    </div>

                    {/* Input */}
                    <div className="border-t bg-white p-4">
                        <div className="flex gap-3">
                            <input
                                type="text"
                                value={message}
                                onChange={(e) =>
                                    setMessage(e.target.value)
                                }
                                placeholder="Ask anything..."
                                disabled={loading}
                                className="min-w-0 flex-1 rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-sky-500 disabled:bg-slate-100"
                                onKeyDown={(e) => {
                                    if (
                                        e.key === "Enter" &&
                                        !e.shiftKey
                                    ) {
                                        e.preventDefault();
                                        sendMessage();
                                    }
                                }}
                            />

                            <button
                                type="button"
                                onClick={sendMessage}
                                disabled={
                                    loading || !message.trim()
                                }
                                aria-label="Send message"
                                className="rounded-xl bg-sky-600 px-4 text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <Send size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
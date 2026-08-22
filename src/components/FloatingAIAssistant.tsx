
import { useState } from "react";
import { Bot, X, Send, Sparkles } from "lucide-react";
import { API_BASE_URL } from "../config";

export default function FloatingAIAssistant() {

    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState("");

    const [messages, setMessages] = useState([
        {
            role: "assistant",
            text: "👋 Hi! I'm AskMe AI.\n\nI can help you plan trips, estimate budgets, suggest hotels, weather, hidden gems and much more."
        }
    ]);

    const [loading, setLoading] = useState(false);
    async function sendMessage() {

        if (!message.trim()) return;

        const userMessage = message;

        setMessages(prev => [
            ...prev,
            {
                role: "user",
                text: userMessage
            }
        ]);

        setMessage("");

        setLoading(true);

        try {

            const response = await fetch(`${API_BASE_URL}/api/chat`, {
                method: "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify({

                    message: userMessage

                })

            });

            const data = await response.json();

            if (data.success) {

                setMessages(prev => [

                    ...prev,

                    {

                        role: "assistant",

                        text: data.answer

                    }

                ]);

            }

            else {

                setMessages(prev => [

                    ...prev,

                    {

                        role: "assistant",

                        text: "❌ AI couldn't answer."

                    }

                ]);

            }

        }

        catch {

            setMessages(prev => [

                ...prev,

                {

                    role: "assistant",

                    text: "🚨 Server Offline"

                }

            ]);

        }

        finally {

            setLoading(false);

        }

    }
    return (
        <>

            {/* Floating Button */}

            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 z-[9999] h-16 w-16 rounded-full bg-gradient-to-r from-sky-600 to-cyan-500 text-white shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center"
            >

                {isOpen ? (
                    <X size={28} />
                ) : (
                    <Bot size={30} />
                )}

            </button>

            {/* Chat Window */}

            {isOpen && (

                <div className="fixed bottom-28 right-6 z-[9999] w-[380px] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">

                    {/* Header */}

                    <div className="bg-gradient-to-r from-sky-600 to-cyan-500 p-5 text-white">

                        <div className="flex items-center gap-3">

                            <div className="h-12 w-12 rounded-full bg-white/20 flex items-center justify-center">

                                <Sparkles />

                            </div>

                            <div>

                                <h2 className="font-bold text-lg">

                                    AskMe AI

                                </h2>

                                <p className="text-sm opacity-90">

                                    Your Personal Travel Assistant

                                </p>

                            </div>

                        </div>

                    </div>

                    {/* Messages */}

                    <div className="h-80 overflow-y-auto p-5 bg-slate-50 space-y-4">

                        {messages.map((msg, index) => (

                            <div
                                key={index}
                                className={`max-w-[85%] rounded-2xl p-4 shadow whitespace-pre-wrap ${msg.role === "assistant"
                                    ? "bg-white"
                                    : "bg-sky-600 text-white ml-auto"
                                    }`}
                            >
                                {msg.text}
                            </div>

                        ))}

                        {loading && (

                            <div className="bg-white rounded-2xl p-4 shadow w-fit">

                                🤖 Typing...

                            </div>

                        )}

                    </div>

                    {/* Input */}

                    <div className="border-t bg-white p-4">

                        <div className="flex gap-3">

                            <input
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Ask anything..."
                                className="flex-1 rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-sky-500"
                                onKeyDown={(e) => {

                                    if (e.key === "Enter") {

                                        sendMessage();

                                    }

                                }}
                            />

                            <button
                                onClick={sendMessage}
                                disabled={loading}
                                className="rounded-xl bg-sky-600 px-4 text-white hover:bg-sky-700 disabled:opacity-50"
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
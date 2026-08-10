import { Brain, Plane, Hotel, Wallet, CloudSun } from "lucide-react";
import type { ReactNode } from "react";

export default function AIThinking() {
    return (
        <section className="max-w-6xl mx-auto mt-10">

            <div className="rounded-3xl bg-gradient-to-r from-sky-600 to-cyan-500 p-8 text-white shadow-2xl">

                <div className="flex items-center gap-4">

                    <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center animate-pulse">

                        <Brain size={34} />

                    </div>

                    <div>

                        <h2 className="text-3xl font-bold">

                            AskMe AI is Building Your Journey

                        </h2>

                        <p className="opacity-90 mt-2">

                            Comparing thousands of travel combinations...

                        </p>

                    </div>

                </div>

                <div className="mt-10 space-y-5">

                    <Step icon={<Wallet size={20} />} text="Optimizing your budget" delay="0ms" />

                    <Step icon={<Plane size={20} />} text="Comparing transport routes" delay="250ms" />

                    <Step icon={<Hotel size={20} />} text="Finding best hotels" delay="500ms" />

                    <Step icon={<CloudSun size={20} />} text="Checking weather" delay="750ms" />

                </div>

            </div>

        </section>
    );
}

function Step({
    icon,
    text,
    delay,
}: {
    icon: ReactNode;
    text: string;
    delay: string;
}) {

    return (

        <div
            className="flex items-center gap-4 bg-white/10 rounded-xl px-5 py-4 animate-pulse"
            style={{ animationDelay: delay }}
        >

            {icon}

            <span className="font-medium">

                {text}

            </span>

        </div>

    )

}
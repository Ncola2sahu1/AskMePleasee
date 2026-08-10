import { Brain, MapPinned, Wallet, Train, Hotel, CloudSun } from "lucide-react";
import { useEffect, useState } from "react";
import { AI_THOUGHTS } from "../data/aiThoughts";
const steps = [
    {
        icon: <MapPinned size={22} />,
        title: "Locking Destination",
        desc: "Verifying places and nearby attractions",
    },
    {
        icon: <Wallet size={22} />,
        title: "Optimizing Budget",
        desc: "Finding the best value within your budget",
    },
    {
        icon: <Train size={22} />,
        title: "Comparing Transport",
        desc: "Flights, trains and road routes",
    },
    {
        icon: <Hotel size={22} />,
        title: "Finding Hotels",
        desc: "Checking ratings and availability",
    },
    {
        icon: <CloudSun size={22} />,
        title: "Checking Weather",
        desc: "Planning according to weather forecast",
    },
];

export default function AIMissionControl() {
    const [thought, setThought] = useState(0);
    const [activeStep, setActiveStep] = useState(0);

    useEffect(() => {

        const timer = setInterval(() => {

            setThought(prev =>
                prev === AI_THOUGHTS.length - 1
                    ? 0
                    : prev + 1
            );

        }, 1800);

        return () => clearInterval(timer);

    }, []);

    useEffect(() => {

        const timer = setInterval(() => {

            setActiveStep(prev => {

                if (prev >= steps.length - 1) {

                    return prev;

                }

                return prev + 1;

            });

        }, 1800);

        return () => clearInterval(timer);

    }, []);


    return (
        <section className="max-w-6xl mx-auto mt-10">

            <div className="overflow-hidden rounded-3xl bg-slate-950 text-white shadow-2xl border border-cyan-500/20">

                <div className="bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600 p-8">

                    <div className="flex items-center gap-5">

                        <div className="h-16 w-16 rounded-full bg-white/10 flex items-center justify-center animate-pulse">

                            <Brain size={34} />

                        </div>

                        <div>

                            <h2 className="text-3xl font-bold">

                                AskMe AI Mission Control

                            </h2>

                            <p className="opacity-90 mt-2">

                                Building your smartest journey...

                            </p>

                        </div>

                    </div>

                </div>

                <div className="p-8">

                    <div className="mb-8">

                        <h3 className="text-xl font-semibold">

                            AI is preparing your trip...

                        </h3>

                        <p className="text-slate-400 mt-2">

                            Please wait while AskMe AI searches the best options.

                        </p>

                    </div>

                    <div className="grid md:grid-cols-2 gap-5">

                        {steps.map((step, index) => (

                            <div
                                key={step.title}
                                className={`rounded-2xl p-5 transition-all duration-500 border ${index < activeStep
                                    ? "bg-emerald-500/10 border-emerald-400"
                                    : index === activeStep
                                        ? "bg-cyan-500/10 border-cyan-400 animate-pulse"
                                        : "bg-slate-900 border-slate-800 opacity-50"
                                    }`}
                            >
                                <div className="flex items-start gap-4">

                                    <div className="text-cyan-400 mt-1">

                                        {index < activeStep ? "✅" : step.icon}

                                    </div>

                                    <div>

                                        <h3 className="font-semibold text-lg">

                                            {step.title}

                                        </h3>

                                        <p className="text-slate-400 mt-1">

                                            {step.desc}

                                        </p>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                    <div className="mt-8 rounded-2xl bg-cyan-500/10 border border-cyan-400/20 p-5">

                        <h3 className="font-bold text-xl text-cyan-300">

                            Current Stage

                        </h3>

                        <p className="mt-3 text-lg">

                            {steps[activeStep].title}

                        </p>

                        <p className="text-slate-400 mt-2">

                            {steps[activeStep].desc}

                        </p>

                        <p className="mt-5 text-slate-300 animate-pulse">

                            {AI_THOUGHTS[thought]}

                        </p>

                    </div>

                </div>

            </div>

        </section>
    );
}
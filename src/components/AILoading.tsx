import { Loader2 } from "lucide-react";

export default function AILoading() {

    const steps = [

        "Finding best routes...",

        "Checking flights...",

        "Checking trains...",

        "Finding hotels...",

        "Optimizing budget...",

        "Preparing itinerary..."

    ];

    return (

        <div className="max-w-5xl mx-auto mt-10 rounded-3xl bg-white p-10 shadow-xl">

            <div className="flex items-center gap-4">

                <Loader2
                    size={35}
                    className="animate-spin text-sky-600"
                />

                <div>

                    <h2 className="text-3xl font-bold">

                        AI is Planning Your Trip

                    </h2>

                    <p className="text-gray-500">

                        Please wait...

                    </p>

                </div>

            </div>

            <div className="mt-8 space-y-4">

                {steps.map(step => (

                    <div
                        key={step}
                        className="flex items-center gap-3 text-gray-700"
                    >

                        <div className="h-2 w-2 rounded-full bg-sky-600 animate-pulse" />

                        {step}

                    </div>

                ))}

            </div>

        </div>

    );

}
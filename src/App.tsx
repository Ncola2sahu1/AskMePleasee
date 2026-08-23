import { API_BASE_URL } from "./config";
import GuideDashboard from "./components/GuideDashboard";
import NearbyGuides from "./components/NearbyGuides";
import FloatingAIAssistant from "./components/FloatingAIAssistant";
import TripDetailsModal from "./components/TripDetailsModal";
import { useEffect, useState } from "react";
import imageMap from "./data/imageMap";
import AIMissionControl from "./components/AIMissionControl";
import AIThinking from "./components/AIThinking";
import TripCard from "./components/TripCard";
import AILoading from "./components/AILoading";
import MyTrips from "./components/MyTrips";
import { supabase } from './lib/supabase';
import AITripCards from "./components/AITripCards";
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SearchWidget } from "./components/SearchWidget";
import { GuaranteeBar } from './components/GuaranteeBar';
import { PopularPackages } from './components/PopularPackages';
import { PricingDetails } from './components/PricingDetails';
import { HowToBook } from './components/HowToBook';
import { FooterStats } from './components/FooterStats';
import { BookingModal } from './components/BookingModal';
import { AuthModal } from './components/AuthModal';
import { PayScannerModal } from './components/PayScannerModal';
import { ExpenseTrackerModal } from './components/ExpenseTrackerModal';
import { PhotoGalleryModal } from './components/PhotoGalleryModal';
import { POPULAR_PACKAGES } from './data/mockData';
import { TravelPackage, PricingPlan, SearchState } from './types';
import { CheckCircle2, X } from 'lucide-react';


export default function App() {
  const [userRole, setUserRole] = useState<"traveller" | "guide" | null>(
    () => localStorage.getItem("userRole") as "traveller" | "guide" | null
  );

  const [activeSection, setActiveSection] = useState("explore");
  const [user, setUser] = useState<any>(null);
  const [role, setRole] = useState<"traveller" | "guide">("traveller");
  const [walletBalance, setWalletBalance] = useState(0);
  console.log("Wallet Balance:", walletBalance);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isPayOpen, setIsPayOpen] = useState(false);
  const [isExpenseOpen, setIsExpenseOpen] = useState(false);
  const [expenseRefreshKey, setExpenseRefreshKey] = useState(0);
  const [isPhotoOpen, setIsPhotoOpen] = useState(false);



  const [selectedPackage, setSelectedPackage] = useState<TravelPackage | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [aiTrips, setAiTrips] = useState<any[]>([]);
  const [selectedTrip, setSelectedTrip] = useState<any>(null);
  const [showTripDetails, setShowTripDetails] = useState(false);
  const [searchData, setSearchData] = useState<SearchState | null>(null);
  const [loadingAI, setLoadingAI] = useState(false);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);

    if (sectionId === "pay") {
      setIsPayOpen(true);
    }

    if (sectionId === "expense") {
      setIsExpenseOpen(true);
    }

    if (sectionId === "photo") {
      setIsPhotoOpen(true);
    }
  };

  const handleSearchSubmit = async (searchState: SearchState) => {
    console.log("SEARCH STATE:", searchState);
    console.log("Destination =", searchState.destination);
    console.log("Starting =", searchState.startingPoint);
    setSearchData(searchState);

    try {

      setLoadingAI(true);
      const weatherResponse = await fetch(



        `${API_BASE_URL}/api/weather?city=${encodeURIComponent(searchState.destination + ", India")}`

      );
      const imageResponse = await fetch(
        `${API_BASE_URL}/api/image?destination=${encodeURIComponent(
          searchState.destination
        )}`
      );

      const imageData = await imageResponse.json();
      console.log("PEXELS DATA:", imageData);
      const routeResponse = await fetch(

        `${API_BASE_URL}/api/route?start=${encodeURIComponent(
          searchState.startingPoint
        )}&destination=${encodeURIComponent(searchState.destination)}`

      );

      const routeData = await routeResponse.json();

      const weatherData = await weatherResponse.json();
      setAiTrips([]);

      const prompt = `
You are an AI Travel Planner.

Destination: ${searchState.destination}

Starting From: ${searchState.startingPoint}

Budget: ₹${searchState.budget}

Travelers: ${searchState.travelers}

Duration: ${searchState.duration} Days

Travel Style: ${searchState.travelStyle}

Generate exactly 3 travel options:

1. Budget Route
2. Comfortable Route
3. Luxury Route

TRANSPORT RULES:

1. Budget Route MUST use the cheapest practical transport available.

2. NEVER use Flight for the Budget Route if a reasonably practical
   Train, Bus or Car route is possible within the user's budget.

3. Prefer transport in this order for the Budget Route:
   Car/Bus/Train → Flight only when the distance is very large
   or ground transport is not practical.

4. Comfortable Route should prioritize a balance between price and comfort.

5. Luxury Route can use Flight when appropriate.

6. The transport field MUST contain exactly one primary mode:
   "Car", "Bus", "Train", or "Flight".

7. travelTime MUST correspond to the selected transport.

8. distance MUST correspond to the selected transport.

9. DO NOT copy road distance or road travel time into a Flight option.

10. For Flight:
    distance means approximate straight-line air distance.
    travelTime means realistic flight journey time.

11. For Train:
    distance means approximate rail journey distance.
    travelTime means realistic train journey time.

12. For Car or Bus:
    distance means road distance.
    travelTime means realistic road travel time.

13. Budget Route must always be the cheapest option.

14. Comfortable Route must cost more than Budget Route.

15. Luxury Route must cost more than Comfortable Route.

16. Never exceed the user's total budget.

Generate:

Transport

Transport Distance

Transport Travel Time

Hotel

Food

Places to Visit

Estimated Cost

Weather

Day Wise Plan

Return exactly 3 options.
Return ONLY valid JSON.
`;

      const response = await fetch(
        `${API_BASE_URL}/api/plan-trip`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ prompt }),
        }
      );

      console.log("Status:", response.status);

      const text = await response.text();

      console.log("Raw Response:", text);

      const data = JSON.parse(text);
      console.log("Parsed Data:", data);

      console.log("API Response:", data);
      console.log("Weather:", weatherData);
      console.log("Route:", routeData);
      if (data.success) {

        data.trips = data.trips.map((trip: any) => ({

          ...trip,

          weather: weatherData?.success
            ? `${weatherData.weather.temperature}°C • ${weatherData.weather.weather}`
            : "Unavailable",

          weatherIcon: weatherData?.success
            ? weatherData.weather.icon
            : "",
        }));

      }

      if (data.success && weatherData.success) {
        console.log("Reached mapping");


        const tripsWithExtras = data.trips.map((trip: any, index: number) => {

          const transport = String(trip.transport || "").toLowerCase();

          let transportType = "Transport";

          if (transport.includes("flight")) {
            transportType = "Flight";
          } else if (transport.includes("train")) {
            transportType = "Train";
          } else if (transport.includes("bus")) {
            transportType = "Bus";
          } else if (transport.includes("car")) {
            transportType = "Car";
          }

          return {
            ...trip,

            image:
              imageData.success &&
                imageData.images &&
                imageData.images[index]
                ? imageData.images[index]
                : trip.image,

            weather: weatherData.success
              ? `${weatherData.weather.temperature}°C • ${weatherData.weather.weather}`
              : "Unavailable",

            weatherIcon: weatherData.success
              ? weatherData.weather.icon
              : "",

            // IMPORTANT:
            // AI ke transport ke according distance
            distance: trip.distance || "--",

            // IMPORTANT:
            // AI ke selected transport ka travel time
            travelTime: trip.travelTime || "--",

            transportType,
          };
        });

        console.log("Trips =>", tripsWithExtras);
        console.log("IMAGE URLS");

        tripsWithExtras.forEach((trip: any) => {
          console.log(trip.title, trip.image);
        });
        console.log("Trips With Extras:", tripsWithExtras);
        setAiTrips(tripsWithExtras);

        showToast("🤖 AI Trip Generated!");

      }

    } catch (err: any) {
      console.error("FULL ERROR:", err);

      alert(err?.message || "Unknown Error");

      showToast(err?.message || "Server Error");
    } finally {

      setLoadingAI(false);

    }

  };
  const handleSelectPackage = (pkg: TravelPackage) => {
    setSelectedPackage(pkg);
    setSelectedPlan(null);
    setIsBookingOpen(true);
  };

  const handleSelectPlan = (plan: PricingPlan) => {
    setSelectedPlan(plan);
    setSelectedPackage(null);
    setIsBookingOpen(true);
  };

  const handleExploreClick = () => {
    document.getElementById('packages-section')?.scrollIntoView({ behavior: 'smooth' });
  };
  async function fetchWallet(userId: string) {

    const { data, error } = await supabase
      .from("wallets")
      .select("balance")
      .eq("user_id", userId)
      .single();

    if (!error && data) {
      setWalletBalance(Number(data.balance));
    }

  }
  useEffect(() => {


    supabase.auth.getUser().then(({ data }) => {

      setUser(data.user);

      if (data.user) {
        fetchWallet(data.user.id);
      }

    });
    const handleGuideLogout = async () => {
      const { error } = await supabase.auth.signOut();

      if (error) {
        console.error("Logout failed:", error);
        return;
      }

      localStorage.removeItem("userRole");
      setUserRole(null);
      setUser(null);
      setWalletBalance(0);
      setActiveSection("explore");
    };
    if (userRole === "guide") {
      return (
        <GuideDashboard
          userName={user?.user_metadata?.full_name || "Sahil"}
          onLogout={handleGuideLogout}
        />
      );
    }

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);

      if (session?.user) {
        fetchWallet(session.user.id);
      } else {
        setWalletBalance(0);
      }
    });

    return () => subscription.unsubscribe();

  }, []);
  console.log("Current User:", user);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-gray-900 antialiased selection:bg-sky-200 selection:text-sky-900 pb-20 sm:pb-24">

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-24 right-4 z-50 bg-sky-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-sky-400/30 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-sky-400" />
          <span className="text-xs sm:text-sm font-medium">{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="ml-2 text-sky-300 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* 1. Header & Bottom Navigation */}
      <Header
        user={user}
        walletBalance={walletBalance}
        onOpenAuth={() => setIsAuthOpen(true)}
        onNavigate={handleNavigate}
        activeSection={activeSection}
      />

      {/* Main Page Layout */}
      <main>

        {activeSection === "explore" && (
          <>
            <Hero onExploreClick={handleExploreClick} />

            <SearchWidget
              onSearchSubmit={handleSearchSubmit}
            />
            {loadingAI && <AIMissionControl />}



            <AITripCards
              trips={aiTrips}
              onBook={(trip) => {
                setSelectedTrip(trip);
                setIsBookingOpen(true);
              }}
              onView={(trip) => {
                setSelectedTrip(trip);
                setShowTripDetails(true);
              }}
            />

            <GuaranteeBar />

            <PopularPackages
              packages={POPULAR_PACKAGES}
              onSelectPackage={handleSelectPackage}
              onViewAllClick={handleExploreClick}
            />

            <PricingDetails
              onSelectPlan={handleSelectPlan}
            />

            <HowToBook />
          </>
        )}

        {activeSection === "trips" && (
          <MyTrips />
        )}

      </main>

      {/* 8. Footer & Stats Section */}
      <FooterStats />
      <TripDetailsModal

        isOpen={showTripDetails}

        trip={selectedTrip}

        onClose={() => setShowTripDetails(false)}

        onBook={() => {

          setShowTripDetails(false);

          setIsBookingOpen(true);

        }}

      />


      {/* Modals */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        selectedPackage={selectedPackage}
        selectedPlan={selectedPlan}
        selectedTrip={selectedTrip}
        searchData={searchData}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
      />

      <PayScannerModal
        isOpen={isPayOpen}
        onClose={() => setIsPayOpen(false)}
        walletBalance={walletBalance}
        onPaymentSuccess={(newBalance) => {
          setWalletBalance(newBalance);
        }}
      />

      <ExpenseTrackerModal
        isOpen={isExpenseOpen}
        onClose={() => setIsExpenseOpen(false)}
      />

      <PhotoGalleryModal
        isOpen={isPhotoOpen}
        onClose={() => setIsPhotoOpen(false)}
      />
      <FloatingAIAssistant />
    </div>
  );
}

import React, { useState } from "react";
import { supabase } from "../lib/supabase";
import {
  X,
  QrCode,
  Scan,
  ShieldCheck,
  CheckCircle2,
  ArrowLeft,
  Wallet,
  Utensils,
  MapPin,
  CreditCard,
  Loader2,
} from "lucide-react";

interface PayScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  walletBalance: number;
  onPaymentSuccess?: (newBalance: number) => void;
}

const categories = [
  "Food",
  "Transport",
  "Hotel",
  "Activities",
  "Local Travel",
  "Shopping",
  "Emergency",
  "Other",
];
export const PayScannerModal: React.FC<PayScannerModalProps> = ({
  isOpen,
  onClose,
  walletBalance,
  onPaymentSuccess,
}) => {
  const [scanning, setScanning] = useState(false);
  const [step, setStep] = useState<"scan" | "payment" | "success">("scan");

  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [location, setLocation] = useState("");
  const [bookingId, setBookingId] = useState<string | null>(null);
  const [loadingWallet, setLoadingWallet] = useState(false);

  const [processing, setProcessing] = useState(false);
  const [paidAmount, setPaidAmount] = useState(0);
  const loadPaymentData = async () => {
    setLoadingWallet(true);

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        alert("Please login first.");
        return;
      }


      // Get wallet balance
      const { data: wallet, error: walletError } = await supabase
        .from("wallets")
        .select("balance")
        .eq("user_id", user.id)
        .single();

      if (walletError || !wallet) {
        console.error("Wallet error:", walletError);
        alert("Unable to load wallet balance.");
        return;
      }



      // Get latest booking
      const {
        data: bookings,
        error: bookingError,
      } = await supabase
        .from("bookings")
        .select("id, user_id, created_at")
        .eq("user_id", user.id)
        .order("created_at", {
          ascending: false,
        });

      console.log("========== BOOKING DEBUG ==========");
      console.log("Current User ID:", user.id);
      console.log("Bookings:", bookings);
      console.log("Booking Error:", bookingError);
      console.log("===================================");

      if (bookingError) {
        console.error("❌ Booking query failed:", bookingError);
        alert(`Booking error: ${bookingError.message}`);
        return;
      }

      if (!bookings || bookings.length === 0) {
        console.warn("⚠️ No booking found for this user.");
        alert("No booking found for this account.");
        return;
      }

      const latestBooking = bookings[0];

      console.log("✅ Latest Booking:", latestBooking);
      setBookingId(latestBooking.id);

      console.log("Wallet Balance:", wallet.balance);
      console.log("Booking ID:", latestBooking.id);


    } catch (error) {
      console.error("Payment data error:", error);
    } finally {
      setLoadingWallet(false);
    }
  };


  if (!isOpen) return null;

  const resetModal = () => {
    setScanning(false);
    setStep("scan");
    setAmount("");
    setCategory("Food");
    setLocation("");
    setProcessing(false);
    setPaidAmount(0);
  };

  const handleClose = () => {
    resetModal();
    onClose();
  };

  const handleStartScan = () => {
    setScanning(true);

    setTimeout(() => {
      setScanning(false);
      setStep("payment");
    }, 1800);
  };

  const handlePayment = async () => {
    const numericAmount = Number(amount);

    if (!numericAmount || numericAmount <= 0) {
      alert("Please enter a valid amount.");
      return;
    }

    if (!location.trim()) {
      alert("Please enter where you paid.");
      return;
    }

    try {
      setProcessing(true);

      let currentBookingId = bookingId;

      // If bookingId hasn't loaded yet, fetch it directly.
      if (!currentBookingId) {
        console.log("Booking ID not loaded yet. Fetching latest booking...");

        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
          alert("Please login first.");
          return;
        }

        const { data: booking, error: bookingError } =
          await supabase
            .from("bookings")
            .select("id")
            .eq("user_id", user.id)
            .order("created_at", {
              ascending: false,
            })
            .limit(1)
            .maybeSingle();

        if (bookingError) {
          console.error(
            "Booking fetch error:",
            bookingError
          );

          alert(
            `Unable to find your trip: ${bookingError.message}`
          );

          return;
        }

        if (!booking) {
          alert(
            "No booked trip found. Please open My Trips and make sure your trip is booked."
          );

          return;
        }

        currentBookingId = booking.id;

        setBookingId(currentBookingId);

        console.log(
          "✅ Booking found:",
          currentBookingId
        );
      }

      // Check wallet balance again before payment
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        alert("Please login first.");
        return;
      }

      const { data: wallet, error: walletError } =
        await supabase
          .from("wallets")
          .select("balance")
          .eq("user_id", user.id)
          .single();

      if (walletError || !wallet) {
        console.error(
          "Wallet fetch error:",
          walletError
        );

        alert("Unable to verify wallet balance.");
        return;
      }

      const currentBalance = Number(wallet.balance);

      if (numericAmount > currentBalance) {
        alert(
          `Insufficient wallet balance.\n\nAvailable: ₹${currentBalance.toLocaleString(
            "en-IN"
          )}\nRequested: ₹${numericAmount.toLocaleString(
            "en-IN"
          )}`
        );

        return;
      }

      console.log("========== PAYMENT ==========");
      console.log("Booking ID:", currentBookingId);
      console.log("Amount:", numericAmount);
      console.log("Category:", category);
      console.log("Location:", location);
      console.log("Wallet:", currentBalance);
      console.log("=============================");

      // Actual Supabase transaction
      const { data, error } = await supabase.rpc(
        "pay_from_wallet",
        {
          p_trip_id: currentBookingId,
          p_amount: numericAmount,
          p_category: category,
          p_title: location.trim(),
        }
      );

      if (error) {
        console.error(
          "❌ Payment RPC Error:",
          error
        );

        alert(
          error.message ||
          "Payment failed."
        );

        return;
      }

      console.log(
        "✅ Payment successful:",
        data
      );

      if (!data?.success) {
        alert("Payment could not be completed.");
        return;
      }

      const newBalance = Number(
        data.new_balance
      );

      setPaidAmount(numericAmount);

      onPaymentSuccess?.(newBalance);

      setStep("success");

    } catch (error: any) {

      console.error(
        "❌ Payment Error:",
        error
      );

      alert(
        error?.message ||
        "Something went wrong while processing payment."
      );

    } finally {
      setProcessing(false);
    }
  }; return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 backdrop-blur-sm px-4 py-6">

      <div className="w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-[28px] bg-white shadow-2xl">

        {/* HEADER */}
        <div className="sticky top-0 z-10 bg-white px-6 pt-6">

          <div className="flex items-center justify-between pb-5 border-b border-slate-100">

            <div className="flex items-center gap-3">

              <div className="w-11 h-11 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center">
                <QrCode className="w-5 h-5" />
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  AskMePay
                </h3>

                <p className="text-xs text-slate-500">
                  Fast & secure travel payments
                </p>
              </div>

            </div>

            <button
              onClick={handleClose}
              className="w-9 h-9 rounded-full flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition"
            >
              <X className="w-5 h-5" />
            </button>

          </div>

        </div>

        {/* ================= SCAN STEP ================= */}

        {step === "scan" && (
          <div className="px-6 py-7">

            <div className="text-center mb-6">

              <h4 className="text-xl font-bold text-slate-900">
                Scan to Pay
              </h4>

              <p className="text-sm text-slate-500 mt-1">
                Scan a merchant QR code to continue
              </p>

            </div>

            {/* SCANNER */}

            <div className="relative mx-auto w-full max-w-[300px] aspect-square rounded-[28px] bg-slate-950 overflow-hidden border border-slate-800 shadow-inner">

              {/* subtle scanner background */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.12),transparent_55%)]" />

              {/* scanner frame */}
              <div className="absolute inset-10 border border-sky-400/30 rounded-2xl">

                {/* corners */}
                <span className="absolute -top-[2px] -left-[2px] w-10 h-10 border-t-4 border-l-4 border-sky-400 rounded-tl-xl" />
                <span className="absolute -top-[2px] -right-[2px] w-10 h-10 border-t-4 border-r-4 border-sky-400 rounded-tr-xl" />
                <span className="absolute -bottom-[2px] -left-[2px] w-10 h-10 border-b-4 border-l-4 border-sky-400 rounded-bl-xl" />
                <span className="absolute -bottom-[2px] -right-[2px] w-10 h-10 border-b-4 border-r-4 border-sky-400 rounded-br-xl" />

                {/* scanning line */}
                {scanning && (
                  <div className="absolute left-3 right-3 top-1/2 h-[2px] bg-sky-400 shadow-[0_0_18px_4px_rgba(56,189,248,0.5)] animate-pulse" />
                )}

                <div className="absolute inset-0 flex flex-col items-center justify-center">

                  <Scan
                    className={`w-12 h-12 ${scanning
                      ? "text-sky-400 animate-pulse"
                      : "text-slate-400"
                      }`}
                  />

                  <p className="mt-4 text-xs font-medium text-slate-300">
                    {scanning
                      ? "Scanning QR code..."
                      : "Place QR inside the frame"}
                  </p>

                </div>

              </div>

            </div>

            {/* BUTTON */}

            <button
              onClick={handleStartScan}
              disabled={scanning}
              className="w-full mt-6 h-12 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold flex items-center justify-center gap-2 transition disabled:opacity-60"
            >
              {scanning ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Scanning...
                </>
              ) : (
                <>
                  <Scan className="w-5 h-5" />
                  Start Camera Scanner
                </>
              )}
            </button>

            {/* MANUAL PAYMENT */}

            <div className="flex items-center gap-3 my-6">

              <div className="h-px bg-slate-200 flex-1" />

              <span className="text-xs text-slate-400">
                OR
              </span>

              <div className="h-px bg-slate-200 flex-1" />

            </div>

            <button
              onClick={() => setStep("payment")}
              className="w-full h-11 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 transition flex items-center justify-center gap-2"
            >
              <CreditCard className="w-4 h-4" />
              Enter Payment Manually
            </button>

            <div className="flex items-center justify-center gap-2 mt-6 text-xs text-emerald-600">
              <ShieldCheck className="w-4 h-4" />
              <span>Secure AskMe Travel Wallet</span>
            </div>

          </div>
        )}

        {/* ================= PAYMENT STEP ================= */}

        {step === "payment" && (
          <div className="px-6 py-7">

            <button
              onClick={() => setStep("scan")}
              className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to scanner
            </button>

            <div className="mb-6">

              <h4 className="text-2xl font-bold text-slate-900">
                Payment Details
              </h4>

              <p className="text-sm text-slate-500 mt-1">
                Tell us what this payment is for.
              </p>

            </div>

            {/* WALLET */}

            <div className="rounded-2xl bg-sky-50 border border-sky-100 p-4 flex items-center justify-between mb-6">

              <div className="flex items-center gap-3">

                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-sky-600">
                  <Wallet className="w-5 h-5" />
                </div>

                <div>
                  <p className="text-xs text-slate-500">
                    Available Wallet
                  </p>

                  <p className="font-bold text-slate-900">
                    ₹{Number(walletBalance ?? 0).toLocaleString("en-IN")}
                  </p>
                </div>

              </div>

              <span className="text-xs font-semibold text-emerald-600">
                Ready to pay
              </span>

            </div>

            <div className="space-y-5">

              {/* AMOUNT */}

              <div>

                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Amount
                </label>

                <div className="relative">

                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold text-slate-400">
                    ₹
                  </span>

                  <input
                    type="number"
                    min="1"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0"
                    className="w-full h-14 rounded-xl border border-slate-200 pl-10 pr-4 text-xl font-bold outline-none focus:border-sky-500 focus:ring-4 focus:ring-sky-500/10"
                  />

                </div>

              </div>

              {/* CATEGORY */}

              <div>

                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Category
                </label>

                <div className="relative">

                  <Utensils className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />

                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full h-12 rounded-xl border border-slate-200 pl-11 pr-4 bg-white outline-none focus:border-sky-500"
                  >
                    {categories.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>

                </div>

              </div>

              {/* WHERE */}

              <div>

                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Where did you pay?
                </label>

                <div className="relative">

                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />

                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Katra Restaurant"
                    className="w-full h-12 rounded-xl border border-slate-200 pl-11 pr-4 outline-none focus:border-sky-500 focus:ring-4 focus:ring-sky-500/10"
                  />

                </div>

              </div>

            </div>

            {/* PAY BUTTON */}

            <button
              onClick={handlePayment}
              disabled={processing || loadingWallet}
              className="w-full h-13 mt-7 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-base flex items-center justify-center gap-2 transition disabled:opacity-60"
            >
              {processing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Processing...
                </>
              ) : loadingWallet ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Loading wallet...
                </>
              ) : (
                <>
                  <Wallet className="w-5 h-5" />
                  Pay ₹{Number(amount || 0).toLocaleString("en-IN")}
                </>
              )}
            </button>

            <div className="flex justify-center items-center gap-2 mt-4 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              Payment secured by PlanMyTravel
            </div>

          </div>
        )}

        {/* ================= SUCCESS STEP ================= */}

        {step === "success" && (
          <div className="px-6 py-10 text-center">

            <div className="w-20 h-20 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">

              <CheckCircle2 className="w-11 h-11" />

            </div>

            <h4 className="text-2xl font-bold text-slate-900 mt-5">
              Payment Successful
            </h4>

            <p className="text-sm text-slate-500 mt-2">
              Your payment has been recorded.
            </p>

            <div className="rounded-2xl bg-slate-50 border border-slate-100 p-5 mt-7 text-left">

              <div className="flex justify-between items-center">

                <span className="text-sm text-slate-500">
                  Amount
                </span>

                <span className="text-xl font-bold text-slate-900">
                  ₹{paidAmount.toLocaleString("en-IN")}
                </span>

              </div>

              <div className="border-t border-slate-200 my-4" />

              <div className="flex justify-between items-center">

                <span className="text-sm text-slate-500">
                  Category
                </span>

                <span className="text-sm font-semibold text-slate-900">
                  {category}
                </span>

              </div>

              <div className="flex justify-between items-center mt-3">

                <span className="text-sm text-slate-500">
                  Paid at
                </span>

                <span className="text-sm font-semibold text-slate-900">
                  {location}
                </span>

              </div>

            </div>

            <div className="flex items-center justify-center gap-2 text-sm text-emerald-600 font-medium mt-5">

              <CheckCircle2 className="w-4 h-4" />

              Added to Trip Expenses

            </div>

            <button
              onClick={handleClose}
              className="w-full h-12 mt-7 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold transition"
            >
              Done
            </button>

          </div>
        )}

      </div>
    </div>
  );
};
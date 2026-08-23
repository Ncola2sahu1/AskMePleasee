import React, { useState } from "react";
import {
  X,
  User,
  Lock,
  Mail,
  ArrowRight,
  MapPin,
  Compass,
} from "lucide-react";
import { supabase } from "../lib/supabase";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type UserRole = "traveller" | "guide";

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [isSignUp, setIsSignUp] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const [role, setRole] = useState<UserRole>("traveller");
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const resetForm = () => {
    setEmail("");
    setPassword("");
    setName("");
    setRole("traveller");
    setIsSuccess(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {
      if (isSignUp) {
        const {
          data,
          error,
        } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: name,
              role,
            },
          },
        });

        if (error) {
          alert(error.message);
          return;
        }

        if (data.user && role === "traveller") {
          const { error: walletError } = await supabase
            .from("wallets")
            .insert([
              {
                user_id: data.user.id,
                balance: 0,
                cashback: 0,
              },
            ]);

          if (walletError) {
            console.log("Wallet error:", walletError.message);
          }
        }

        alert(
          "Account created successfully! Please check your email to verify your account."
        );
      } else {
        const { data, error } =
          await supabase.auth.signInWithPassword({
            email,
            password,
          });

        if (error) {
          alert(error.message);
          return;
        }

        const loggedInRole =
          data.user?.user_metadata?.role || "traveller";

        console.log("Logged in as:", loggedInRole);

        alert("Login successful!");
      }

      setIsSuccess(true);

      setTimeout(() => {
        setIsSuccess(false);
        resetForm();
        onClose();
      }, 1200);
    } catch (error) {
      console.error("Authentication error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-sky-100 bg-white shadow-2xl">

        {/* Close */}
        <button
          type="button"
          onClick={() => {
            resetForm();
            onClose();
          }}
          className="absolute right-5 top-5 z-10 rounded-full p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="bg-gradient-to-r from-sky-600 to-cyan-500 px-6 py-7 text-white">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20">
            {isSignUp ? (
              <Compass className="h-6 w-6" />
            ) : (
              <User className="h-6 w-6" />
            )}
          </div>

          <h3 className="text-2xl font-bold">
            {isSignUp ? "Create your account" : "Welcome back"}
          </h3>

          <p className="mt-1 text-sm text-white/80">
            {isSignUp
              ? "Choose how you want to use AskMePlease."
              : "Sign in to continue your journey."}
          </p>
        </div>

        {isSuccess ? (
          <div className="px-6 py-12 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              ✓
            </div>

            <h3 className="text-lg font-bold text-slate-900">
              {isSignUp
                ? "Account created!"
                : "Signed in successfully!"}
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Setting things up for you...
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="space-y-4 p-6 sm:p-7"
          >

            {/* Role selection */}
            {isSignUp && (
              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-600">
                  I want to join as
                </label>

                <div className="grid grid-cols-2 gap-3">

                  <button
                    type="button"
                    onClick={() => setRole("traveller")}
                    className={`rounded-2xl border p-4 text-left transition ${role === "traveller"
                        ? "border-sky-500 bg-sky-50 ring-2 ring-sky-100"
                        : "border-slate-200 hover:border-sky-300"
                      }`}
                  >
                    <MapPin
                      className={`mb-2 h-5 w-5 ${role === "traveller"
                          ? "text-sky-600"
                          : "text-slate-400"
                        }`}
                    />

                    <p className="font-bold text-slate-900">
                      Traveller
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Plan trips & find local guides
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setRole("guide")}
                    className={`rounded-2xl border p-4 text-left transition ${role === "guide"
                        ? "border-cyan-500 bg-cyan-50 ring-2 ring-cyan-100"
                        : "border-slate-200 hover:border-cyan-300"
                      }`}
                  >
                    <Compass
                      className={`mb-2 h-5 w-5 ${role === "guide"
                          ? "text-cyan-600"
                          : "text-slate-400"
                        }`}
                    />

                    <p className="font-bold text-slate-900">
                      Guide
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Help travellers nearby
                    </p>
                  </button>

                </div>
              </div>
            )}

            {/* Name */}
            {isSignUp && (
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase text-slate-600">
                  Full Name
                </label>

                <div className="relative">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                  />

                  <User className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                </div>
              </div>
            )}

            {/* Email */}
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-slate-600">
                Email Address
              </label>

              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                />

                <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-slate-600">
                Password
              </label>

              <div className="relative">
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                />

                <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 py-3 font-bold text-white shadow-lg shadow-sky-100 transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span>
                {loading
                  ? "Please wait..."
                  : isSignUp
                    ? `Create ${role === "guide"
                      ? "Guide"
                      : "Traveller"
                    } Account`
                    : "Sign In"}
              </span>

              {!loading && <ArrowRight className="h-4 w-4" />}
            </button>

            {/* Toggle */}
            <div className="pt-1 text-center">
              <button
                type="button"
                onClick={() => {
                  setIsSignUp(!isSignUp);
                  setRole("traveller");
                }}
                className="text-xs font-semibold text-sky-600 hover:underline"
              >
                {isSignUp
                  ? "Already have an account? Sign In"
                  : "Don't have an account? Sign Up"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
import React, { useEffect, useState } from "react";
import {
  Legend,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { X, Wallet, Plus, ArrowUpRight, DollarSign } from "lucide-react";
import { supabase } from "../lib/supabase";
import {
  Train,
  Hotel,
  Soup,
  ShoppingBag,
  Car,
  Ticket,
  HeartPulse,
  MoreHorizontal,
} from "lucide-react";

interface ExpenseTrackerModalProps {
  isOpen: boolean;
  onClose: () => void;
  refreshKey?: number;
}
interface ExpenseItem {
  id: string;
  title: string;
  category: string;
  amount: number;
  date: string;
}

export const ExpenseTrackerModal: React.FC<
  ExpenseTrackerModalProps
> = ({
  isOpen,
  onClose,
  refreshKey,
}) => {
    const [budget, setBudget] = useState(0);

    const [bookingId, setBookingId] = useState<string | null>(null);

    const [loading, setLoading] = useState(true);

    const [expenses, setExpenses] = useState<ExpenseItem[]>([]);


    const [newAmount, setNewAmount] = useState('');
    const [newTitle, setNewTitle] = useState("");
    const [category, setCategory] = useState("Transport");
    const categoryIcons: Record<string, React.ReactNode> = {
      Transport: <Train size={18} className="text-sky-500" />,
      Hotel: <Hotel size={18} className="text-violet-500" />,
      Food: <Soup size={18} className="text-orange-500" />,
      Activities: <Ticket size={18} className="text-pink-500" />,
      "Local Travel": <Car size={18} className="text-cyan-500" />,
      Shopping: <ShoppingBag size={18} className="text-emerald-500" />,
      Emergency: <HeartPulse size={18} className="text-red-500" />,
      Other: <MoreHorizontal size={18} className="text-gray-500" />,
    };
    const expenseCategories = [
      "Transport",
      "Hotel",
      "Food",
      "Activities",
      "Local Travel",
      "Shopping",
      "Emergency",
      "Other"
    ];
    const loadCurrentTrip = async () => {
      try {
        setLoading(true);

        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser();

        if (userError || !user) {
          console.error("User error:", userError);
          setExpenses([]);
          return;
        }

        // Get latest booking
        const { data: booking, error: bookingError } = await supabase
          .from("bookings")
          .select("id, total_price")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false })
          .limit(1)
          .maybeSingle();

        if (bookingError) {
          console.error("Booking error:", bookingError);
          setExpenses([]);
          return;
        }

        if (!booking) {
          console.log("No booking found");
          setBookingId(null);
          setBudget(0);
          setExpenses([]);
          return;
        }

        console.log("✅ Active booking:", booking.id);

        setBookingId(booking.id);
        setBudget(Number(booking.total_price));

        // Get expenses belonging to this booking
        const {
          data: expenseData,
          error: expenseError,
        } = await supabase
          .from("trip_expenses")
          .select("*")
          .eq("trip_id", booking.id)
          .order("created_at", {
            ascending: false,
          });

        if (expenseError) {
          console.error(
            "❌ Expense fetch error:",
            expenseError
          );
          setExpenses([]);
          return;
        }

        console.log("========== EXPENSE DEBUG ==========");
        console.log("BOOKING ID:", booking.id);
        console.log("EXPENSE ERROR:", expenseError);
        console.log("EXPENSE DATA:", expenseData);
        console.log("EXPENSE COUNT:", expenseData?.length ?? 0);
        console.log("==================================");


        setExpenses(
          (expenseData || []).map((item: any) => ({
            id: item.id,
            title: item.title || item.category || "Expense",
            category: item.category || "Other",
            amount: Number(item.amount),
            date: new Date(
              item.created_at
            ).toLocaleString(),
          }))
        );

      } catch (error) {
        console.error(
          "❌ loadCurrentTrip error:",
          error
        );
      } finally {
        setLoading(false);
      }
    };
    useEffect(() => {
      if (!isOpen) return;

      let channel: ReturnType<typeof supabase.channel> | null = null;

      const setupExpenseTracker = async () => {
        await loadCurrentTrip();

        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (!user) return;

        channel = supabase
          .channel("trip-expenses-live")
          .on(
            "postgres_changes",
            {
              event: "INSERT",
              schema: "public",
              table: "trip_expenses",
            },
            (payload) => {
              const item = payload.new as any;

              setExpenses((prev) => {
                if (prev.some((expense) => expense.id === item.id)) {
                  return prev;
                }

                return [
                  {
                    id: item.id,
                    title: item.title,
                    category: item.category,
                    amount: Number(item.amount),
                    date: new Date(item.created_at).toLocaleString(),
                  },
                  ...prev,
                ];
              });
            }
          )
          .subscribe();
      };

      setupExpenseTracker();

      return () => {
        if (channel) {
          supabase.removeChannel(channel);
        }
      };
    }, [isOpen, refreshKey]);

    if (!isOpen) return null;

    const totalSpent = expenses.reduce((acc, curr) => acc + curr.amount, 0);
    const remaining = budget - totalSpent;
    const chartData = expenseCategories
      .map((cat) => ({
        name: cat,
        value: expenses
          .filter((e) => e.category === cat)
          .reduce((sum, e) => sum + e.amount, 0),
      }))
      .filter((item) => item.value > 0);
    const COLORS = [
      "#0ea5e9",
      "#8b5cf6",
      "#f97316",
      "#ec4899",
      "#06b6d4",
      "#22c55e",
      "#ef4444",
      "#64748b",
    ];
    const budgetHealth = (remaining / budget) * 100;

    let healthColor = "text-emerald-600";
    let healthText = "Excellent";

    if (budgetHealth < 50) {
      healthColor = "text-yellow-600";
      healthText = "Moderate";
    }

    if (budgetHealth < 20) {
      healthColor = "text-red-600";
      healthText = "Overspending";
    }

    const highestCategory =
      chartData.length > 0
        ? [...chartData].sort((a, b) => b.value - a.value)[0]
        : null;

    const handleAddExpense = async (
      e: React.FormEvent
    ) => {
      e.preventDefault();

      if (!newTitle.trim()) {
        alert("Please enter expense title.");
        return;
      }

      if (!newAmount || Number(newAmount) <= 0) {
        alert("Please enter a valid amount.");
        return;
      }

      if (!bookingId) {
        alert(
          "No active trip found. Please book a trip first."
        );
        return;
      }

      try {
        const amount = Number(newAmount);

        const {
          data: expense,
          error,
        } = await supabase
          .from("trip_expenses")
          .insert({
            trip_id: bookingId,
            title: newTitle.trim(),
            category: category,
            amount: amount,
          })
          .select()
          .single();

        if (error) {
          console.error(
            "❌ Expense insert error:",
            error
          );

          alert(
            `Expense save failed: ${error.message}`
          );

          return;
        }

        console.log(
          "✅ Expense saved:",
          expense
        );

        // Immediately update UI
        setExpenses((prev) => [
          {
            id: expense.id,
            title: expense.title,
            category: expense.category,
            amount: Number(expense.amount),
            date: new Date(
              expense.created_at
            ).toLocaleString(),
          },
          ...prev,
        ]);

        // Clear form
        setNewTitle("");
        setCategory("Transport");
        setNewAmount("");

      } catch (error: any) {
        console.error(
          "❌ Add expense error:",
          error
        );

        alert(
          error?.message ||
          "Unable to add expense."
        );
      }
    };


    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
        <div className="relative w-full max-w-md max-h-[92vh] bg-white rounded-3xl shadow-2xl border border-sky-100 flex flex-col overflow-hidden">

          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center">
                <Wallet className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg">Travel Expense Manager</h3>
                <p className="text-xs text-gray-500">Monitor your trip spending in real time</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 text-gray-400">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* SCROLLABLE CONTENT */}
        <div className="flex-1 min-h-0 overflow-y-auto px-6 pb-6">


          {/* Budget Summary Card */}
          <div className="my-4 p-4 bg-gradient-to-r from-sky-600 to-sky-500 rounded-2xl text-white space-y-3">
            <div className="flex justify-between items-center text-xs text-sky-100">
              <span>Total Trip Budget</span>
              <span className="font-bold">₹{budget}</span>
            </div>
            <div className="flex justify-between items-baseline">
              <div>
                <span className="text-[10px] text-sky-100 uppercase block">Total Spent</span>
                <span className="text-2xl font-black">₹{totalSpent}</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-sky-100 uppercase block">Remaining</span>
                <span
                  className={`text-xl font-bold ${remaining > budget * 0.4
                    ? "text-emerald-200"
                    : remaining > budget * 0.2
                      ? "text-yellow-200"
                      : "text-red-200"
                    }`}
                >₹{remaining}</span>
              </div>
            </div>
            {/* Progress Bar */}
            <div className="w-full bg-sky-800/50 rounded-full h-2 overflow-hidden">
              <div
                className={`h-2 rounded-full transition-all ${totalSpent / budget < 0.5
                  ? "bg-emerald-300"
                  : totalSpent / budget < 0.8
                    ? "bg-yellow-300"
                    : "bg-red-400"
                  }`}
                style={{ width: `${Math.min((totalSpent / budget) * 100, 100)}%` }}
              />
            </div>
          </div>
          {/* Expense Analytics */}

          <div className="mb-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">

            <div className="flex items-center justify-between mb-3">

              <h3 className="font-semibold text-slate-800">
                Expense Analytics
              </h3>

              <span className="text-xs text-slate-500">
                Category Wise
              </span>

            </div>

            <div className="h-56">

              <ResponsiveContainer width="100%" height="100%">

                <PieChart>

                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={65}
                    innerRadius={35}
                    paddingAngle={4}
                  >

                    {chartData.map((_, index) => (

                      <Cell
                        key={index}
                        fill={COLORS[index % COLORS.length]}
                      />

                    ))}

                  </Pie>

                  <Tooltip />
                  <Legend
                    verticalAlign="bottom"
                    height={36}
                  />

                </PieChart>

              </ResponsiveContainer>

            </div>

          </div>
          {/* AI Budget Insights */}

          <div className="mb-5 rounded-2xl border border-sky-200 bg-sky-50 p-4">

            <h3 className="font-semibold text-sky-700 mb-3">

              🤖 AI Spending Insights

            </h3>

            <div className="space-y-2 text-sm">

              <p>

                Budget Health :

                <span className={`ml-2 font-bold ${healthColor}`}>

                  {healthText}

                </span>

              </p>

              <p>

                Remaining Budget :

                <span className="font-semibold text-slate-700">

                  ₹{remaining}

                </span>

              </p>

              {highestCategory && (

                <p>

                  Highest Spending :

                  <span className="font-semibold">

                    {highestCategory.name}

                  </span>

                  (₹{highestCategory.value})

                </p>

              )}

              {remaining < 0 && (

                <p className="text-red-600 font-semibold">

                  ⚠️ You have exceeded your travel budget.

                </p>

              )}

            </div>

          </div>

          {/* Add Expense Form */}
          <form
            onSubmit={handleAddExpense}
            className="grid grid-cols-1 sm:grid-cols-[1fr_120px_110px_48px] gap-2 mb-5"
          >
            <input
              type="text"
              placeholder="Expense Title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="w-full min-w-0 px-3 py-3 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:ring-2 focus:ring-sky-500"
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full min-w-0 rounded-xl border border-slate-200 px-3 py-3 bg-white outline-none focus:ring-2 focus:ring-sky-500"
            >
              {expenseCategories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <input
              type="number"
              min="1"
              placeholder="Amount (₹)"
              value={newAmount}
              onChange={(e) => setNewAmount(e.target.value)}
              className="w-full min-w-0 px-3 py-3 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:ring-2 focus:ring-sky-500"
            />

            <button
              type="submit"
              className="w-full min-h-[48px] bg-sky-600 hover:bg-sky-700 text-white rounded-xl flex items-center justify-center transition-colors"
              title="Add Expense"
            >
              <Plus className="w-5 h-5" />
            </button>
          </form>

          {/* Recent Expenses List */}
          <div className="space-y-2 pr-1">
            <span className="text-xs font-semibold text-gray-500 uppercase">Recent Transactions</span>
            {expenses.length === 0 && (

              <div className="py-12 text-center">

                <Wallet className="mx-auto h-12 w-12 text-slate-300" />

                <p className="mt-4 text-slate-500">

                  No expenses added yet

                </p>

              </div>

            )}
            {expenses.map((item) => (

              <div
                key={item.id}
                className="flex items-center justify-between rounded-2xl bg-slate-50 border border-slate-100 p-4 hover:shadow-md transition"
              >

                <div className="flex items-center gap-3">

                  <div className="h-11 w-11 rounded-xl bg-sky-50 flex items-center justify-center">

                    {categoryIcons[item.category]}

                  </div>

                  <div>

                    <h3 className="font-semibold text-slate-800">

                      {item.title}

                    </h3>

                    <div className="flex items-center gap-2 mt-1">

                      <span
                        className={`text-xs px-2 py-1 rounded-full ${item.category === "Food"
                          ? "bg-orange-100 text-orange-700"
                          : item.category === "Hotel"
                            ? "bg-violet-100 text-violet-700"
                            : item.category === "Transport"
                              ? "bg-sky-100 text-sky-700"
                              : item.category === "Shopping"
                                ? "bg-emerald-100 text-emerald-700"
                                : item.category === "Emergency"
                                  ? "bg-red-100 text-red-700"
                                  : "bg-gray-100 text-gray-700"
                          }`}
                      >

                        {item.category}

                      </span>

                      <span className="text-xs text-slate-400">

                        {item.date}

                      </span>

                    </div>

                  </div>

                </div>

                <div className="text-right">

                  <p className="text-red-500 font-bold">

                  </p>

                  <p className="text-[10px] text-slate-400">

                    Paid via UPI

                  </p>

                </div>

                -₹{item.amount}



              </div>

            ))}
          </div>

        </div>
      </div >
    );
  };

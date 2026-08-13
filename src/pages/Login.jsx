import { useState } from "react";
import {Phone,Lock,AlertCircle,ShoppingBag,Search,MapPin,X} from "lucide-react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

export default function Login() {
    const [phone, setPhone] = useState("");
    const [otp, setOtp] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [showLogin, setShowLogin] = useState(true);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        if (!phone || !otp) {
            setError("Please fill in all fields");
            setLoading(false);
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError("Please enter a valid email address");
            setLoading(false);
            return;
        }

        try {
            const response = await fetch("/api/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ phone, otp }),
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Login failed. Please try again.");
            } else {
                localStorage.setItem("authToken", data.token);
            }
        } catch (err) {
            setError("An error occurred. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    const foodItems = [
        {
            name: "Classic Burger",
            price: "₹249",
            image:
                "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
        },
        {
            name: "Cheese Pizza",
            price: "₹349",
            image:
                "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600",
        },
        {
            name: "Pasta",
            price: "₹299",
            image:
                "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600",
        },
        {
            name: "Chicken Biryani",
            price: "₹329",
            image:
                "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600",
        },
        {
            name: "French Fries",
            price: "₹149",
            image:
                "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600",
        },
        {
            name: "Fresh Salad",
            price: "₹199",
            image:
                "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50">

            {/* ================= BACKGROUND FOOD WEBSITE ================= */}

            {/* Navbar */}
            <Navbar />
            <section className="px-8 py-16 bg-linear-to-r from-orange-50 to-yellow-50">
                <div className="max-w-7xl px-8 mx-auto grid md:grid-cols-2 gap-10 items-center">

                    <div>
                        <p className="text-orange-500 font-semibold mb-3">
                            DELICIOUS FOOD, DELIVERED FAST
                        </p>

                        <h2 className="text-5xl font-bold text-gray-900 leading-tight">
                            Your favourite food,
                            <br />
                            delivered to your door.
                        </h2>

                        <p className="text-gray-600 mt-5 text-lg">
                            Order delicious meals from your favourite restaurants and enjoy
                            them at home.
                        </p>

                        <div className="mt-6 flex gap-3 bg-white p-2 rounded-xl shadow-md max-w-xl">
                            <div className="flex items-center px-3">
                                <MapPin className="text-orange-500" />
                            </div>

                            <input
                                type="text"
                                placeholder="Enter your delivery location"
                                className="flex-1 outline-none"
                            />

                            <button className="bg-orange-500 text-white px-6 py-3 rounded-lg">
                                Find Food
                            </button>
                        </div>
                    </div>

                    <div className="flex justify-center">
                        <img
                            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900"
                            alt="Delicious food"
                            className="rounded-3xl shadow-xl w-full max-w-lg h-80 object-cover"
                        />
                    </div>
                </div>
            </section>

            <section className="relative min-h-180 overflow-hidden bg-white">

                {/* Decorative curved lines */}
                <div className="absolute -left-32 -top-40 w-130 h-130 rounded-full border border-orange-500" />

                <div className="absolute -right-40 -top-20 w-130 h-130 rounded-full border border-orange-500" />

                <div className="absolute -left-40 -bottom-62.5 w-130 h-130 rounded-full border border-orange-500" />

                <div className="absolute -right-40 -bottom-62.5 w-130 h-130 rounded-full border border-orange-500" />


                {/* Floating food - Burger */}
                <img
                    src="/src/assets/food-burger.jpg"
                    alt="Burger"
                    className="absolute left-[7%] top-[28%] w-52 lg:w-64 object-contain drop-shadow-xl rotate-[-5deg]"
                />

                {/* Floating food - Momos */}
                <img
                    src="/src/assets/food-momos.jpg"
                    alt="Momos"
                    className="absolute right-[7%] -top-5 w-48 lg:w-60 object-contain rotate-[8deg]"
                />

                {/* Floating food - Pizza */}
                <img
                    src="/src/assets/food-pizza.jpg"
                    alt="Pizza"
                    className="absolute right-[2%] top-[48%] w-48 lg:w-60 object-contain rotate-[-15deg] drop-shadow-lg"
                />

                {/* Small tomato decoration */}
                <img
                    src="/src/assets/food-salad.jpg"
                    alt=""
                    className="absolute left-0 bottom-[14%] w-40 object-contain"
                />


                {/* Main Content */}
                <div className="relative z-10 max-w-5xl mx-auto px-6 pt-32 text-center">

                    <p className="text-sm md:text-base font-semibold tracking-[0.25em] uppercase text-gray-500 mb-6">
                        Delicious food delivered to you
                    </p>

                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight text-orange-500">
                        Better food for
                        <br />
                        more people
                    </h1>

                    <p className="max-w-2xl mx-auto mt-8 text-lg md:text-xl leading-relaxed text-slate-500">
                        Discover delicious food from your favourite restaurants,
                        freshly prepared and delivered right to your doorstep.
                    </p>

                    {/* CTA */}
                    <div className="mt-9 flex justify-center gap-4">
                        <Link to="/menu" className="px-8 py-3.5 rounded-full bg-orange-500 text-white font-semibold hover:bg-orange-500 transition">
                            Explore Menu
                        </Link>
                    </div>

                </div>


                {/* Stats Card */}
                <div className="absolute z-20 -bottom-5.75 left-1/2 -translate-x-1/2 w-[90%] max-w-6xl bg-white rounded-4xl shadow-[0_10px_50px_rgba(0,0,0,0.08)] border border-pink-100 px-8 py-8">

                    <div className="grid grid-cols-1 md:grid-cols-3">

                        {/* Stat 1 */}
                        <div className="text-center md:border-r border-gray-200">
                            <h3 className="text-4xl font-bold text-slate-600">
                                3,00,000+
                            </h3>

                            <p className="mt-2 text-gray-500">
                                Happy Customers
                            </p>
                        </div>


                        {/* Stat 2 */}
                        <div className="text-center md:border-r border-gray-200 py-6 md:py-0">
                            <h3 className="text-4xl font-bold text-slate-600">
                                800+
                            </h3>

                            <p className="mt-2 text-gray-500">
                                Restaurant Partners
                            </p>
                        </div>


                        {/* Stat 3 */}
                        <div className="text-center">
                            <h3 className="text-4xl font-bold text-slate-600">
                                3 Billion+
                            </h3>

                            <p className="mt-2 text-gray-500">
                                Meals Delivered
                            </p>
                        </div>

                    </div>

                </div>

            </section>

            {/* ================= LOGIN MODAL ================= */}
            {showLogin && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">

                    {/* Dark + Blur Background */}
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>

                    {/* Modal */}
                    <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 animate-in fade-in zoom-in duration-200">
                        <button
                            type="button"
                            onClick={() => setShowLogin(false)}
                            className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-gray-900 transition"
                            aria-label="Close login"
                        >
                            <X className="w-5 h-5" />
                        </button>
                        {/* Header */}
                        <div className="text-center mb-7">
                            <div className="mx-auto mb-4 w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center">
                                <ShoppingBag className="w-7 h-7 text-orange-500" />
                            </div>

                            <h1 className="text-2xl font-bold text-gray-900">
                                Welcome Back
                            </h1>

                            <p className="text-gray-500 mt-2">
                                Sign in to continue ordering delicious food
                            </p>
                        </div>

                        {/* Error */}
                        {error && (
                            <div className="mb-5 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                                <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />

                                <p className="text-red-700 text-sm">
                                    {error}
                                </p>
                            </div>
                        )}

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-5">

                            {/* Email */}
                            <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                                <div className="relative">
                                    <Phone className="absolute left-3 top-4 w-5 h-5 text-gray-400" />
                                    <input
                                        id="phone"
                                        type="number"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        placeholder="+91 XXXXXXXXXX"
                                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition"
                                    />
                                </div>
                            </div>

                            {/* Password */}
                            <div>
                                <label htmlFor="otp" className="block text-sm font-medium text-gray-700 mb-2">OTP</label>

                                <div className="relative">
                                    <Lock className="absolute left-3 top-4 w-5 h-5 text-gray-400" />

                                    <input
                                        id="otp"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="••••"
                                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition"
                                    />
                                </div>
                            </div>

                            {/* Forgot Password */}
                            <div className="text-right">
                                <a
                                    href="#"
                                    className="text-sm text-orange-500 hover:text-orange-600 font-medium"
                                >
                                    Forgot password?
                                </a>
                            </div>

                            {/* Button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white font-semibold py-3 px-4 rounded-lg transition"
                            >
                                {loading ? "Signing in..." : "Sign In"}
                            </button>
                        </form>

                        {/* Footer */}
                        <div className="mt-7 pt-5 border-t border-gray-200 text-center">
                            <p className="text-gray-500 text-sm">
                                Don't have an account?{" "}
                                <span className="text-orange-500 font-semibold cursor-pointer">
                                    Create account
                                </span>
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
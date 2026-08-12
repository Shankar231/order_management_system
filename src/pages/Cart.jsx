import { Link } from "react-router-dom";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useState } from "react";
import { useCart } from "../context/CartContext";

function CartPage() {
    const { cart, cartData, setQuantity, removeItem, clear } = useCart();
    const [placed, setPlaced] = useState(false);
    const subtotal = cartData.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    // Tax
    const tax = subtotal * 0.08;

    // Final total
    const total = subtotal + tax;
    // Order placed screen
    if (placed) {
        return (
            <div className="min-h-screen bg-slate-50 px-4">
                <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-xl flex-col items-center justify-center text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-100">
                        <ShoppingBag className="h-8 w-8 text-orange-500" />
                    </div>

                    <h1 className="mt-6 text-3xl font-bold text-slate-900">
                        Order Placed!
                    </h1>

                    <p className="mt-3 max-w-md text-slate-500">
                        Thank you for your order. Your food is being prepared and will be
                        ready shortly.
                    </p>

                    <Link to="/" className="mt-8 inline-flex items-center justify-center rounded-xl bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600">
                        Order Something Else
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Header */}
            <section className="border-b border-slate-200 bg-white px-4 py-10 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-5xl">
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                        Your Cart
                    </h1>

                    <p className="mt-2 text-sm text-slate-500 sm:text-base">
                        {cart === 0
                            ? "Your cart is empty."
                            : `${cart} item${cart > 1 ? "s" : ""} ready to order.`}
                    </p>
                </div>
            </section>

            {/* Empty Cart */}
            {cartData.length === 0 ? (
                <div className="mx-auto flex max-w-5xl flex-col items-center px-4 py-20 text-center sm:px-6 lg:px-8">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-orange-100">
                        <ShoppingBag className="h-9 w-9 text-orange-500" />
                    </div>

                    <h2 className="mt-6 text-2xl font-bold text-slate-900">
                        Your cart is empty
                    </h2>

                    <p className="mt-2 max-w-md text-sm text-slate-500">
                        Looks like you haven't added anything to your cart yet. Browse our
                        menu and find something delicious.
                    </p>

                    <Link
                        to="/"
                        className="mt-6 inline-flex items-center justify-center rounded-xl bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
                    >
                        Browse the Menu
                    </Link>
                </div>
            ) : (
                <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
                    <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
                        {/* Cart Items */}
                        <section>
                            <div className="mb-4 flex items-center justify-between">
                                <h2 className="text-lg font-bold text-slate-900">
                                    Cart Items
                                </h2>

                                <span className="text-sm text-slate-500">
                                    {cart} item{cart > 1 ? "s" : ""}
                                </span>
                            </div>

                            <div className="space-y-4">
                                {cartData.map((line) => (
                                    <article
                                        key={line.id}
                                        className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md"
                                    >
                                        {/* Image */}
                                        <img
                                            src={line.image}
                                            alt={line.name}
                                            loading="lazy"
                                            className="h-24 w-24 shrink-0 rounded-xl object-cover sm:h-28 sm:w-28"
                                        />

                                        {/* Details */}
                                        <div className="flex min-w-0 flex-1 flex-col">
                                            <div className="flex items-start justify-between gap-3">
                                                <div className="min-w-0">
                                                    <h3 className="truncate text-base font-bold text-slate-900 sm:text-lg">
                                                        {line.name}
                                                    </h3>

                                                    <p className="mt-1 text-sm text-slate-500">
                                                        {line.price} each
                                                    </p>
                                                </div>

                                                <span className="whitespace-nowrap text-base font-bold text-orange-500">
                                                    {line.price * line.quantity}
                                                </span>
                                            </div>

                                            {/* Quantity + Remove */}
                                            <div className="mt-auto flex items-center gap-4 pt-4">
                                                {/* Quantity */}
                                                <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50">
                                                    <button
                                                        type="button"
                                                        aria-label={`Decrease quantity of ${line.name}`}
                                                        onClick={() =>
                                                            setQuantity(line.id, line.quantity - 1)
                                                        }
                                                        className="p-2.5 text-slate-500 transition hover:text-slate-900"
                                                    >
                                                        <Minus className="h-4 w-4" />
                                                    </button>

                                                    <span className="min-w-9 text-center text-sm font-semibold text-slate-900">
                                                        {line.quantity}
                                                    </span>

                                                    <button
                                                        type="button"
                                                        aria-label={`Increase quantity of ${line.name}`}
                                                        onClick={() =>
                                                            setQuantity(line.id, line.quantity + 1)
                                                        }
                                                        className="p-2.5 text-slate-500 transition hover:text-slate-900"
                                                    >
                                                        <Plus className="h-4 w-4" />
                                                    </button>
                                                </div>

                                                {/* Remove */}
                                                <button
                                                    type="button"
                                                    aria-label={`Remove ${line.name}`}
                                                    onClick={() => removeItem(line.id)}
                                                    className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition hover:text-red-500"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </section>

                        {/* Order Summary */}
                        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-6">
                            <h2 className="text-lg font-bold text-slate-900">
                                Order Summary
                            </h2>

                            <div className="mt-5 space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">Subtotal</span>

                                    <span className="font-medium text-slate-900">
                                        {subtotal.toFixed(2)}
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">Tax (8%)</span>

                                    <span className="font-medium text-slate-900">
                                        {tax.toFixed(2)}
                                    </span>
                                </div>

                                <div className="border-t border-slate-200 pt-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-base font-bold text-slate-900">
                                            Total
                                        </span>

                                        <span className="text-xl font-bold text-orange-500">
                                            {total.toFixed(2)}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Checkout */}
                            <button
                                type="button"
                                onClick={() => {
                                    clear();
                                    setPlaced(true);
                                }}
                                className="mt-6 flex w-full items-center justify-center rounded-xl bg-orange-500 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600 active:scale-[0.98]"
                            >
                                Proceed to Checkout
                            </button>

                            {/* Continue Shopping */}
                            <Link
                                to="/menu"
                                className="mt-3 flex w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                            >
                                Continue Shopping
                            </Link>
                        </aside>
                    </div>
                </main>
            )}
        </div>
    );
}

export default CartPage;
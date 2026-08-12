import { Link, useLocation } from "react-router-dom";
import { CheckCircle, Clock, CookingPot, Bike, PackageCheck } from "lucide-react";

const orderSteps = [
    {
        status: "Order Received",
        description: "Your order has been received successfully.",
        icon: CheckCircle,
    },
    {
        status: "Preparing",
        description: "Our kitchen is preparing your food.",
        icon: CookingPot,
    },
    {
        status: "Out for Delivery",
        description: "Your order is on its way to you.",
        icon: Bike,
    },
    {
        status: "Delivered",
        description: "Your order has been delivered.",
        icon: PackageCheck,
    },
];

function OrderStatus() {
    const location = useLocation();

    const order = location.state?.order;

    // Default order information if no state was passed
    const orderId = order?.id || "ORD-1001";
    const currentStatus = order?.status || "Order Received";

    const currentIndex = orderSteps.findIndex(
        (step) => step.status === currentStatus
    );

    return (
        <div className="min-h-screen bg-slate-50">
            <section className="border-b border-slate-200 bg-white px-4 py-10 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-3xl text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-100">
                        <Clock className="h-8 w-8 text-orange-500" />
                    </div>

                    <h1 className="mt-5 text-3xl font-bold text-slate-900">
                        Order Status
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Order ID:{" "}
                        <span className="font-semibold text-slate-700">
                            {orderId}
                        </span>
                    </p>
                </div>
            </section>

            {/* Status */}
            <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                    <h2 className="text-xl font-bold text-slate-900">
                        Track Your Order
                    </h2>

                    <p className="mt-2 text-sm text-slate-500">
                        Your order status will be updated as your food is prepared and
                        delivered.
                    </p>

                    {/* Timeline */}
                    <div className="mt-8">
                        {orderSteps.map((step, index) => {
                            const Icon = step.icon;

                            const isCompleted = index <= currentIndex;
                            const isCurrent = index === currentIndex;

                            return (
                                <div key={step.status} className="relative flex gap-4">
                                    {/* Vertical Line */}
                                    {index !== orderSteps.length - 1 && (
                                        <div
                                            className={`absolute left-5 top-10 h-full w-0.5 ${index < currentIndex
                                                    ? "bg-orange-500"
                                                    : "bg-slate-200"
                                                }`}
                                        />
                                    )}

                                    {/* Icon */}
                                    <div
                                        className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${isCompleted
                                                ? "bg-orange-500 text-white"
                                                : "bg-slate-100 text-slate-400"
                                            }`}
                                    >
                                        <Icon className="h-5 w-5" />
                                    </div>

                                    {/* Content */}
                                    <div className="pb-10">
                                        <div className="flex items-center gap-2">
                                            <h3
                                                className={`font-semibold ${isCompleted
                                                        ? "text-slate-900"
                                                        : "text-slate-400"
                                                    }`}
                                            >
                                                {step.status}
                                            </h3>

                                            {isCurrent && (
                                                <span className="rounded-full bg-orange-100 px-2.5 py-1 text-xs font-semibold text-orange-600">
                                                    Current
                                                </span>
                                            )}
                                        </div>

                                        <p className="mt-1 text-sm text-slate-500">
                                            {step.description}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Continue Shopping */}
                <div className="mt-6 text-center">
                    <Link
                        to="/"
                        className="inline-flex items-center justify-center rounded-xl bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
                    >
                        Order Something Else
                    </Link>
                </div>
            </main>
        </div>
    );
}

export default OrderStatus;
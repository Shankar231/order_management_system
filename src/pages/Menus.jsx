import { Utensils, ShoppingCart, Plus } from "lucide-react";
import Navbar from "../components/Navbar";
import pizzaImg from "../assets/food-pizza.jpg";
import burgerImg from "../assets/food-burger.jpg";
import pastaImg from "../assets/food-pasta.jpg";
import saladImg from "../assets/food-salad.jpg";
import { useCart } from "../context/CartContext";

const menuItems = [
    {
        id: "margherita-pizza",
        name: "Margherita Pizza",
        description:
            "Wood-fired Neapolitan crust, San Marzano tomato sauce, fresh mozzarella, basil, and extra virgin olive oil.",
        price: 300,
        image: pizzaImg,
        tags: ["Vegetarian"],
    },
    {
        id: "classic-burger",
        name: "Classic Cheeseburger",
        description:
            "Grilled beef patty, aged cheddar, lettuce, tomato, pickles, and house sauce on a toasted brioche bun.",
        price: 330,
        image: burgerImg,
        tags: ["Bestseller"],
    },
    {
        id: "fettuccine-alfredo",
        name: "Fettuccine Alfredo",
        description:
            "Silky parmesan cream sauce, fresh fettuccine, cracked black pepper, and parsley.",
        price: 280,
        image: pastaImg,
        tags: [],
    },
    {
        id: "caesar-salad",
        name: "Caesar Salad",
        description:
            "Crisp romaine, shaved parmesan, sourdough croutons, and creamy Caesar dressing with lemon.",
        price: 300,
        image: saladImg,
        tags: ["Vegetarian"],
    },
];

function MenuPage() {
    const {cart, setCart, setCartData,cartData,addToCart} = useCart();
    // const handleAdd = (data) => {
    //     setCart((prevCart) => prevCart + 1)
    //     setCartData((prevItems) => {
    //         return [...prevItems, { ...data, quantity: 1 }];
    //     });
    //     localStorage.setItem("order_cart",cartData);
    // }
    return (
        <div className="min-h-screen bg-slate-50 text-slate-900">
            <Navbar/>
            <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
                <div className="mx-auto max-w-4xl text-center">
                    {/* Badge */}
                    <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-sm font-medium text-orange-600">
                        <Utensils className="h-4 w-4" />
                        Fresh & Seasonal
                    </div>

                    {/* Heading */}
                    <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                        Delicious food,
                        <span className="block text-orange-500">made for you.</span>
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                        Handcrafted dishes made with fresh ingredients. Choose your
                        favorites and enjoy delicious food delivered straight to your
                        doorstep.
                    </p>
                </div>
            </section>

            {/* Menu */}
            <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
                {/* Section Heading */}
                <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-wider text-orange-500">
                            Explore our menu
                        </p>

                        <h2 className="mt-1 text-3xl font-bold text-slate-900">
                            Our Favorites
                        </h2>
                    </div>

                    <p className="text-sm text-slate-500">
                        {menuItems.length} delicious items
                    </p>
                </div>

                {/* Menu Grid */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {menuItems.map((item) => (
                        <article
                            key={item.id}
                            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                        >
                            {/* Image */}
                            <div className="relative aspect-4/3 overflow-hidden bg-slate-100">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    width={1024}
                                    height={768}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                                />

                                {/* Gradient */}
                                <div className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-black/40 to-transparent" />

                                {/* Tags */}
                                {item.tags.length > 0 && (
                                    <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                                        {item.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Content */}
                            <div className="flex flex-1 flex-col p-5">
                                <div className="flex items-start justify-between gap-3">
                                    <h3 className="text-lg font-bold text-slate-900">
                                        {item.name}
                                    </h3>

                                    <span className="whitespace-nowrap rounded-lg bg-orange-50 px-2.5 py-1 text-sm font-bold text-orange-600">
                                        ₹{item.price}
                                    </span>
                                </div>

                                <p className="mt-3 flex-1 text-sm leading-6 text-slate-500">
                                    {item.description}
                                </p>

                                {/* Add Button */}
                                <button type="button" onClick={() => addToCart(item)} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600 active:scale-[0.98]"
                                >
                                    <Plus className="h-4 w-4" />
                                    Add to Cart
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            </main>
        </div>
    );
}

export default MenuPage;
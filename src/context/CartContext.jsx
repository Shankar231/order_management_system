import {
    createContext,
    useContext,
    useMemo,
    useState,
} from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
    const [cartData, setCartData] = useState(() => {
        const savedCart = localStorage.getItem("cartData");

        return savedCart ? JSON.parse(savedCart) : [];
    });

    const cart = cartData.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const updateCart = (newCart) => {
        setCartData(newCart);
        localStorage.setItem("cartData", JSON.stringify(newCart));
    };

    const addToCart = (item) => {
        const existingItem = cartData.find(
            (cartItem) => cartItem.id === item.id
        );

        let updatedCart;

        if (existingItem) {
            updatedCart = cartData.map((cartItem) =>
                cartItem.id === item.id
                    ? {
                        ...cartItem,
                        quantity: cartItem.quantity + 1,
                    }
                    : cartItem
            );
        } else {
            updatedCart = [
                ...cartData,
                {
                    ...item,
                    quantity: 1,
                },
            ];
        }

        updateCart(updatedCart);
    };

    const setQuantity = (id, quantity) => {
        if (quantity <= 0) {
            removeItem(id);
            return;
        }

        const updatedCart = cartData.map((item) =>
            item.id === id
                ? {
                    ...item,
                    quantity,
                }
                : item
        );

        updateCart(updatedCart);
    };

    const removeItem = (id) => {
        const updatedCart = cartData.filter(
            (item) => item.id !== id
        );

        updateCart(updatedCart);
    };

    const clear = () => {
        setCartData([]);
        localStorage.removeItem("cartData");
    };

    const value = useMemo(
        () => ({
            cart,
            cartData,
            addToCart,
            setQuantity,
            removeItem,
            clear,
        }),
        [cart, cartData]
    );

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error(
            "useCart must be used within CartProvider"
        );
    }

    return context;
}
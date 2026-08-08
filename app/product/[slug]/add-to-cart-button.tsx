"use client";

import { useCart } from "../../../lib/cart-context";
import { useState } from "react";

type Props = {
    productId: string;
    slug: string;
    name: string;
    price: number;
    inStock: boolean;
};

export function AddToCartButton({ productId, slug, name, price, inStock }: Props) {
    const { addItem } = useCart();
    const [added, setAdded] = useState(false);

    function handleClick() {
        addItem({ productId, slug, name, price });
        setAdded(true);
        setTimeout(() => setAdded(false), 1500);
    }

    return (
        <button
            onClick={handleClick}
            disabled={!inStock}
            className="mt-8 w-full rounded-full bg-ink px-6 py-4 text-sm font-medium text-white hover:bg-accent transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
            {added ? "Добавлено ✓" : "Добавить в корзину"}
        </button>
    );
}
"use client";

import Button from "@/components/button";
import { GoHeartFill } from "react-icons/go";

export default function ProductActions() {
    const handleAddToCart = () => {
        console.log("Add to cart");
    };

    const handleBuyNow = () => {
        console.log("Buy now");
    };

    return (
        <>
            <div className="flex gap-10">
                <Button text="ADD TO CART" clickHandler={handleAddToCart} />
                <Button text="BUY NOW" clickHandler={handleBuyNow} />
            </div>

            <div className="flex gap-2 items-center mt-4">
                <GoHeartFill fontSize={22} /> Wishlist
            </div>
        </>
    );
}

import { CartSliceType } from "@/utils/types";
import { createSlice } from "@reduxjs/toolkit";

const initialState: CartSliceType = {
    products: [],
    totalAmount: 0,
};
const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart(state, action) {
            const existingProduct = state.products.find(
                (item) => item.product.id === action.payload.id
            );
            if (existingProduct) {
                existingProduct.quantity += 1;
            } else {
                state.products.push({
                    product: action.payload,
                    quantity: 1,
                });
            }
            state.totalAmount += action.payload.price;
        },
        removeFromCart(state, action) {
            const existingProductIndex = state.products.findIndex(
                (item) => item.product.id === action.payload.id
            );
            if (existingProductIndex !== -1) {
                const existingProduct =
                    state.products[existingProductIndex];
                state.totalAmount -=
                    existingProduct.product.price *
                    existingProduct.quantity;
                state.products.splice(existingProductIndex, 1);
            }
        },
        clearCart(state) {
            state.products = [];
            state.totalAmount = 0;
        },
    }
})

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
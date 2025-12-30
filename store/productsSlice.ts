import { ProductCategory, ProductSortOption } from "@/utils/enum";
import { ProductSliceType } from "@/utils/types";
import { createSlice } from "@reduxjs/toolkit";
import Products from "../data/products.json";


const initialState: ProductSliceType = {
    products: Products,
    sortBy: ProductSortOption.PRICE_LOW_TO_HIGH,
    category: ProductCategory.ALL,
    loading: false
}



const productsSlice = createSlice({
    name: "products",
    initialState,
    reducers: {
        fetchProductsStart(state) {
            state.loading = true;
        },
        sortByHandler(state, action) {
            state.sortBy = action.payload;
        },
        categoryHandler(state, action) {
            state.category = action.payload;
        }
    }
});


export const { fetchProductsStart } = productsSlice.actions;
export default productsSlice.reducer;
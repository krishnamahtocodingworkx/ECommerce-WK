import { ProductCategory, ProductSortOption } from "@/utils/enum";
import { ProductSliceType } from "@/utils/types";
import { createSlice } from "@reduxjs/toolkit";
import Products from "../data/products.json";


const initialState: ProductSliceType = {
    products: Products,
    sortBy: ProductSortOption.PRICE_LOW_TO_HIGH,
    category: ProductCategory.ALL,
    search: "",
    loading: false
}



const productsSlice = createSlice({
    name: "products",
    initialState,
    reducers: {
        fetchProductsStart(state) {
        },
        sortByHandler(state, action) {
            state.sortBy = action.payload;
        },
        categoryHandler(state, action) {
            state.category = action.payload;
        },
        searchHandler(state, action) {
            state.search = action.payload;
        }
    }
});


export const { fetchProductsStart, sortByHandler, categoryHandler, searchHandler } = productsSlice.actions;
export default productsSlice.reducer;
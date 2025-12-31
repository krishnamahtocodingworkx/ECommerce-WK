import { ProductCategory, ProductSortOption } from "./enum";

export type Product = {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
    rating: {
        rate: number;
        count: number;
    };
};


export interface ProductSliceType {
    products: Product[];
    sortBy: ProductSortOption;
    category: ProductCategory;
    search: string;
    loading: boolean;
}

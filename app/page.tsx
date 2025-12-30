import Dropdown from "@/components/dropdown";
import Header from "@/components/header";
import { STRINGS } from "@/utils/string";
import Categories from "@/data/categories.json"
import ProductsCards from "@/components/products";



export default function Home() {
  return (
    <div className="main-wrapper">
      <Header />
      <section>
        {/* <Dropdown   /> */}
      </section>
      <ProductsCards />
    </div>
  );
}

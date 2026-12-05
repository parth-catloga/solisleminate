import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ProductDetail from "@/components/ProductDetail";
import Product360view from "@/components/Product360view";
import RecentProduct from "@/components/RecentProduct";

export default function SingleProduct() {
    return (
        <>
            <Header />
            <ProductDetail />
            <Product360view />
            <RecentProduct />
            <Footer />
        </>
    )
}
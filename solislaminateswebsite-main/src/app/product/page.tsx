import Header from "@/components/Header"
import Footer from "@/components/Footer"
import Specification from "@/components/Specification"
import Application from "@/components/Application"
import Warranty from "@/components/Warranty"
import ProductTab from "@/components/ProductTab"
import ProductHero from "@/components/ProductHero";


export default function Product() {
    return (
        <>
            <Header />
             <ProductHero />
            <ProductTab />
            <Specification />
            <Application />
            <Warranty />
            <Footer />
        </>

    )
}
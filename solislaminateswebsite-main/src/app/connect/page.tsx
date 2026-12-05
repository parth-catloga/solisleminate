import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ConnectHero from "@/components/ConnectHero"
import Contactus  from "@/components/Contactus";
import ContactDetail  from "@/components/ContactDetail";
import Map  from "@/components/Map";
import Faq  from "@/components/Faq";

export default function Connect() {
    return(
        <>
        <Header />
        <ConnectHero />
        <ContactDetail/>
        <Map />
        <Faq />
        <Contactus />
        <Footer />
        </>
    )
}
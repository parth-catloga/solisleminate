import Footer from "@/components/Footer"
import Header from "@/components/Header"
import Legacy from "@/components/Legecy"
import Contactus from "@/components/Contactus"
import VideoPopup from "@/components/VideoPopup"
import StoryDetail from "@/components/StoryDetail"
import StoryImageGrid from "@/components/StoryImageGrid"
import DoubleTextSliderSection from "@/components/InfiniteTextSlider"
import CraftedSection from "@/components/CraftedSection"
import Certifications from "@/components/Certifications"
import Machinery from "@/components/Machinery"
import Founder from "@/components/Founder"

export default function AboutUs() {
    return (
        <>
            <Header />
            <Legacy />
            <VideoPopup />
            <StoryDetail />
            <DoubleTextSliderSection />
            <StoryImageGrid />
            <CraftedSection />
            <Certifications />
            <Machinery />
            <Founder />
            <Contactus />
            <Footer />
        </>
    )
}
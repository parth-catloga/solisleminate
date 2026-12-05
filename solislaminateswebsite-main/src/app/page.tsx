import Header from "@/components/Header";
import Herosection from "@/components/Herosection";
import ImageMarquee from "@/components/Imagemarquee";
import Story from "@/components/Story";
import About from "@/components/About";
import Category from "@/components/Category";
import Simplesteps from "@/components/Simplesteps";
import Testimonials from "@/components/Testimonial";
import Collection from "@/components/Collection";
import Catalogue from "@/components/Catalogue";
import View from "@/components/View";
import Contactus from "@/components/Contactus";
import Footer from "@/components/Footer";
import VideoBackgroundWrapper from "@/components/VideoBackgroundWrapper";


export default function Home() {
  return (
    <>
      <VideoBackgroundWrapper >
        <Header />
        <Herosection />
      </ VideoBackgroundWrapper>
      <Story />
      <About />
      <Category />
      <Simplesteps />
      <Testimonials />
      <Collection />
      <Catalogue />
      <View />
      <Contactus />
      <Footer />
    </>
  );
}

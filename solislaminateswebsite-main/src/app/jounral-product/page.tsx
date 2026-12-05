"use client";

import JounralHero from "@/components/JounralHero"
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import JounralCategory from "@/components/JounralCategory"
import ExploreCollection from "@/components/ExploreCollection"
import Specification from "@/components/Specification";
import Application from "@/components/Application";
import Warranty from "@/components/Warranty";

export default function JounralProduct() {
 

  return (
    <>
      <Header />
      <JounralHero />
      <JounralCategory />
      <ExploreCollection />
      <Specification />
     <Application />
     <Warranty />
      <Footer />
    </>
  );
}

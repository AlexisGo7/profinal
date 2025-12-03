
"use client";
import Navbar from "@/components/cr7/Navbar";
import Header from "@/components/cr7/Header";
import Stats from "@/components/cr7/Stats";
import Clubs from "@/components/cr7/Clubs";
import Trophies from "@/components/cr7/Trophies";
import Records from "@/components/cr7/Records";
import Gallery from "@/components/cr7/Gallery";
import Quote from "@/components/cr7/Quote";
import FooterCR7 from "@/components/cr7/FooterCR7";

export default function CristianoPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Header />
      <div className="px-5 lg:px-20 py-16 space-y-24">
        <Stats />
        <Clubs />
        <Trophies />
        <Records />
        <Gallery />
        <Quote />
        <FooterCR7 />
      </div>
    </div>
  );
}
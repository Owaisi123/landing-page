

import React from "react";
import Navbar from "./Navbar";
import WrapButton from "@/components/ui/wrap-button";
import ImageCursorTrail from "@/components/ui/image-cursortrail";
import NewArrivals from "./Arrival";
import GalleryHighlights from "./Gallery";
import MaskedDivs from "./MaskedDivs";
import BlurGallery from "./BlurGallery";
import CustomFeedbackForm from "./Signup";


const Home = () => {
  const images = [
    "https://images.pexels.com/photos/30082445/pexels-photo-30082445.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://images.unsplash.com/photo-1692606743169-e1ae2f0a960f?q=80&w=3560&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1709949908058-a08659bfa922?q=80&w=1200&auto=format",
    "https://images.unsplash.com/photo-1548192746-dd526f154ed9?q=80&w=1200&auto=format",
    "https://images.unsplash.com/photo-1644141655284-2961181d5a02?q=80&w=3000&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.pexels.com/photos/30082445/pexels-photo-30082445.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "https://assets.lummi.ai/assets/QmNfwUDpehZyLWzE8to7QzgbJ164S6fQy8JyUWemHtmShj?auto=format&w=1500",
    "https://images.unsplash.com/photo-1706049379414-437ec3a54e93?q=80&w=1200&auto=format",
    "https://assets.lummi.ai/assets/Qmb2P6tF2qUaFXnXpnnp2sk9HdVHNYXUv6MtoiSq7jjVhQ?auto=format&w=1500",
    "https://images.unsplash.com/photo-1508873881324-c92a3fc536ba?q=80&w=1200&auto=format",
  ];

  return (
    <>
      <div className="flex flex-col min-h-screen w-full bg-zinc-800 overflow-hidden">
        {/* Navbar */}
        <div className="z-50">
          <Navbar />
        </div>

        {/* Main Content */}
        <div className="flex-grow relative z-10">
          <ImageCursorTrail
            items={images}
            maxNumberOfImages={5}
            distance={25}
            imgClass="pointer-events-none w-24 h-32 sm:w-32 sm:h-40 md:w-36 md:h-44 lg:w-40 lg:h-48"
            className="absolute inset-0"
          >
            <article className="relative z-90 flex flex-col items-center justify-center h-full text-white px-4 text-center">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight max-w-4xl">
                Images That Follow the Cursor{" "}
                <span className="block">Cooool Right</span>
              </h1>
              <div className="mt-8 sm:mt-10">
                <WrapButton>Get Started</WrapButton>
              </div>
            </article>
          </ImageCursorTrail>
        </div>
      </div>
      <NewArrivals/>
      <GalleryHighlights/>
      <MaskedDivs/>
      <BlurGallery/>
      <CustomFeedbackForm/>
      
    </>
  );
};

export default Home;

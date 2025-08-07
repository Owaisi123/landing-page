// "use client";
// import React from "react";
// import { CardCarousel } from "@/components/ui/card-carousel";

// const NewArrivals = () => {
//   const images = [
//     { src: "/card2.webp", alt: "Image 1" },
//     { src: "/card1.webp", alt: "Image 2" },
//     { src: "/card2.webp", alt: "Image 3" },
//   ];

//   return (
//     <section className="py-16 px-4 sm:px-8 lg:px-16 bg-zinc-100">
//       <h2 className="text-3xl sm:text-4xl font-bold text-zinc-800 mb-10 text-center">
//         New Arrivals
//       </h2>

//       <div className="max-w-screen-xl mx-auto">
//         <CardCarousel
//           images={images}
//           autoplayDelay={2000}
//           showPagination={true}
//           showNavigation={true}
//         />
//       </div>
//     </section>
//   );
// };

// export default NewArrivals;






"use client";
import React from "react";
import { CardCarousel } from "@/components/ui/card-carousel";

const NewArrivals = () => {
  const images = [
    { src: "/card2.webp", alt: "Image 1" },
    { src: "/card1.webp", alt: "Image 2" },
    { src: "/card2.webp", alt: "Image 3" },
  ];

  return (
    <section className="py-16 px-4 sm:px-8 lg:px-16 bg-zinc-100">
      <h2 className="text-3xl sm:text-4xl font-bold text-zinc-800 mb-10 text-center">
        New Arrivals
      </h2>

      <div className="max-w-screen-xl mx-auto">
        <CardCarousel
          images={images}
          autoplayDelay={2000}
          showPagination={true}
          showNavigation={true}
        />
      </div>
    </section>
  );
};

export default NewArrivals;

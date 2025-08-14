import React, { useState, useEffect } from "react";
import { supabase } from "../../lib/supabaseClient";
import Slider from "react-slick";

export default function Gallery() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    fetchImages();
  }, []);

  async function fetchImages() {
    const { data } = await supabase.from("gallery").select("*");
    setImages(data || []);
  }

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1
  };

  return (
    <div>
      <Slider {...settings}>
        {images.map((img) => (
          <div key={img.id}>
            <img src={img.url} alt="foto" className="w-full h-64 object-cover" />
          </div>
        ))}
      </Slider>
    </div>
  );
}
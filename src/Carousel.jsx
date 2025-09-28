import { useState, useRef, useEffect } from "react";
import Carousel from "react-bootstrap/Carousel";
import "bootstrap/dist/css/bootstrap.min.css";
import video1 from "./assets/video1.mp4";
import video2 from "./assets/video2.mp4";
import video3 from "./assets/video3.mp4";

export default function CarouselFunction() {
  const [index, setIndex] = useState(0);
  const videoRefs = [useRef(null), useRef(null), useRef(null)];

  useEffect(() => {
    const currentVideo = videoRefs[index]?.current;
    if (currentVideo) {
      currentVideo.currentTime = 0; 
      currentVideo.play().catch(() => {}); 
    }
  }, [index]);

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  return (
    <Carousel className="!mt-[-10px] m-auto w-[100vw]  xl:container" fade activeIndex={index} onSelect={handleSelect} interval={null}>
      <Carousel.Item >
        <div className="aspect-video w-full bg-gray-200">
        <video
          ref={videoRefs[0]}
          muted
          playsInline
          className="d-block w-[100%]"
          src={video1}
          type="video/mp4"
          onEnded={() => setIndex(1)}
        />
        </div>
        <Carousel.Caption className="!bottom-[10.25rem]">
          <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item >
         <div className="aspect-video w-full bg-gray-200">
        <video
          ref={videoRefs[1]}
          muted
          playsInline
          className="d-block  w-[100%]"
          src={video2}
          type="video/mp4"
          onEnded={() => setIndex(2)}
        />
        </div>
        <Carousel.Caption className="!bottom-[10.25rem]">
          <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item >
         <div className="aspect-video w-full bg-gray-200">
        <video
          ref={videoRefs[2]}
          muted
          playsInline
          className="d-block  w-[100%]"
          src={video3}
          type="video/mp4"
          onEnded={() => setIndex(0)}
        />
        </div>
        <Carousel.Caption className="!bottom-[10.25rem]">
          <h3>Third slide label</h3>
          <p>Praesent commodo cursus magna, vel scelerisque nisl consectetur.</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

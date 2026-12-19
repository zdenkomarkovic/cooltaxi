"use client";

import { useEffect, useRef, useState } from "react";

export default function VideoPlayer() {
  const videoRef = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.5 }
    );
    observer.observe(video);
    return () => observer.unobserve(video);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isInView) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isInView]);

  return (
    <section className="bg-gray-50 pb-16 pt-4 lg:pb-24">
      <div className="container mx-auto px-4 text-center lg:px-10">
        <h2 className="mx-auto max-w-3xl text-2xl font-bold tracking-tight text-ink lg:text-4xl">
          Centrala <span className="text-cool-green-dark">Cool Taxi</span> radi
          24/7
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-gray-600">
          Dostupna našim mušterijama tokom celog dana i noći.
        </p>
        <div className="mx-auto mt-8 max-w-5xl overflow-hidden rounded-3xl bg-ink shadow-soft">
          <video
            ref={videoRef}
            controls
            loop
            muted
            playsInline
            preload="none"
            className="w-full"
          >
            <source src="/South6015_V1-0081.mp4" type="video/mp4" />
            Vaš pretraživač ne podržava video tag.
          </video>
        </div>
      </div>
    </section>
  );
}

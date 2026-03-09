"use client";

import { useState, useCallback, useEffect } from "react";
import SlideLayout from "@/components/presentation/SlideLayout";
import Slide00_Title from "@/components/presentation/slides/Slide00_Title";
import Slide01_Runtime from "@/components/presentation/slides/Slide01_Runtime";
import Slide01_RuntimeEnvs from "@/components/presentation/slides/Slide01_RuntimeEnvs";
import Slide02_CallStack from "@/components/presentation/slides/Slide02_CallStack";
import Slide02_RuntimeComponents from "@/components/presentation/slides/Slide02_RuntimeComponents";
import Slide03_ExecutionContext from "@/components/presentation/slides/Slide03_ExecutionContext";
import Slide04_Interactive from "@/components/presentation/slides/Slide04_Interactive";
import Slide05_Async from "@/components/presentation/slides/Slide05_Async";
import Slide06_EventLoop from "@/components/presentation/slides/Slide06_EventLoop";
import Slide07_AsyncSim from "@/components/presentation/slides/Slide07_AsyncSim";
import Slide09_EventLoop from "@/components/presentation/slides/Slide09_EventLoop";
import Slide10_Queues from "@/components/presentation/slides/Slide10_Queues";
import SlideObjectives from "@/components/presentation/slides/SlideObjectives";
import SlideQuestion_SyncAsync from "@/components/presentation/slides/SlideQuestion_SyncAsync";
import NavigationControls from "@/components/presentation/NavigationControls";
import Slideresources from "@/components/presentation/slides/Slideresources";

const slides = [
  { component: Slide00_Title, title: "Title" },
  { component: SlideObjectives, title: "Objectives" },

  { component: Slide01_Runtime, title: "Runtime" },
  { component: Slide01_RuntimeEnvs, title: "Runtime Environments" },
  { component: Slide02_RuntimeComponents, title: "Runtime Components" },

  { component: Slide02_CallStack, title: "Call Stack" },
  { component: Slide03_ExecutionContext, title: "Execution Context" },
  { component: Slide04_Interactive, title: "Interactive" },
  { component: SlideQuestion_SyncAsync, title: "Sync vs Async Question" },

  { component: Slide05_Async, title: "Async" },
  { component: Slide06_EventLoop, title: "Event Loop" },
  { component: Slide10_Queues, title: "Queues" },

  { component: Slide07_AsyncSim, title: "Async Simulation" },
  { component: Slide09_EventLoop, title: "Event Loop (continued)" },
  { component: Slideresources, title: "Resources" }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const goToNext = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const goToPrev = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(index);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goToNext();
      if (e.key === "ArrowLeft") goToPrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goToNext, goToPrev]);

  const CurrentSlideComponent = slides[currentSlide].component;

  return (
    <div className="w-full h-screen bg-background text-foreground overflow-hidden">
      <SlideLayout>
        <CurrentSlideComponent />
      </SlideLayout>

      <NavigationControls
        currentSlide={currentSlide}
        totalSlides={slides.length}
        onNext={goToNext}
        onPrev={goToPrev}
        onGoToSlide={goToSlide}
      />
    </div>
  );
}

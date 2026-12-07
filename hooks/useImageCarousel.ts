import { useEffect, useState } from "react";

interface SequenceItem {
  type: "image" | "interference";
  index?: number;
  duration: number;
}

export function useImageCarousel(images: string[] = [], isVisible: boolean = false) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isShowingInterference, setIsShowingInterference] = useState(false);

  useEffect(() => {
    if (!isVisible || !images || images.length === 0) {
      setCurrentImageIndex(0);
      setIsShowingInterference(false);
      return;
    }

    const sequence: SequenceItem[] = [];
    for (let i = 0; i < images.length; i++) {
      sequence.push({ type: "image", index: i, duration: 3000 });
      sequence.push({ type: "interference", duration: 1000 });
    }

    let currentStep = 0;
    let timeoutId: NodeJS.Timeout;

    const showNextStep = () => {
      const step = sequence[currentStep % sequence.length];

      if (step.type === "image") {
        setIsShowingInterference(false);
        setCurrentImageIndex(step.index ?? 0);
      } else {
        setIsShowingInterference(true);
      }

      currentStep++;
      timeoutId = setTimeout(showNextStep, step.duration);
    };

    timeoutId = setTimeout(showNextStep, 3000);

    return () => clearTimeout(timeoutId);
  }, [images, isVisible]);

  const displayImage = isShowingInterference ? "/interference.gif" : images[currentImageIndex];

  return { displayImage, currentImageIndex, isShowingInterference };
}

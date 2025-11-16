import React from "react";
import Lanyard from "../components/reactBits/Lanyard.jsx";
import LetterGlitch from "../components/reactBits/LetterGlitch.jsx";
import FuzzyText from "../components/reactBits/FuzzyText.jsx";
import InfiniteMenu from "../components/reactBits/InfiniteMenu.jsx";

function DeveloperPage() {
  const items = [
    {
      image: "/assets/typing.gif",
      link: "https://google.com/",
      title: "Item 1",
      description: "This is pretty cool, right?",
    },
    {
      image: "https://picsum.photos/400/400?grayscale",
      link: "https://google.com/",
      title: "Item 2",
      description: "This is pretty cool, right?",
    },
    {
      image: "https://picsum.photos/500/500?grayscale",
      link: "https://google.com/",
      title: "Item 3",
      description: "This is pretty cool, right?",
    },
    {
      image: "https://picsum.photos/600/600?grayscale",
      link: "https://google.com/",
      title: "Item 4",
      description: "This is pretty cool, right?",
    },
  ];
  return (
    <div className="min-h-screen relative">
      {/* Background glitch - fixed and full-viewport */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <LetterGlitch
          glitchSpeed={50}
          centerVignette={true}
          outerVignette={false}
          smooth={true}
        />
      </div>

      {/* Foreground content - above the glitch
      <div className="relative z-10 min-h-screen flex items-center justify-center p-6">
        <div className="bg-white/5 backdrop-blur-md ring-1 ring-white/10 rounded-lg p-8 max-w-xl w-full text-white">
          <div className="flex justify-center">
            <FuzzyText className="mx-auto" baseIntensity={0.15} hoverIntensity={0.4}>
              Developer
            </FuzzyText>
          </div>
          <p className="mt-4 text-sm">This is the developer page overlay — add cards or controls here.</p>
        </div>
      </div> */}

      <Lanyard position={[0, 0, 20]} gravity={[0, -40, 0]} />

      <div style={{ height: "100vh", position: "relative" }}>
        <InfiniteMenu items={items} />
      </div>
    </div>
  );
}

export default DeveloperPage;

import React from "react";
import CurvedLoop from "../components/reactBits/CurvedLoop.jsx";
import { useNavigate } from "react-router";
import { HomeIcon } from "lucide-react";
import FuzzyText from "../components/reactBits/FuzzyText.jsx";

function ComingSoon() {
  const navigate = useNavigate();
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      <button
        type="button"
        onClick={() => navigate("/")}
        aria-label="Back to Home"
        title="Back to Home"
        className="absolute top-4 left-4 z-20 inline-flex items-center justify-center size-10 rounded-full 
                   bg-white/10 hover:bg-white/20 text-white ring-1 ring-white/20 backdrop-blur transition"
      >
        <HomeIcon className="size-5" />
      </button>
      <CurvedLoop marqueeText="Coming Soon ✦" />

      <FuzzyText
  className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-9999 pointer-events-auto"
        baseIntensity={0.2}
        hoverIntensity={0.5}
        enableHover={true}
      >
        404
      </FuzzyText>
    </div>
  );
}

export default ComingSoon;

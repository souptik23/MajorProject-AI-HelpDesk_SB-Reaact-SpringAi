import React from "react";
// eslint-disable-next-line no-unused-vars -- motion is used in JSX (<motion.div>)
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button.jsx";
import { BotIcon, HomeIcon } from "lucide-react";
import { useNavigate } from "react-router";
import Balatro from "../components/reactBits/Balatro.jsx";
import LiquidChrome from "../components/reactBits/LiquidChrome.jsx";
import CurvedLoop from "../components/reactBits/CurvedLoop.jsx";

function ChatHome() {
  const navigate = useNavigate();

  const handleChatStartClick = () => {
    navigate("/chat");
  };

  return (
    <div
      className="min-h-dvh w-full flex items-center justify-center px-4 
      relative overflow-hidden"
    >
      {/* Liquid chrome background layer */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <LiquidChrome
          baseColor={[0.1, 0.1, 0.1]}
          speed={0.65}
          amplitude={0.24}
          interactive={false}
        />

        {/* <Balatro isRotate={true} mouseInteraction={false} pixelFilter={71970} /> */}
      </div>

      {/* Main card */}
      <div className="w-full max-w-xl text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto rounded-3xl ring-1 ring-white/20 
  bg-white/0 supports-backdrop-filter:backdrop-blur-3xl backdrop-saturate-150 
  shadow-lg shadow-black/10 
      p-8 sm:p-10 space-y-8 
      hover:shadow-gray-400/40 
      transition-all duration-300"
        >
          <motion.div
            className="flex items-center justify-center"
            animate={{ scale: [1, 1.05, 1], rotate: [0, 3, -3, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <div
              className="size-20 rounded-2xl 
          bg-linear-to-br from-neutral-900 via-gray-800 to-black 
          flex items-center justify-center 
          shadow-lg shadow-gray-800/30 
          border border-gray-700/40"
            >
              <BotIcon className="size-10 text-white" />
            </div>
          </motion.div>

          <div className="space-y-3">
            <h1
              className="text-3xl sm:text-4xl font-bold tracking-tight 
  bg-linear-to-br from-white via-gray-400 to-gray-800 
        bg-clip-text text-transparent"
            >
              Welcome to Help Desk
            </h1>
            <p className="text-base sm:text-lg text-white leading-relaxed">
              Chat with support, submit tickets, and browse FAQs. Experience
              next-gen, AI-powered help — available 24/7.
            </p>
          </div>

          <div className="flex items-center justify-center">
            <Button
              size="lg"
              onClick={handleChatStartClick}
              className="px-8 py-6 rounded-2xl text-base font-semibold 
          transition-all duration-300 hover:scale-105 active:scale-95 
          bg-linear-to-br from-neutral-900 via-gray-900 to-black 
          text-white border-0 
          hover:shadow-xl hover:shadow-gray-800/40 
          focus:ring-2 focus:ring-gray-700/40"
            >
              Get Started →
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default ChatHome;

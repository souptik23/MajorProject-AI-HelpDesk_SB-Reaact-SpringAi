import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

function MessageBubble({ author, at, children }) {
    const isMe = author === "user";

    return (
        <div className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
            <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                whileHover={{ scale: 1.01 }}
                className={`relative max-w-[85%] sm:max-w-[75%] md:max-w-[65%] rounded-2xl px-4 pr-12 py-3 shadow-sm transition-all duration-200 ${
                    isMe
                        ? "bg-linear-to-br from-gray-900 via-gray-800 to-black text-gray-100 hover:shadow-lg hover:shadow-gray-700/30"
                        : "bg-white/90 text-foreground border border-border/50 hover:shadow-lg hover:border-border backdrop-blur-sm"
                }`}
            >
                <p className="whitespace-pre-wrap wrap-break-word leading-relaxed text-sm sm:text-base">
                    {children}
                </p>
                <div
                    className={`pointer-events-none absolute bottom-1.5 right-2 text-[10px] leading-none ${
                        isMe ? "text-white/60" : "text-muted-foreground/70"
                    }`}
                >
                    {at}
                </div>
            </motion.div>
        </div>
    );
}

export default MessageBubble;
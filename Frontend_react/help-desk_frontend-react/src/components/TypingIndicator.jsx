import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

function TypingIndicator() {
    return (
        <div className="flex justify-start">
            <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.25 }}
                className="max-w-[85%] sm:max-w-[75%] md:max-w-[65%] rounded-2xl px-4 py-3 shadow-sm bg-muted text-foreground border border-border/60"
            >
                <div className="flex items-center gap-1.5">
                    <motion.div
                        className="w-2 h-2 bg-muted-foreground/60 rounded-full"
                        animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
                        transition={{ duration: 1, repeat: Infinity, delay: 0 }}
                    />
                    <motion.div
                        className="w-2 h-2 bg-muted-foreground/60 rounded-full"
                        animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
                        transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                    />
                    <motion.div
                        className="w-2 h-2 bg-muted-foreground/60 rounded-full"
                        animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
                        transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                    />
                </div>
            </motion.div>
        </div>
    );
}

export default TypingIndicator;

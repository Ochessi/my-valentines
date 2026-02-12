"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const INITIAL_GIF =
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbmM2Z3BrNnI2bTJtZ21uYm55bThsbjV4c2ZtbnB6em16ZnI3eXZuMiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/cLS1cfxvGOPVpf9g3y/giphy.gif";

const SUCCESS_GIF =
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZ2VrbW55cnU0eGdhb3k2aDFzaXk1aDJobTNwanh4OG13Z3hiZ3Z2YiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/T86i6yDyOYz7J6dPhf/giphy.gif";

function fireConfetti() {
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
        confetti({
            particleCount: 3,
            angle: 60,
            spread: 55,
            origin: { x: 0, y: 0.7 },
            colors: ["#ff69b4", "#ff1493", "#ff6b81", "#e84393", "#fd79a8"],
        });
        confetti({
            particleCount: 3,
            angle: 120,
            spread: 55,
            origin: { x: 1, y: 0.7 },
            colors: ["#ff69b4", "#ff1493", "#ff6b81", "#e84393", "#fd79a8"],
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    };

    // Initial burst
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#ff69b4", "#ff1493", "#ff6b81", "#e84393", "#fd79a8", "#ffffff"],
    });

    frame();
}

function getRandomPosition() {
    const padding = 80;
    const x = Math.random() * (window.innerWidth - padding * 2) + padding;
    const y = Math.random() * (window.innerHeight - padding * 2) + padding;
    return { x, y };
}

export default function ValentineCard() {
    const [accepted, setAccepted] = useState(false);
    const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
    const [noEscaped, setNoEscaped] = useState(false);
    const [noAttempts, setNoAttempts] = useState(0);

    const noMessages = [
        "No",
        "Are you sure?",
        "Really sure?",
        "Think again!",
        "Last chance!",
        "Surely not?",
        "You might regret this!",
        "Give it another thought!",
        "Are you crazy?!",
        "I'm gonna cry...",
        "Pweaseee 🥺",
        "Don't do this to me 😭",
        "You're breaking my heart 💔",
        "I'll be sad forever 😢",
        "NOOO 😭😭😭",
    ];

    const moveNoButton = useCallback(() => {
        const pos = getRandomPosition();
        setNoPosition(pos);
        setNoEscaped(true);
        setNoAttempts((prev) => Math.min(prev + 1, noMessages.length - 1));
    }, [noMessages.length]);

    const handleYes = useCallback(() => {
        setAccepted(true);
        fireConfetti();
    }, []);

    const handleReset = useCallback(() => {
        setAccepted(false);
        setNoEscaped(false);
        setNoAttempts(0);
        setNoPosition({ x: 0, y: 0 });
    }, []);

    // Grow the Yes button as user tries to click No
    const yesScale = 1 + noAttempts * 0.15;

    return (
        <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden p-4">
            {/* Floating hearts background */}
            <FloatingHearts />

            <AnimatePresence mode="wait">
                {!accepted ? (
                    <motion.div
                        key="question"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8, y: -50 }}
                        transition={{ duration: 0.5, type: "spring", bounce: 0.3 }}
                        className="z-10"
                    >
                        <Card className="border-pink-200/50 bg-white/80 backdrop-blur-md shadow-2xl shadow-pink-200/30 max-w-md w-full mx-auto">
                            <CardContent className="flex flex-col items-center gap-6 pt-8 pb-8 px-6 sm:px-10">
                                {/* GIF */}
                                <motion.div
                                    className="rounded-2xl overflow-hidden shadow-lg"
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <img
                                        src={INITIAL_GIF}
                                        alt="Cute bear asking to be your Valentine"
                                        className="w-48 h-48 sm:w-56 sm:h-56 object-cover"
                                    />
                                </motion.div>

                                {/* Question */}
                                <motion.h1
                                    className="text-2xl sm:text-3xl font-bold text-center bg-gradient-to-r from-pink-500 via-rose-500 to-red-500 bg-clip-text text-transparent"
                                    animate={{ scale: [1, 1.02, 1] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                >
                                    Will you be my Valentine?
                                </motion.h1>

                                {/* Hearts decoration */}
                                <div className="flex gap-1 text-pink-400">
                                    {[...Array(5)].map((_, i) => (
                                        <motion.span
                                            key={i}
                                            animate={{ y: [0, -5, 0] }}
                                            transition={{
                                                duration: 1.5,
                                                repeat: Infinity,
                                                delay: i * 0.2,
                                            }}
                                        >
                                            💕
                                        </motion.span>
                                    ))}
                                </div>

                                {/* Buttons */}
                                <div className="flex gap-4 items-center justify-center w-full">
                                    <motion.div
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        animate={{ scale: yesScale }}
                                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                    >
                                        <Button
                                            onClick={handleYes}
                                            className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-bold text-lg px-8 py-6 rounded-full shadow-lg shadow-pink-300/50 hover:shadow-pink-400/50 transition-shadow"
                                        >
                                            <Heart className="w-5 h-5 mr-1 fill-current" />
                                            Yes!
                                        </Button>
                                    </motion.div>

                                    {!noEscaped && (
                                        <motion.div
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                        >
                                            <Button
                                                variant="outline"
                                                onMouseEnter={moveNoButton}
                                                onTouchStart={(e) => {
                                                    e.preventDefault();
                                                    moveNoButton();
                                                }}
                                                onClick={moveNoButton}
                                                className="border-pink-300 text-pink-500 hover:bg-pink-50 hover:text-pink-600 font-bold text-lg px-8 py-6 rounded-full"
                                            >
                                                {noMessages[noAttempts]}
                                            </Button>
                                        </motion.div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ) : (
                    <motion.div
                        key="celebration"
                        initial={{ opacity: 0, scale: 0.5, y: 50 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
                        className="z-10"
                    >
                        <Card className="border-pink-200/50 bg-white/80 backdrop-blur-md shadow-2xl shadow-pink-200/30 max-w-md w-full mx-auto">
                            <CardContent className="flex flex-col items-center gap-6 pt-8 pb-8 px-6 sm:px-10">
                                {/* Success GIF */}
                                <motion.div
                                    className="rounded-2xl overflow-hidden shadow-lg"
                                    initial={{ rotate: -10 }}
                                    animate={{ rotate: [0, 5, -5, 0] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                >
                                    <img
                                        src={SUCCESS_GIF}
                                        alt="Happy bears celebrating Valentine's Day"
                                        className="w-56 h-56 sm:w-64 sm:h-64 object-cover"
                                    />
                                </motion.div>

                                {/* Celebration text */}
                                <motion.div
                                    className="text-center space-y-3"
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.3 }}
                                >
                                    <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-pink-500 via-rose-500 to-red-500 bg-clip-text text-transparent">
                                        Yay! 🎉
                                    </h1>
                                    <p className="text-xl sm:text-2xl font-semibold text-pink-600">
                                        See you on the 14th! 💖
                                    </p>
                                </motion.div>

                                {/* Animated hearts */}
                                <motion.div
                                    className="flex gap-2 text-3xl"
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: 0.5, type: "spring" }}
                                >
                                    {["❤️", "💕", "💖", "💝", "💗"].map((heart, i) => (
                                        <motion.span
                                            key={i}
                                            animate={{
                                                y: [0, -10, 0],
                                                rotate: [0, 10, -10, 0],
                                            }}
                                            transition={{
                                                duration: 2,
                                                repeat: Infinity,
                                                delay: i * 0.15,
                                            }}
                                        >
                                            {heart}
                                        </motion.span>
                                    ))}
                                </motion.div>

                                {/* Reset button */}
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 1 }}
                                >
                                    <Button
                                        onClick={handleReset}
                                        variant="outline"
                                        className="border-pink-300 text-pink-500 hover:bg-pink-50 hover:text-pink-600 font-semibold rounded-full px-6 py-5 gap-2"
                                    >
                                        <RotateCcw className="w-4 h-4" />
                                        Play Again
                                    </Button>
                                </motion.div>
                            </CardContent>
                        </Card>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Escaped "No" button that follows you around */}
            <AnimatePresence>
                {noEscaped && !accepted && (
                    <motion.div
                        className="fixed z-50"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            x: noPosition.x - 60,
                            y: noPosition.y - 20,
                        }}
                        exit={{ opacity: 0, scale: 0 }}
                        transition={{ type: "spring", stiffness: 500, damping: 25 }}
                        style={{ top: 0, left: 0 }}
                    >
                        <Button
                            variant="outline"
                            onMouseEnter={moveNoButton}
                            onTouchStart={(e) => {
                                e.preventDefault();
                                moveNoButton();
                            }}
                            onClick={moveNoButton}
                            className="border-pink-300 text-pink-500 hover:bg-pink-50 hover:text-pink-600 font-bold rounded-full px-6 py-5 shadow-lg bg-white/90 backdrop-blur-sm whitespace-nowrap"
                        >
                            {noMessages[noAttempts]}
                        </Button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

/* Floating hearts background animation */
function FloatingHearts() {
    const [hearts, setHearts] = useState<
        Array<{ id: number; x: number; size: number; delay: number; duration: number }>
    >([]);

    useEffect(() => {
        const generated = Array.from({ length: 15 }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            size: Math.random() * 20 + 10,
            delay: Math.random() * 5,
            duration: Math.random() * 10 + 10,
        }));
        setHearts(generated);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {hearts.map((heart) => (
                <motion.div
                    key={heart.id}
                    className="absolute text-pink-300/30"
                    style={{
                        left: `${heart.x}%`,
                        fontSize: heart.size,
                        bottom: "-10%",
                    }}
                    animate={{
                        y: [0, -(typeof window !== "undefined" ? window.innerHeight + 200 : 1200)],
                        x: [0, Math.sin(heart.id) * 50],
                        rotate: [0, 360],
                    }}
                    transition={{
                        duration: heart.duration,
                        repeat: Infinity,
                        delay: heart.delay,
                        ease: "linear",
                    }}
                >
                    ♥
                </motion.div>
            ))}
        </div>
    );
}

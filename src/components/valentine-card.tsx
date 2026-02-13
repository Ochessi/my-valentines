"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import emailjs from "@emailjs/browser";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const EMAILJS_SERVICE_ID = "service_raew19a";
const EMAILJS_TEMPLATE_ID = "template_3fw4iej";
const EMAILJS_PUBLIC_KEY = "cRynTPYptaxPwTNIQ";

const INITIAL_GIF =
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbmM2Z3BrNnI2bTJtZ21uYm55bThsbjV4c2ZtbnB6em16ZnI3eXZuMiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/cLS1cfxvGOPVpf9g3y/giphy.gif";

const FOOD_OPTIONS = [
    { id: "burgers", label: "burgers and fried chicken", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=300&fit=crop" },
    { id: "hotdog", label: "hotdog", image: "/hotdog.jpg" },
    { id: "korean", label: "korean food", image: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=300&h=300&fit=crop" },
    { id: "pasta", label: "pasta", image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=300&h=300&fit=crop" },
    { id: "pizza", label: "pizza", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&h=300&fit=crop" },
    { id: "salad", label: "salad", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&h=300&fit=crop" },
    { id: "steak", label: "steak", image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=300&h=300&fit=crop" },
    { id: "sushi", label: "sushi", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=300&h=300&fit=crop" },
];

const ACTIVITY_OPTIONS = [
    { id: "hiking", label: "hiking", image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=300&h=300&fit=crop" },
    { id: "arcade", label: "arcade", image: "https://images.unsplash.com/photo-1511882150382-421056c89033?w=300&h=300&fit=crop" },
    { id: "cinema", label: "cinema", image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=300&h=300&fit=crop" },
    { id: "ceramics", label: "ceramics", image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=300&h=300&fit=crop" },
    { id: "exhibition", label: "exhibition", image: "https://images.unsplash.com/photo-1531243269054-5ebf6f34081e?w=300&h=300&fit=crop" },
    { id: "picnic", label: "picnic date", image: "/picnic.png" },
];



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
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [selectedDate, setSelectedDate] = useState("");
    const [dateSubmitted, setDateSubmitted] = useState(false);
    const [showFoodPicker, setShowFoodPicker] = useState(false);
    const [selectedFoods, setSelectedFoods] = useState<string[]>([]);
    const [foodSubmitted, setFoodSubmitted] = useState(false);
    const [selectedActivities, setSelectedActivities] = useState<string[]>([]);
    const [activitySubmitted, setActivitySubmitted] = useState(false);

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
        setShowDatePicker(false);
        setSelectedDate("");
        setDateSubmitted(false);
        setShowFoodPicker(false);
        setSelectedFoods([]);
        setFoodSubmitted(false);
        setSelectedActivities([]);
        setActivitySubmitted(false);
    }, []);

    const handleDateSubmit = useCallback(() => {
        if (selectedDate) {
            setDateSubmitted(true);
        }
    }, [selectedDate]);

    const toggleFood = useCallback((foodId: string) => {
        setSelectedFoods((prev) =>
            prev.includes(foodId)
                ? prev.filter((f) => f !== foodId)
                : [...prev, foodId]
        );
    }, []);

    const handleFoodSubmit = useCallback(() => {
        if (selectedFoods.length > 0) {
            setFoodSubmitted(true);
        }
    }, [selectedFoods]);

    const toggleActivity = useCallback((activityId: string) => {
        setSelectedActivities((prev) =>
            prev.includes(activityId)
                ? prev.filter((a) => a !== activityId)
                : [...prev, activityId]
        );
    }, []);

    const handleActivitySubmit = useCallback(() => {
        if (selectedActivities.length > 0) {
            setActivitySubmitted(true);
            fireConfetti();

            // Send email with all responses
            const foodLabels = selectedFoods
                .map((id) => FOOD_OPTIONS.find((f) => f.id === id)?.label)
                .filter(Boolean)
                .join(", ");
            const activityLabels = selectedActivities
                .map((id) => ACTIVITY_OPTIONS.find((a) => a.id === id)?.label)
                .filter(Boolean)
                .join(", ");

            const templateParams = {
                to_email: "ochessibrian@gmail.com",
                selected_date: selectedDate || "No date selected",
                selected_foods: foodLabels || "None",
                selected_activities: activityLabels || "None",
            };

            emailjs
                .send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams, EMAILJS_PUBLIC_KEY)
                .then(() => {
                    console.log("Valentine responses sent successfully!");
                })
                .catch((error) => {
                    console.error("Failed to send email:", error);
                });
        }
    }, [selectedActivities, selectedFoods, selectedDate]);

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
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="fixed inset-0 z-50 flex flex-col items-center justify-center"
                        style={{ backgroundColor: "#FFF5E6" }}
                    >
                        {/* Title */}
                        <motion.h1
                            className="text-4xl sm:text-5xl font-bold mb-6"
                            style={{ color: "#F2A7A0", fontFamily: "'Courier New', Courier, monospace" }}
                            initial={{ y: -30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            Yessss!!!
                        </motion.h1>

                        {/* Dog with speech bubble */}
                        <motion.div
                            className="relative mb-8"
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.3, type: "spring", bounce: 0.4 }}
                        >
                            <img
                                src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZ2VrbW55cnU0eGdhb3k2aDFzaXk1aDJobTNwanh4OG13Z3hiZ3Z2YiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/T86i6yDyOYz7J6dPhf/giphy.gif"
                                alt="Happy dog saying thanks"
                                className="w-48 h-48 sm:w-56 sm:h-56 object-contain"
                            />
                        </motion.div>

                        {/* Subtitle text */}
                        <motion.p
                            className="text-xl sm:text-2xl font-semibold mb-6"
                            style={{ color: "#F2A7A0", fontFamily: "'Courier New', Courier, monospace" }}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.5 }}
                        >
                            Don&apos;t go yet!
                        </motion.p>

                        {/* Click me button */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.7 }}
                        >
                            <Button
                                onClick={() => {
                                    setShowDatePicker(true);
                                }}
                                variant="outline"
                                className="rounded-md px-8 py-5 text-base font-medium"
                                style={{
                                    color: "#F2A7A0",
                                    borderColor: "#F2A7A0",
                                    backgroundColor: "transparent",
                                }}
                            >
                                Click me heheehe...
                            </Button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Date Picker Overlay */}
            <AnimatePresence>
                {showDatePicker && !dateSubmitted && (
                    <motion.div
                        key="datepicker"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="fixed inset-0 z-[60] flex flex-col items-center justify-start pt-16 sm:pt-24 px-4"
                        style={{ backgroundColor: "#FFF5E6" }}
                    >
                        {/* Title */}
                        <motion.h1
                            className="text-3xl sm:text-4xl font-bold mb-4 text-center"
                            style={{ color: "#F2A7A0", fontFamily: "'Courier New', Courier, monospace" }}
                            initial={{ y: -30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            Ow Pookie, we might not be
                            <br />
                            able to do much tomorrow,
                            <br />
                            but we have to celebrate.
                        </motion.h1>

                        {/* Subtitle */}
                        <motion.p
                            className="text-lg sm:text-xl font-semibold mb-2 text-center"
                            style={{ color: "#F2A7A0", fontFamily: "'Courier New', Courier, monospace" }}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.4 }}
                        >
                            When are you free?
                        </motion.p>

                        {/* Instruction */}
                        <motion.p
                            className="text-base sm:text-lg mb-6 text-center"
                            style={{ color: "#F2A7A0", fontFamily: "'Courier New', Courier, monospace" }}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.5 }}
                        >
                            (Select a date baby)
                        </motion.p>

                        {/* Date picker + Submit */}
                        <motion.div
                            className="flex items-center gap-3"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                        >
                            <input
                                type="date"
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                                className="px-4 py-2 rounded-md border text-sm"
                                style={{
                                    borderColor: "#F2A7A0",
                                    color: "#F2A7A0",
                                    backgroundColor: "rgba(255,255,255,0.5)",
                                    fontFamily: "'Courier New', Courier, monospace",
                                }}
                            />
                            <Button
                                onClick={handleDateSubmit}
                                disabled={!selectedDate}
                                className="rounded-md px-6 py-2 text-sm font-medium transition-opacity"
                                style={{
                                    backgroundColor: selectedDate ? "#FFD6D6" : "#FFE8E8",
                                    color: selectedDate ? "#E07A7A" : "#F2C0C0",
                                    border: "1px solid #F2A7A0",
                                    cursor: selectedDate ? "pointer" : "not-allowed",
                                    opacity: selectedDate ? 1 : 0.6,
                                }}
                            >
                                Submit
                            </Button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Food Picker Page */}
            <AnimatePresence>
                {dateSubmitted && !foodSubmitted && (
                    <motion.div
                        key="foodpicker"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="fixed inset-0 z-[70] flex flex-col items-center overflow-y-auto py-8 px-4"
                        style={{ backgroundColor: "#FFF5E6" }}
                    >
                        {/* Title */}
                        <motion.h1
                            className="text-3xl sm:text-4xl font-bold mb-8 text-center"
                            style={{ color: "#F2A7A0", fontFamily: "'Courier New', Courier, monospace" }}
                            initial={{ y: -30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            What food would you like to eat?
                        </motion.h1>

                        {/* Food Grid */}
                        <motion.div
                            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 sm:gap-8 max-w-5xl w-full mb-8"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                        >
                            {FOOD_OPTIONS.map((food, index) => (
                                <motion.div
                                    key={food.id}
                                    className="flex flex-col items-center gap-2 cursor-pointer"
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.3 + index * 0.08 }}
                                    onClick={() => toggleFood(food.id)}
                                >
                                    {/* Circular image */}
                                    <div
                                        className="w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden p-1 transition-all duration-200"
                                        style={{
                                            border: `3px solid ${selectedFoods.includes(food.id) ? '#E84393' : '#F8C8C8'}`,
                                            boxShadow: selectedFoods.includes(food.id) ? '0 0 15px rgba(232, 67, 147, 0.3)' : 'none',
                                        }}
                                    >
                                        <img
                                            src={food.image}
                                            alt={food.label}
                                            className="w-full h-full rounded-full object-cover"
                                        />
                                    </div>

                                    {/* Checkbox + Label */}
                                    <label className="flex items-center gap-1 cursor-pointer" style={{ color: "#F2A7A0", fontFamily: "'Courier New', Courier, monospace" }}>
                                        <input
                                            type="checkbox"
                                            checked={selectedFoods.includes(food.id)}
                                            onChange={() => toggleFood(food.id)}
                                            className="w-3.5 h-3.5 accent-pink-400"
                                        />
                                        <span className="text-xs sm:text-sm">{food.label}</span>
                                    </label>
                                </motion.div>
                            ))}
                        </motion.div>

                        {/* Continue button */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 }}
                            className="mb-16"
                        >
                            <Button
                                onClick={handleFoodSubmit}
                                disabled={selectedFoods.length === 0}
                                variant="outline"
                                className="rounded-md px-8 py-5 text-base font-medium transition-opacity"
                                style={{
                                    color: selectedFoods.length > 0 ? "#F2A7A0" : "#F2C0C0",
                                    borderColor: "#F2A7A0",
                                    backgroundColor: "transparent",
                                    cursor: selectedFoods.length > 0 ? "pointer" : "not-allowed",
                                    opacity: selectedFoods.length > 0 ? 1 : 0.5,
                                    fontFamily: "'Courier New', Courier, monospace",
                                }}
                            >
                                Continue Hihihhh...
                            </Button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Activity Picker Page */}
            <AnimatePresence>
                {foodSubmitted && !activitySubmitted && (
                    <motion.div
                        key="activitypicker"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="fixed inset-0 z-[80] flex flex-col items-center overflow-y-auto py-8 px-4"
                        style={{ backgroundColor: "#FFF5E6" }}
                    >
                        {/* Title */}
                        <motion.h1
                            className="text-3xl sm:text-4xl font-bold mb-8 text-center"
                            style={{ color: "#F2A7A0", fontFamily: "'Courier New', Courier, monospace" }}
                            initial={{ y: -30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            What are we doing after?
                        </motion.h1>

                        {/* Activity Grid */}
                        <motion.div
                            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 sm:gap-8 max-w-5xl w-full mb-8"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                        >
                            {ACTIVITY_OPTIONS.map((activity, index) => (
                                <motion.div
                                    key={activity.id}
                                    className="flex flex-col items-center gap-2 cursor-pointer"
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.3 + index * 0.08 }}
                                    onClick={() => toggleActivity(activity.id)}
                                >
                                    {/* Circular image */}
                                    <div
                                        className="w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden p-1 transition-all duration-200"
                                        style={{
                                            border: `3px solid ${selectedActivities.includes(activity.id) ? '#E84393' : '#F8C8C8'}`,
                                            boxShadow: selectedActivities.includes(activity.id) ? '0 0 15px rgba(232, 67, 147, 0.3)' : 'none',
                                        }}
                                    >
                                        <img
                                            src={activity.image}
                                            alt={activity.label}
                                            className="w-full h-full rounded-full object-cover"
                                        />
                                    </div>

                                    {/* Checkbox + Label */}
                                    <label className="flex items-center gap-1 cursor-pointer" style={{ color: "#F2A7A0", fontFamily: "'Courier New', Courier, monospace" }}>
                                        <input
                                            type="checkbox"
                                            checked={selectedActivities.includes(activity.id)}
                                            onChange={() => toggleActivity(activity.id)}
                                            className="w-3.5 h-3.5 accent-pink-400"
                                        />
                                        <span className="text-xs sm:text-sm">{activity.label}</span>
                                    </label>
                                </motion.div>
                            ))}
                        </motion.div>

                        {/* Last page button */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 }}
                            className="mb-16"
                        >
                            <Button
                                onClick={handleActivitySubmit}
                                disabled={selectedActivities.length === 0}
                                variant="outline"
                                className="rounded-md px-8 py-5 text-base font-medium transition-opacity"
                                style={{
                                    color: selectedActivities.length > 0 ? "#F2A7A0" : "#F2C0C0",
                                    borderColor: "#F2A7A0",
                                    backgroundColor: "transparent",
                                    cursor: selectedActivities.length > 0 ? "pointer" : "not-allowed",
                                    opacity: selectedActivities.length > 0 ? 1 : 0.5,
                                    fontFamily: "'Courier New', Courier, monospace",
                                }}
                            >
                                Last page ...
                            </Button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Final Page - Flower Vase Animation */}
            <AnimatePresence>
                {activitySubmitted && (
                    <motion.div
                        key="flowerpage"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8 }}
                        className="fixed inset-0 z-[90] flex flex-col items-center justify-center px-4 overflow-hidden"
                        style={{ backgroundColor: "#FFF5E6" }}
                    >
                        {/* Title */}
                        <motion.h1
                            className="text-3xl sm:text-4xl font-bold mb-8 text-center z-10"
                            style={{ color: "#F2A7A0", fontFamily: "'Courier New', Courier, monospace" }}
                            initial={{ y: -40, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.3, duration: 0.8 }}
                        >
                            I&apos;m happy to have you my love
                        </motion.h1>

                        {/* Flower Vase SVG */}
                        <motion.div
                            className="relative"
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.5, duration: 1, type: "spring" }}
                        >
                            <svg width="280" height="350" viewBox="0 0 280 350">
                                {/* Vase */}
                                <motion.path
                                    d="M100 230 L90 320 Q90 340 110 340 L170 340 Q190 340 190 320 L180 230 Z"
                                    fill="rgba(100, 180, 190, 0.6)"
                                    stroke="rgba(80, 160, 170, 0.8)"
                                    strokeWidth="2"
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.6, duration: 0.8 }}
                                />
                                {/* Vase water line */}
                                <motion.ellipse
                                    cx="140" cy="235" rx="42" ry="6"
                                    fill="rgba(80, 160, 170, 0.4)"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.8 }}
                                />

                                {/* Stem 1 (center, tall) */}
                                <motion.path
                                    d="M140 230 Q138 180 140 100"
                                    stroke="#1a7a6d"
                                    strokeWidth="4"
                                    fill="none"
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ delay: 0.8, duration: 1.2 }}
                                />
                                {/* Stem 2 (left, curved) */}
                                <motion.path
                                    d="M130 232 Q110 190 105 160"
                                    stroke="#1a7a6d"
                                    strokeWidth="3.5"
                                    fill="none"
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ delay: 1.0, duration: 1 }}
                                />
                                {/* Stem 3 (right, curved) */}
                                <motion.path
                                    d="M150 232 Q170 185 175 150"
                                    stroke="#1a7a6d"
                                    strokeWidth="3.5"
                                    fill="none"
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ delay: 1.0, duration: 1 }}
                                />

                                {/* Flower 1 - Center (large pink/coral) */}
                                <motion.g
                                    initial={{ scale: 0, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ delay: 1.8, duration: 0.8, type: "spring" }}
                                    style={{ transformOrigin: "140px 85px" }}
                                >
                                    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
                                        <motion.ellipse
                                            key={`f1-${i}`}
                                            cx="140"
                                            cy="65"
                                            rx="12"
                                            ry="22"
                                            fill={i % 2 === 0 ? "#F2A7A0" : "#E88B7A"}
                                            opacity={0.85}
                                            transform={`rotate(${angle} 140 85)`}
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ delay: 1.8 + i * 0.06, type: "spring" }}
                                        />
                                    ))}
                                    <circle cx="140" cy="85" r="10" fill="#c0392b" opacity={0.7} />
                                </motion.g>

                                {/* Flower 2 - Left (purple/violet) */}
                                <motion.g
                                    initial={{ scale: 0, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ delay: 2.2, duration: 0.8, type: "spring" }}
                                    style={{ transformOrigin: "105px 155px" }}
                                >
                                    {[0, 60, 120, 180, 240, 300].map((angle, i) => (
                                        <motion.ellipse
                                            key={`f2-${i}`}
                                            cx="105"
                                            cy="140"
                                            rx="9"
                                            ry="17"
                                            fill={i % 2 === 0 ? "#9B59B6" : "#8E44AD"}
                                            opacity={0.8}
                                            transform={`rotate(${angle} 105 155)`}
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ delay: 2.2 + i * 0.06, type: "spring" }}
                                        />
                                    ))}
                                    <circle cx="105" cy="155" r="7" fill="#6C3483" opacity={0.7} />
                                </motion.g>

                                {/* Flower 3 - Right (hot pink/magenta) */}
                                <motion.g
                                    initial={{ scale: 0, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ delay: 2.4, duration: 0.8, type: "spring" }}
                                    style={{ transformOrigin: "175px 145px" }}
                                >
                                    {[0, 51, 103, 154, 206, 257, 309].map((angle, i) => (
                                        <motion.ellipse
                                            key={`f3-${i}`}
                                            cx="175"
                                            cy="128"
                                            rx="10"
                                            ry="19"
                                            fill={i % 2 === 0 ? "#E84393" : "#D63384"}
                                            opacity={0.85}
                                            transform={`rotate(${angle} 175 145)`}
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ delay: 2.4 + i * 0.06, type: "spring" }}
                                        />
                                    ))}
                                    <circle cx="175" cy="145" r="8" fill="#A93670" opacity={0.7} />
                                </motion.g>
                            </svg>
                        </motion.div>

                        {/* Try Again button */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 3, duration: 0.6 }}
                            className="mt-6 z-10"
                        >
                            <Button
                                onClick={handleReset}
                                variant="outline"
                                className="rounded-md px-8 py-5 text-base font-medium"
                                style={{
                                    color: "#F2A7A0",
                                    borderColor: "#F2A7A0",
                                    backgroundColor: "transparent",
                                    fontFamily: "'Courier New', Courier, monospace",
                                }}
                            >
                                Try Again
                            </Button>
                        </motion.div>

                        {/* Falling petals animation */}
                        <FallingPetals />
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

/* Falling petals animation for the final flower page */
function FallingPetals() {
    const [petals, setPetals] = useState<
        Array<{
            id: number;
            x: number;
            size: number;
            delay: number;
            duration: number;
            color: string;
            rotation: number;
        }>
    >([]);

    useEffect(() => {
        const colors = ["#F2A7A0", "#E84393", "#9B59B6", "#E88B7A", "#D63384", "#fd79a8", "#fab1a0"];
        const generated = Array.from({ length: 20 }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            size: Math.random() * 14 + 8,
            delay: 2.5 + Math.random() * 4,
            duration: Math.random() * 6 + 5,
            color: colors[Math.floor(Math.random() * colors.length)],
            rotation: Math.random() * 360,
        }));
        setPetals(generated);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-[91]">
            {petals.map((petal) => (
                <motion.div
                    key={petal.id}
                    className="absolute"
                    style={{
                        left: `${petal.x}%`,
                        top: "-5%",
                    }}
                    animate={{
                        y: [0, typeof window !== "undefined" ? window.innerHeight + 100 : 1000],
                        x: [0, Math.sin(petal.id * 0.7) * 80, Math.cos(petal.id * 0.5) * 60],
                        rotate: [petal.rotation, petal.rotation + 360],
                    }}
                    transition={{
                        duration: petal.duration,
                        repeat: Infinity,
                        delay: petal.delay,
                        ease: "easeIn",
                    }}
                >
                    <svg width={petal.size} height={petal.size * 1.3} viewBox="0 0 20 26">
                        <ellipse
                            cx="10"
                            cy="13"
                            rx="8"
                            ry="12"
                            fill={petal.color}
                            opacity={0.7}
                        />
                    </svg>
                </motion.div>
            ))}
        </div>
    );
}

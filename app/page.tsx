"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

async function sha256(message: string) {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest("SHA-256", msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

export default function Home() {
  // SHA-256 hash for "sundari"
  const SECRET_HASH =
    "62a5a268b917e0a646ef057514eebbe80eb3b401f613fc98cc1c33e747a3b9f1";

  const [input, setInput] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [revealing, setRevealing] = useState(false);
  const [error, setError] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const handleUnlock = async () => {
    const hash = await sha256(input.trim().toLowerCase());

    if (hash === SECRET_HASH) {
      setError(false);
      setRevealing(true);

      setTimeout(() => {
        setUnlocked(true);
        setRevealing(false);
      }, 1400);
    } else {
      setAttempts((prev) => prev + 1);
      setError(true);
    }
  };

  const timeline = [
    {
      title: "✨ 24th November 2025",
      desc: "The first time we truly vibed. A train ride. Random chats. And something just clicked.",
    },
    {
      title: "❤️ 2nd December 2025",
      desc: "The day we stopped pretending this was casual and started calling it what it was.",
    },
    {
      title: "💻 13th December 2025",
      desc: "Our first virtual date. Screens apart. Hearts closer.",
    },
    {
      title: "🌹 20th December 2025",
      desc: "Our first real date. Flowers. Nervous smiles. And our first kiss.",
    },
    {
      title: "💫 22nd December 2025",
      desc: "The night we crossed from butterflies into something deeper.",
    },
  ];

  const daysSinceDating = Math.floor(
    (new Date().getTime() - new Date("2025-12-02").getTime()) /
      (1000 * 60 * 60 * 24),
  );

  // 🔒 LOCK SCREEN
  if (!unlocked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-rose-50 to-rose-100 px-6 text-black">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-md text-center"
        >
          <AnimatePresence mode="wait">
            {!revealing ? (
              <motion.div
                key="locked"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <motion.div
                  animate={{ rotate: error ? -10 : 0 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="text-5xl mb-4"
                >
                  🔒
                </motion.div>

                <h1 className="text-3xl font-bold mb-6">A Little Secret ❤️</h1>

                <input
                  type="password"
                  placeholder="Type the magic word"
                  value={input}
                  onChange={(e) => {
                    setInput(e.target.value);
                    setError(false);
                  }}
                  onKeyDown={(e) => e.key === "Enter" && handleUnlock()}
                  className="w-full px-4 py-3 border rounded-xl mb-4 focus:outline-none focus:ring-2 focus:ring-rose-300"
                />

                <button
                  onClick={handleUnlock}
                  className="w-full px-6 py-3 bg-rose-500 text-white rounded-xl hover:bg-rose-600 transition"
                >
                  Open
                </button>

                {error && (
                  <p className="text-red-500 mt-4 text-sm">
                    {attempts >= 2
                      ? 'Try again, "sundari" :)'
                      : "Hmm… try again 😉"}
                  </p>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="revealing"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1.2, opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="text-6xl"
              >
                ❤️
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    );
  }

  // 🔓 UNLOCKED CONTENT
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      className="relative min-h-screen bg-gradient-to-b from-rose-50 via-white to-rose-100 text-gray-800 overflow-hidden"
    >
      {/* Floating Hearts */}
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: -1000, opacity: [0, 1, 0] }}
          transition={{
            duration: 8 + i,
            repeat: Infinity,
            delay: i * 1.2,
          }}
          className="fixed bottom-0 left-1/2 text-rose-300 text-xl pointer-events-none"
          style={{ marginLeft: `${(i - 5) * 40}px` }}
        >
          ❤️
        </motion.div>
      ))}

      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-24 relative z-10">
        <motion.h1
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.4 } },
          }}
          className="text-5xl md:text-7xl font-extrabold mb-6"
        >
          <motion.span
            variants={{
              hidden: { opacity: 0, y: 40 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.8 }}
            className="block bg-gradient-to-r from-rose-500 via-pink-500 to-red-500 bg-clip-text text-transparent"
          >
            Jay + Anu
          </motion.span>

          <motion.span
            variants={{
              hidden: { opacity: 0, scale: 0.5 },
              visible: { opacity: 1, scale: 1 },
            }}
            transition={{ type: "spring", stiffness: 120, damping: 10 }}
            className="block text-4xl md:text-5xl mt-4 text-gray-700"
          >
            =
          </motion.span>

          <motion.span
            variants={{
              hidden: { opacity: 0, scale: 0.3, rotate: -10 },
              visible: { opacity: 1, scale: 1, rotate: 0 },
            }}
            transition={{ type: "spring", stiffness: 90, damping: 8 }}
            animate={{ scale: [1, 1.05, 1] }}
            className="block mt-4 bg-gradient-to-r from-red-500 via-pink-500 to-rose-600 bg-clip-text text-transparent drop-shadow-lg"
          >
            Jaaanu &lt;3
          </motion.span>
        </motion.h1>

        <p className="text-xl md:text-2xl max-w-2xl leading-relaxed mt-6">
          You said, "moka banana padta hai"…
          <br />
          So here I am — still making them.
        </p>

        <motion.h2
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, type: "spring", stiffness: 100 }}
          className="mt-10 text-3xl md:text-5xl font-extrabold bg-gradient-to-r from-red-500 via-pink-500 to-rose-600 bg-clip-text text-transparent drop-shadow-xl"
        >
          Happy Valentines Day, Meri Jaan ❤️
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="mt-6 text-lg text-rose-600"
        >
          {daysSinceDating} days of choosing you ❤️
        </motion.p>
      </section>

      {/* Poem */}
      <section className="max-w-4xl mx-auto px-6 pb-24 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white shadow-xl rounded-2xl p-10 text-lg leading-relaxed whitespace-pre-line"
        >
          {`aap kaha na "moka banana padta hai"..
toh ye lo, ek choti si moka bana diya.

 aapke chaand se roshan chehre pe,
 taaron ko sharm aaye waali hasi lane ke liye..
 aur un kajal waalon nainon mein
 suraj ki roshni jaisi chamak laane ke liye..
 bas ek choti si koshish.

 ye sundar cheezein hum dekh nahi paayenge,
 shaayad kabhi bhi..
 par bas yeh sochkar hi dil khush ho gaya.

 aur haan..
 phool blue hai, mera favourite.
 par jo feeling uss dil se aayi na..
 woh toh saaf hai, aapka favorite.`}
        </motion.div>
      </section>

      {/* Timeline */}
      <section className="max-w-5xl mx-auto px-6 pb-24 relative z-10">
        <h2 className="text-3xl font-bold text-center mb-12">
          Our Story So Far
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {timeline.map((item, index) => (
            <motion.div
              key={`timeline-${index}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white shadow-lg rounded-2xl p-6"
            >
              <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
              <p className="text-gray-700">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* What You Mean To Me */}
      <section className="bg-white py-24 px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-4xl font-bold mb-8"
          >
            What You Are To Me
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-lg leading-relaxed"
          >
            You’re warmth in chaos.
            <br />
            You’re calm in my overthinking.
            <br />
            You’re excitement, comfort, desire, and peace — all at once.
            <br />
            <br />
            You turned moments into memories. You turned effort into art. And
            somehow… you turned me softer.
            <br />
            <br />
            I don’t just want moments with you.
            <br />I want chapters.
          </motion.p>
        </div>
      </section>

      <footer className="text-center py-8 text-gray-600 relative z-10">
        Made with ❤️ by Jay
      </footer>
    </motion.div>
  );
}

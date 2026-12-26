
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, ImagePlus, Share2 } from "lucide-react";

export default function App() {
  const [step, setStep] = useState(0);
  const [person1, setPerson1] = useState("Aarav");
  const [person2, setPerson2] = useState("Anaya");
  const [couplePhoto, setCouplePhoto] = useState("/couple.png");
  const handleShare = async () => {
  const shareData = {
    title: "Our Little Piece of Forever",
    text: "A little piece of forever, made with love by VOWORA ❤️",
    url: window.location.href,
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error("Sharing failed:", error);
      }
    }
  } else {
    await navigator.clipboard.writeText(window.location.href);
    alert("Invitation link copied!");
  }
};

  const heartPath =
    "M100 175 C80 150 15 105 15 60 C15 20 65 5 100 55 C135 5 185 20 185 60 C185 105 120 150 100 175 Z";

  const first = person1.trim() || "You";
  const second = person2.trim() || "Someone special";

  const handlePhotoUpload = (event) => {
  const file = event.target.files?.[0];

  if (file) {
    const reader = new FileReader();

    reader.onloadend = () => {
      setCouplePhoto(reader.result);
    };

    reader.readAsDataURL(file);
  }
};

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080b19] text-white flex items-center justify-center px-5">

      {/* Romantic background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#29213d_0%,_#101326_50%,_#080b19_100%)]" />

      {/* Floating stars */}
      {[...Array(35)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-amber-200/60 pointer-events-none"
          animate={{
            opacity: [0.2, 1, 0.2],
            y: [-10, 15, -10],
          }}
          transition={{
            duration: 3 + (i % 4),
            repeat: Infinity,
            delay: i * 0.15,
          }}
          style={{
            left: `${(i * 37) % 100}%`,
            top: `${(i * 53) % 100}%`,
          }}
        >
          ✦
        </motion.div>
      ))}

      <AnimatePresence mode="wait">

        {/* SCREEN 1 - INTRO */}
        {step === 0 && (
          <motion.section
            key="intro"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative z-10 flex flex-col items-center text-center"
          >
            <Heart size={60} className="mb-8 text-rose-300" />

            <p className="text-[10px] tracking-[5px] text-rose-200 mb-5">
              A LITTLE SURPRISE FOR SOMEONE SPECIAL
            </p>

            <h1 className="font-serif text-5xl md:text-7xl text-rose-100">
              A Little Piece
              <br />
              <span className="italic text-amber-200">
                of Forever
              </span>
            </h1>

            <p className="mt-7 text-sm text-white/50">
              Made with love, just for you.
            </p>

            <button
              onClick={() => setStep(1)}
              className="mt-12 rounded-full border border-rose-200/50 px-9 py-4 text-sm tracking-widest text-rose-100 hover:bg-rose-200/10 transition"
            >
              OPEN YOUR SURPRISE ✦
            </button>
          </motion.section>
        )}

        {/* SCREEN 2 - ENTER NAMES AND PHOTO */}
        {step === 1 && (
          <motion.section
            key="names"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative z-10 flex flex-col items-center text-center w-full max-w-md py-8"
          >
            <Sparkles className="text-amber-200 mb-6" size={32} />

            <p className="text-[10px] tracking-[5px] text-rose-200 mb-5">
              EVERY LOVE STORY IS UNIQUE
            </p>

            <h2 className="font-serif text-4xl text-rose-100 mb-3">
              Two hearts, one story.
            </h2>

            <p className="text-sm text-white/50 mb-9">
              Whose beautiful story are we celebrating?
            </p>

            <input
              value={person1}
              onChange={(e) => setPerson1(e.target.value)}
              placeholder="First person's name"
              className="w-full rounded-xl border border-rose-200/30 bg-white/5 px-5 py-4 text-center text-rose-100 outline-none focus:border-rose-300 placeholder:text-white/30"
            />

            <div className="my-4 text-rose-300 font-serif italic text-2xl">
              &
            </div>

            <input
              value={person2}
              onChange={(e) => setPerson2(e.target.value)}
              placeholder="Second person's name"
              className="w-full rounded-xl border border-rose-200/30 bg-white/5 px-5 py-4 text-center text-rose-100 outline-none focus:border-rose-300 placeholder:text-white/30"
            />

            {/* PHOTO UPLOAD */}
            <div className="mt-8 w-full">
              <p className="text-sm text-rose-100 mb-3">
                Add your favourite photo
              </p>

              <label className="flex items-center justify-center gap-3 w-full rounded-xl border border-dashed border-rose-200/40 bg-white/5 px-5 py-4 text-sm text-amber-100 cursor-pointer hover:bg-white/10 transition">
                <ImagePlus size={20} />
                Choose your photo

                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>

              <p className="mt-3 text-xs text-white/40">
                Optional — our sample photo will appear if you skip this.
              </p>
            </div>

            <button
              onClick={() => setStep(2)}
              className="mt-9 rounded-full border border-rose-200/50 px-9 py-4 text-sm tracking-widest text-rose-100 hover:bg-rose-200/10 transition"
            >
              CREATE OUR STORY ♥
            </button>
          </motion.section>
        )}

        {/* SCREEN 3 - ANIMATED HEART */}
        {step === 2 && (
          <motion.section
            key="heart"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative z-10 flex flex-col items-center text-center"
          >
            <p className="text-xs tracking-[5px] text-rose-200 mb-8">
              SOMETHING FROM OUR HEARTS
            </p>

            {/* Heart and sparkle burst */}
            <div className="relative">
              <svg
                viewBox="0 0 200 190"
                className="w-64 max-w-[80vw] overflow-visible"
              >
                <motion.path
                  d={heartPath}
                  fill="rgba(232,166,189,0.12)"
                  stroke="#f2b8ce"
                  strokeWidth="2"
                  initial={{ pathLength: 0, scale: 1 }}
                  animate={{
                    pathLength: 1,
                    scale: [1, 1, 1.035, 1, 1.035, 1],
                  }}
                  transition={{
                    pathLength: {
                      duration: 3,
                      ease: "easeInOut",
                    },
                    scale: {
                      duration: 1.2,
                      delay: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                  }}
                  style={{
                    transformOrigin: "100px 95px",
                    filter: "drop-shadow(0 0 12px #e8a6bd)",
                  }}
                />
              </svg>

              {[...Array(20)].map((_, i) => {
                const angle = (i / 20) * Math.PI * 2;
                const distance = 65 + (i % 3) * 18;

                return (
                  <motion.div
                    key={i}
                    className="absolute left-1/2 top-1/2 text-amber-200 pointer-events-none"
                    initial={{
                      x: 0,
                      y: 0,
                      opacity: 0,
                      scale: 0,
                    }}
                    animate={{
                      x: Math.cos(angle) * distance,
                      y: Math.sin(angle) * distance,
                      opacity: [0, 1, 0],
                      scale: [0, 1.5, 0],
                    }}
                    transition={{
                      duration: 1.8,
                      delay: 2.9,
                      ease: "easeOut",
                    }}
                  >
                    ✨
                  </motion.div>
                );
              })}
            </div>

            {/* Floating romantic words */}
            <div className="absolute inset-0 pointer-events-none">
              {[
                { word: "Forever", left: "5%", top: "20%" },
                { word: "Always", left: "75%", top: "32%" },
                { word: "Soulmate", left: "3%", top: "58%" },
                { word: "Together", left: "78%", top: "68%" },
                { word: "My Favourite Person", left: "50%", top: "88%" },
                { word: "My Everything", left: "5%", top: "8%" },
              ].map((item, i) => (
                <motion.div
                  key={item.word}
                  className="absolute text-amber-200 font-serif italic text-sm md:text-lg font-semibold whitespace-nowrap drop-shadow-[0_0_12px_rgba(255,215,150,0.9)]"
                  style={{
                    left: item.left,
                    top: item.top,
                  }}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{
                    opacity: [0.8, 1, 0.8],
                    y: [15, -10, 15],
                  }}
                  transition={{
                    duration: 4 + i,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.5,
                  }}
                >
                  {item.word}
                </motion.div>
              ))}
            </div>

            <h2 className="font-serif text-3xl text-rose-100 mt-5">
              {first}{" "}
              <span className="text-amber-200">&</span>{" "}
              {second}
            </h2>

            <p className="mt-4 text-white/60 font-serif italic">
              A story written in the stars.
            </p>

            <button
              onClick={() => setStep(3)}
              className="mt-10 rounded-full border border-rose-200/50 px-8 py-3 text-sm text-rose-100 hover:bg-rose-200/10 transition"
            >
              CONTINUE ♥
            </button>
          </motion.section>
        )}

        {/* SCREEN 4 - FINAL LOVE MESSAGE */}
        {step === 3 && (
          <motion.section
            key="message"
            initial={{
              opacity: 0,
              scale: 0.75,
              filter: "blur(15px)",
            }}
            animate={{
              opacity: 1,
              scale: 1,
              filter: "blur(0px)",
            }}
            exit={{
              opacity: 0,
              scale: 1.15,
              filter: "blur(10px)",
            }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            className="relative z-10 text-center max-w-xl py-8"
          >
            <motion.div
              animate={{
                scale: [1, 1.15, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
            >
              <Sparkles
                className="mx-auto mb-5 text-amber-200"
                size={32}
              />
            </motion.div>

            <p className="text-xs tracking-[5px] text-rose-200 mb-6">
              A LITTLE PIECE OF FOREVER
            </p>

            {/* COUPLE PHOTO */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="mx-auto mb-8 w-64 h-72 md:w-72 md:h-80 rounded-2xl overflow-hidden border border-amber-200/50 shadow-[0_0_35px_rgba(232,166,189,0.25)]"
            >
              <img
                src={couplePhoto}
                alt={`${first} and ${second}`}
                className="w-full h-full object-cover"
              />
            </motion.div>

            <h2 className="font-serif text-4xl md:text-6xl text-rose-100">
              {first}
              <br />
              <span className="italic text-amber-200">&</span>
              <br />
              {second}
            </h2>

            <p className="mt-9 text-lg leading-9 font-serif italic text-amber-100">
              In a world full of people,
              I'd still choose you.
              <br />
              Today, tomorrow and always.
            </p>

            <motion.div
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              <Heart
                className="mx-auto mt-10 text-rose-300"
                size={40}
                fill="rgba(244,114,182,0.15)"
              />
            </motion.div>

            <p className="mt-12 text-[9px] tracking-[4px] text-white/40">
              A VOWORA LOVE STORY
            </p>

            <div className="mt-8 flex flex-col items-center gap-5">

  <button
    onClick={handleShare}
    className="flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-rose-300 to-amber-200 px-8 py-3 text-sm font-semibold tracking-wider text-[#321b2b] shadow-lg hover:scale-105 transition"
  >
    <Share2 size={18} />
    SHARE OUR STORY
  </button>

  <button
    onClick={() => setStep(0)}
    className="text-xs text-white/40 underline"
  >
    Replay our story
  </button>

</div>
          </motion.section>
        )}

      </AnimatePresence>
    </main>
  );
}

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Letter = () => {
  const navigate = useNavigate();
  const [isOpened, setIsOpened] = useState(false);
  const [petals, setPetals] = useState([]);
  const [showText, setShowText] = useState(false);

  // Generate Falling Petals/Sparkles when the letter opens
  useEffect(() => {
    if (isOpened) {
      const newPetals = Array.from({ length: 40 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        animationDuration: Math.random() * 5 + 4, // 4 to 9 seconds
        delay: Math.random() * 2,
        rotation: Math.random() * 360,
        type: Math.random() > 0.5 ? "🌸" : "✨",
        size: Math.random() * 1.5 + 0.8,
      }));
      setPetals(newPetals);

      // Delay text appearance for dramatic effect
      setTimeout(() => setShowText(true), 800);
    }
  }, [isOpened]);

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans relative overflow-hidden selection:bg-rose-500 selection:text-white flex items-center justify-center p-4 md:p-6">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <div
          className={`absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-rose-600/20 rounded-full blur-[120px] mix-blend-screen transition-all duration-1000 ${isOpened ? "scale-150 opacity-40" : "scale-100 opacity-20"}`}
        ></div>
        <div
          className={`absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-600/20 rounded-full blur-[100px] mix-blend-screen transition-all duration-1000 delay-300 ${isOpened ? "scale-150 opacity-40" : "scale-100 opacity-20"}`}
        ></div>
      </div>

      {/* Falling Petals (Only visible when opened) */}
      {isOpened &&
        petals.map((petal) => (
          <div
            key={petal.id}
            className="absolute top-[-10%] z-10 animate-[fallDown_linear_infinite]"
            style={{
              left: `${petal.left}%`,
              animationDuration: `${petal.animationDuration}s`,
              animationDelay: `${petal.delay}s`,
              transform: `rotate(${petal.rotation}deg) scale(${petal.size})`,
            }}
          >
            {petal.type}
          </div>
        ))}

      {/* State 1: Closed Envelope / Button */}
      {!isOpened && (
        <div className="relative z-20 flex flex-col items-center justify-center animate-[fadeIn_1s_ease-out]">
          <div className="absolute w-full h-full bg-rose-500/20 blur-3xl rounded-full animate-pulse"></div>
          <button
            onClick={() => setIsOpened(true)}
            className="group relative bg-slate-900/80 backdrop-blur-xl border border-rose-500/30 p-10 rounded-3xl shadow-[0_0_50px_rgba(225,29,72,0.2)] hover:shadow-[0_0_80px_rgba(225,29,72,0.4)] transition-all duration-500 hover:-translate-y-2 cursor-pointer flex flex-col items-center max-w-sm text-center"
          >
            <div className="w-20 h-20 bg-gradient-to-tr from-rose-500 to-purple-500 rounded-full flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
              <svg
                className="w-10 h-10 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-purple-400 mb-2">
              Ek Khas Paigham
            </h3>
            <p className="text-gray-400 text-sm">
              Tap to open your digital letter 💌
            </p>
          </button>
        </div>
      )}

      {/* State 2: The Opened Letter */}
      {isOpened && (
        <div className="relative z-20 w-full max-w-3xl flex flex-col items-center justify-center animate-[scaleIn_0.8s_ease-out]">
          <div className="w-full bg-slate-900/70 backdrop-blur-2xl border border-rose-500/20 rounded-[2.5rem] p-8 md:p-14 shadow-[0_0_80px_rgba(225,29,72,0.15)] relative overflow-hidden">
            {/* Corner Decorative Elements */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-rose-500/10 rounded-br-full"></div>
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-purple-500/10 rounded-tl-full"></div>

            <div
              className={`transition-all duration-1000 transform ${showText ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
            >
              <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-fuchsia-400 to-indigo-400 mb-10 text-center drop-shadow-sm">
                Meri Jaan, Gunnu... ❤️
              </h2>

              <div className="space-y-6 text-lg md:text-xl text-gray-300 leading-relaxed font-medium">
                <p className="first-letter:text-5xl first-letter:font-bold first-letter:text-rose-400 first-letter:mr-1 first-letter:float-left">
                  Duniya ke liye tum ek aam ladki hogi, par mere liye meri poori
                  duniya ho tum. Jab bhi tum gussa hoti ho, toh aadhi jaan wahi
                  nikal jati hai, aur jab tum muskura deti ho, toh lagta hai sab
                  kuch theek ho gaya.
                </p>

                <div className="p-6 bg-white/5 border-l-4 border-rose-500 rounded-r-2xl my-8 italic text-rose-200">
                  "Chehre par hai noor, thodi si ho tum magroor,
                  <br />
                  Par jaisi bhi ho Gunnu, mere dil ka ho tum fitoor!" 😉
                </div>

                <p>
                  Pata nahi kaise par tumhare sath hone se zindagi ekdm aasan
                  aur maze wali lagne lagi hai. Tumhara wo bina soche kuch bhi
                  bol dena, chhoti-chhoti baaton par nakhre dikhana, aur fir
                  khud hi aakar maan jana... kasam se, yahi sab toh mujhe
                  tumhara aur deewana banata hai.
                </p>

                <p>
                  Birthday tumhara hai, par asli gift toh upar wale ne mujhe
                  diya hai tumhe meri zindagi mein bhej kar. Main chahta hu ki
                  tum hamesha aise hi khush raho, apne saare sapne poore karo,
                  aur mera dimaag aise hi khati raho!
                </p>

                <p className="text-center text-xl text-rose-300 font-semibold pt-4">
                  Happy Birthday meri Kaali Billi😘🤌, I love you the most! ♾️
                </p>
              </div>

              {/* Glowing Separator */}
              <div className="w-full max-w-xs mx-auto h-[1px] bg-gradient-to-r from-transparent via-rose-500 to-transparent my-10 opacity-50 relative">
                <div className="absolute left-1/2 -translate-x-1/2 -top-3 bg-slate-900 px-4 text-rose-500">
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </div>
              </div>

              {/* Signature Section */}
              <div className="flex justify-end pt-4 pb-8">
                <div className="text-right">
                  <p className="text-gray-400 text-lg mb-1">Hamesha tumhara,</p>
                  <p
                    className="text-4xl text-rose-400 font-bold"
                    style={{ fontFamily: "'Brush Script MT', cursive, serif" }}
                  >
                    Monu ❤️
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Controls */}
          <div
            className={`mt-10 flex flex-col md:flex-row items-center gap-6 transition-all duration-1000 delay-500 ${showText ? "opacity-100" : "opacity-0"}`}
          >
            <button
              onClick={() => setIsOpened(false)}
              className="text-gray-400 hover:text-white px-6 py-2 rounded-full border border-white/10 hover:bg-white/5 transition-colors flex items-center space-x-2"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <span>Close Envelope</span>
            </button>

            <button
              onClick={() => navigate("/")}
              className="px-8 py-3 bg-white text-slate-900 font-bold rounded-full hover:bg-rose-100 hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
            >
              Wapas Shuruwat Pe Chalen ✨
            </button>
          </div>
        </div>
      )}

      {/* Put this in your global CSS (index.css) */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes fallDown {
          0% { transform: translateY(-10vh) rotate(0deg); opacity: 1; }
          100% { transform: translateY(110vh) rotate(360deg); opacity: 0; }
        }
        @keyframes scaleIn {
          0% { transform: scale(0.9); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `,
        }}
      />
    </div>
  );
};

export default Letter;

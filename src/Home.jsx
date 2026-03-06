import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const [hearts, setHearts] = useState([]);

  // Floating Hearts Animation Logic
  useEffect(() => {
    const generateHearts = () => {
      const newHearts = Array.from({ length: 25 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        animationDuration: Math.random() * 5 + 5, // 5 to 10 seconds
        delay: Math.random() * 5,
        size: Math.random() * 1.5 + 0.5, // scale
      }));
      setHearts(newHearts);
    };
    generateHearts();
  }, []);

  const reasons = [
    {
      id: 1,
      title: "Teri Smile",
      desc: "Jab tu hasti hai, toh lagta hai jaise poori duniya ki tension khatam ho gayi ho.",
      color: "from-pink-400 to-rose-500",
    },
    {
      id: 2,
      title: "Teri Baatein",
      desc: "Tera wo bina ruke bolna aur meri har baat pe gussa karke maan jana... best hai!",
      color: "from-purple-400 to-indigo-500",
    },
    {
      id: 3,
      title: "Mera Sukoon",
      desc: "Din kitna bhi kharab kyu na ho, tere ek message se sab theek ho jata hai.",
      color: "from-rose-400 to-orange-500",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans relative overflow-x-hidden selection:bg-rose-500">
      {/* Floating Hearts Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {hearts.map((heart) => (
          <div
            key={heart.id}
            className="absolute bottom-[-10%] text-rose-500/30 animate-[floatUp_linear_infinite]"
            style={{
              left: `${heart.left}%`,
              animationDuration: `${heart.animationDuration}s`,
              animationDelay: `${heart.delay}s`,
              transform: `scale(${heart.size})`,
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-6 h-6"
            >
              <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
            </svg>
          </div>
        ))}
      </div>

      {/* SECTION 1: HERO */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 z-10">
        <div className="absolute top-[10%] left-[20%] w-72 h-72 bg-rose-600 rounded-full mix-blend-multiply filter blur-[100px] opacity-30 animate-pulse"></div>
        <div className="absolute bottom-[20%] right-[20%] w-80 h-80 bg-purple-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-30 animate-pulse delay-700"></div>

        <div className="space-y-6 max-w-4xl mx-auto mt-10">
          <div className="inline-block mb-4 px-6 py-2 rounded-full border border-rose-500/30 bg-rose-500/10 backdrop-blur-sm">
            <span className="text-rose-300 tracking-widest uppercase text-sm font-semibold">
              Today is Special ✨
            </span>
          </div>

          <h2 className="text-3xl md:text-5xl font-light text-gray-200 tracking-wide">
            Happy Birthday,
          </h2>

          <h1 className="text-7xl md:text-9xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-fuchsia-500 to-indigo-500 drop-shadow-[0_0_40px_rgba(225,29,72,0.4)] pb-4">
            Gunnu ❤️
          </h1>

          <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto italic mt-6 leading-relaxed">
            "Duniya ke liye tum ek insaan ho, par mere liye tum poori duniya
            ho."
          </p>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 animate-bounce text-gray-500">
          <span className="text-sm block mb-2 uppercase tracking-widest">
            Scroll Neeche
          </span>
          <svg
            className="w-6 h-6 mx-auto"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </section>

      {/* SECTION 2: SHAYARI & NEW GLOWING HEART ANIMATION */}
      <section className="py-20 px-6 relative z-10 bg-gradient-to-b from-transparent via-slate-900/80 to-slate-950">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* New Animated Glowing Heart Replace Photos */}
          <div className="relative h-96 w-full flex justify-center items-center">
            {/* Pulsing rings */}
            <div className="absolute w-64 h-64 border-2 border-rose-500/30 rounded-full animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
            <div className="absolute w-48 h-48 border-2 border-purple-500/40 rounded-full animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite] delay-300"></div>

            {/* Center Heart Container */}
            <div className="relative z-10 w-36 h-36 bg-gradient-to-tr from-rose-500 to-purple-600 rounded-full flex items-center justify-center shadow-[0_0_60px_rgba(225,29,72,0.5)] animate-pulse">
              <svg
                className="w-16 h-16 text-white animate-bounce"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>

            {/* Floating Glassmorphism Badge */}
            <div className="absolute bottom-12 right-4 md:right-12 bg-white/10 backdrop-blur-md border border-white/20 px-6 py-3 rounded-2xl rotate-12 hover:rotate-0 transition-transform duration-300 shadow-xl cursor-pointer">
              <p className="text-rose-200 font-medium text-lg tracking-wide">
                Gunnu & Monu ♾️
              </p>
            </div>
          </div>

          {/* Shayari Text */}
          <div className="space-y-8 text-center md:text-left">
            <h3 className="text-4xl font-bold text-rose-400">
              Tere Liye Kuch Lafz...
            </h3>
            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-lg relative">
              <span className="absolute -top-6 -left-2 text-6xl text-rose-500/20">
                "
              </span>
              <p className="text-xl text-gray-300 leading-loose italic">
                Sitaron jaisi chamak hai tere chehre pe,
                <br />
                Chand bhi sharmata hai tujhe dekh ke.
                <br />
                Janmdin mubarak ho meri jaan,
                <br />
                Meri jaan basti hai tere ek smile dekh ke!
              </p>
              <div className="mt-6 flex items-center justify-end space-x-2 text-rose-400">
                <span className="font-signature text-2xl">- Monu</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: REASONS I LOVE YOU (Interactive Cards) */}
      <section className="py-24 px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl md:text-4xl font-bold text-center mb-16 text-white">
            Kyu Hai Tu Itni <span className="text-rose-400">Special?</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reasons.map((reason) => (
              <div
                key={reason.id}
                className="group relative h-64 bg-slate-900 rounded-3xl p-1 overflow-hidden hover:shadow-[0_0_40px_rgba(225,29,72,0.3)] transition-all duration-500 hover:-translate-y-2"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${reason.color} opacity-20 group-hover:opacity-100 transition-opacity duration-500`}
                ></div>
                <div className="absolute inset-[2px] bg-slate-900 rounded-[22px] p-6 flex flex-col justify-center items-center text-center z-10 transition-transform duration-500">
                  <div
                    className={`w-12 h-12 mb-6 rounded-full bg-gradient-to-br ${reason.color} flex items-center justify-center`}
                  >
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-3">
                    {reason.title}
                  </h4>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {reason.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: FINAL CTA (Button to next page) */}
      <section className="py-32 px-4 relative z-10 flex flex-col items-center justify-center text-center">
        <h2 className="text-2xl md:text-3xl font-medium text-gray-300 mb-10">
          Ye toh bas shuruwat thi, aage ka magic dekhna hai?
        </h2>

        <button
          onClick={() => navigate("/journey")}
          className="group relative px-10 py-5 bg-gradient-to-r from-rose-500 via-purple-500 to-indigo-500 rounded-full text-xl font-bold text-white overflow-hidden shadow-[0_0_40px_rgba(225,29,72,0.5)] hover:shadow-[0_0_60px_rgba(225,29,72,0.8)] transition-all duration-300 hover:scale-105"
        >
          <div className="absolute inset-0 bg-white/20 group-hover:translate-x-full -translate-x-full skew-x-12 transition-transform duration-700 ease-in-out"></div>
          <span className="relative z-10 flex items-center space-x-3">
            <span>Chota sa Gift Tumhare liye</span>
            <svg
              className="w-6 h-6 animate-pulse"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </span>
        </button>
      </section>

      {/* Global CSS for Animations */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes floatUp {
          0% { transform: translateY(0) scale(1); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(-100vh) scale(1.5); opacity: 0; }
        }
      `,
        }}
      />
    </div>
  );
};

export default Home;

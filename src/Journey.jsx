import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import img1 from "./assets/1.jpeg";
import img2 from "./assets/2.jpeg";
import img3 from "./assets/3.jpeg";
import img4 from "./assets/4.jpeg";
const Journey = () => {
  const navigate = useNavigate();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeNode, setActiveNode] = useState(0);

  // Scroll Progress Bar Logic
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      setScrollProgress(scroll);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Timeline Data Array - Added extraQuote and extraIcon
  const timelineEvents = [
    {
      id: 1,
      date: "Pehla Din",
      title: "Wo Pehli Nazar ❤️",
      description:
        "Jab pehli baar dekha tha, tabhi lag gaya tha ki ye ladki kuch toh alag hai. Ekdm simple par sabse pyari.",
      icon: "✨",
      color: "from-rose-400 to-pink-500",
      shadow: "shadow-rose-500/50",
      extraQuote: "Butterflies in stomach: Infinite",
      extraIcon: "🦋",
    },
    {
      id: 2,
      date: "Pehli Ladai",
      title: "Gussa Aur Manana 😠",
      description:
        "Tera wo choti choti baaton pe gussa hona aur mera tujhe manana... yahi toh asli maza hai apni kahani ka.",
      icon: "😤",
      color: "from-purple-400 to-indigo-500",
      shadow: "shadow-purple-500/50",
      extraQuote: "Silent treatment duration: Too long!",
      extraIcon: "🤐",
    },
    {
      id: 3,
      date: "Pagalpanti",
      title: "Sath Mein Bakwaas 🤪",
      description:
        "Duniya ke aage chahe kitne bhi decent ban lein, par ek doosre ke sath jo humari pagalpanti hoti hai, wo best hai.",
      icon: "🎢",
      color: "from-fuchsia-400 to-purple-500",
      shadow: "shadow-fuchsia-500/50",
      extraQuote: "Level of crazy: Unmatched",
      extraIcon: "🌪️",
    },
    {
      id: 4,
      date: "Aaj Ka Din",
      title: "Happy Birthday Gunnu 🎂",
      description:
        "Aur aaj hum yahan hain! Tera special din. Bas yahi dua hai ki tu hamesha aise hi muskurati rahe mere sath.",
      icon: "🎉",
      color: "from-rose-500 to-orange-500",
      shadow: "shadow-orange-500/50",
      extraQuote: "Excitement Level: 10000%",
      extraIcon: "🎇",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans relative overflow-x-hidden selection:bg-rose-500">
      {/* Top Scroll Progress Bar */}
      <div className="fixed top-0 left-0 h-1 bg-slate-800 w-full z-50">
        <div
          className="h-full bg-gradient-to-r from-rose-500 via-purple-500 to-indigo-500 transition-all duration-150 ease-out"
          style={{ width: `${scrollProgress * 100}%` }}
        ></div>
      </div>

      {/* Background glowing effects */}
      <div className="fixed top-20 left-10 w-72 h-72 bg-rose-600 rounded-full mix-blend-multiply filter blur-[120px] opacity-20 animate-pulse pointer-events-none"></div>
      <div className="fixed bottom-20 right-10 w-96 h-96 bg-indigo-600 rounded-full mix-blend-multiply filter blur-[150px] opacity-20 animate-pulse delay-1000 pointer-events-none"></div>

      {/* Header Section */}
      <section className="pt-32 pb-16 px-6 text-center relative z-10">
        <h2 className="text-xl md:text-2xl text-rose-300 font-light tracking-widest uppercase mb-4 animate-[fadeInDown_1s_ease-out]">
          Chapter 2
        </h2>
        <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-purple-500 mb-6 drop-shadow-lg animate-[fadeInUp_1s_ease-out]">
          Humara Safar
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto italic animate-[fadeIn_1.5s_ease-out]">
          "Kuch raaste akele tay karne hote hain, par tere sath hone se safar
          manzil se zyada khoobsurat lagta hai."
        </p>
      </section>

      {/* Complex Alternating Timeline */}
      <section className="py-16 px-4 md:px-8 max-w-6xl mx-auto relative z-10">
        {/* The Central Line (Hidden on small screens, visible on md+) */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-slate-800 -translate-x-1/2 rounded-full"></div>

        <div className="space-y-16 md:space-y-24">
          {timelineEvents.map((item, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={item.id}
                className={`relative flex flex-col md:flex-row items-center justify-between group ${isEven ? "md:flex-row-reverse" : ""}`}
                onMouseEnter={() => setActiveNode(index)}
              >
                {/* Timeline Dot (Center) */}
                <div
                  className={`hidden md:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full border-4 border-slate-950 bg-gradient-to-br ${item.color} items-center justify-center text-xl z-20 shadow-[0_0_20px_rgba(0,0,0,0.5)] transition-transform duration-300 ${activeNode === index ? "scale-125" : ""}`}
                >
                  {item.icon}
                </div>

                {/* Content Card */}
                <div
                  className={`w-full md:w-[45%] ${isEven ? "md:text-left" : "md:text-right"} relative`}
                >
                  {/* Glowing background under card */}
                  <div
                    className={`absolute -inset-1 bg-gradient-to-r ${item.color} rounded-2xl blur opacity-20 group-hover:opacity-50 transition duration-500`}
                  ></div>

                  <div className="relative bg-slate-900/80 backdrop-blur-xl border border-white/10 p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-500 shadow-xl">
                    <span className="inline-block py-1 px-3 rounded-full bg-white/10 text-rose-300 text-sm font-semibold mb-4 border border-rose-500/20">
                      {item.date}
                    </span>
                    <h3 className="text-3xl font-bold text-white mb-4">
                      {item.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed text-lg">
                      {item.description}
                    </p>

                    {/* NEW: Memory Highlight / Fun Stat instead of Image Placeholder */}
                    <div className="mt-6 w-full py-4 px-6 bg-slate-950/50 rounded-xl border border-white/5 relative group-hover:border-rose-500/30 transition-colors flex items-center justify-between overflow-hidden">
                      <div
                        className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-10 group-hover:opacity-20 transition-opacity duration-500`}
                      ></div>
                      <span className="relative z-10 text-rose-200/80 italic font-medium text-sm md:text-base">
                        "{item.extraQuote}"
                      </span>
                      <span className="relative z-10 text-2xl group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300">
                        {item.extraIcon}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Empty div to balance Flexbox on Desktop */}
                <div className="hidden md:block w-[45%]"></div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mini Photo Gallery Section (Yaadon Ka Pitara) */}
      <section className="py-20 px-6 bg-slate-900/50 border-y border-white/5 relative z-10 mt-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Yaadon Ka Pitara 📸
            </h3>
            <p className="text-gray-400">
              Kuch aisi photos jo hamesha dil ke paas rahengi.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {/* Gallery Item 1 */}
            <div className="group relative aspect-square rounded-2xl overflow-hidden bg-slate-800">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
              <div className="absolute bottom-4 left-4 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <p className="text-white font-medium">Cutest pic!</p>
              </div>
              <div className="w-full h-full flex items-center justify-center text-gray-500 group-hover:scale-110 transition-transform duration-700">
                <img src={img1} alt="img" />
              </div>
            </div>
            {/* Gallery Item 2 */}
            <div className="group relative aspect-square rounded-2xl overflow-hidden bg-slate-800">
              <div className="w-full h-full flex items-center justify-center text-gray-500 group-hover:scale-110 transition-transform duration-700">
                <img src={img2} alt="img" />
              </div>
            </div>
            {/* Gallery Item 3 */}
            <div className="group relative aspect-square rounded-2xl overflow-hidden bg-slate-800">
              <div className="w-full h-full flex items-center justify-center text-gray-500 group-hover:scale-110 transition-transform duration-700">
                <img src={img3} alt="img" />
              </div>
            </div>
            {/* Gallery Item 4 */}
            <div className="group relative aspect-square rounded-2xl overflow-hidden bg-slate-800">
              <div className="w-full h-full flex items-center justify-center text-gray-500 group-hover:scale-110 transition-transform duration-700">
                <img src={img4} alt="img" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Navigation CTA */}
      <section className="py-24 px-6 text-center relative z-10">
        <div className="max-w-2xl mx-auto bg-slate-900/60 backdrop-blur-md border border-rose-500/20 p-10 rounded-3xl shadow-[0_0_30px_rgba(225,29,72,0.1)]">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
            Picture Abhi Baaki Hai Mere Dost!
          </h2>
          <p className="text-gray-400 mb-10 text-lg">
            Safar toh bohot lamba hai, par abhi ke liye ek aakhri chhota sa
            surprise bacha hai...
          </p>

          <button
            onClick={() => navigate("/letter")}
            className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-rose-500 font-pj rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-600 hover:bg-rose-600 hover:shadow-[0_0_40px_rgba(225,29,72,0.6)] hover:-translate-y-1"
          >
            <span className="mr-3 text-lg">💌</span>
            <svg
              className="w-6 h-6 group-hover:translate-x-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </button>
        </div>
      </section>

      {/* Global Custom Keyframes */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeInDown { from { opacity: 0; transform: translateY(-30px); } to { opacity: 1; transform: translateY(0); } }
      `,
        }}
      />
    </div>
  );
};

export default Journey;

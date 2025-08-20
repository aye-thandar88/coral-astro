import { useState } from "react";
import Horoscope from "../components/Horoscope";
import { zodiacSigns } from "../constant/signs";

function LandingPage() {
  const [selectedSign, setSelectedSign] = useState<string>("aries");

  return (
    <div className="min-h-screen bg-gray-100 p-8 flex flex-col items-center">
      <header className="text-center mb-8">
        <h1 className="text-5xl font-extrabold text-gray-900">
          Your Daily Horoscope
        </h1>
        <p className="text-xl text-gray-600 mt-2">
          Discover what the stars have in store for you.
        </p>
      </header>

      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {zodiacSigns.map((sign) => (
          <button
            key={sign}
            onClick={() => setSelectedSign(sign)}
            className={`
              px-4 py-2 rounded-full font-medium transition-colors
              ${
                selectedSign === sign
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }
            `}
          >
            {sign.charAt(0).toUpperCase() + sign.slice(1)}
          </button>
        ))}
      </div>

      <main className="w-full max-w-2xl">
        <Horoscope sign={selectedSign} />
      </main>
    </div>
  );
}

export default LandingPage;

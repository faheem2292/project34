import React from "react";

const GamingPage = () => {
  return (
    <main className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-8">
      {/* Game Image */}
      <img
        src="https://images.unsplash.com/photo-1606112219348-204d7d8b94ee"
        alt="Gaming Scene"
        className="w-full max-w-3xl rounded-xl shadow-2xl mb-8"
      />

      {/* Text Content */}
      <div className="text-center">
        <h1 className="text-5xl font-extrabold mb-4">Enter The Battle</h1>
        <p className="text-gray-300 mb-6">
          Join millions of players worldwide in the ultimate online battle
          arena. Gear up, team up, and fight for glory.
        </p>
        <button className="px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold shadow-md transition">
          Play Now
        </button>
      </div>
    </main>
  );
};

export default GamingPage;

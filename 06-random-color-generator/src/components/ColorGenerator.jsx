import { useState, useEffect } from "react";

function ColorGenerator() {
  const [color, setColor] = useState("#3B82F6");
  const [copied, setCopied] = useState(false);

  const generateColor = () => {
    const letters = "0123456789ABCDEF";
    let newColor = "#";

    for (let i = 0; i < 6; i++) {
      newColor += letters[Math.floor(Math.random() * 16)];
    }

    setColor(newColor);
  };

  const copyColor = async () => {
    await navigator.clipboard.writeText(color);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  useEffect(() => {
    generateColor();
  }, []);

  return (
    <div
      className="min-h-screen flex flex-col justify-center items-center transition-all duration-500"
      style={{ backgroundColor: color }}
    >
      <div
        className="w-40 h-40 rounded-xl border-4 border-white mt-8"
        style={{ backgroundColor: color }}
      ></div>

      <h1 className="text-5xl font-bold text-white">
        🎨 Random Color Generator
      </h1>

      <h2 className="text-3xl text-white mt-6 font-semibold">
        {color}
      </h2>

      <button
        onClick={generateColor}
        className="mt-6 bg-white text-black px-6 py-3 rounded-lg font-bold hover:scale-105 transition"
      >
        Generate Color
      </button>

      <button
        onClick={copyColor}
        className="mt-4 bg-black text-white px-6 py-3 rounded-lg"
      >
        {copied ? "Copied ✅" : "Copy Color"}
      </button>
    </div>
  );
}

export default ColorGenerator;
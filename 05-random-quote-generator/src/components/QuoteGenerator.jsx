import { useState, useEffect } from "react";


function QuoteGenerator() {
const [copied, setCopied] = useState(false);
const copyQuote = async () => {
  try {
    await navigator.clipboard.writeText(`${quote} — ${author}`);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  } catch (error) {
    console.log(error);
  }
};
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");

  const fetchQuote = async () => {

  try {
    const response = await fetch("https://dummyjson.com/quotes/random");
    const data = await response.json();

    setQuote(data.quote);
    setAuthor(data.author);
  } catch (error) {
    console.log(error);
  }
};

  useEffect(() => {
  fetchQuote();

  const interval = setInterval(() => {
    fetchQuote();
  }, 30000);

  return () => clearInterval(interval);
}, []);

  return (
    <div className="bg-white p-8 rounded-2xl shadow-2xl w-[600px] text-center">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Random Quote Generator 📖
      </h1>

      <p className="text-xl italic text-gray-700 mb-4">
        "{quote}"
      </p>

      <h3 className="text-lg font-semibold text-gray-500 mb-6">
        — {author}
      </h3>

      <div className="flex justify-center gap-4">
  <button
    onClick={fetchQuote}
    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
  >
    New Quote
  </button>

  <button
    onClick={copyQuote}
    className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition"
  >
    Copy Quote
  </button>

  {copied && (
  <p className="text-green-600 font-semibold mt-4">
    ✅ Quote Copied!
  </p>
)}
</div>
    </div>
  );
}

export default QuoteGenerator;
import { useState, useRef } from "react";
import QRCode from "react-qr-code";
import { toPng } from "html-to-image";
export default function QRCodeGenerator() {
    const [qrContent, setQrContent] = useState("");
    const [input, setInput] = useState("");
    const qrRef = useRef(null);

    function handleGenerate() {
        setQrContent(input);
    }
    const downloadQRCode = () => {
  toPng(qrRef.current)
    .then((dataUrl) => {
      const link = document.createElement("a");
      link.download = "qrcode.png";
      link.href = dataUrl;
      link.click();
    })
    .catch((err) => {
      console.error(err);
    });
};
    function handleClear() {
  setInput("");
  setQrContent("");
}

   return (
  <div className="bg-white p-8 rounded-2xl
  shadow-2xl w-[500px] text-center">
    <h1 className="text-3xl font-bold
    mb-6 text-gray-800">
      QR Code Generator
    </h1>

    <div className="flex gap-3 mb-6">
      <input
  type="text"
  name="qr-content"
  placeholder="Enter text..."
  value={input}
  onChange={(e) => setInput(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter") {
      handleGenerate();
    }
  }}
  className="flex-1 border border-gray-300 rounded-lg px-4 py-2 outline-none focus:border-blue-500"
/>

      <button
        disabled={!input.trim()}
        onClick={handleGenerate}
        className="bg-blue-600 hover:bg-blue-700 text-white
        px-5 rounded-lg disabled:bg-gray-400"
      >
        Generate ⚡
      </button>
      <button
        onClick={handleClear}
        className="bg-gray-500 hover:bg-gray-600 text-white px-5 rounded-lg"
      >
        🗑 Clear
      </button>
    </div>
    {qrContent && (
  <button
    onClick={downloadQRCode}
    className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg mb-4"
  >
    ⬇ Download QR Code
  </button>
)}

    {qrContent && (
    <div>
        <h2>Generated QR Code:</h2>

        <div ref={qrRef} className="inline-block bg-white p-4 rounded-lg">
  <QRCode
    value={qrContent}
    size={250}
    bgColor="#fff"
  />
</div>
    </div>
)}
  </div>
);
}
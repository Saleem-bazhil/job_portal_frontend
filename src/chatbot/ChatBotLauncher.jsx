import React, { useState } from "react";
import { MessageCircle } from "lucide-react";
import Chatbot from "./ChatBot"; // import your existing chatbot component

const ChatbotLauncher = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      {/* Floating AI Icon Button */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 gradient-color-btn w-14 h-14 rounded-full shadow-xl flex items-center justify-center cursor-pointer transition-transform transform hover:scale-110 z-50"
      >
        <MessageCircle size={28} />
      </div>

      {/* Chatbot Popup */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-[400px] max-w-[90vw] h-[500px] bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden z-50 animate-fadeIn">
          <Chatbot />
        </div>
      )}

      {/* Optional background dimming (if desired) */}
     
    </div>
  );
};

export default ChatbotLauncher;

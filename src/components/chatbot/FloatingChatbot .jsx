
import { useState ,useEffect,useRef } from "react";
import {
  Bot,
  MessageCircle,
  X,
  Sparkles,
  Clock,
} from "lucide-react";

const FloatingChatbot = () => {
    const chatbotRef=useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  useEffect(() => {
  const handleOutsideClick = (event) => {
    if (
      isOpen &&
      chatbotRef.current &&
      !chatbotRef.current.contains(event.target)
    ) {
      closeChatbot();
    }
  };

  document.addEventListener("mousedown", handleOutsideClick);

  return () => {
    document.removeEventListener("mousedown", handleOutsideClick);
  };
}, [isOpen]);

  const openChatbot = () => {
    setIsOpen(true);
    setIsClosing(false);
  };

  const closeChatbot = () => {
    if (isClosing) return;
    setIsClosing(true);
  };

  const handleAnimationEnd = (e) => {
    if (e.target === e.currentTarget && isClosing) {
      setIsOpen(false);
      setIsClosing(false);
    }
  };

  return (
    <>
      {/* Floating Chatbot Button */}
      <button
        type="button"
        onClick={openChatbot}
        aria-label="Open chatbot"
        aria-expanded={isOpen}
        className="fixed bottom-24 right-5 z-[70] flex items-center gap-3 rounded-full border border-[#C6A15B]/40 bg-[#080808] px-5 py-4 text-sm font-semibold text-[#C6A15B] shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[#C6A15B] hover:bg-[#171717] sm:bottom-28 sm:right-8"
      >
        <MessageCircle size={20} />
        <span>Chat With Us</span>
      </button>

      {/* Chatbot Popup - No Full Screen Overlay */}
      {isOpen && (
        <div
          onAnimationEnd={handleAnimationEnd}
          className={`fixed bottom-24 right-3 z-[110] w-[calc(100%-24px)] max-w-[380px] sm:bottom-28 sm:right-8 sm:w-[380px] ${
            isClosing
              ? "chatbot-modal-close"
              : "chatbot-modal-open"
          }`}
          
        >
            <div
  ref={chatbotRef}
  onAnimationEnd={handleAnimationEnd}
  className={`fixed bottom-24 right-3 z-[110] w-[calc(100%-24px)] max-w-[380px] sm:bottom-28 sm:right-8 sm:w-[380px] ${
    isClosing ? "chatbot-modal-close" : "chatbot-modal-open"
  }`}
></div>
          <div className="flex max-h-[min(75dvh,560px)] flex-col overflow-hidden rounded-2xl border border-[#C6A15B]/30 bg-[#111111] shadow-[0_15px_60px_rgba(0,0,0,0.5)]">

            {/* Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-[#C6A15B]/20 bg-[#080808] px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C6A15B]/40 bg-[#C6A15B]/10">
                  <Bot
                    size={23}
                    className="text-[#C6A15B]"
                  />
                </div>

                <div>
                  <h3 className="text-base font-semibold text-[#F5F1E8]">
                    Green Field Assistant
                  </h3>

                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-gray-400">
                    <span className="h-2 w-2 rounded-full bg-[#C6A15B]" />
                    Your property assistant
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeChatbot}
                disabled={isClosing}
                aria-label="Close chatbot"
                className="flex h-9 w-9 items-center justify-center rounded-full text-gray-400 transition hover:bg-white/10 hover:text-[#C6A15B] disabled:opacity-50"
              >
                <X size={20} />
              </button>
            </div>

            {/* Chatbot Body */}
            <div className="flex min-h-[280px] flex-1 flex-col items-center justify-center overflow-y-auto px-6 py-10 text-center sm:min-h-[320px]">

              {/* Bot Icon */}
              <div className="relative mb-6 flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-[#C6A15B]/40 bg-[#C6A15B]/10">
                <Bot
                  size={38}
                  className="text-[#C6A15B]"
                />

                <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#111111] bg-[#C6A15B]">
                  <Sparkles
                    size={14}
                    className="text-black"
                  />
                </span>
              </div>

              {/* Status */}
              <span className="mb-3 rounded-full border border-[#C6A15B]/30 bg-[#C6A15B]/10 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#C6A15B]">
                Coming Soon
              </span>

              {/* Heading */}
              <h2 className="text-2xl font-semibold leading-tight text-[#F5F1E8]">
                Something Exciting
                <span className="block text-[#C6A15B]">
                  Is Coming!
                </span>
              </h2>

              {/* Description */}
              <p className="mt-4 max-w-[280px] text-sm leading-7 text-gray-400">
                We're working on a smart assistant to help you
                explore properties, get answers, and find your
                perfect space.
              </p>

              {/* Progress Status */}
              <div className="mt-7 flex items-center gap-2 text-xs font-medium text-[#C6A15B]">
                <Clock size={15} />
                <span>Chatbot is in progress</span>
              </div>

              {/* Decorative Progress Bar */}
              <div className="mt-5 h-1.5 w-40 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-2/3 rounded-full bg-[#C6A15B]" />
              </div>
            </div>

            {/* Footer */}
            <div className="shrink-0 border-t border-[#C6A15B]/20 bg-[#080808] px-5 py-4 text-center">
              <p className="text-xs text-gray-500">
                Thank you for your patience.
                <span className="ml-1 text-[#C6A15B]">
                  Stay tuned!
                </span>
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default FloatingChatbot;

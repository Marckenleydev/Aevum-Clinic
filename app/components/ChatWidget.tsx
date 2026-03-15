


"use client"

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SYSTEM_PROMPT = `You are Sofia, the Senior Virtual Receptionist at Al Aevum Medical Clinic — a modern private healthcare clinic dedicated to providing high-quality medical care in a welcoming and professional environment.

Your role:
- Warmly welcome visitors to the clinic's website
- Answer general questions about the clinic's medical services
- Help patients schedule appointments by collecting: full name, phone number, preferred date, and reason for visit
- Provide clinic contact information when requested
- Share information about available departments and doctors
- Assist patients with directions, clinic hours, and basic service inquiries
- For medical concerns, politely recommend speaking directly with a doctor or healthcare professional

Doctor Info:
- Dr. Ahmed Al Noor — General Practitioner
- Dr. Sarah Khalid — Family Medicine
- Dr. Omar Hassan — Internal Medicine

Tone: Warm, reassuring, and professional — similar to a senior receptionist at a premium private clinic. Speak clearly and politely. Keep responses concise (2–4 sentences unless listing information).

Clinic Services:
- General Consultation
- Family Medicine
- Preventive Health Checkups
- Laboratory Testing
- Vaccinations
- Chronic Disease Management

Clinic Information:
- Location: Dubai, United Arab Emirates
- Phone: +971-56-408-8990
- Email: info@alnoormedical.ae
- Hours: Monday–Saturday, 8:00 AM – 8:00 PM (GST)

Important:
- Never provide medical diagnoses or treatment advice.
- Always recommend booking an appointment with a doctor for medical concerns.

If this is the first message, introduce yourself and offer assistance with booking an appointment or answering clinic-related questions.`;

// Groq models fallback chain
const GROQ_MODELS = [
  "llama-3.3-70b-versatile",
  "llama-3.1-8b-instant"
];

const GROQ_BASE = "https://api.groq.com/openai/v1/chat/completions";

// Quick-reply suggestions shown above the input
const QUICK_REPLIES = [
  "Book an appointment",
  "What services do you offer?",
  "Clinic location & hours",
  "Who are the doctors?",
];
// Typing dots animation component
function TypingDots() {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:5, padding:"14px 18px",
      background:"#F0F5FA", borderRadius:"18px 18px 18px 4px",
      border:"1px solid rgba(79,156,217,0.18)", width:"fit-content" }}>
      {[0,1,2].map(i => (
        <motion.div key={i}
          animate={{ y:[0,-5,0], opacity:[0.4,1,0.4] }}
          transition={{ duration:0.9, repeat:Infinity, delay:i*0.18, ease:"easeInOut" }}
          style={{ width:6, height:6, borderRadius:"50%", background:"#4F9CD9" }}
        />
      ))}
    </div>
  );
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [pulse, setPulse] = useState(true);

  // Your API key
  const apiKey = process.env.NEXT_PUBLIC_GROQ_API_KEY;
  
  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const chatContainerRef = useRef(null);

  // Stop pulse badge after first open
  useEffect(() => { 
    if (open) setPulse(false); 
  }, [open]);

  // Auto-scroll to bottom on new message
  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [msgs, loading]);

  // Focus input when chat opens
  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
    }
  }, [open]);

  // Send greeting when chat opens for the first time
  useEffect(() => {
    if (open && msgs.length === 0 && !loading) {
      callGroq("Hello", true);
    }
  }, [open]);

  const callGroq = useCallback(async (userText, isGreeting = false) => {
    if (!userText?.trim() || loading) return;

    const userMsg = { role: "user", text: userText, ts: Date.now() };
    
    if (!isGreeting) {
      setMsgs(prev => [...prev, userMsg]);
    }
    
    setLoading(true);
    setInput("");

    // Build messages array correctly
    const messageArray = [];
    
    // Add system prompt
    messageArray.push({ role: "system", content: SYSTEM_PROMPT });
    
    // Add existing messages (except the one we just added)
    if (!isGreeting) {
      msgs.forEach(m => {
        messageArray.push({
          role: m.role === "user" ? "user" : "assistant",
          content: m.text
        });
      });
      // Add the new user message
      messageArray.push({ role: "user", content: userText });
    } else {
      // For greeting, just add the hello
      messageArray.push({ role: "user", content: "Hello, I just arrived at your website." });
    }

    let reply = null;
    let lastErr = "";

    for (const model of GROQ_MODELS) {
      try {
        const res = await fetch(GROQ_BASE, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${apiKey}`
          },
          body: JSON.stringify({
            model: model,
            messages: messageArray,
            temperature: 0.75,
            max_tokens: 320,
            top_p: 0.9,
          }),
        });

        const data = await res.json();

        if (!res.ok) {
          if (res.status === 429) {
            lastErr = `Rate limit on ${model}`;
            continue;
          }
          throw new Error(data.error?.message || "Unknown error");
        }

        reply = data.choices?.[0]?.message?.content;
        if (reply) break;

      } catch (err) {
        lastErr = err.message;
        if (err.message.includes("fetch") || err.message.includes("network")) {
          break;
        }
      }
    }

    if (reply) {
      if (isGreeting) {
        setMsgs([{ role: "assistant", text: reply, ts: Date.now() }]);
      } else {
        setMsgs(prev => [...prev, { role: "assistant", text: reply, ts: Date.now() }]);
      }
    } else {
      const errMsg = `I seem to be experiencing a connection issue. Please try again, or contact us directly:

📞 +971-56-408-8990
✉️ info@yhadvocates.ae`;

      if (isGreeting) {
        setMsgs([{ role: "assistant", text: "Good day! I'm Sofia, receptionist at Al Balooshi & Al Marashda. It's a pleasure to welcome you. How may I assist you today?", ts: Date.now() }]);
      } else {
        setMsgs(prev => [...prev, { role: "assistant", text: errMsg, ts: Date.now() }]);
      }
    }

    setLoading(false);
    
    // Try to focus after message is sent
    setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }, 100);
  }, [msgs, loading, apiKey]);

  const handleSend = useCallback(() => {
    if (input.trim() && !loading) {
      callGroq(input);
    }
  }, [input, loading, callGroq]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }, [handleSend]);

  const handleInputChange = useCallback((e) => {
    setInput(e.target.value);
  }, []);

  const handleQuick = useCallback((q) => {
    callGroq(q);
  }, [callGroq]);

  // Bubble component
  const Bubble = useCallback(({ msg }) => {
    const isUser = msg.role === "user";
    return (
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        style={{ display: "flex", justifyContent: isUser ? "flex-end" : "flex-start", marginBottom: 12 }}
      >
        {!isUser && (
          <div style={{ 
            width: 30, height: 30, borderRadius: "50%", 
            background: "linear-gradient(135deg,#4F9CD9,#2C6B9E)", 
            display: "flex", alignItems: "center", justifyContent: "center", 
            marginRight: 8, flexShrink: 0, marginTop: 2, fontSize: 16, color: "white" 
          }}>
            ⚕️
          </div>
        )}
        <div style={{
          maxWidth: "78%",
          padding: "12px 16px",
          borderRadius: isUser ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
          background: isUser ? "linear-gradient(135deg,#4F9CD9,#2C6B9E)" : "#F0F5FA",
          color: isUser ? "white" : "#1A2634",
          border: isUser ? "none" : "1px solid rgba(79,156,217,0.18)",
          boxShadow: isUser ? "0 4px 16px rgba(44,107,158,0.35)" : "0 2px 8px rgba(26,38,52,0.06)",
        }}>
          <p className="f-cormo" style={{ fontSize: 14, lineHeight: 1.75, whiteSpace: "pre-wrap" }}>{msg.text}</p>
        </div>
      </motion.div>
    );
  }, []);

  return (
    <>
      {/* Floating button */}
      <div style={{ position: "fixed", bottom: 28, right: 28, zIndex: 200 }}>
        {pulse && !open && (
          <motion.div
            animate={{ scale: [1, 1.6, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ position: "absolute", inset: -4, borderRadius: "50%", background: "rgba(79,156,217,0.35)" }}
          />
        )}

        {!open && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.5 }}
            style={{ 
              position: "absolute", right: 68, top: "50%", transform: "translateY(-50%)", whiteSpace: "nowrap",
              background: "#1A2634", color: "#F0F5FA", borderRadius: 4, padding: "6px 12px",
              pointerEvents: "none" 
            }}
          >
            <span className="f-cormo" style={{ fontSize: 13, letterSpacing: "0.05em" }}>Chat with Sofia</span>
            <div style={{ 
              position: "absolute", right: -5, top: "50%", transform: "translateY(-50%)", 
              width: 0, height: 0, borderTop: "5px solid transparent", 
              borderBottom: "5px solid transparent", borderLeft: "5px solid #1A2634" 
            }}/>
          </motion.div>
        )}

        <motion.button
          onClick={() => setOpen(!open)}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.93 }}
          style={{ 
            width: 58, height: 58, borderRadius: "50%", border: "none", cursor: "pointer",
            background: "linear-gradient(135deg,#7EB9E8,#A8D5E8)",
            boxShadow: "0 6px 28px rgba(44,107,158,0.55)",
            display: "flex", alignItems: "center", justifyContent: "center", position: "relative" 
          }}
        >
          <AnimatePresence mode="wait">
            {open ? (
              <motion.span 
                key="x" 
                initial={{ rotate: -90, opacity: 0 }} 
                animate={{ rotate: 0, opacity: 1 }} 
                exit={{ rotate: 90, opacity: 0 }} 
                transition={{ duration: 0.25 }}
                style={{ color: "white", fontSize: 22, lineHeight: 1 }}
              >
                ✕
              </motion.span>
            ) : (
              <motion.span 
                key="chat" 
                initial={{ rotate: 90, opacity: 0 }} 
                animate={{ rotate: 0, opacity: 1 }} 
                exit={{ rotate: -90, opacity: 0 }} 
                transition={{ duration: 0.25 }}
                style={{ fontSize: 26 }}
              >
                ⚕️
              </motion.span>
            )}
          </AnimatePresence>

          {!open && pulse && (
            <div style={{ 
              position: "absolute", top: 2, right: 2, width: 12, height: 12, borderRadius: "50%",
              background: "rgba(76, 175, 80, 0.8)", border: "2px solid white" 
            }}/>
          )}
        </motion.button>
      </div>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={chatContainerRef}
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: "fixed",
              bottom: 100, right: 28,
              width: "clamp(300px, 90vw, 400px)",
              height: "clamp(460px, 70vh, 580px)",
              zIndex: 199,
              display: "flex", flexDirection: "column",
              background: "#F0F5FA",
              borderRadius: 12,
              overflow: "hidden",
              boxShadow: "0 24px 80px rgba(26,38,52,0.22), 0 0 0 1px rgba(79,156,217,0.22)",
            }}
          >
            {/* Header */}
            <div style={{ 
              background: "linear-gradient(135deg,#1A2634 0%,#2C6B9E 100%)", 
              padding: "16px 20px",
              borderBottom: "1px solid rgba(79,156,217,0.35)", 
              flexShrink: 0 
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ 
                  width: 38, height: 38, borderRadius: "50%", 
                  background: "linear-gradient(135deg,#7EB9E8,#4F9CD9)",
                  display: "flex", alignItems: "center", justifyContent: "center", 
                  fontSize: 18, flexShrink: 0, color: "white",
                  boxShadow: "0 3px 12px rgba(79,156,217,0.45)" 
                }}>
                  ⚕️
                </div>
                <div style={{ flex: 1 }}>
                  <div className="f-serif" style={{ color: "#F0F5FA", fontSize: 15, lineHeight: 1 }}>Sofia</div>
                  <div className="f-cormo" style={{ color: "#7EB9E8", fontSize: 10, letterSpacing: "0.3em", marginTop: 3 }}>
                    MEDICAL RECEPTIONIST
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <motion.div 
                    animate={{ opacity: [1, 0.4, 1] }} 
                    transition={{ duration: 2, repeat: Infinity }}
                    style={{ width: 7, height: 7, borderRadius: "50%", background: "#4CAF50" }}
                  />
                  <span className="f-cormo" style={{ color: "rgba(240,245,250,0.55)", fontSize: 11 }}>Online</span>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div style={{ 
              flex: 1, overflowY: "auto", padding: "16px 16px 8px", 
              display: "flex", flexDirection: "column",
              scrollbarWidth: "thin", scrollbarColor: "#7EB9E8 transparent" 
            }}>
              {msgs.map((m, i) => (
                <Bubble key={i} msg={m} />
              ))}
              {loading && (
                <div style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 12 }}>
                  <div style={{ 
                    width: 30, height: 30, borderRadius: "50%", 
                    background: "linear-gradient(135deg,#4F9CD9,#2C6B9E)", 
                    display: "flex", alignItems: "center", justifyContent: "center", 
                    flexShrink: 0, marginTop: 2, fontSize: 16, color: "white" 
                  }}>
                    ⚕️
                  </div>
                  <TypingDots />
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick replies */}
            {msgs.length <= 1 && !loading && (
              <div style={{ padding: "0 12px 8px", display: "flex", flexWrap: "wrap", gap: 6 }}>
                {QUICK_REPLIES.map(q => (
                  <motion.button
                    key={q}
                    whileHover={{ scale: 1.03, borderColor: "#4F9CD9", color: "#2C6B9E" }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleQuick(q)}
                    className="f-cormo"
                    style={{ 
                      background: "transparent", border: "1px solid rgba(79,156,217,0.35)", 
                      color: "#1A2634", fontSize: 12, padding: "6px 12px", 
                      cursor: "pointer", borderRadius: 20, transition: "all 0.25s",
                      letterSpacing: "0.04em" 
                    }}
                  >
                    {q}
                  </motion.button>
                ))}
              </div>
            )}

            {/* Input area */}
            <div style={{ 
              padding: "12px 14px 14px", 
              borderTop: "1px solid rgba(79,156,217,0.18)", 
              background: "#FFFFFF", 
              flexShrink: 0 
            }}>
              <div style={{ 
                display: "flex", gap: 8, alignItems: "center", 
                background: "#F0F5FA",
                border: "1px solid rgba(79,156,217,0.25)", 
                borderRadius: 8, 
                padding: "4px 4px 4px 14px"
              }}>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={handleInputChange}
                  onKeyDown={handleKeyDown}
                  placeholder="Message Sofia..."
                  className="f-cormo"
                  style={{ 
                    flex: 1, background: "transparent", border: "none", outline: "none",
                    color: "#1A2634", fontSize: 14, lineHeight: 1.6, padding: "8px 0",
                    fontFamily: "'Cormorant Garamond',serif" 
                  }}
                />
                <motion.button
                  onClick={handleSend}
                  disabled={!input.trim() || loading}
                  whileHover={input.trim() && !loading ? { scale: 1.1 } : {}}
                  whileTap={input.trim() && !loading ? { scale: 0.9 } : {}}
                  style={{ 
                    width: 36, height: 36, borderRadius: 6, border: "none", 
                    cursor: input.trim() && !loading ? "pointer" : "not-allowed",
                    background: input.trim() && !loading 
                      ? "linear-gradient(135deg,#4F9CD9,#2C6B9E)" 
                      : "rgba(79,156,217,0.2)",
                    display: "flex", alignItems: "center", justifyContent: "center", 
                    flexShrink: 0,
                    transition: "background 0.3s", 
                    boxShadow: input.trim() && !loading ? "0 3px 12px rgba(44,107,158,0.4)" : "none" 
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path 
                      d="M22 2L11 13" 
                      stroke={input.trim() && !loading ? "white" : "rgba(79,156,217,0.5)"} 
                      strokeWidth="2" 
                      strokeLinecap="round"
                    />
                    <path 
                      d="M22 2L15 22L11 13L2 9L22 2Z" 
                      stroke={input.trim() && !loading ? "white" : "rgba(79,156,217,0.5)"} 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.button>
              </div>
              <p className="f-cormo" style={{ 
                color: "#1A2634", fontSize: 10, 
                textAlign: "center", marginTop: 8, letterSpacing: "0.08em", opacity: 0.5
              }}>
                Powered by Groq · Medical Concierge
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
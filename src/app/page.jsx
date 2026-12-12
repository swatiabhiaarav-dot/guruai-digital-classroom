"use client";
import React, { useState } from "react";
import { BookOpen, Mic, Send, Sparkles, Users, CheckCircle2 } from "lucide-react";

export default function GuruAIClassroom() {
  const [lang, setLang] = useState("Hinglish");
  const [doubt, setDoubt] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "AI Teacher (Prof. Aarav)",
      text: "Namaste bachchon! Aaj hum Projectile Motion ka Range formula derive karenge. Koi doubt ho toh neeche poochiye!",
    },
  ]);

  const askDoubt = (e) => {
    e.preventDefault();
    if (!doubt.trim()) return;
    const reply =
      lang === "Hindi"
        ? `बहुत अच्छा प्रश्न! "${doubt}" को हल करने के लिए हम क्षैतिज वेग u·cos(θ) को स्थिर रखते हैं।`
        : lang === "English"
        ? `Great question! To solve "${doubt}", we keep horizontal velocity u·cos(θ) constant throughout flight.`
        : `Bahut badhiya sawal! "${doubt}" ke liye dekho—horizontal velocity u·cos(θ) constant rehti hai, isliye Range R = u²sin(2θ)/g.`;

    setMessages((prev) => [
      ...prev,
      { sender: "You", text: doubt },
      { sender: "AI Teacher (Prof. Aarav)", text: reply },
    ]);
    setDoubt("");
  };

  return (
    <main className="min-h-screen p-4 md:p-8 max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-600">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold">GuruAI Bharat — Live Digital Classroom</h1>
            <p className="text-xs text-slate-400">Class 6–12 • IIT JEE • NEET • NDA/SSB • SSC & UPSC</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1.5 rounded-full">
            <Users className="w-3.5 h-3.5" /> 98 / 100 Live Students
          </span>
          {["Hinglish", "Hindi", "English"].map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                lang === l ? "bg-indigo-600 text-white" : "bg-slate-900 text-slate-400 hover:text-white"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </header>

      {/* Classroom Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* AI Teacher + Interactive Whiteboard */}
        <section className="md:col-span-2 space-y-4">
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" /> AI Interactive Whiteboard (Synced)
              </span>
              <span className="text-xs text-slate-400">HeyGen Avatar Stream • {lang}</span>
            </div>

            <div className="rounded-xl bg-slate-950 border border-slate-800 p-6 min-h-[260px] flex flex-col justify-between">
              <div className="space-y-3">
                <p className="text-sm text-amber-400 font-mono">Topic: IIT JEE Physics — Projectile Motion</p>
                <div className="p-4 rounded-lg bg-slate-900/80 border border-slate-800 font-mono text-sm space-y-2">
                  <p>1. Horizontal Velocity: vₓ = u · cos(θ) = constant</p>
                  <p>2. Time of Flight: T = (2u · sin(θ)) / g</p>
                  <p className="text-emerald-400 font-bold">3. Horizontal Range: R = (u² · sin(2θ)) / g</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-400 pt-4">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Attendance auto-marked • Next class: NEET Biology at 03:00 PM
              </div>
            </div>
          </div>
        </section>

        {/* Live Doubt Solving Chat */}
        <section className="rounded-2xl bg-slate-900 border border-slate-800 p-4 flex flex-col justify-between h-[420px]">
          <div className="space-y-3 overflow-y-auto pr-1">
            <h2 className="text-sm font-semibold border-b border-slate-800 pb-2">
              Real-Time AI Doubt Solver
            </h2>
            {messages.map((m, i) => (
              <div
                key={i}
                className={`p-3 rounded-xl text-xs leading-relaxed ${
                  m.sender === "You"
                    ? "bg-indigo-600/20 border border-indigo-500/30 ml-4"
                    : "bg-slate-800/80 mr-4"
                }`}
              >
                <p className="font-semibold text-indigo-300 mb-1">{m.sender}</p>
                <p>{m.text}</p>
              </div>
            ))}
          </div>

          <form onSubmit={askDoubt} className="flex gap-2 pt-3 border-t border-slate-800">
            <input
              value={doubt}
              onChange={(e) => setDoubt(e.target.value)}
              placeholder={`Ask doubt in ${lang}...`}
              className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-indigo-500"
            />
            <button
              type="submit"
              className="p-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white"
              aria-label="Send doubt"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}

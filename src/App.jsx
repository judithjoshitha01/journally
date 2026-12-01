
import { useState } from "react";
import {
  Plus, Search, Sparkles, Heart, ArrowRight,
  LayoutTemplate, NotebookPen, Flower2, X,
  BookOpen, MoreHorizontal
} from "lucide-react";
import JournalEditor from "./JournalEditor";

const templates = [
  { name: "Vintage Diary", emoji: "🌷", type: "Vintage", color: "#e9d8bb" },
  { name: "Pink Memories", emoji: "🎀", type: "Coquette", color: "#f3dce0" },
  { name: "Daily Notes", emoji: "☁️", type: "Minimal", color: "#e8e4d9" },
  { name: "Dreamy Journal", emoji: "🦋", type: "Pastel", color: "#e4dff0" },
];

export default function App() {
  const [journals, setJournals] = useState([
    { title: "My Little Memories", date: "November 28, 2026", color: "#e9d8bb", type: "Free Canvas" },
    { title: "Daily Thoughts", date: "November 25, 2026", color: "#f3dce0", type: "Notebook" },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [journalName, setJournalName] = useState("");
  const [journalType, setJournalType] = useState("Free Canvas");
  const [activeJournal, setActiveJournal] = useState(null);

  const openJournal = (journal) => {
    setActiveJournal(journal);
    setShowModal(false);
  };

  const createJournal = () => {
    if (!journalName.trim()) return;

    const newJournal = {
      id: crypto.randomUUID(),
      title: journalName.trim(),
      date: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
      color: "#e9d8bb",
      type: journalType,
    };

    setJournals((previous) => [newJournal, ...previous]);
    setJournalName("");
    openJournal(newJournal);
  };

  if (activeJournal) {
    return (
      <JournalEditor
        journal={activeJournal}
        onBack={() => setActiveJournal(null)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#faf5ee] text-[#59483e]">
      {/* NAVBAR */}
      <header className="sticky top-0 z-40 border-b border-[#eaded0] bg-[#fffaf5]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-3">
            <span className="text-3xl">📖</span>
            <div>
              <h1 className="font-serif text-2xl italic">
                Journally<span className="text-[#bd8584]">♡</span>
              </h1>
              <p className="text-[10px] text-[#a58e7e]">
                Your little creative space
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-9 text-sm md:flex">
            <a href="#home" className="text-[#bd8584]">Home</a>
            <a href="#journals" className="hover:text-[#bd8584]">My Journals</a>
            <a href="#templates" className="hover:text-[#bd8584]">Templates</a>
          </nav>

          <div className="flex items-center gap-4">
            <Search size={20} />
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e9c6b9]">
              J
            </div>
          </div>
        </div>
      </header>

      <main id="home" className="mx-auto max-w-7xl px-6">
        {/* HERO */}
        <section className="mt-8 grid items-center gap-8 overflow-hidden rounded-3xl bg-[#f1e3d6] px-8 py-12 md:grid-cols-2 md:px-16 md:py-16">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-bold tracking-[2px] text-[#b17e70]">
              A LITTLE SPACE JUST FOR YOU
            </div>

            <h2 className="mt-6 font-serif text-4xl leading-tight md:text-6xl">
              Your thoughts,
              <br />
              your <span className="italic text-[#b77778]">little masterpiece.</span>
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-[#877366]">
              Collect memories, play with colours, add little decorations
              and create pages that feel like you.
            </p>

            <button
              onClick={() => setShowModal(true)}
              className="mt-7 flex items-center gap-2 rounded-full bg-[#bd8584] px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#a96f70]"
            >
              <Plus size={19} /> Create New Journal
            </button>
          </div>

          <div className="relative mx-auto flex h-[300px] w-full max-w-sm items-center justify-center">
            <div className="absolute h-64 w-48 -rotate-9 bg-[#dcb8a8] shadow-xl" />
            <div className="relative flex h-64 w-48 rotate-5 flex-col items-center bg-[#fffaf0] px-5 py-7 text-center shadow-xl">
              <span className="text-3xl">🌼</span>
              <p className="mt-3 text-[10px] tracking-widest text-[#a57e70]">
                A LITTLE REMINDER
              </p>
              <h3 className="mt-1 font-serif text-3xl leading-snug">
                Make time for the little things ♡
              </h3>
              <div className="mt-5 h-px w-20 bg-[#c9a18d]" />
              <p className="mt-4 text-[9px] text-[#a47e6a]">
                collect moments, not things
              </p>
            </div>
            <span className="absolute right-2 top-3 text-3xl">🌷</span>
            <span className="absolute bottom-5 left-2 text-4xl text-[#bd8584]">♡</span>
            <span className="absolute left-5 top-8 text-3xl text-[#b98e5e]">✦</span>
          </div>
        </section>

        {/* QUICK ACTIONS */}
        <section className="py-16">
          <div className="mb-7">
            <p className="text-[10px] font-bold tracking-[2px] text-[#b17e70]">
              LET YOUR CREATIVITY FLOW
            </p>
            <h2 className="mt-2 font-serif text-3xl">
              Where would you like to begin?
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-4 rounded-2xl border border-[#efe3d7] bg-[#fffdf9] p-5 text-left transition hover:-translate-y-1 hover:shadow-md"
            >
              <span className="rounded-xl bg-[#f8e1d5] p-3">
                <NotebookPen />
              </span>
              <span className="flex-1">
                <strong className="block text-sm">Start from scratch</strong>
                <small className="mt-1 block text-xs text-[#a18b7b]">
                  Create your own journal page
                </small>
              </span>
              <ArrowRight size={18} />
            </button>

            <a
              href="#templates"
              className="flex items-center gap-4 rounded-2xl border border-[#efe3d7] bg-[#fffdf9] p-5 transition hover:-translate-y-1 hover:shadow-md"
            >
              <span className="rounded-xl bg-[#e9e2f2] p-3">
                <LayoutTemplate />
              </span>
              <span className="flex-1">
                <strong className="block text-sm">Explore templates</strong>
                <small className="mt-1 block text-xs text-[#a18b7b]">
                  Find your favourite aesthetic
                </small>
              </span>
              <ArrowRight size={18} />
            </a>

            <a
              href="#journals"
              className="flex items-center gap-4 rounded-2xl border border-[#efe3d7] bg-[#fffdf9] p-5 transition hover:-translate-y-1 hover:shadow-md"
            >
              <span className="rounded-xl bg-[#e4eadc] p-3">
                <Heart />
              </span>
              <span className="flex-1">
                <strong className="block text-sm">My collections</strong>
                <small className="mt-1 block text-xs text-[#a18b7b]">
                  Visit your saved memories
                </small>
              </span>
              <ArrowRight size={18} />
            </a>
          </div>
        </section>

        {/* TEMPLATES */}
        <section id="templates" className="scroll-mt-28 pb-16">
          <div className="mb-7">
            <p className="text-[10px] font-bold tracking-[2px] text-[#b17e70]">
              A LITTLE INSPIRATION
            </p>
            <h2 className="mt-2 font-serif text-3xl">Pick your aesthetic</h2>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {templates.map((template) => (
              <button
                key={template.name}
                onClick={() => {
                  setJournalName(template.name);
                  setJournalType("Free Canvas");
                  setShowModal(true);
                }}
                className="group text-left"
              >
                <div
                  className="relative flex h-48 items-center justify-center overflow-hidden rounded-xl transition group-hover:-translate-y-1"
                  style={{ backgroundColor: template.color }}
                >
                  <span className="absolute right-4 top-3 text-2xl">
                    {template.emoji}
                  </span>
                  <div className="flex h-36 w-32 -rotate-3 flex-col items-center justify-center bg-[#fffaf1] p-3 text-center shadow-lg">
                    <span className="text-[9px] tracking-widest text-[#a78a76]">
                      LITTLE MOMENTS
                    </span>
                    <h3 className="mt-5 font-serif text-lg">{template.name}</h3>
                    <span className="mt-4 text-sm text-[#bc8a7c]">♡ ✿ ✧</span>
                  </div>
                  <span className="absolute bottom-3 left-3 rounded-full bg-white/80 px-3 py-1 text-[10px]">
                    {template.type}
                  </span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <strong className="text-xs">{template.name}</strong>
                  <ArrowRight size={15} className="text-[#b77778]" />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* MY JOURNALS */}
        <section id="journals" className="scroll-mt-28 pb-16">
          <div className="mb-7 flex items-end justify-between">
            <div>
              <p className="text-[10px] font-bold tracking-[2px] text-[#b17e70]">
                YOUR PERSONAL COLLECTION
              </p>
              <h2 className="mt-2 font-serif text-3xl">Recently created</h2>
            </div>
            <span className="text-xs text-[#a18b7b]">
              {journals.length} journals
            </span>
          </div>

          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {journals.map((journal) => (
              <div key={journal.id || journal.title} className="group">
                <button
                  onClick={() => openJournal(journal)}
                  className="relative flex h-48 w-full flex-col items-center justify-center rounded-xl p-5 text-center transition group-hover:-translate-y-1"
                  style={{ backgroundColor: journal.color }}
                >
                  <span className="text-2xl text-[#a67c76]">♡</span>
                  <h3 className="mt-3 font-serif text-lg">{journal.title}</h3>
                  <small className="mt-2 text-[10px] italic">made with love</small>
                  <span className="absolute bottom-3 right-4 text-xl">✿</span>
                </button>
                <div className="flex items-center justify-between pt-3">
                  <div>
                    <strong className="block text-xs">{journal.title}</strong>
                    <small className="mt-1 block text-[10px] text-[#a18b7b]">
                      {journal.date}
                    </small>
                  </div>
                  <button
                    onClick={() => openJournal(journal)}
                    aria-label="Open journal"
                  >
                    <MoreHorizontal size={20} />
                  </button>
                </div>
              </div>
            ))}

            <button
              onClick={() => setShowModal(true)}
              className="flex min-h-48 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-[#cdb7a6] bg-[#fffaf5] text-[#a78475] transition hover:bg-[#f5e9df]"
            >
              <Plus size={30} />
              <strong className="text-xs">Create another journal</strong>
              <small className="text-[10px]">Your next masterpiece awaits</small>
            </button>
          </div>
        </section>
      </main>

      <footer className="mt-10 border-t border-[#eaded0] py-10 text-center">
        <h2 className="font-serif text-2xl italic text-[#b77778]">Journally ♡</h2>
        <p className="mt-2 text-xs text-[#a18b7b]">
          Made for your memories, dreams and little moments.
        </p>
        <Flower2 className="mx-auto mt-4 text-[#bd8584]" size={20} />
      </footer>

      {/* CREATE JOURNAL MODAL */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#42352e]/60 p-5 backdrop-blur-sm"
          onClick={() => setShowModal(false)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl bg-[#fffaf3] p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowModal(false)}
              className="absolute right-5 top-5 text-[#927d6c]"
              aria-label="Close"
            >
              <X size={22} />
            </button>

            <div className="mb-5 text-center">
              <span className="text-4xl">📔</span>
              <p className="mt-4 text-[10px] font-bold tracking-[2px] text-[#b17e70]">
                A NEW LITTLE BEGINNING
              </p>
              <h2 className="mt-2 font-serif text-3xl">Create your journal</h2>
              <p className="mt-2 text-xs text-[#9d8878]">
                Give your new creative space a name.
              </p>
            </div>

            <input
              autoFocus
              value={journalName}
              onChange={(e) => setJournalName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && createJournal()}
              placeholder="e.g. My December Memories"
              className="mb-6 w-full rounded-xl border border-[#e7d5c6] bg-white p-3 text-sm outline-none focus:border-[#bd8584]"
            />

            <label className="text-xs font-semibold">Choose your page style</label>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {["Free Canvas", "Notebook"].map((mode) => (
                <button
                  key={mode}
                  onClick={() => setJournalType(mode)}
                  className={`rounded-xl border p-3 text-xs transition ${
                    journalType === mode
                      ? "border-[#bd8584] bg-[#f3e2dc]"
                      : "border-[#e7d5c6] bg-white"
                  }`}
                >
                  {mode === "Free Canvas" ? "🎨" : "📖"} {mode}
                </button>
              ))}
            </div>

            <button
              onClick={createJournal}
              disabled={!journalName.trim()}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#bd8584] py-3.5 text-sm font-semibold text-white transition hover:bg-[#a96f70] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Create my journal <Heart size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

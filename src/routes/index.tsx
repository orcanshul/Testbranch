import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/")({
  component: Index,
});

const BOOT_LINES = [
  "> ANSHUL//OS v9.3.1 cold-start ...... OK",
  "> mounting /dev/cortex .............. OK",
  "> handshake w/ orbital relay ........ OK",
  "> decrypting carbon signature ....... OK",
  "> identity: ANSHUL KULKARNI [verified]",
  "> awaiting operator input_",
];

function Scanlines() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-50 mix-blend-overlay opacity-40"
      style={{
        backgroundImage:
          "repeating-linear-gradient(0deg, rgba(0,255,200,0.08) 0 1px, transparent 1px 3px)",
      }}
    />
  );
}

function Oscilloscope() {
  const [t, setT] = useState(0);
  useEffect(() => {
    let raf = 0;
    const loop = () => {
      setT((p) => p + 0.06);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  const pts = Array.from({ length: 80 }, (_, i) => {
    const x = (i / 79) * 300;
    const y =
      40 +
      Math.sin(i * 0.3 + t) * 18 +
      Math.sin(i * 0.9 + t * 2) * 6 +
      Math.cos(i * 0.15 + t * 0.4) * 4;
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 300 80" className="w-full h-20">
      <rect width="300" height="80" fill="#020a08" />
      {Array.from({ length: 8 }).map((_, i) => (
        <line key={i} x1="0" x2="300" y1={i * 10} y2={i * 10} stroke="#0f3" strokeOpacity="0.1" />
      ))}
      <polyline points={pts} fill="none" stroke="#3fffb0" strokeWidth="1.4" />
    </svg>
  );
}

function GlitchText({ text }: { text: string }) {
  return (
    <span className="relative inline-block">
      <span className="relative z-10">{text}</span>
      <span
        aria-hidden
        className="absolute inset-0 text-[#ff2bd6] mix-blend-screen translate-x-[2px] -translate-y-[1px] opacity-70 animate-pulse"
      >
        {text}
      </span>
      <span
        aria-hidden
        className="absolute inset-0 text-[#00fff0] mix-blend-screen -translate-x-[2px] translate-y-[1px] opacity-70"
      >
        {text}
      </span>
    </span>
  );
}

function BootTerminal() {
  const [lines, setLines] = useState<string[]>([]);
  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      setLines((p) => [...p, BOOT_LINES[i]]);
      i++;
      if (i >= BOOT_LINES.length) clearInterval(id);
    }, 380);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="border border-[#1a4] bg-black/70 p-4 font-mono text-[12px] text-[#7fffb0] shadow-[0_0_40px_rgba(0,255,140,0.15)_inset]">
      <div className="mb-2 flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-[#3fffb0]/60">
        <span className="h-2 w-2 rounded-full bg-[#3fffb0] animate-pulse" />
        tty/anshul.kernel
      </div>
      {lines.map((l, idx) => (
        <div key={idx}>{l}</div>
      ))}
    </div>
  );
}

function DraggablePanel({
  title,
  initial,
  children,
}: {
  title: string;
  initial: { x: number; y: number };
  children: React.ReactNode;
}) {
  const [pos, setPos] = useState(initial);
  const drag = useRef<{ dx: number; dy: number } | null>(null);
  return (
    <div
      className="absolute w-[280px] border border-[#ff2bd6]/40 bg-[#0a0218]/90 backdrop-blur-sm shadow-[0_0_30px_rgba(255,43,214,0.25)]"
      style={{ left: pos.x, top: pos.y }}
    >
      <div
        onPointerDown={(e) => {
          drag.current = { dx: e.clientX - pos.x, dy: e.clientY - pos.y };
          (e.target as HTMLElement).setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          setPos({ x: e.clientX - drag.current.dx, y: e.clientY - drag.current.dy });
        }}
        onPointerUp={() => (drag.current = null)}
        className="cursor-move border-b border-[#ff2bd6]/40 bg-[#ff2bd6]/10 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.3em] text-[#ff2bd6]"
      >
        ⌖ {title}
      </div>
      <div className="p-3 font-mono text-[11px] text-[#ffb0f0]">{children}</div>
    </div>
  );
}

function Index() {
  const [entropy, setEntropy] = useState("");
  useEffect(() => {
    const id = setInterval(() => {
      setEntropy(
        Array.from({ length: 32 }, () =>
          Math.floor(Math.random() * 16).toString(16),
        ).join(""),
      );
    }, 120);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#02050a] text-[#cfe9ff] font-mono">
      <Scanlines />
      {/* radial grid bg */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,255,200,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,200,0.18) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />

      {/* top bar */}
      <header className="relative z-10 flex items-center justify-between border-b border-[#0f3]/30 px-6 py-3 text-[10px] uppercase tracking-[0.4em] text-[#7fffb0]">
        <span>◢ anshul-net // sector 7G</span>
        <span className="hidden md:inline">orbit: 412.88 km · drift 0.0021°</span>
        <Link
          to="/login"
          className="border border-[#3fffb0] px-3 py-1 hover:bg-[#3fffb0] hover:text-black transition"
        >
          ▸ jack in
        </Link>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-6 py-12">
        {/* hero */}
        <section className="grid gap-8 md:grid-cols-[1.2fr_1fr] items-start">
          <div>
            <div className="text-[10px] uppercase tracking-[0.5em] text-[#ff2bd6]">
              biometric dossier · 0x-ANK
            </div>
            <h1 className="mt-4 text-5xl md:text-7xl font-black leading-[0.9] tracking-tight">
              <GlitchText text="ANSHUL" />
              <br />
              <GlitchText text="KULKARNI" />
            </h1>
            <p className="mt-6 max-w-md text-sm text-[#7fffb0]/80">
              An unverified operator transmitting from a folded-paper city.
              Half cartographer, half signal ghost. Currently mapping the
              quieter frequencies of the inner solar system.
            </p>
            <div className="mt-6 flex items-center gap-3 text-[10px]">
              <span className="border border-[#3fffb0]/40 px-2 py-1 text-[#3fffb0]">
                STATUS: AWAKE
              </span>
              <span className="border border-[#ff2bd6]/40 px-2 py-1 text-[#ff2bd6]">
                CARRIER: lossy
              </span>
              <span className="border border-white/20 px-2 py-1">
                ENTROPY: {entropy.slice(0, 8)}
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <BootTerminal />
            <div className="border border-[#3fffb0]/30 bg-black/60 p-3">
              <div className="mb-2 text-[10px] uppercase tracking-[0.3em] text-[#3fffb0]/60">
                carrier wave ▌ live
              </div>
              <Oscilloscope />
            </div>
          </div>
        </section>

        {/* weird stat strip */}
        <section className="mt-16 grid grid-cols-2 md:grid-cols-4 border border-[#0f3]/30 divide-x divide-[#0f3]/30">
          {[
            { k: "lat", v: "18.5204° N" },
            { k: "thoughts/sec", v: "2.71828" },
            { k: "favorite hex", v: "#3fffb0" },
            { k: "cat threshold", v: "EXCEEDED" },
          ].map((s) => (
            <div key={s.k} className="p-4">
              <div className="text-[10px] uppercase tracking-[0.3em] text-[#7fffb0]/60">
                {s.k}
              </div>
              <div className="mt-2 text-lg text-[#cfe9ff]">{s.v}</div>
            </div>
          ))}
        </section>

        {/* dossier + ascii */}
        <section className="mt-16 grid gap-6 md:grid-cols-2">
          <div className="border border-[#3fffb0]/30 bg-black/50 p-5">
            <div className="text-[10px] uppercase tracking-[0.4em] text-[#3fffb0]">
              ▣ dossier.txt
            </div>
            <ul className="mt-4 space-y-2 text-sm">
              <li>// builds small machines for very specific feelings.</li>
              <li>// reads old radio manuals as bedtime stories.</li>
              <li>// keeps a notebook of stray cat sightings.</li>
              <li>// answers all questions with another question.</li>
            </ul>
          </div>
          <pre className="overflow-hidden border border-[#ff2bd6]/30 bg-black/50 p-5 text-[10px] leading-tight text-[#ff2bd6]">
{`     .--.
    |o_o |     // transmission window
    |:_/ |     // do not align the antenna
   //   \\ \\    // with the moon. trust me.
  (|     | )
 /'\\_   _/'\\
 \\___)=(___/`}
          </pre>
        </section>

        {/* contact panel */}
        <section className="mt-20 text-center">
          <div className="text-[10px] uppercase tracking-[0.4em] text-[#7fffb0]/60">
            secure channel
          </div>
          <h2 className="mt-2 text-3xl">
            <GlitchText text="// authenticate to continue" />
          </h2>
          <Link
            to="/login"
            className="mt-6 inline-block border border-[#ff2bd6] px-8 py-3 text-sm uppercase tracking-[0.4em] text-[#ff2bd6] hover:bg-[#ff2bd6] hover:text-black transition"
          >
            initiate handshake
          </Link>
        </section>
      </main>

      {/* draggable floating panels (the strange components) */}
      <DraggablePanel title="orbital ping" initial={{ x: 30, y: 480 }}>
        <div>▸ relay-04: 312ms</div>
        <div>▸ relay-11: 188ms</div>
        <div>▸ relay-∞ : ████</div>
        <div className="mt-2 text-[#ff2bd6]/70">drag me. i don't mind.</div>
      </DraggablePanel>
      <DraggablePanel title="cat detector" initial={{ x: 0, y: 0 }}>
        <div>signal strength: 91%</div>
        <div className="my-2 h-1 w-full bg-[#ff2bd6]/20">
          <div className="h-full w-[91%] bg-[#ff2bd6]" />
        </div>
        <div>last meow: 00:00:07 ago</div>
      </DraggablePanel>

      <footer className="relative z-10 border-t border-[#0f3]/30 px-6 py-4 text-center text-[10px] uppercase tracking-[0.4em] text-[#7fffb0]/50">
        © anshul.kulkarni — transmitted via copper, hope, &amp; lukewarm tea
      </footer>
    </div>
  );
}

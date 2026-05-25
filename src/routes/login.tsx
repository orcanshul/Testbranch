import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

function LoginPage() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      if (session) nav({ to: "/vault" });
    });
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) nav({ to: "/vault" });
    });
    return () => sub.subscription.unsubscribe();
  }, [nav]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setLoading(true);
    const fn =
      mode === "signin"
        ? supabase.auth.signInWithPassword({ email, password })
        : supabase.auth.signUp({
            email,
            password,
            options: { emailRedirectTo: window.location.origin + "/vault" },
          });
    const { error } = await fn;
    setLoading(false);
    if (error) setErr(error.message);
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#02050a] font-mono text-[#cfe9ff] flex items-center justify-center px-4">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,255,200,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,200,0.18) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-50 mix-blend-overlay opacity-40"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(0,255,200,0.08) 0 1px, transparent 1px 3px)",
        }}
      />

      <form
        onSubmit={submit}
        className="relative z-10 w-full max-w-md border border-[#3fffb0]/40 bg-black/70 p-6 shadow-[0_0_60px_rgba(63,255,176,0.2)]"
      >
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-[#3fffb0]">
          <span className="h-2 w-2 rounded-full bg-[#3fffb0] animate-pulse" />
          secure terminal // auth.handshake
        </div>
        <h1 className="mt-4 text-2xl">
          {mode === "signin" ? "▸ identify yourself" : "▸ register new operator"}
        </h1>
        <p className="mt-1 text-xs text-[#7fffb0]/70">
          access classified payload. failure logs to /dev/null.
        </p>

        <label className="mt-6 block text-[10px] uppercase tracking-[0.3em] text-[#7fffb0]/70">
          callsign (email)
        </label>
        <input
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1 w-full border border-[#3fffb0]/40 bg-black/50 px-3 py-2 text-sm outline-none focus:border-[#3fffb0]"
        />

        <label className="mt-4 block text-[10px] uppercase tracking-[0.3em] text-[#7fffb0]/70">
          cipher key
        </label>
        <input
          required
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={6}
          className="mt-1 w-full border border-[#3fffb0]/40 bg-black/50 px-3 py-2 text-sm outline-none focus:border-[#3fffb0]"
        />

        {err && (
          <div className="mt-3 border border-[#ff2bd6]/60 bg-[#ff2bd6]/10 px-3 py-2 text-xs text-[#ff2bd6]">
            ✕ {err}
          </div>
        )}

        <button
          disabled={loading}
          className="mt-6 w-full border border-[#3fffb0] py-2 text-sm uppercase tracking-[0.4em] text-[#3fffb0] hover:bg-[#3fffb0] hover:text-black transition disabled:opacity-40"
        >
          {loading ? "transmitting..." : mode === "signin" ? "jack in" : "create operator"}
        </button>

        <button
          type="button"
          onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
          className="mt-3 w-full text-[10px] uppercase tracking-[0.3em] text-[#ff2bd6] hover:underline"
        >
          {mode === "signin" ? "no operator id? register →" : "already registered? sign in →"}
        </button>
      </form>
    </div>
  );
}
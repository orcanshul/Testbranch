import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/vault")({
  component: VaultPage,
});

function VaultPage() {
  const nav = useNavigate();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) nav({ to: "/login" });
      else setReady(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      if (!session) nav({ to: "/login" });
    });
    return () => sub.subscription.unsubscribe();
  }, [nav]);

  if (!ready) return null;

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#02050a] font-mono text-[#cfe9ff] flex flex-col items-center justify-center px-4 py-10">
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-50 mix-blend-overlay opacity-40"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(0,255,200,0.08) 0 1px, transparent 1px 3px)",
        }}
      />
      <div className="text-[10px] uppercase tracking-[0.4em] text-[#3fffb0]">
        ▸ payload decrypted // classification: feline
      </div>
      <h1 className="mt-3 text-3xl md:text-5xl font-black">
        <span className="text-[#ff2bd6]">/// </span>BEHOLD<span className="text-[#3fffb0]">.</span>
      </h1>
      <div className="mt-6 border-2 border-[#3fffb0]/60 p-2 shadow-[0_0_60px_rgba(63,255,176,0.35)]">
        <img
          src="https://media.tenor.com/x8v1oNUOmg4AAAAd/cat-space.gif"
          alt="cat in space"
          className="block max-h-[60vh]"
        />
      </div>
      <p className="mt-4 text-xs text-[#7fffb0]/70">
        transmission authentic. do not feed the cat past midnight (UTC).
      </p>
      <button
        onClick={async () => {
          await supabase.auth.signOut();
          nav({ to: "/" });
        }}
        className="mt-6 border border-[#ff2bd6] px-5 py-2 text-[10px] uppercase tracking-[0.4em] text-[#ff2bd6] hover:bg-[#ff2bd6] hover:text-black transition"
      >
        ▸ disconnect
      </button>
    </div>
  );
}
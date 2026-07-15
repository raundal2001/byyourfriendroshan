import { FinalScene } from "@/components/sections/FinalScene";
import { FutureLetter } from "@/components/sections/FutureLetter";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Loader } from "@/components/sections/Loader";
import { NewChapter } from "@/components/sections/NewChapter";
import { Reasons } from "@/components/sections/Reasons";
import { ThingsIllMiss } from "@/components/sections/ThingsIllMiss";
import { WorldMap } from "@/components/sections/WorldMap";
import { createFileRoute } from "@tanstack/react-router";
import { FormEvent, useState } from "react";

export const Route = createFileRoute("/")({
  component: Index,
});

const PASSWORD = "17072026@OVEEDD";

function Index() {
  const [loaded, setLoaded] = useState(false);
  const [accessGranted, setAccessGranted] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (password.trim() === PASSWORD) {
      setAccessGranted(true);
      setError("");
    } else {
      setError("Incorrect password. Please try again.");
    }
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden" style={{ background: "#07111F" }}>
      <Loader onDone={() => setLoaded(true)} />

      {loaded && (
        <>
          {!accessGranted ? (
            <div className="flex min-h-screen items-center justify-center px-6 py-12">
              <form
                onSubmit={handleSubmit}
                className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-950/80 p-8 shadow-soft"
              >
                <h1 className="mb-6 text-3xl font-semibold text-white">Enter password to continue</h1>
                <label className="mb-2 block text-sm font-medium text-neutral-300">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="mb-4 w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-white/40 focus:ring-2 focus:ring-white/10"
                  placeholder="Enter secret code"
                  autoFocus
                />
                {error && <p className="mb-4 text-sm text-rose-400">{error}</p>}
                <button
                  type="submit"
                  className="w-full rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
                >
                  Unlock
                </button>
              </form>
            </div>
          ) : (
            <>
              <Hero />
              <Gallery />
              <ThingsIllMiss />
              <NewChapter />
              <Reasons />
              <WorldMap />
              <FutureLetter />
              <FinalScene />
            </>
          )}
        </>
      )}
    </main>
  );
}

import { useState, useSyncExternalStore } from "react";
import { Mail } from "lucide-react";
import LoadingScreen from "./pages/LoadingScreen";
import Desktop from "./components/Desktop";
import "./App.css";

// Check height too so rotating a phone doesn't unlock the desktop.
const desktopView = window.matchMedia(
  "(min-width: 768px) and (pointer: fine) and (hover: hover), " +
    "(min-width: 768px) and (min-height: 600px) and (orientation: landscape)",
);

function subscribe(onChange) {
  desktopView.addEventListener("change", onChange);
  return () => desktopView.removeEventListener("change", onChange);
}

function App() {
  const supported = useSyncExternalStore(subscribe, () => desktopView.matches);
  if (supported) return <Portfolio />;

  return (
    <div className="flex h-dvh flex-col overflow-y-auto bg-[#1E1E1E] text-center text-white">
      <main className="m-auto max-w-md px-6 py-8">
        <img
          src="/D-logo.png"
          alt=""
          className="mx-auto mb-5 size-25 object-contain"
        />
        <h1 className="text-2xl font-bold text-[var(--terminal-green)]">
          Darshan’s Portfolio
        </h1>
        <p className="mt-4 text-lg">
          For the best experience, please open this portfolio on a desktop or
          laptop.
        </p>
        <p className="mt-3 text-neutral-300">
          On a tablet? Rotate it to landscape mode.
        </p>
      </main>
      <footer className="border-t border-green-950 px-3 py-6">
        <a
          className="inline-flex items-center gap-2 break-all text-[var(--terminal-green)] underline underline-offset-4"
          href="mailto:darshanrami.152@gmail.com"
        >
          <Mail aria-hidden="true" className="size-5 shrink-0" />
          darshanrami.152@gmail.com
        </a>
      </footer>
    </div>
  );
}

function Portfolio() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  return (
    <div className="App">
      <div className="crt-overlay">
        <div className="scanline"></div>
      </div>
      {isLoading ? (
        <LoadingScreen onComplete={handleLoadingComplete} />
      ) : (
        <Desktop />
      )}
    </div>
  );
}

export default App;

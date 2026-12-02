import { ControlCenter } from "@/components/desktop/ControlCenter";
import { DesktopShell } from "@/components/desktop/DesktopShell";
import { Spotlight } from "@/components/desktop/Spotlight";
import { GlobalShortcuts } from "@/components/GlobalShortcuts";
import { MobileShell } from "@/components/mobile/MobileShell";
import { MotionRoot } from "@/components/ui/MotionRoot";
import { ThemeSync } from "@/components/ui/ThemeSync";
import { PhotoLightbox } from "@/components/widgets/PhotoLightbox";

export default function Home() {
  return (
    <MotionRoot>
      <ThemeSync />
      <a
        href="#konten"
        className="sr-only z-[200] rounded-full bg-ink px-4 py-3 font-mono text-xs text-paper focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Langsung ke konten
      </a>

      <h1 className="sr-only">Semarang OS: Kota yang Menumpuk Dirinya</h1>

      <main id="konten">
        <div className="hidden md:block">
          <DesktopShell />
        </div>
        <div className="md:hidden">
          <MobileShell />
        </div>
      </main>

      <GlobalShortcuts />
      <ControlCenter />
      <Spotlight />
      <PhotoLightbox />
    </MotionRoot>
  );
}

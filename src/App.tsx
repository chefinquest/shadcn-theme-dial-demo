import { useState } from "react"
import { ArrowRightLeft, BookOpen, CheckCircle2, Palette, ScanLine } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

type DialTheme = "device" | "sketch"

const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"]

const themeCopy: Record<DialTheme, { label: string; short: string; note: string }> = {
  device: {
    label: "Dark device",
    short: "Rendered sci‑fi keypad",
    note: "Same shell, keys, display, and screws — styled with gradients, glow, and hard shadows.",
  },
  sketch: {
    label: "Blue sketch",
    short: "Ballpoint concept drawing",
    note: "Same component anatomy — styled with ink tokens, imperfect borders, paper texture, and hatch marks.",
  },
}

function Dial({ theme, compact = false }: { theme: DialTheme; compact?: boolean }) {
  return (
    <div className={cn("dial-stage", compact && "dial-stage-compact")} data-dial-theme={theme}>
      <div className="dial-shell" aria-label={`${themeCopy[theme].label} keypad demo`}>
        <div className="dial-ring" />
        <div className="dial-left-cap">
          <span className="dial-screw dial-screw-left" />
        </div>
        <div className="dial-key-grid">
          {keys.map((key) => (
            <button className="dial-key" key={key} type="button" aria-label={`Key ${key}`}>
              {key}
            </button>
          ))}
        </div>
        <div className="dial-display" aria-label="Display value 1234">
          <span>1234</span>
        </div>
        <span className="dial-display-screw" />
      </div>
    </div>
  )
}

function AnatomyDiagram() {
  const parts = [
    ["Shell", "outer oval body"],
    ["Left cap", "decorative panel + screw"],
    ["KeyGrid", "twelve shadcn-style buttons"],
    ["Display", "same value, different material"],
    ["Tokens", "CSS variables swap the skin"],
  ]

  return (
    <Card className="explain-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><BookOpen className="size-5" />How shadcn fits</CardTitle>
        <CardDescription>
          shadcn gives you editable React components, not a locked UI kit. This demo keeps one component tree and changes CSS variables/classes around it.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="code-panel" aria-label="Component anatomy code sample">
          <pre>{`<Dial data-dial-theme="device | sketch">
  <Shell>
    <LeftCap />
    <KeyGrid><Key /></KeyGrid>
    <Display>1234</Display>
  </Shell>
</Dial>`}</pre>
        </div>
        <div className="part-list">
          {parts.map(([name, detail]) => (
            <div className="part-row" key={name}>
              <CheckCircle2 className="size-4" />
              <span>{name}</span>
              <small>{detail}</small>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function App() {
  const [theme, setTheme] = useState<DialTheme>("device")

  return (
    <main className="min-h-screen overflow-hidden">
      <section className="hero-section">
        <div className="hero-copy">
          <div className="eyebrow"><Palette className="size-4" /> shadcn theme swap demo</div>
          <h1>One dial component. Two totally different skins.</h1>
          <p>
            This repo demonstrates the idea we discussed: if two interfaces share the same anatomy, shadcn components can keep the behavior/structure while CSS theme tokens change the look from polished dark hardware to blue hand-drawn sketch.
          </p>
          <div className="hero-actions">
            <Button onClick={() => setTheme(theme === "device" ? "sketch" : "device")}>
              <ArrowRightLeft className="size-4" /> Swap active theme
            </Button>
            <Button variant="outline" onClick={() => setTheme("device")}>Dark device</Button>
            <Button variant="outline" onClick={() => setTheme("sketch")}>Blue sketch</Button>
          </div>
        </div>

        <Card className="active-card">
          <CardHeader>
            <CardTitle>{themeCopy[theme].label}</CardTitle>
            <CardDescription>{themeCopy[theme].note}</CardDescription>
          </CardHeader>
          <CardContent>
            <Dial theme={theme} />
          </CardContent>
        </Card>
      </section>

      <section className="comparison-section">
        <div className="section-heading">
          <div className="eyebrow"><ScanLine className="size-4" /> same JSX, different theme tokens</div>
          <h2>Side-by-side: the anatomy stays constant</h2>
        </div>
        <div className="comparison-grid">
          {(Object.keys(themeCopy) as DialTheme[]).map((variant) => (
            <Card className="version-card" key={variant}>
              <CardHeader>
                <CardTitle>{themeCopy[variant].label}</CardTitle>
                <CardDescription>{themeCopy[variant].short}</CardDescription>
              </CardHeader>
              <CardContent>
                <Dial theme={variant} compact />
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="learn-section">
        <AnatomyDiagram />
        <Card className="explain-card">
          <CardHeader>
            <CardTitle>What to notice</CardTitle>
            <CardDescription>Theme can change costume; components define anatomy.</CardDescription>
          </CardHeader>
          <CardContent className="lesson-list">
            <p><strong>Component:</strong> the dial is one React component with named parts: shell, grid, keys, display, screws.</p>
            <p><strong>shadcn:</strong> the page uses editable shadcn-style Button/Card primitives and the same `cn()` utility pattern.</p>
            <p><strong>Theme:</strong> `[data-dial-theme]` overrides CSS variables like ink, surface, glow, border, radius, and shadow.</p>
            <p><strong>Limit:</strong> if a design needs different anatomy, add a layout variant — don’t hide major structure in a theme.</p>
          </CardContent>
        </Card>
      </section>
    </main>
  )
}

export default App

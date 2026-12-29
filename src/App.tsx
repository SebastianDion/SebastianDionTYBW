import { Topbar } from "./components/Topbar"
import heroBg from './assets/hero.jpg'
import { Hero } from "./components/Hero"

function App() {

  return (
    <main className="min-h-screen bg-bg text-ink">
      <div id="AboutSection" className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 z-0">
          <img
            src={heroBg}
            alt=""
            className="block h-full w-full object-cover object-[center_24%] md:object-[center_45%] opacity-20 md:opacity-[0.34] contrast-[1.12] brightness-[0.88]"
          />
           <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, var(--color-bg) 0%, rgba(7,7,8,0.72) 16%, rgba(7,7,8,0.36) 42%, rgba(7,7,8,0.45) 78%, var(--color-bg) 100%), radial-gradient(ellipse at 25% 55%, rgba(7,7,8,0.52) 0%, transparent 70%)',
              }}
            />
        </div>
        <Topbar />
        <Hero />
      </div>

    </main>
  )
}

export default App

import { useEffect, useRef, type MouseEvent } from "react";
import { Container } from "./Container";
import zangetsu1 from '../assets/zangetsu-long.svg';
import zangetsu2 from '../assets/zangetsu-short.svg';

const character_name = "Sebastian Dion".split("");

export function Hero() {
    const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
    const rafRef = useRef<number | null>(null);

    useEffect(() => {
        return () => {
            if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
        };
    }, []);

    const resetLetters = () => {
        for (const el of letterRefs.current) {
            if (!el) continue;
            el.dataset.active = "false";
            el.style.transform = "";
            el.style.setProperty("--glow", "0");
            el.style.color = "";
        }
    };

    const handleMouseMove = (e: MouseEvent<HTMLParagraphElement>) => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const { clientX, clientY } = e;
        if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);

        rafRef.current = requestAnimationFrame(() => {
            const radius = 95;
            for (const el of letterRefs.current) {
                if (!el) continue;
                const rect = el.getBoundingClientRect();
                const dx = clientX - (rect.left + rect.width / 2);
                const dy = clientY - (rect.top + rect.height / 2);
                const dist = Math.hypot(dx, dy);

                if (dist < radius) {
                    const strength = 1 - dist / radius;
                    el.dataset.active = "true";
                    el.style.transform = `translate3d(${(dx * 0.22 * strength).toFixed(1)}px, ${(dy * 0.22 * strength).toFixed(1)}px, 0) scale(${(1 + strength * 0.12).toFixed(3)})`;
                    el.style.setProperty("--glow", strength.toFixed(2));
                    el.style.color = strength > 0.35 ? "var(--color-ink)" : "";
                } else {
                    el.dataset.active = "false";
                    el.style.transform = "";
                    el.style.setProperty("--glow", "0");
                    el.style.color = "";
                }
            }
        });
    };

    const handleMouseLeave = () => {
        if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
        resetLetters();
    };

    return (
        <section id="about" className="relative z-10 flex min-h-[520px] items-center py-16 md:py-28">
            <Container >
                <div className="max-w-[640px] [text-shadow:0_2px_24px_rgba(7,7,8,0.9)] ">
                    <p
                        aria-label="Sebastian Dion"
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                        className="w-fit self-start font-mono text-[clamp(32px,5vw,30px)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink-subtle pb-5"
                    >{
                        character_name.map((char, i) => (
                            <span
                            key={i}
                            ref={(el) => { letterRefs.current[i] = el; }}
                            aria-hidden="true"
                            className="letter-magnet align-bottom"
                            >
                                <span
                                    className="animate-blade-rise"
                                    style={{animationDelay: `${i * 28}ms`}}
                                >
                                    {char === " " ? "\u00A0": char}
                                </span>
                            </span>
                        ))
                    }</p>
                    <h1 className="self-start font-display text-[clamp(32px,5vw,54px)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink">
                        Frontend &amp;<span className="text-crimson"> Backend</span>
                        <br />
                        Systems
                    </h1>
                </div>
                <div className="max-w-[640px] [text-shadow:0_2px_24px_rgba(7,7,8,0.9)] ">
                    <p className="text-base text-justify pt-2 font-bold font-sans text-ink-muted">
                        I'm a software engineer who LOVES the challenge of building applications and working across frontend, backend, and databases. I like understanding how code works (and breaks), solving problems as efficiently as possible, and asking "why?" for the 100th time just to understand a single function (⸝⸝๑﹏๑⸝⸝)
                    </p>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-4">
                    <a
                        href="#projects"
                        className="group btn-blade bg-crimson inline-flex items-center gap-3 rounded-[10px] px-2 py-[3px] text-[14.5px] font-bold tracking-[-0.01em] hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-6px_rgba(200,30,43,0.55)] active:translate-y-0 active:scale-[0.98]"
                    >
                        <img
                            src={zangetsu1}
                            alt=""
                            className="-scale-x-100 h-5 w-auto shrink-0 brightness-0 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-0.5 group-hover:rotate-3"
                        />
                        <span className="text-bg font-display font-black text-[12px] p-3">See Projects</span>
                    </a>
                    <a
                        href="https://github.com/SebastianDion"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group btn-blade btn-blade--ink bg-ink inline-flex items-center gap-3 rounded-[10px] px-2 py-[3px] text-[14.5px] font-bold tracking-[-0.01em] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
                    >
                        <img
                            src={zangetsu2}
                            alt=""
                            className="h-5 w-auto shrink-0 brightness-0 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-rotate-3"
                        />
                        <span className="text-bg font-display font-black text-[12px] p-3">GitHub -- Seb&apos;s</span>
                    </a>
                    <a href="/Dion-CV.pdf" download className="link-wipe text-ink text-sm px-1">
                        Download CV
                    </a>
                </div>
            </Container>
        </section>
    )
}

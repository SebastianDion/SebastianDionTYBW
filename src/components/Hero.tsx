import { Container } from "./Container";
import zangetsu1 from '../assets/zangetsu-long.svg';
import zangetsu2 from '../assets/zangetsu-short.svg';

export function Hero() {
    return (
        <section id="about" className="relative z-10 flex min-h-[520px] items-center py-16 md:py-28">
            <Container >
                <div className="max-w-[640px] [text-shadow:0_2px_24px_rgba(7,7,8,0.9)] ">
                    <p className="self-start font-mono text-[clamp(32px,5vw,30px)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink-subtle pb-5">Sebastian Dion</p>
                    <h1 className="self-start font-display text-[clamp(32px,5vw,54px)] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink">
                        Frontend &amp;<span className="text-crimson"> Backend</span>
                        <br />
                        Systems
                    </h1>
                </div>
                <div className="max-w-[640px] [text-shadow:0_2px_24px_rgba(7,7,8,0.9)] ">
                    <p className="text-base text-justify pt-2 font-bold font-sans text-ink-muted">
                        I'm a software engineer who LOVES the challenge of building applications and working across frontend, backend, and databases. I like understanding how code works (and breaks), solving problems as efficiently as possible, and asking "why?" for the 100th time just to understand a single function.
                    </p>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a href="#projects" className="bg-crimson inline-flex items-center gap-3 rounded-[10px] px-2 py-[3px] text-[14.5px] font-bold tracking-[-0.01em] transition duration-150 hover:-translate-y-px">
                        <img src={zangetsu1} alt="" className="-scale-x-100 h-5 w-auto shrink-0 brightness-0" /><span className="text-bg font-display font-black text-[12px] p-3">See Project's</span>
                    </a>
                    <a href="https://github.com/SebastianDion" target="_blank" rel="noopener noreferrer" className="bg-ink inline-flex items-center gap-3 rounded-[10px] px-2 py-[3px] text-[14.5px] font-bold tracking-[-0.01em] transition duration-150 hover:-translate-y-px">
                        <img src={zangetsu2} alt="" className="h-5 w-auto shrink-0 brightness-0" /><span className="text-bg font-display font-black text-[12px] p-3">GitHub -- Seb's</span>
                    </a>
                    <a href="/Dion-CV.pdf" download className="text-ink text-sm pl-10">
                        Download CV
                    </a>
                </div>
            </Container>
        </section>
    )
}
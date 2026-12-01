import { GeometricBackground } from "../../components/ui/geometric-background";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { createBlogMetadata } from "../blogMetadata";
import { LabTimeline, PlateView, PullQuote, WhoDidWhat } from "./widgets";

export const metadata = createBlogMetadata("ai-discovers-chemical-reaction");

const H2 = ({ children, id }) => (
  <h2 id={id} className="scroll-mt-24 pt-10 text-3xl font-light tracking-tight text-white sm:text-4xl">
    {children}
  </h2>
);

const SOURCES = [
  ["New AI-driven chemistry discovery points the way to ‘alien science’ — TechCrunch (30 Nov 2026)", "https://techcrunch.com/2026/11/30/new-ai-driven-chemistry-discovery-points-the-way-to-alien-science/"],
  ["The team's preprint on ChemRxiv (not yet peer reviewed)", "https://chemrxiv.org/doi/full/10.26434/chemrxiv.15012886/v1"],
];

const FINE_PRINT = [
  ["The first batch mostly failed.", "Two starting ingredients didn't work together. Neither the AI nor the humans spotted it in advance."],
  ["The AI made things up.", "According to TechCrunch, it hallucinated when interpreting some of the scientific papers it cited."],
  ["Humans steered it.", "Chemists suggested new reagents, demanded a one-pot method, edited the plan and diagnosed the failure."],
  ["It's a preprint.", "The results haven't been peer reviewed yet, and the coverage doesn't report reaction yields."],
];

export default function AIChemistryBlog() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#121212]">
      <GeometricBackground />
      <div className="relative z-10 mx-auto max-w-3xl px-5 py-20 sm:px-6 lg:px-8">
        <Link href="/#blogs" className="mb-10 inline-flex items-center text-sm text-[#a8a399] transition-colors hover:text-white">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Blogs
        </Link>

        <article>
          <header className="mb-10">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-widest">
              <span className="rounded-full bg-white/[0.06] px-3 py-1 text-[#d1c0a3] ring-1 ring-white/10">AI</span>
              <span className="text-[#8a857c]">December 1, 2026</span>
              <span className="text-[#8a857c]">·</span>
              <span className="text-[#8a857c]">6 min read</span>
            </div>
            <h1 className="mt-6 text-4xl font-light leading-[1.08] tracking-[-0.04em] text-white sm:text-5xl md:text-6xl">
              AI Just Discovered a New Chemical Reaction.{" "}
              <span className="text-gradient" style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 400 }}>
                A Chemist Still Had to Find Its Mistake.
              </span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[#a8a399]">
              Google and Molecule.one let an AI plan and run chemistry experiments on robots — and it found a reaction drug makers could use. I read past
              the “alien science” headline. The best part of the story is the moment it went wrong.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full btn-gold text-sm font-bold text-black">MP</span>
              <div className="text-sm">
                <p className="font-medium text-white">Mahek Pandey</p>
                <p className="text-[#8a857c]">AI Engineer, Eklavya.io</p>
              </div>
            </div>
          </header>

          <div className="mb-12 overflow-hidden rounded-3xl border border-white/[0.08] bg-[#171717]">
            <img
              src="/blog/ai-discovers-chemical-reaction.png"
              alt="Dark title card reading “AI just discovered a new chemical reaction. A chemist still had to find its mistake.”, with a thin gold molecule of linked hexagons"
              className="aspect-[3/2] w-full object-cover"
            />
          </div>

          <div className="space-y-6 text-[17px] leading-8 text-[#c9c5bc] sm:text-lg">
            <p>Remember the named reactions from school chemistry? Each one is a person&apos;s name stuck to a discovery. Someone, somewhere, tried something new and it worked.</p>
            <p>A new reaction that&apos;s actually useful is a rare thing. It usually takes chemists months of failed flasks.</p>
            <p>
              Yesterday, TechCrunch reported that one was found in about a month — and the AI did most of the planning.{" "}
              <strong className="text-white">The headline called it a step towards “alien science”.</strong>
            </p>
            <p>So I did what I always do. I read past the headline.</p>

            <H2 id="what-happened">What actually happened</H2>
            <p>
              Google and a startup called <strong className="text-white">Molecule.one</strong> built an automated lab where an AI team — a Gemini model
              working with Molecule.one&apos;s platform, Maria — chooses what to try, plans the experiments, runs them on robots and reads the results.
            </p>
            <p>
              They aimed it at one of the hardest goals in organic chemistry: “skeletal editing”, like removing a single nitrogen atom from a molecule.
              What came out was a cheap, one-pot way to join two common molecular building blocks with a carbon–carbon bond. It worked across a wide
              range of starting compounds. And the shape it makes shows up in many drugs and drug candidates, which is why the team calls it commercially
              useful.
            </p>
            <LabTimeline />

            <H2 id="fine-print">The fine print (I checked)</H2>
            <ul className="list-none space-y-3 pl-0">
              {FINE_PRINT.map(([t, d]) => (
                <li key={t} className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
                  <strong className="text-white">{t}</strong> <span className="text-[#a8a399]">{d}</span>
                </li>
              ))}
            </ul>
            <p>So, did AI discover a reaction? Mostly, yes. It just didn&apos;t do it alone.</p>
            <PlateView />
            <p>
              Look at the jump between rounds. The AI&apos;s first big batch mostly failed. Then chemists looked at what came out of the flasks, worked out
              that two ingredients were fighting each other, and swapped one. After that: 37 of 96 worked. Then 6 of 7.
            </p>

            <H2 id="alien">What “alien science” really means</H2>
            <p>
              The interesting part isn&apos;t the reaction. It&apos;s the lab. Molecule.one&apos;s CEO, Piotr Byrski, told TechCrunch the lab is “built for
              the AI models as a designated user.” Most labs are designed around human hands and human habits. This one is designed around an AI that
              plans 384 experiments in half an hour.
            </p>
            <p>
              Co-founder Stan Kamil Jastrzębski put it more boldly: “We&apos;re not replicating the human discovery process.” In other words, the AI
              isn&apos;t trying to be a faster chemist. It&apos;s trying a different way of doing science: try a lot, very fast, and let the data talk.
            </p>
            <WhoDidWhat />

            <H2 id="engineer">The bug every engineer will recognise</H2>
            <p>
              When I read about the failed batch, I laughed a little, because I&apos;ve seen this exact bug in software. Each part worked on its own. The
              plan made sense. The robot ran perfectly. But two inputs didn&apos;t work together, and nobody checked the seam between them.
            </p>
            <p>
              In code, we call it an integration bug. In chemistry, it&apos;s two reagents that react with each other instead of with your molecule. Either
              way, the fix came from someone who understood the system well enough to ask, “Why did this fail?”
            </p>
            <p>
              That&apos;s the pattern I keep seeing with AI agents. They are amazing at doing. They are still learning when to stop and ask whether
              they&apos;re doing the right thing.
            </p>

            <H2 id="human-point">So what&apos;s the human point?</H2>
            <p>
              Every year, lakhs of students in India memorise reactions for JEE and NEET. It&apos;s easy to read this news and think, “Why bother? AI will
              discover the reactions now.”
            </p>
            <p>
              But look at who saved this project. Not the person with the fastest robot. The chemists who understood the reactions well enough to look at a
              failed batch and see what went wrong.
            </p>
            <PullQuote>AI can run the experiment. Understanding is how you notice when it&apos;s wrong.</PullQuote>
            <p>
              At Eklavya, I build learning tools, and this is exactly why I don&apos;t think AI is a reason to stop learning. The robots will run more
              experiments than any of us ever could. Someone still has to know enough to ask why.
            </p>
          </div>

          {/* Sources */}
          <section className="mt-16 rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8">
            <h2 className="text-lg font-medium text-white">Sources</h2>
            <ol className="mt-4 space-y-2.5 text-sm">
              {SOURCES.map(([label, href], i) => (
                <li key={href} className="flex gap-3">
                  <span className="font-mono text-[#8a857c]">{i + 1}.</span>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="text-[#c4bfb5] underline decoration-white/20 underline-offset-2 hover:text-white">
                    {label}
                  </a>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-xs leading-relaxed text-[#8a857c]">
              Details are from TechCrunch&apos;s reporting on the team&apos;s preprint, which hasn&apos;t been peer reviewed. The well plates show real totals
              but made-up positions. Facts are as of 1 December 2026.
            </p>
          </section>

          {/* Keep reading */}
          <section className="mt-12">
            <p className="font-mono text-xs uppercase tracking-widest text-[#8a857c]">Keep reading</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                ["AI Can Make a Song in Seconds. Almost Nobody Is Listening.", "/blog/ai-music-nobody-listens"],
                ["AI Can Now Smell Your Coffee. It Still Can't Miss Home.", "/blog/ai-can-now-smell"],
              ].map(([t, href]) => (
                <Link key={href} href={href} className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 transition hover:border-[#bfa273]/40">
                  <span className="font-medium text-white">{t}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8a857c] transition group-hover:text-white" />
                </Link>
              ))}
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}

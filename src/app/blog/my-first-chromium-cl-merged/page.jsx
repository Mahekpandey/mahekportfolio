import { GeometricBackground } from "../../components/ui/geometric-background";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { createBlogMetadata } from "../blogMetadata";
import { ByTheNumbers, CLJourney, GuestList, PullQuote } from "./widgets";

export const metadata = createBlogMetadata("my-first-chromium-cl-merged");

const H2 = ({ children, id }) => (
  <h2 id={id} className="scroll-mt-24 pt-10 text-3xl font-light tracking-tight text-white sm:text-4xl">
    {children}
  </h2>
);

const Code = ({ children }) => <code className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[0.9em] text-[#e5d3ae]">{children}</code>;

const LINKS = [
  ["My merged change (CL 8885441) on Gerrit, Chromium's code review site", "https://chromium-review.googlesource.com/c/chromium/src/+/8885441"],
  ["The bug it fixes: issue 40235040", "https://issues.chromium.org/issues/40235040"],
  ["Roshan Singh on X", "https://x.com/roshanasingh6"],
];

const STEPS = [
  ["You upload your change", "It goes to Gerrit, Chromium's code review site."],
  ["Robots test it", "They build it and run the tests on Windows, Mac, Linux, Android and more. This is called a dry run. If you're new, you can't start one yourself. A committer has to."],
  ["People review it", "At least two reviewers have to approve it with a +1, and the owners of that code have to sign off."],
  ["A committer sends it in", "They send it to the commit queue. The robots test it one last time, and it lands."],
];

const RULES = [
  ["Pick small bugs that are new and unassigned.", "And say on the bug that you're working on it before you start."],
  ["Add reviewers who actually reply.", "Look at who reviews similar changes quickly, and ask them."],
  ["Don't add the same reviewers to every change.", "If everything goes to the same people, it starts to look like spam."],
  ["Keep each fix separate.", "A change stacked on top of another one has to wait for it. Start every fix from the main code."],
  ["Close the loop.", "Mark the bug as fixed only after your code is merged."],
];

export default function FirstChromiumCLBlog() {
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
              <span className="rounded-full bg-white/[0.06] px-3 py-1 text-[#d1c0a3] ring-1 ring-white/10">Engineering</span>
              <span className="text-[#8a857c]">December 10, 2026</span>
              <span className="text-[#8a857c]">·</span>
              <span className="text-[#8a857c]">6 min read</span>
            </div>
            <h1 className="mt-6 text-4xl font-light leading-[1.08] tracking-[-0.04em] text-white sm:text-5xl md:text-6xl">
              I Fixed a 4-Year-Old Bug in Chromium.{" "}
              <span className="text-gradient" style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 400 }}>
                My First Change Just Merged.
              </span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[#a8a399]">
              It&apos;s a small fix, about 50 lines, for a bug that had been open since 2022. It&apos;s in the code behind Google Chrome now, and I
              didn&apos;t get there alone. What I fixed, explained without the jargon, and what I learned from watching a Chromium committer work.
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
              src="/blog/my-first-chromium-cl-merged.png"
              alt="Dark title card reading “I fixed a 4-year-old bug in Chromium. My first change just merged.”, with a thin gold line that branches off and merges back"
              className="aspect-[3/2] w-full object-cover"
            />
          </div>

          <div className="space-y-6 text-[17px] leading-8 text-[#c9c5bc] sm:text-lg">
            <p>Honestly, it started because I was bored.</p>
            <p>
              Roshan is my colleague. Chromium isn&apos;t part of our jobs. It&apos;s something we do outside work, in our own time. I&apos;d been
              watching him send changes to it, and I kept wondering how he managed it alongside everything else.
            </p>
            <p>
              Chromium is the open-source code behind Google Chrome. Microsoft Edge, Brave and Opera are built on it too. Billions of people use it every
              day.
            </p>
            <p>
              Roshan is a Chromium committer: one of the people trusted to approve code going into it. I&apos;m not. In engineering, getting code into
              something this big can feel like a thing only two people out of a thousand ever do. I didn&apos;t think I&apos;d be one of them.
            </p>
            <p>
              On December 8, my first change was merged. It fixed a bug that had been sitting open for four years.{" "}
              <strong className="text-white">It&apos;s not much. But I didn&apos;t do it alone, and this post is also my thank-you to Roshan.</strong>
            </p>

            <H2 id="what-i-fixed">What I fixed, in plain words</H2>
            <p>
              Offices and schools can give Chrome a guest list. IT admins write rules like “allow this site” or “block that one”, and Chrome checks every
              address against them.
            </p>
            <p>
              Most addresses are websites, like <Code>www.google.com</Code>. But apps have their own kind of link too. A <Code>mailto:</Code> link opens
              your email app. Some apps name their link type after the company, written backwards with dots, like <Code>com.citrix.agmacepa://</Code>. That
              one belongs to a Citrix work app, and it&apos;s the real example from the bug report.
            </p>
            <p>
              That&apos;s where the bug was. When an admin wrote a rule to allow <Code>com.citrix.agmacepa://*</Code>, Chrome saw the dots and decided it
              was a website address. So the rule waited for a website that never came, and the app&apos;s links never matched.
            </p>
            <p>
              Think of a guard at a gate with a guest list. One guest&apos;s name happens to look like a street address. The guard keeps reading it as an
              address, so he never recognises the guest standing right in front of him.
            </p>
            <GuestList />
            <p>
              My fix teaches the guard to read the name properly. When a rule is written as <Code>something://*</Code> or <Code>something:*</Code>, Chrome
              now treats the part before the colon as the link type, even if it has dots.
            </p>
            <p>
              The bug was first reported in 2022, and someone else ran into it again in 2023. Four years later, it was still open. It was never
              anyone&apos;s top priority, which is exactly why it made a good first bug.
            </p>

            <H2 id="how-code-gets-in">How code gets into Chrome</H2>
            <p>
              In Chromium, a proposed change is called a CL, short for “change list”. Getting one in isn&apos;t like pushing code at work. It goes through a
              lot of hands:
            </p>
            <ol className="list-none space-y-3 pl-0">
              {STEPS.map(([t, d], i) => (
                <li key={t} className="flex gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
                  <span className="font-mono text-sm text-[#bfa273]">0{i + 1}</span>
                  <span>
                    <strong className="text-white">{t}.</strong> <span className="text-[#a8a399]">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p>For my change, all of that took five days.</p>
            <CLJourney />

            <H2 id="roshan">Where Roshan comes in</H2>
            <p>
              As a first-timer, I couldn&apos;t do half of those steps alone. I couldn&apos;t start a test run. I couldn&apos;t press the final button.
              Roshan did both, every time.
            </p>
            <p>
              But the bigger help was everything nobody writes down. Before I wrote a line of code, I watched how he works. His changes are small, they come
              with tests, and his notes are short and plain. Then he told me the rules he follows:
            </p>
            <ul className="list-none space-y-3 pl-0">
              {RULES.map(([t, d]) => (
                <li key={t} className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
                  <strong className="text-white">{t}</strong> <span className="text-[#a8a399]">{d}</span>
                </li>
              ))}
            </ul>
            <p>
              He also told me which bugs weren&apos;t worth my time. One I&apos;d lined up turned out to be outdated, and he saved me from spending time
              on it.
            </p>

            <H2 id="reviewers">The reviewers who made it better</H2>
            <p>Credit also goes to three people I&apos;d never met.</p>
            <p>
              <strong className="text-white">Mustafa Emre Acer</strong> looked at my first version and told me I&apos;d fixed it in the wrong place. My fix
              changed how Chrome reads every address, and <Code>com.citrix.agmacepa://</Code> could also be a real website on some company&apos;s network.
              He suggested fixing only the part that reads the rules. He was right, and the fix is safer because of it.
            </p>
            <p>
              <strong className="text-white">Dominic Battré</strong> gave the first approval, then approved again after the next round of changes.
            </p>
            <p>
              <strong className="text-white">Daniel Cheng</strong> left sharp comments on the code and on how I&apos;d worded things, and pushed me to write
              my comments more plainly. He gave the second approval.
            </p>
            <p>
              After it merged, someone on the bug tracker tested it with before-and-after videos and asked the person who reported the bug to confirm.
              That&apos;s when it felt real.
            </p>
            <ByTheNumbers />

            <H2 id="lesson">Small change, big lesson</H2>
            <p>
              One more thing I&apos;m a little proud of: I never downloaded Chromium. The full code is over 100 GB. Every change I made, I made in the
              browser, in Gerrit&apos;s web editor.
            </p>
            <p>And my name is now in Chromium&apos;s AUTHORS file, alongside the other people who&apos;ve contributed to it.</p>
            <p>
              It&apos;s not much code. But it showed me how a project this big actually works: lots of small changes, lots of careful people, and robots
              that test everything.
            </p>
            <PullQuote>It&apos;s not much code. But it&apos;s in Chrome now, and I know exactly who to thank.</PullQuote>
            <p>
              So, thank you, Roshan. For the test runs, for the final button, for the rules nobody writes down, and for answering every basic question I
              had.
            </p>
            <p>Two more of my changes are in review right now. I&apos;ll let you know how they go.</p>
          </div>

          {/* Links */}
          <section className="mt-16 rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8">
            <h2 className="text-lg font-medium text-white">Links</h2>
            <ol className="mt-4 space-y-2.5 text-sm">
              {LINKS.map(([label, href], i) => (
                <li key={href} className="flex gap-3">
                  <span className="font-mono text-[#8a857c]">{i + 1}.</span>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="text-[#c4bfb5] underline decoration-white/20 underline-offset-2 hover:text-white">
                    {label}
                  </a>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-xs leading-relaxed text-[#8a857c]">Dates and times are from the change&apos;s history on Gerrit, in India time.</p>
          </section>

          {/* Keep reading */}
          <section className="mt-12">
            <p className="font-mono text-xs uppercase tracking-widest text-[#8a857c]">Keep reading</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                ["The Engineering Culture That Makes You Better", "/blog/the-engineering-culture-that-makes-you-better"],
                ["Beyond Winning: My Experience at Sentinel Hackathon 2026", "/blog/beyond-winning-sentinel-hackathon-2026"],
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

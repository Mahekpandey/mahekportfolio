import { GeometricBackground } from "../../components/ui/geometric-background";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import { createBlogMetadata } from "../blogMetadata";
import { CardAnatomy, LadderCheck, LadderRungs, LoadMeter, MarksCurve, PullQuote, TLDR, TwoOrders } from "./widgets";

export const metadata = createBlogMetadata("past-papers-learning-ladder");

const H2 = ({ children, id }) => (
  <h2 id={id} className="scroll-mt-24 pt-10 text-3xl font-light tracking-tight text-white sm:text-4xl">
    {children}
  </h2>
);

const SOURCES = [
  ["Miller GE. The assessment of clinical skills/competence/performance. Academic Medicine, 1990", "https://pubmed.ncbi.nlm.nih.gov/2400509/"],
  ["Cowan N. The magical number 4 in short-term memory. Behavioral and Brain Sciences, 2001", "https://pubmed.ncbi.nlm.nih.gov/11515286/"],
  ["Young JQ et al. Cognitive Load Theory: implications for medical education (AMEE Guide No. 86). Medical Teacher, 2014", "https://pubmed.ncbi.nlm.nih.gov/24593808/"],
  ["Kalyuga S. Expertise reversal effect and its implications for learner-tailored instruction. Educational Psychology Review, 2007", "https://doi.org/10.1007/s10648-007-9054-3"],
  ["Larsen DP, Butler AC, Roediger HL. Repeated testing improves long-term retention relative to repeated study. Medical Education, 2009", "https://pubmed.ncbi.nlm.nih.gov/19930508/"],
  ["Eklavya Medical — roadmap and evidence-informed design", "https://medical.eklavya.io/roadmap"],
];

export default function PastPapersLadderBlog() {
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
              <span className="rounded-full bg-white/[0.06] px-3 py-1 text-[#d1c0a3] ring-1 ring-white/10">Education</span>
              <span className="text-[#8a857c]">November 24, 2026</span>
              <span className="text-[#8a857c]">·</span>
              <span className="text-[#8a857c]">9 min read</span>
            </div>
            <h1 className="mt-6 text-4xl font-light leading-[1.08] tracking-[-0.04em] text-white sm:text-5xl md:text-6xl">
              Past Papers Are a Mountain.{" "}
              <span className="text-gradient" style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 400 }}>
                So I Built a Ladder.
              </span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[#a8a399]">
              Every MBBS student is told to do their PYQs. Almost nobody tells them where to start. This is the Learning Ladder I built into Eklavya
              Medical — and the learning science that convinced me the order of questions matters as much as the questions.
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
              src="/blog/past-papers-learning-ladder.png"
              alt="Dark title card reading “Past papers are a mountain. So I built a ladder.”, with a thin gold ladder of three rungs climbing to a glowing point"
              className="aspect-[3/2] w-full object-cover"
            />
          </div>

          <TLDR />

          <div className="space-y-6 text-[17px] leading-8 text-[#c9c5bc] sm:text-lg">
            <p>
              Ask any MBBS senior how to get through a university exam and you&apos;ll hear the same two words: <strong className="text-white">do PYQs</strong>.
            </p>
            <p>
              Previous year questions. Past papers. Everyone has a folder of them — scanned PDFs passed around batch groups, five years of one
              university&apos;s papers stapled together.
            </p>
            <p>And the seniors are right. Universities repeat themselves. The old paper is the best map of the next one.</p>
            <p>
              But while building Eklavya Medical, I noticed something. A past-paper PDF is sorted <em>by year</em>. Not by what you know. So the first
              question you meet is often a 10-mark clinical case, and you haven&apos;t even classified the drugs yet.
            </p>
            <p>
              You read it. You freeze. You close the PDF. You tell yourself you&apos;ll do PYQs “after finishing the syllabus”. Which usually means
              never.
            </p>
            <p>
              Our landing page opens with one question: <em>Where are you stuck?</em> For a lot of students, the true answer is: on question one.
            </p>

            <H2 id="order">The problem isn&apos;t the questions. It&apos;s the order.</H2>
            <TwoOrders />
            <p>Same eight questions. Nothing added, nothing removed. Only the order changed.</p>
            <p>That&apos;s the whole idea behind the Learning Ladder.</p>

            <H2 id="rungs">Three rungs</H2>
            <p>Every past university question in Eklavya Medical sits on one of three rungs: Basics, Core or Advanced.</p>
            <LadderRungs />
            <p>
              Then there&apos;s a sort called <strong className="text-white">Basics → advanced</strong>. Turn it on, and the paper rearranges itself so
              you climb instead of jump. Definitions and classifications first. Mechanisms and uses next. Clinical cases last, when you finally have
              everything you need to answer them.
            </p>
            <p>
              People keep asking me how each question gets its rung. That&apos;s the one part I&apos;m keeping in the kitchen for now. What I can say
              is that I care much more about it being right than being clever.
            </p>

            <H2 id="science">Why “basics first” isn&apos;t just common sense</H2>
            <p>
              When I started, I assumed this was obvious. Then I read some learning science, and it turned out there&apos;s a real reason the case
              questions feel impossible.
            </p>
            <p>
              Medical education has a famous model called <strong className="text-white">Miller&apos;s pyramid</strong>. At the bottom is{" "}
              <em>knows</em>. Then <em>knows how</em>. Then <em>shows how</em>. At the top, <em>does</em>. You can&apos;t skip floors. A clinical case
              in a written paper is reaching for the upper floors, and it quietly assumes the ones below are already built.
            </p>
            <p>
              The second idea is <strong className="text-white">cognitive load</strong>. Your working memory — the part of your mind you actually think
              with — holds only about four chunks at a time. A case question asks you to hold the patient, the drug, the mechanism, the lab value and the
              antidote, all together. If those basics aren&apos;t automatic, there&apos;s no room left to think.
            </p>
            <LoadMeter />
            <p>
              That&apos;s what “I&apos;m bad at this subject” often is. Not a lack of intelligence. Just too many loose pieces at once.
            </p>
            <p>
              Basics, once you know them well, stop costing slots. That&apos;s why the ladder starts there. Not because basics are easy, but because they
              free up your mind for everything above them.
            </p>
            <PullQuote>Basics aren&apos;t the easy part. They&apos;re the part that makes everything else possible.</PullQuote>

            <H2 id="cage">But a ladder shouldn&apos;t be a cage</H2>
            <p>
              There&apos;s a flip side, and it changed one design decision. Researchers call it the <strong className="text-white">expertise reversal
              effect</strong>: support that helps beginners can actually slow down people who already know the material. A topper doesn&apos;t need to
              re-climb the basics of a chapter they&apos;ve mastered.
            </p>
            <p>
              So the ladder is a sort, not a lock. Nothing is hidden behind a rung. You can switch to <em>Most important</em>, <em>Most repeated</em>,{" "}
              <em>Highest marks</em> or <em>Most recent</em> any time. The ladder is there for when you&apos;re stuck, not a rule for when you&apos;re
              not.
            </p>

            <H2 id="page">What the page actually does</H2>
            <p>
              The ladder is one part of a bigger feature: past university papers, organised. Pick your university or see all of them. Pick your year —
              1st, 2nd or final. Filter by type: essay, short note, short answer or MCQ. Then every question shows up as a card.
            </p>
            <CardAnatomy />
            <p>
              Two buttons on that card matter most to me. <strong className="text-white">Read in Study</strong> takes you to the exact chapter. And if we
              haven&apos;t written that chapter yet, the card says <em>Not in Study yet</em>. I could have hidden that. I didn&apos;t want to. A student
              should know when they&apos;re looking at a gap.
            </p>
            <p>
              The same honesty shows up for the whole subject. An analysis view shows what share of exam marks are actually taught in Study. The rest is
              a tap away in the Tutor.
            </p>

            <H2 id="roadmap">The roadmap: what to climb first</H2>
            <p>
              Some students don&apos;t have time to climb the whole mountain. Exams are three weeks away. So above the questions, there&apos;s a{" "}
              <strong className="text-white">quick-study roadmap</strong>.
            </p>
            <p>
              For each subject, it tells you how many topics carry how much of the marks in the papers, then splits them into three tiers:{" "}
              <em>Must do</em>, <em>Should do</em> and <em>Extra</em>. The instruction on screen is simple: start with Must do, basics first, and tick a
              topic once you can write its biggest question.
            </p>
            <MarksCurve />
            <p>
              That last part — <em>once you can write its biggest question</em> — is my favourite line in the whole feature. Not once you&apos;ve read
              it. Once you can write it.
            </p>

            <H2 id="try-first">Try first, then compare</H2>
            <p>Reading a model answer feels like learning. Usually it isn&apos;t. It&apos;s recognising.</p>
            <p>
              So after you study a chapter, your plan shows past questions from that chapter, easiest first. The app asks you to outline each answer in
              your head or on paper, and only then open the Tutor to compare with a model answer and its marking scheme.
            </p>
            <p>
              There&apos;s good evidence behind this. In a study with paediatric and emergency medicine residents, material they were repeatedly tested
              on was remembered better more than six months later than material they repeatedly re-studied — about 39% versus 26% on the final test.
              The act of trying to recall changes what sticks.
            </p>
            <p>The Tutor comes after your attempt, not instead of it. Want to see where you&apos;d start on one topic?</p>
            <LadderCheck />

            <H2 id="lessons">What building this taught me</H2>
            <p>
              <strong className="text-white">1. Order is a feature.</strong> I didn&apos;t write a single new question to make the ladder. Same data,
              different order, a completely different experience. As engineers we love building new things. Sometimes the best feature is rearranging
              what&apos;s already there.
            </p>
            <p>
              <strong className="text-white">2. Defaults are decisions.</strong> Most students never open a settings menu. Whatever loads first{" "}
              <em>is</em> the product. That&apos;s why “basics first” is written into the roadmap&apos;s instructions instead of being hidden in a menu.
            </p>
            <p>
              <strong className="text-white">3. Show the gaps.</strong> <em>Not in Study yet</em> is a small label, but it&apos;s a promise: we won&apos;t
              pretend to know more than we do. In medical education, trust is the whole game.
            </p>
            <p>
              <strong className="text-white">4. Let people leave the path.</strong> A good ladder helps when you&apos;re stuck and gets out of the way
              when you&apos;re not.
            </p>

            <H2 id="takeaway">My takeaway</H2>
            <p>
              I started Eklavya Medical{" "}
              <Link
                href="/blog/i-knew-nothing-about-medicine-but-i-wanted-to-figure-it-out"
                className="text-white underline decoration-white/30 underline-offset-2 hover:decoration-white"
              >
                knowing nothing about medicine
              </Link>
              . What I&apos;ve learned since is that students rarely need more content. They need a way in.
            </p>
            <PullQuote>Nobody climbs a mountain by staring at the top. You look for the next step.</PullQuote>
            <p>
              If you&apos;re an MBBS student, try sorting your next past paper basics-first — in Eklavya Medical, or on paper with three highlighters.
              And if you try the Learning Ladder, tell me where it breaks. I&apos;d love the feedback.
            </p>
            <a
              href="https://medical.eklavya.io"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#bfa273]/40 bg-[#bfa273]/10 px-5 py-2.5 text-base font-medium text-white no-underline transition hover:border-[#bfa273]/70"
            >
              Try the Learning Ladder on Eklavya Medical
              <ExternalLink className="h-4 w-4" />
            </a>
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
              Feature names and on-screen wording are from Eklavya Medical as of 24 November 2026. The example questions, the marks curve and the
              question card are illustrations made for this post, not real paper data. The clinical examples are for learning only, not medical advice.
            </p>
          </section>

          {/* Keep reading */}
          <section className="mt-12">
            <p className="font-mono text-xs uppercase tracking-widest text-[#8a857c]">Keep reading</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                ["I Didn't Build an AI Tutor. I Built a Learning System.", "/blog/i-didnt-build-an-ai-tutor-i-built-a-learning-system"],
                ["A Good Teacher Remembers You. A Great One Knows What to Forget.", "/blog/a-good-teacher-knows-what-to-forget"],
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

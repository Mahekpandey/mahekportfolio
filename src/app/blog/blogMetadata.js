const siteName = "Mahek Pandey";

const configuredSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "https://www.mahekcode.in");

const siteUrl = configuredSiteUrl.replace(
  /^https?:\/\/mahekcode\.in\/?$/,
  "https://www.mahekcode.in"
);

const blogPosts = {
  "my-first-chromium-cl-merged": {
    title: "I Fixed a 4-Year-Old Bug in Chromium. My First Change Just Merged.",
    description:
      "A bug in Chromium, the code behind Google Chrome, had been open since 2022. My fix for it is my first change to get merged. What the bug was, explained without the jargon, how code gets into Chrome, and the committer friend who showed me how it's done.",
    image: "/blog/my-first-chromium-cl-merged-og.png",
    publishedTime: "2026-12-10",
  },
  "ai-discovers-chemical-reaction": {
    title: "AI Just Discovered a New Chemical Reaction. A Chemist Still Had to Find Its Mistake.",
    description:
      "Google and Molecule.one let an AI plan and run chemistry experiments on robots, and it found a reaction drug makers could use. I read past the “alien science” headline — the best part is the moment it went wrong.",
    image: "/blog/ai-discovers-chemical-reaction-og.png",
    publishedTime: "2026-12-01",
  },
  "ai-music-nobody-listens": {
    title: "AI Can Make a Song in Seconds. Almost Nobody Is Listening.",
    description:
      "Tidal says 43% of new uploads are AI-made, and it's deleting millions of them — 96% were never played. The fine print, the royalty maths, the detector's dilemma, and what makes a song a song.",
    image: "/blog/ai-music-nobody-listens-og.png",
    publishedTime: "2026-11-26",
  },
  "past-papers-learning-ladder": {
    title: "Past Papers Are a Mountain. So I Built a Ladder.",
    description:
      "Every MBBS student is told to do their PYQs. Almost nobody tells them where to start. The Learning Ladder I built into Eklavya Medical — Basics, Core, Advanced — and the learning science behind putting basics first.",
    image: "/blog/past-papers-learning-ladder-og.png",
    publishedTime: "2026-11-24",
  },
  "health-ai-back-office": {
    title: "AI Can Out-Diagnose Doctors in a Study. Hospitals Are Buying It for Paperwork.",
    description:
      "Microsoft, Google, OpenAI and Apple all moved into health AI this month. I followed the money: it's going to notes, billing and insurance forms. Why that's smart engineering, what's different in India, and what builders should take from it.",
    image: "/blog/health-ai-back-office-og.png",
    publishedTime: "2026-11-24",
  },
  "ai-single-point-of-failure": {
    title: "The AI World Has a Single Point of Failure. This Week, It Wobbled.",
    description:
      "Nvidia's CEO resigned, a spy story hit the chip supply chain, and Trump and Xi are about to meet. An engineer's read on export controls, chips that prove where they are, China's own road — and what India and builders should do next.",
    image: "/blog/ai-single-point-of-failure-og.png",
    publishedTime: "2026-11-13",
  },
  "food-app-frontier-ai": {
    title: "China's Zomato Just Built a Frontier AI. Then It Gave It Away for Free.",
    description:
      "Meituan — the app that delivers China's dinner — just open-sourced a 1.6-trillion-parameter model. I priced it against Claude and GPT, checked the fine print, and worked out what China's everyday apps building AI means for engineers like us.",
    image: "/blog/food-app-frontier-ai-og.png",
    publishedTime: "2026-11-10",
  },
  "marketing-with-claude": {
    title: "Claude Can Write 100 Ads in a Minute. Someone Still Has to Pick One.",
    description:
      "How Claude is changing marketing — from ad copy and weekly reports to whole campaigns — what I learned building AI marketing tools at StoryMirror, and why choosing is becoming the real job.",
    image: "/blog/marketing-with-claude-og.png",
    publishedTime: "2026-11-05",
  },
  "ai-can-now-smell": {
    title: "AI Can Now Smell Your Coffee. It Still Can't Miss Home.",
    description:
      "Researchers just sent smells over the internet to a wearable. I read past the headline, checked the fine print and the code on GitHub — and ended up thinking about the most human sense we have.",
    image: "/blog/ai-can-now-smell-og.png",
    publishedTime: "2026-11-05",
  },
  "a-good-teacher-knows-what-to-forget": {
    title: "A Good Teacher Remembers You. A Great One Knows What to Forget.",
    description:
      "This week AI moved deeper into classrooms and into our memories. What building memory for an AI tutor taught me about what to remember — and why forgetting is the most human feature we can build.",
    image: "/blog/good-teacher-forget-og.png",
    publishedTime: "2026-11-04",
  },
  "i-knew-nothing-about-medicine-but-i-wanted-to-figure-it-out": {
    title: "I Knew Nothing About Medicine. But I Wanted to Figure It Out.",
    description:
      "How building Eklavya Medical taught me to think beyond code—and care about students, trust, product adoption, and creating something that matters.",
    image: "/blog/eklavya-anatomy-lab-thumbnail_1.png",
    publishedTime: "2026-10-21",
  },
  "the-engineering-culture-that-makes-you-better": {
    title: "The Engineering Culture That Makes You Better",
    description:
      "A reflection on supportive engineering teams, respectful disagreement, shared learning, and the culture that helps developers grow together.",
    image: "/blog/the-engineering-culture-that-makes-you-better.png",
    publishedTime: "2026-10-16",
  },
  "beyond-winning-sentinel-hackathon-2026": {
    title: "Beyond Winning: My Experience at Sentinel Hackathon 2026",
    description:
      "A reflection on building DRISHTI at Sentinel Hackathon 2026, the disappointment of not winning, and the lessons, teamwork, and motivation that mattered more than a trophy.",
    image: "/blog/beyond-winning-sentinel-hackathon-2026.png",
    publishedTime: "2026-10-16",
  },
  "when-everything-is-a-priority-nothing-is": {
    title: "When Everything Is a Priority, Nothing Is",
    description:
      "A reflection on focus, mental noise, switching costs, and why keeping only three important priorities can help more work actually get finished.",
    image: "/blog/prio.png",
    publishedTime: "2026-09-25",
  },
  "i-learned-more-from-things-that-broke-than-things-that-worked": {
    title: "I Learned More From Things That Broke Than Things That Worked",
    description:
      "A reflection on debugging, failed deployments, AWS configuration, and why broken things often create the strongest mental models.",
    image: "/blog/break_learn.png",
    publishedTime: "2026-09-25",
  },
  "why-do-developers-love-starting-more-than-finishing": {
    title: "Why Do Developers Love Starting More Than Finishing?",
    description:
      "A reflection on the excitement of new projects, the persistence of building software, and the responsibility of finishing what we start.",
    image: "/blog/cat-tired.png",
    publishedTime: "2026-09-17",
  },
  "is-it-laziness-or-is-my-mind-just-too-full": {
    title: "Is It Laziness, or Is My Mind Just Too Full?",
    description:
      "A reflection on creative ideas, unfinished work, feeling overwhelmed, and giving yourself the space and energy to take one small step.",
    image: "/blog/lazyness.png",
    publishedTime: "2026-09-17",
  },
  "are-we-educating-students-or-training-them-for-a-job": {
    title: "Are We Educating Students, or Training Them for a Job?",
    description:
      "A reflection on whether education gives students the freedom to explore, question, choose, and think beyond job training.",
    image: "/blog/are-we-educating-students-or-training-them-for-a-job.png",
    publishedTime: "2026-09-11",
  },
  "the-day-i-lost-my-favourite-swimming-goggles": {
    title: "The Day I Lost My Favourite Swimming Goggles",
    description:
      "A reflection on saving things for the perfect day, losing time while trying to preserve it, and remembering to let life be lived.",
    image: "/blog/the-day-i-lost-my-favourite-swimming-goggles.png",
    publishedTime: "2026-09-11",
  },
  "education-shouldnt-be-a-treasure-hunt": {
    title: "Education Shouldn't Be a Treasure Hunt",
    description:
      "A reflection on Bihar Eklavya, textbook discovery, access to education, and why educational technology should remove unnecessary struggle for students.",
    image: "/blog/education-shouldnt-be-a-treasure-hunt.png",
    publishedTime: "2026-09-07",
  },
  "we-want-everything-faster-but-are-we-ready-for-the-speed": {
    title: "We Want Everything Faster. But Are We Ready for the Speed?",
    description:
      "A reflection on system design, speed, scalability, technical debt, and building software that can survive the pace at which we build it.",
    image: "/blog/we-want-everything-faster-but-are-we-ready-for-the-speed.png",
    publishedTime: "2026-09-07",
  },
  "what-actionable-gamification-is-teaching-me-about-product-design": {
    title: 'What "Actionable Gamification" Is Teaching Me About Product Design',
    description:
      "A reflection on Actionable Gamification, human motivation, learning habits, progress, achievement, and product design for Medical.Eklavya.",
    image: "/blog/actionable-gami.png",
    publishedTime: "2026-08-27",
  },
  "i-didnt-build-an-ai-tutor-i-built-a-learning-system": {
    title: "I Didn't Build an AI Tutor. I Built a Learning System.",
    description:
      "A reflection on Medical.Eklavya, adaptive learning logic, deterministic engineering, spaced repetition, state machines, and knowing where not to use AI.",
    image: "/blog/i-didnt-build-an-ai-tutor-i-built-a-learning-system.png",
    publishedTime: "2026-08-27",
  },
  "as-ai-advances-being-human-matters-more-than-ever": {
    title: "As AI Advances, Being Human Matters More Than Ever",
    description:
      "A reflection on AI, human values, empathy, integrity, curiosity, critical thinking, and why being human matters more as technology becomes more capable.",
    image: "/blog/as-ai-advances-being-human-matters-more-than-ever.png",
    publishedTime: "2026-08-21",
  },
  "the-most-powerful-motivation-isnt-money": {
    title: "What I'm Learning: The Octalysis Framework",
    description:
      "Notes from Chapter 3 of Actionable Gamification on the 8 Core Drives, motivation, product design, learning, and habits.",
    image: "/blog/octalysis-framework.png",
    publishedTime: "2026-08-19",
  },
  "what-gradient-descent-taught-me-about-life": {
    title: "What Gradient Descent Taught Me About Life",
    description:
      "A personal reflection on gradient descent, feedback, learning rates, failure, and how small corrections shape growth over time.",
    image: "/blog/what-gradient-descent-taught-me-about-life.png",
    publishedTime: "2026-08-07",
  },
  "you-can-plan-your-next-year": {
    title: "You Can Plan Your Next Year. Life Might Have Other Plans.",
    description:
      "A reflection on engineering, first internships, changing plans, and why progress rarely happens exactly the way we imagined.",
    image: "/blog/you-can-plan-your-next-year.png",
    publishedTime: "2026-08-07",
  },
  "hi-im-mahek-pandey": {
    title: "Hi, I'm Mahek Pandey",
    description:
      "A personal introduction to what I am building at Eklavya, how product thinking changed my engineering mindset, and what this blog will be about.",
    image: "/blog/mahek-pandey-intro-og.jpg",
    publishedTime: "2026-07-30",
  },
  "ai-agent-problems": {
    title: "Most AI Agent Problems Aren't AI Problems",
    description:
      "Why reliable AI agents are built in the harness around the model: memory, retrieval, tools, retries, stop conditions, and workflows.",
    image: "/blog/ai-agent-harness-og.jpg",
    publishedTime: "2026-07-30",
  },
  "ai-agents-2025": {
    title: "The Rise of AI Agents: Revolutionizing Work in 2025",
    description:
      "Explore how AI agents are transforming the workplace, enhancing human capabilities, and revolutionizing industries across the board.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop",
    publishedTime: "2025-01-15",
  },
  "tech-startups-2025": {
    title: "Tech Startups: Navigating the New Frontier",
    description:
      "Discover how quantum computing, sustainable tech, and evolving funding models are reshaping the startup ecosystem in 2025.",
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?q=80&w=2070&auto=format&fit=crop",
    publishedTime: "2025-02-01",
  },
  "brain-computer-interfaces": {
    title: "The Future of Brain-Computer Interfaces",
    description:
      "Delve into the revolutionary advances in BCI technology and their impact on medicine, education, and human augmentation.",
    image: "https://images.unsplash.com/photo-1507146153580-69a1fe6d8aa1?q=80&w=2070&auto=format&fit=crop",
    publishedTime: "2025-02-20",
  },
  "coaching-centres-sell-fear": {
    title: "How Coaching Centres Sell Fear — And Why It Reminds Me of Training an LLM",
    description:
      "A reflection on the education system, how coaching classes use comparison and fear, and why adaptive learning should use errors as information, not insults.",
    image: "/blog/coaching-centres-sell-fear.png",
    publishedTime: "2026-08-13",
  },
  "ai-changed-engineering": {
    title: "AI Was Supposed to Replace Engineers. Instead, It Changed What Engineering Means.",
    description:
      "A reflection on how AI is shifting software engineering from writing code to understanding problems and architecture.",
    image: "/blog/ai-changed-engineering.png",
    publishedTime: "2026-08-13",
  },
  "ai-race": {
    title:
      "The AI Race Is Getting Wild: Google Launches New Models, Anthropic Eyes an IPO, and Meta Bets Billions",
    description:
      "A reflection on Google, Anthropic, Meta, and the shift from building impressive AI to creating products people trust, use, and value.",
    image: "/blog/ai-race.png",
    publishedTime: "2026-10-29",
  },
  "amazon-few": {
    title:
      "Amazon Is Launching New Gadgets While Cutting Jobs. What Is Really Happening Inside Big Tech?",
    description:
      "A reflection on Amazon's new Alexa devices, job cuts, AI products, and what the changes reveal about the future of big tech.",
    image: "/blog/amazon-few.png",
    publishedTime: "2026-10-29",
  },
};

export function createBlogMetadata(slug) {
  const post = blogPosts[slug];
  const url = `/blog/${slug}`;
  const imageUrl = new URL(post.image, siteUrl).toString();

  return {
    title: `${post.title} | ${siteName}`,
    description: post.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      siteName,
      type: "article",
      publishedTime: post.publishedTime,
      images: [
        {
          url: imageUrl,
          secureUrl: imageUrl,
          type: post.image.endsWith(".jpg") ? "image/jpeg" : "image/png",
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [imageUrl],
    },
  };
}

export const metadataBase = new URL(siteUrl);

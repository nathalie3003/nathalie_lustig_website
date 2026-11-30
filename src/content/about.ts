// FALLBACK ONLY — edit via Sanity Studio at /studio
export type Contact = { label: string; value: string; href: string };

export const about = {
  // Single source for the article byline, so the two article layouts cannot
  // drift apart on who wrote the thing.
  author: "Nathalie Lustig",
  headline: "About",
  paragraphs: [
    "Hi, I'm Nathalie, a recent graduate from the London School of Economics with a BSc in Economics and Social Policy, and passed the CFA Level I exam earlier this year. That's where the habit of writing this kind of thing started. During my degree I worked as a Summer Analyst at J.P. Morgan's Global Private Bank.",
    "What I keep coming back to are bonds. The way rates, inflation expectations, and central bank credibility interact with macro fundamentals always has its own story to tell, and bond markets tend to be one of the more honest real-time reads on the economic outlook.",
    "Outside of that, I like making things. A jewellery label I started as a teenager, a little diary app, a running log of the books I read. Most of my best ideas have come from conversations well outside finance.",
  ],
  // About page headline: the lead stays, the endings type and backspace in
  // turn. The first is on the server render, so the line is never blank.
  headlineLead: "I write about bond markets, and",
  headlineEndings: [
    "build a few things on the side.",
    "build tools with AI.",
    "review every book I finish.",
    "ski whenever I can.",
    "drink far too much coffee.",
    "wonder where tech and capital markets meet.",
    "listen to Chopin while I write.",
  ],
  // About page side column: a short CV glance beside the photo.
  credentials: [
    { label: "Based in", value: ["London"] },
    { label: "Education", value: ["LSE, BSc Economics", "and Social Policy"] },
    { label: "Qualification", value: ["CFA Level I"] },
    { label: "Previously", value: ["Summer Analyst,", "J.P. Morgan Private Bank"] },
  ],
  // About page Interests pills, in Nathalie's order. Something to talk about.
  interests: [
    "Fixed income",
    "Private credit",
    "Emerging markets",
    "Macroeconomics",
    "AI and infrastructure",
    "Capital markets",
    "Behavioural economics",
    "Coffee",
    "Swimming and skiing",
    "Building tools with AI",
    "Reading and writing",
  ],
  contact: [
    { label: "Email", value: "nathalie@thebasispoint.finance", href: "mailto:nathalie@thebasispoint.finance" },
    { label: "LinkedIn", value: "linkedin.com/in/nathalielustig", href: "https://www.linkedin.com/in/nathalielustig/" },
    { label: "Phone", value: "+44 7741 467690", href: "tel:+447741467690" },
  ] satisfies Contact[],
};

export interface JournalArticle {
  id: string;
  number: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'art-001',
    number: '001',
    title: 'WHY G?',
    excerpt: 'Why we named a company after a single letter and why it does not mean what you think.',
    date: 'OCT 2025',
    readTime: '3 min read',
    content: `
When people ask what the "G" stands for in WhyG, they expect a neat elevator pitch. Genius? Global? Gravity? Garage?

The truth is simpler and more uncomfortable: the letter G represents an open ending. In math and physics, variables exist so equations don't close prematurely. 

We started WhyG Private Limited not to define an entity by an industry, but to build an engine that interrogates normal everyday assumptions. Software today, spatial tools tomorrow, hardware when the question demands it.

We follow problems, not categories.
    `
  },
  {
    id: 'art-002',
    number: '002',
    title: 'WHY VYATRA?',
    excerpt: 'The story behind product 001 and why modern learning navigation is fundamentally broken.',
    date: 'DEC 2025',
    readTime: '5 min read',
    content: `
You know where you want to go. You want to master a complex discipline, build a new system, or navigate a difficult career shift. Yet standard learning platforms treat every human like a factory conveyor belt.

Vyatra asks: What if learning had a real-time GPS system? One that accounts for confusion detours, recalculates optimal routes, and provides clear visual milestones instead of endless video playlists?

Aim. Arrive. Achieve. That is Vyatra.
    `
  },
  {
    id: 'art-003',
    number: '003',
    title: 'WE BUILT SOMETHING NOBODY WANTED.',
    excerpt: 'Why failed experiments are the highest yield artifacts in building products worth existing.',
    date: 'JAN 2026',
    readTime: '4 min read',
    content: `
We spent three weeks building a tool to auto-summarize meetings into 3-word haikus. Visually stunning. Extremely fast. Completely useless.

Instead of hiding the repo, we put it on our board with a label: "A good answer to a question nobody asked." Knowing what not to build saves years of momentum.
    `
  },
  {
    id: 'art-004',
    number: '004',
    title: "A STUPID IDEA WE CAN'T STOP THINKING ABOUT.",
    excerpt: 'How counter-intuitive, strange ideas frequently hide the most valuable breakthroughs.',
    date: 'MAR 2026',
    readTime: '4 min read',
    content: `
"Stupid" is often just the word people use for an assumption being challenged before there is language to explain it. 

Every great product sounded like a stupid idea at some point: paying to sleep on a stranger's couch, ordering a ride from a personal phone, or building a corporate site that questions its own layout.
    `
  },
  {
    id: 'art-005',
    number: '005',
    title: 'WE WERE WRONG.',
    excerpt: 'A public log of assumptions we made that completely disintegrated under real testing.',
    date: 'MAY 2026',
    readTime: '3 min read',
    content: `
We assumed users wanted more controls and settings. They didn't. They wanted less ambiguity. 

Being wrong quickly is the primary mechanism of progress. At WhyG, we celebrate the exact moment an assumption dies because it makes room for what actually works.
    `
  }
];

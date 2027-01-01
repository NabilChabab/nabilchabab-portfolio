import post1 from "@/assets/series/post-01.webp";
import post1Small from "@/assets/series/post-01-small.webp";
import post2 from "@/assets/series/post-02.webp";
import post2Small from "@/assets/series/post-02-small.webp";
import post3 from "@/assets/series/post-03.webp";
import post3Small from "@/assets/series/post-03-small.webp";

/**
 * Chef's Code posts, first one first. To add a post: put its two images in
 * assets/series, its share image in public/og (slug.jpg, 1200 x 630), add an
 * entry here and its address in public/sitemap.xml.
 * In `text`, an empty line starts a new paragraph.
 */
export const posts = [
  {
    slug: "how-spicy",
    number: 1,
    title: "How spicy?",
    topic: "Clients",
    teaser: "Three questions to ask before writing any code.",
    image: post1,
    small: post1Small,
    alt: "Chef Nabil next to a client order: 1x fast app, 1x modern design, 1x simple dashboard. Note: make it spicy.",
    text: `🌶️ A client says: "I want it spicy."

❌ A bad cook adds chili.
✅ A good chef asks: "How spicy?"

Same thing in development 👇

⚡ "I want a fast app."
🎨 "I want a modern design."
📊 "I want a simple dashboard."

These aren't requirements. They're "spicy".

Before writing any code, ask 3 questions:

1️⃣ Can you show me an app you like?
2️⃣ What should the user do first?
3️⃣ How will we know it works?

⏱️ 10 minutes of questions can save you 2 weeks of rebuilding.

💬 What's the most "spicy" request a client ever gave you?

🥄 P.S. The little chef with the spoon is Chef Claude. You'll meet properly in the next post.`,
  },
  {
    slug: "who-tastes",
    number: 2,
    title: "Who tastes?",
    topic: "Chef Claude",
    teaser:
      "Chef Claude is fast. Here is what I check before I serve the code.",
    image: post2,
    small: post2Small,
    alt: "Chef Nabil looks at Chef Claude's ticket: writes code, writes tests, explains bugs. Chef Nabil: I taste it all.",
    text: `🧡 Meet Chef Claude, the fastest assistant in my kitchen.

Chef Claude chops. Stirs. Never gets tired.
But I'm the one who tastes the food 👅

That's how we build software together.

I use Claude every day, and I love the speed ⚡
But fast code isn't always good code.

Before I serve it, I taste 4 things:

🔍 Do I understand every line?
🧪 What happens with empty or wrong data?
🔐 Who is allowed to see this?
🧹 Will it still be easy to change in 6 months?

If I can't explain it, I don't ship it 🚫

When a customer gets sick, nobody blames the assistant.
They call the head chef 👨‍🍳

💬 What do you always check before shipping code from your own Chef Claude?`,
  },
  {
    slug: "30-features",
    number: 3,
    title: "30 features?",
    topic: "Product",
    teaser: "Why your first version should be a small menu.",
    image: post3,
    small: post3Small,
    alt: "Chef Nabil looks at an app menu where most features are crossed out. Chef: start with 5.",
    text: `📋 You open a menu with 30 dishes.

Pizza. Sushi. Tacos. Tajine.

Do you trust the kitchen? 😅

Many first apps look like this:

💬 Group chat
🗺️ Live map
🤖 Chatbot
🎨 12 themes

...and the booking button is hard to find 🙃

A great small restaurant does 5 dishes really well.
Your first version should too.

How to cut the menu ✂️

1️⃣ Write down every feature
2️⃣ Ask: "Can the user reach their goal without it?"
3️⃣ If yes, move it to version 2

🚀 Launch with 5. Let real users order the 6th.

💬 Which feature would you remove from your favorite app?`,
  },
];

export const findPost = (slug) => posts.find((post) => post.slug === slug);

const artifacts = [
  {
    number: 1,
    status: "done",
    title: "This portfolio site",
    link: "https://github.com/cm0407/Software-Projects",
    body: " Building this portfolio was exciting. I tried to do it without having claude make the folder and files for me, I did use html and css templates from the web, but I tried to make it my own. I learned a lot about html, css, and javascript while making this site, and I hope to continue improving it in the future.",
  },
  {
    number: 2,
    status: "done",
    title: "Facilitator Assistant",
    link: "https://cm0407.github.io/Facitant/",
    body: "Building a facilitator assistant for my Discrete Math 2 credit workshop course was taking was a great experience. I learned a lot about how to use javascript to create a web application, and I also learned about how to use APIs to get data from the web. The project was a great opportunity to learn about web development,how html, css and javascript work together, and I hope to continue improving it in the future.",
  },
  {
    number: 3,
    status: "done",
    title: "Investment platform",
    link: "https://cm0407.github.io/AI-Investment-Project/",
    body: "This build was an update to a project I had been working on. Before this, all the screening and scoring in my investment research system was done by python scripts. We made the model a judge for the judgement half of my rubric; is this a good business, does it have a moat, what could go wrong, and it never touches a number. Where AI really helped me understand something was the backtest. The model kept scoring catalysts low because my evidence comes from SEC filings and catalysts are news. So the problem was my evidence, not the model.",
  },
  {
    number: 4,
    status: "done",
    title: "SuperDriver",
    link: "https://super-driver-seven.vercel.app/",
    body: "SuperDriver is an interactive driver's ed app for young people that teaches Washington State driving laws, and I built it with my teammate Abdulrahman Elmi. The biggest thing I learned was how to sit down with a teammate and plan before any code is written, agreeing on the big pieces like Next.js and Supabase first, since with two people every decision affects both of us. My part was turning the rest of the Washington Driver Guide into lessons, and I used Claude Code to draft nine lessons with 159 practice questions, with one AI agent writing each lesson and a second fact-checking it against the official guide. While testing, my dev server crashed with a confusing Jest error, and it turned out the AI caused it by running a production build that overwrote the .next folder my server was using. I learned that AI is fast at debugging when it knows what changed recently, but it can also be the cause of the bug, so now I read its warnings more carefully and double-check what it says it did.",
  },
  {
    number: 5,
    status: "in-progress",
    week: 5,
    title: "CareForAll",
    link: "https://frontend-pink-eight-29.vercel.app/",
    body: "CareForAll is a web app I'm building with my teammate Abdulrahman Elmi to replace the paper logs that childcare, senior care, and disability support programs use for attendance and daily activities. The idea came from seeing childcare operators we know log everything by hand. The biggest thing I learned was how to research software that already exists, like Procare, Brightwheel, and StoriiCare, and see what we can build that doesn't already exist. Check-in and parent messaging are things every app already has, so we focused on smaller programs that still use paper and picked three features to stand out: offline kiosk check-in, hands-free voice logging, and alerts when someone's routine changes. I also learned to think through tradeoffs before writing code, like voice logging needing the internet while the kiosk has to work offline. In week 2 we replaced the gray photo placeholders on the home and childcare pages with real photos of teachers working with young children, so visitors can picture who the app is for, and we credited each photographer on the page. In week 3 we planned how to keep working while I travel, added photos to the senior care and disability support pages, and built sign-in with a reset password option so staff who forget their password can set a new one from an email link. For childcare, we added a way to register child profiles and a short form where centers can request early access. In week 4 I worked on the voice logging feature end to end, updated the footer and privacy page, and added newer security rules in the Firebase console. I learned how to use Claude skills to better optimize my project, since a skill gives Claude specific instructions to follow for a task instead of its generic defaults. I also learned why the footer and privacy page matter for an app like ours. CareForAll stores information about children and patients, so families and care programs need to see that their sensitive information is kept safe before they trust us with it. In week 5 we kept working on check-in and registration, and I started adding offline check-in. When the device has no internet, check-ins are saved on the device, and they sync to the database once it's back online. It came from our brainstorm, where we found that small centers don't always have reliable Wi-Fi. I learned that saving data locally keeps the app working when the connection drops, but it also means thinking about what happens to the data in between. Abdulrahman and I also talked about potential clients, and it reminded me that we still haven't done the interviews from our original next steps. Our next step is to share a demo with the childcare operators we know and interview them about how to improve it, because that's the best way to make sure we're building something they would actually use, not just what we think they need.",
  },
];

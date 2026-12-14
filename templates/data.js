window.DATA = {
  channels: [
    ["Raj Shamani", "Business", "https://www.youtube.com/@rajshamani"],
    ["Nikhil Kamath", "Business", "https://www.youtube.com/@nikhil.kamath"],
    ["Alex Hormozi", "Business", "https://www.youtube.com/@AlexHormozi"],
    ["Y Combinator", "Startups", "https://www.youtube.com/@ycombinator"],
    ["Ali Abdaal", "Productivity", "https://www.youtube.com/@aliabdaal"],
    ["Andrew Huberman", "Body & Health", "https://www.youtube.com/@hubermanlab"],
    ["TED", "Mindset", "https://www.youtube.com/@TED"],
    ["Stanford", "Mindset", "https://www.youtube.com/@stanford"]
  ].map(([name, cat, url]) => ({ name, cat, url })),

  videos: [
    // Raj Shamani
    ["X7utxgBSWS4", "Figuring Out Ep. 558", "Raj Shamani", "Business"],
    ["list:PLE0Jo6NF_JYO5-phess8GKafKMtPv3tfZ", "Figuring Out: full episodes playlist", "Raj Shamani", "Business"],

    // Alex Hormozi
    ["UDBkiBnMrHs", "Why Passion Isn't Enough for Success", "Alex Hormozi", "Business"],
    ["DiQ3N8F1Hl8", "Product and Brand over Sales", "Alex Hormozi", "Business"],

    // Ali Abdaal
    ["SVpt3d4EC4I", "Productivity video", "Ali Abdaal", "Productivity"],
    ["PCtQ6sipdqA", "Productivity video 2", "Ali Abdaal", "Productivity"],

    // Andrew Huberman
    ["23t_ynq2tmk", "Optimizing Workspace for Productivity, Focus & Creativity", "Andrew Huberman", "Body & Health"],
    ["QmOF0crdyRU", "Controlling Your Dopamine For Motivation, Focus & Satisfaction", "Andrew Huberman", "Body & Health"],

    // Y Combinator
    ["ZoqgAy3h4OM", "How and why to start a startup", "Y Combinator", "Startups"],
    ["C27RVio2rOs", "Building product (Michael Seibel)", "Y Combinator", "Startups"],
    ["_6pl5GG8RQ4", "Finding Product-Market Fit", "Y Combinator", "Startups"],
    ["sz_LgBAGYyo", "Building products users love", "Y Combinator", "Startups"],
    ["oQOC-qy-GDY", "Getting started, doing things that don't scale", "Y Combinator", "Startups"],
    ["5ZXU84_sGXo", "Raising money and succeeding long-term", "Y Combinator", "Startups"],
    ["RfWgVWGEuGE", "Building company culture Part I", "Y Combinator", "Startups"],
    ["2_IpVq6vKR0", "Startup mechanics", "Y Combinator", "Startups"],

    // TED
    ["qp0HIF3SfI4", "How great leaders inspire action (Simon Sinek)", "TED", "Business"],
    ["arj7oStGLkU", "Inside the mind of a master procrastinator (Tim Urban)", "TED", "Productivity"],
    ["H14bBuluwB8", "Grit: the power of passion and perseverance (Angela Duckworth)", "TED", "Mindset"],
    ["BHY0FxzoKZE", "The brain-changing benefits of exercise (Wendy Suzuki)", "TED", "Body & Health"],
    ["5MuIMqhT8DM", "Sleep is your superpower (Matt Walker)", "TED", "Body & Health"],
    ["iCvmsMzlF7o", "The power of vulnerability (Brené Brown)", "TED", "Mindset"],
    ["Ks-_Mh1QhMc", "Your body language may shape who you are (Amy Cuddy)", "TED", "Body & Health"],
    ["8KkKuTCFvzI", "What makes a good life? (Robert Waldinger)", "TED", "Mindset"],
    ["RcGyVTAoXEU", "How to make stress your friend (Kelly McGonigal)", "TED", "Body & Health"],

    // Stanford
    ["UF8uR6Z6KLc", "Steve Jobs: 2005 Stanford commencement speech", "Stanford", "Mindset"]
  ].map(([id, title, ch, cat]) => ({ id, title, ch, cat }))
};

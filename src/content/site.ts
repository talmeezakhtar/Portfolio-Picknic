// Everything Jasmine might want to change lives here.
// Swap the placeholder links, photos and videos as real content arrives.
// Images/videos go in /public/media and are referenced as "/media/<file>".

export const person = {
  name: "Jasmine Kaur",
  firstName: "Jasmine",
  city: "New Delhi",
  role: "Social media & marketing",
  openTo: "Open to social media & marketing roles",
  email: "jasminek1503@gmail.com",
  instagram: "https://www.instagram.com/jas_is_meann/",
  linkedin: "https://www.linkedin.com/in/jasmine-kaur-025b5b209/",
  resume: "/media/jasmine-kaur-resume.pdf", // source: resume/resume.html (render command at the top of that file)
  heroPhoto: "/media/photos/hero.webp",
  heroVideo: "", // e.g. "/media/hero.mp4" — plays on the back of the polaroid
  intro:
    "I make scroll-stopping posts, sing in cafés on weekends and fill sketchbooks in between. I speak seven languages and I'm happiest when a story lands with the right people.",
};

export const hellos = [
  { text: "Hello", lang: "English" },
  { text: "नमस्ते", lang: "Hindi" },
  { text: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ", lang: "Punjabi" },
  { text: "آداب", lang: "Urdu" },
  { text: "안녕하세요", lang: "Korean" },
  { text: "Hallo", lang: "German" },
  { text: "你好", lang: "Chinese" },
];

export type Project = {
  id: string;
  title: string;
  kind: string;
  blurb: string;
  when: string;
  role: string;
  platform: string;
  link: string; // brand profile or main post
  poster: string; // optional still image
  clip: string; // optional short muted mp4
  embeds: string[]; // Instagram post/reel links, shown as live previews (likes are cropped off)
  profile?: string; // Instagram handle: shows the brand's live profile grid
  about: { label: string; value: string }[]; // facts about the brand, not about individual posts
  motif: "dress" | "hoodie" | "camera"; // illustration on the project's postage stamp
  story: { heading: string; body: string }[];
  stampColor: string;
};
export const projects: Project[] = [
  {
    id: "queens-n-dolls",
    title: "Queens n Dolls",
    kind: "Social media · fashion brand",
    blurb:
      "Ran the Instagram for a Delhi fashion label: street-style reels, product shoots and collab carousels for their kurtis and dresses.",
    when: "2026",
    role: "Concepts, shoots, editing, captions",
    platform: "Instagram Reels & carousels",
    link: "https://www.instagram.com/queensndolls.official/",
    poster: "",
    clip: "",
    embeds: [
      "https://www.instagram.com/reel/DdwT12hSQ0z/",
      "https://www.instagram.com/reel/DdRZzZYyr_7/",
      "https://www.instagram.com/p/DdT-vk-ARit/",
    ],
    about: [
      { label: "Industry", value: "Fashion" },
      { label: "Known for", value: "Kurtis & dresses" },
      { label: "Based in", value: "Delhi" },
    ],
    motif: "dress",
    story: [
      {
        heading: "Strangers try on our dresses",
        body: "A street-style reel shot at Khan Market: random shoppers try the dresses and rate them. Real reactions sell better than a model ever could, and the caption ends on a question (\"Pink or Polka?\") to pull people into the comments.",
      },
      {
        heading: "The roadside runway",
        body: "The coconut kurti, worn like it's a runway on an ordinary street, with everyone turning to look. A \"comment LINK to shop\" call to action turned views into conversations.",
      },
      {
        heading: "Collab carousel",
        body: "\"Serving looks with hydration\": a summer carousel posted as a collab between the brand and my own page, so it reached both audiences at once.",
      },
    ],
    stampColor: "#ef8fae",
  },
  {
    id: "dope-chique",
    title: "Dope Chique",
    kind: "Social media · streetwear brand",
    blurb:
      "Handled social media for a streetwear label known for bold graphic hoodies and drops with names like Fallen Gods and White Soul.",
    when: "2025",
    role: "Social media handling",
    platform: "Instagram",
    link: "https://www.instagram.com/dopechique_/",
    poster: "",
    clip: "",
    embeds: [],
    profile: "dopechique_",
    about: [
      { label: "Industry", value: "Streetwear" },
      { label: "Community", value: "82.5K" },
      { label: "Known for", value: "Graphic drops" },
    ],
    motif: "hoodie",
    story: [
      {
        heading: "The brand",
        body: "Dark, graphic streetwear with a big, loyal following on Instagram. Every drop has its own name and mood, so the feed has to feel like a lookbook.",
      },
      {
        heading: "What I did",
        body: "Planned and posted content for the brand's Instagram: product shoots, drop announcements and captions in the brand's voice.",
      },
    ],
    stampColor: "#2347c9",
  },
  {
    id: "own-page",
    title: "My own page",
    kind: "Personal brand · @jas_is_meann",
    blurb:
      "Comedy, style and music on my own Instagram. One of my reels reached 8 million views, so I know what makes people stop scrolling.",
    when: "Ongoing",
    role: "Everything: idea, shoot, edit, caption",
    platform: "Instagram Reels",
    link: "https://www.instagram.com/jas_is_meann/",
    poster: "",
    clip: "",
    embeds: [
      "https://www.instagram.com/reel/C-FD8ezRLXd/", // the viral one
      "https://www.instagram.com/reel/DgG-No8hbB-/",
      "https://www.instagram.com/p/DdT-vk-ARit/",
    ],
    about: [
      { label: "Views on one reel", value: "8M" },
      { label: "Likes on it", value: "780K" },
      { label: "Comments", value: "3.1K" },
    ],
    motif: "camera",
    story: [
      {
        heading: "The one that went viral",
        body: "\"POV: gaane laga ke safai karti hu.\" A relatable everyday moment, original audio, and a hook in the first second. It reached 8 million views and 780K likes, and the comments turned into people tagging their friends.",
      },
      {
        heading: "Why it worked",
        body: "Everyone has done it, so everyone shares it. I keep that lesson for brands too: show a feeling people already know, make it funny or warm, and land it fast.",
      },
      {
        heading: "Music & mood",
        body: "Lip-sync and song reels like \"Pal Pal Har Pal\" sit next to comedy, so the page has a voice, not just a format.",
      },
      {
        heading: "A lab for brand work",
        body: "Hooks, posting times, carousels vs reels, trending vs original audio: I test it on my own page first, then use what works for clients.",
      },
    ],
    stampColor: "#e8a33d",
  },
];

export type Song = {
  title: string;
  note: string;
  place: string;
  photo: string; // picture shown while the audio plays, e.g. "/media/stage/cafe-1.jpg"
  audio: string; // e.g. "/media/stage/song-1.mp3" (or .m4a)
  clip: string; // unused for now (audio only); a video file here would replace the photo
};

export const songs: Song[] = [
  // Audio only: every song shows the Chords & Coffee photo.
  // Set-list names are placeholders made up for the site; swap in the real titles any time
  { title: "Dil Ki Chai", note: "unplugged · 3:08", place: "Chords & Coffee", photo: "/media/stage/chords-and-coffee.webp", audio: "/media/stage/song-1.m4a", clip: "" },
  { title: "Baarish Wali Shaam", note: "acoustic · 1:15", place: "Chords & Coffee", photo: "/media/stage/chords-and-coffee.webp", audio: "/media/stage/song-2.m4a", clip: "" },
  { title: "Kahin Door Tak", note: "Hindi · 1:29", place: "Chords & Coffee", photo: "/media/stage/chords-and-coffee.webp", audio: "/media/stage/song-3.m4a", clip: "" },
  { title: "Chords & Chaand", note: "fan fave · 1:27", place: "Chords & Coffee", photo: "/media/stage/chords-and-coffee.webp", audio: "/media/stage/song-4.m4a", clip: "" },
  { title: "Golden Hour Hum", note: "English · 1:01", place: "Chords & Coffee", photo: "/media/stage/chords-and-coffee.webp", audio: "/media/stage/english-song.m4a", clip: "" },
];

export const sketches = [
  { title: "Blue valley", src: "/media/sketches/01-blue-valley.webp", tone: "#9cc7e8" },
  { title: "Café sketchbook", src: "/media/sketches/02-cafe-sketchbook.webp", tone: "#e8b48a" },
  { title: "Lamp post", src: "/media/sketches/03-lamp-post.webp", tone: "#9cc7e8" },
  { title: "Blue house", src: "/media/sketches/04-blue-house.webp", tone: "#9cc7e8" },
  { title: "Red tree", src: "/media/sketches/05-red-tree.webp", tone: "#f0a6b8" },
  { title: "Gingham (digital)", src: "/media/sketches/06-gingham-ipad.webp", tone: "#f0a6b8" },
  { title: "November", src: "/media/sketches/07-november.webp", tone: "#c7b3e6" },
  { title: "Blue doodles", src: "/media/sketches/08-blue-doodles.webp", tone: "#9cc7e8" },
  { title: "Night street", src: "/media/sketches/09-night-street.webp", tone: "#c7b3e6" },
  { title: "Girl in orange", src: "/media/sketches/10-girl.webp", tone: "#e8b48a" },
  { title: "Up in the hills", src: "/media/sketches/11-mountain-sketchbook.webp", tone: "#b8d98a" },
];

// Photos of Jasmine away from work, shown as loose polaroids under the intro
export const snapshots = [
  { src: "/media/photos/sky-selfie.webp", caption: "flowers & blue skies" },
  { src: "/media/photos/with-dogs.webp", caption: "new best friends" },
  { src: "/media/photos/glasses.webp", caption: "kurta days" },
  { src: "/media/photos/mountain-walk.webp", caption: "hill walks" },
  { src: "/media/photos/portrait.webp", caption: "off duty" },
];

export const kindWords = [
  {
    quote: "Hope you enjoyed performing, 'cause we enjoyed it quite a lot!",
    name: "Owner",
    role: "Chords & Coffee, Delhi",
  },
];

export const experience = [
  {
    title: "Quality Analyst",
    org: "iQor",
    when: "Jul 2022 – now",
    reframed: "I listen to hundreds of customer conversations, spot what isn't landing, and coach people to communicate better.",
    taught: ["Audience insight", "Feedback & coaching", "Reporting", "Process thinking"],
    color: "#2347c9",
    points: [
      "Score and review customer calls for quality and compliance",
      "Coach agents with clear, specific feedback",
      "Turn findings into reports for team leads and management",
      "Suggest process changes that lift customer satisfaction",
    ],
  },
  {
    title: "Collections Executive",
    org: "Ienergizer",
    when: "Oct 2021 – May 2022",
    reframed: "Persuasion with empathy: getting people to say yes on hard topics, every single day.",
    taught: ["Persuasive copy", "Handling objections", "Calm under pressure", "Record keeping"],
    color: "#d8352a",
    points: [
      "Followed up with customers over calls and email",
      "Explained terms and negotiated repayment options",
      "Kept accurate records of every interaction",
    ],
  },
];

export const education = [
  { title: "BA History & Political Science", org: "Hansraj College, University of Delhi", when: "Pursuing" },
  { title: "Korean language", org: "Korean Cultural Centre India", when: "Pursuing" },
  { title: "Mandarin Chinese", org: "University of Delhi SOL", when: "Pursuing" },
  { title: "Class XII (87.6%) · Class X (86%)", org: "GTB 3rd Centenary Public School, Delhi", when: "2019 – 2021" },
];

export const languages = [
  { name: "English", level: "Fluent" },
  { name: "Hindi", level: "Fluent" },
  { name: "Punjabi", level: "Fluent" },
  { name: "Urdu", level: "Basic" },
  { name: "Korean", level: "Basic" },
  { name: "German", level: "Basic" },
  { name: "Chinese", level: "Basic" },
];

// Stickers on the "Say hi" board: places and brands she's worked with
export const stickers = ["Queens n Dolls", "Dope Chique", "8M views", "Chords & Coffee", "iQor", "Ienergizer"];

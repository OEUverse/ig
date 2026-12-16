import { SITE } from "../config";

export type TabKey = "posts" | "reels" | "stories" | "highlights";

export interface ToolPage {
  path: string;
  short: string; // nav label
  h1: string;
  highlight: string; // gradient part of the title
  title: string;
  description: string;
  keywords: string;
  placeholder: string;
  button: string;
  initialTab: TabKey | null;
  emoji: string;
  intro: string[];
  features: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
}

export const FAQS: { q: string; a: string }[] = [
  {
    q: `Is ${SITE.name} really free to use?`,
    a: `Yes. ${SITE.name} is 100% free. There is no registration, no subscription and no hidden fees. You can download as many public photos, videos, reels, stories and profile pictures as you like.`,
  },
  {
    q: "How do I download an Instagram reel or video?",
    a: "Open the reel on Instagram, tap the share icon and choose “Copy link”. Paste the link into the box at the top of this page and press Download. A preview appears with a button to save the video in HD quality as an MP4 file.",
  },
  {
    q: "How can I download an Instagram profile picture (DP) in full size?",
    a: "Type the Instagram username (for example @instagram) or paste the profile link. The tool fetches the original HD profile photo, which is much larger than the tiny circle you see in the app. Click “Download HD Profile Photo” to save it.",
  },
  {
    q: "Can I download Instagram stories anonymously?",
    a: "Yes. Enter the username, open the “Stories” tab and every active story (photos and videos, last 24 hours) is listed. The account owner is never notified because you do not log in to Instagram and you are not marked as a viewer.",
  },
  {
    q: "Can I save Story Highlights?",
    a: "Yes. Search the username and open the “Highlights” tab. Select any highlight circle to load all stories inside it, then download each photo or video individually.",
  },
  {
    q: "Can I download from a private account?",
    a: "No. Only public content can be downloaded. Private accounts can only be seen by approved followers, and this tool does not (and will not) bypass Instagram’s privacy settings.",
  },
  {
    q: "Do I need to log in or share my Instagram password?",
    a: "Never. This website does not ask for your Instagram username or password. Nobody should ever ask for them in order to download public media.",
  },
  {
    q: "In what quality are the files downloaded?",
    a: "You receive the highest resolution Instagram provides for the item – usually up to 1080p for videos and the original resolution for photos and profile pictures.",
  },
  {
    q: "Where are downloaded files saved on my phone or PC?",
    a: "Files go to your browser’s default download location. On Android this is the “Downloads” folder, on iPhone use Safari and open the Downloads button (or the Files app). On desktop, check your Downloads folder.",
  },
  {
    q: "Why does the video open in a new tab instead of downloading?",
    a: "Some browsers block direct downloads of files hosted on another domain. In that case the file opens in a new tab – long-press (mobile) or right-click (desktop) the video and choose “Download video” / “Save video as…”.",
  },
  {
    q: "The download did not work, what should I do?",
    a: "Make sure the account is public and the link is correct, then try again after a few seconds. Very new posts or posts that were deleted may not be available. If the problem continues, try a different browser or contact us.",
  },
  {
    q: "Is it legal to download Instagram content?",
    a: "Downloading for personal, offline viewing is generally fine, but the content still belongs to its creator. Do not re-upload or monetise other people’s work without permission. Please read our Terms of Service and Disclaimer.",
  },
  {
    q: "Does this tool store my searches or downloaded files?",
    a: "No. We do not keep copies of any media. Requests are processed in real time. See our Privacy Policy for the full details about cookies and advertising.",
  },
  {
    q: "Can I use it on mobile (Android / iPhone)?",
    a: "Yes. The site is fully responsive and works in Chrome, Safari, Firefox, Edge and Samsung Internet on Android, iOS, Windows, macOS and Linux – no app installation needed.",
  },
  {
    q: "Can I see someone’s bio and follower count?",
    a: "Yes. When you search for a username we also show the full name, bio, external link, category, verified / private status and the number of followers, following and posts.",
  },
];

export const STEPS = [
  { title: "Copy the Instagram link or username", text: "Open Instagram, tap the ⋯ / share icon on a post or reel and choose “Copy link”. For profile data, stories and highlights just copy the @username." },
  { title: "Paste it into the search box", text: "Paste the link or username in the box on top of this page – or press the Paste button – and click Download." },
  { title: "Preview the result", text: "Within seconds the profile card, posts, reels, stories or highlights appear. Tap any item to open a full preview." },
  { title: "Press download", text: "Press the Download button next to a photo or video. The HD file is saved straight to your device. No signup needed." },
];

export const TOOLS: ToolPage[] = [
  {
    path: "/",
    short: "Downloader",
    h1: "Instagram Downloader",
    highlight: "Photos, Reels, Stories & DP",
    title: "Instagram Downloader – Download Reels, Stories, Photos, Videos & DP Free",
    description:
      "Free Instagram downloader online. Download Instagram reels, videos, photos, stories, highlights and HD profile pictures in one click – plus view any public profile bio and stats. No login, works on mobile.",
    keywords:
      "instagram downloader, instagram reels downloader, instagram story downloader, instagram video downloader, instagram dp downloader, instagram highlights download, download instagram photos, insta downloader, ig downloader",
    placeholder: "Paste Instagram link or @username…",
    button: "Download",
    initialTab: "posts",
    emoji: "📥",
    intro: [
      `${SITE.name} is a fast, free all-in-one Instagram downloader. Paste any public Instagram link or just type a username and you can save reels, videos, photos, carousels, stories, story highlights and full-size profile pictures in the original quality – without installing an app and without logging in.`,
      "Besides downloading, the tool also shows the public profile information of any account: full name, bio, external link, category, verified badge, follower, following and post counts – all in one clean view.",
    ],
    features: [
      { title: "Reels & Videos in HD", text: "Download Instagram reels and post videos as MP4 in the highest quality available." },
      { title: "Photos & Carousels", text: "Save single photos or every slide of a multi-photo carousel post." },
      { title: "Stories & Highlights", text: "Grab active stories and saved highlights anonymously – the owner is never notified." },
      { title: "Full-size DP", text: "View and download the original HD profile picture of any public account." },
      { title: "Bio & Profile Stats", text: "See bio, links, followers, following, post count and account type instantly." },
      { title: "No Login, No App", text: "Runs in your browser on Android, iPhone, Windows and Mac. 100% free." },
    ],
    steps: STEPS,
    faqs: FAQS.slice(0, 6),
  },
  {
    path: "/instagram-profile-picture-downloader",
    short: "DP Downloader",
    h1: "Instagram Profile Picture",
    highlight: "Downloader (HD DP Viewer)",
    title: "Instagram Profile Picture Downloader – View & Download DP in Full HD",
    description:
      "View and download any Instagram profile picture (DP) in full size HD. Enter a username and get the original resolution photo plus the profile bio and stats. Free, no login.",
    keywords:
      "instagram profile picture downloader, instagram dp downloader, instagram dp viewer, instagram profile photo full size, download insta dp hd, view instagram profile picture",
    placeholder: "Enter Instagram username, e.g. @instagram",
    button: "View DP",
    initialTab: null,
    emoji: "🧑‍🎤",
    intro: [
      "Instagram only shows a tiny circular profile photo inside the app. With the Instagram DP downloader you can open the original, high-resolution version of any public profile picture and save it to your phone or computer.",
      "Just type the username – the tool loads the HD display picture together with the person’s name, bio, link and follower numbers.",
    ],
    features: [
      { title: "Original HD Quality", text: "Gets the largest profile photo Instagram stores (up to 1080×1080 or more)." },
      { title: "Zoom & Full-screen", text: "Open the picture in a large lightbox before saving it." },
      { title: "Works with usernames or links", text: "Type @username or paste the profile URL – both work." },
      { title: "Bio & Stats included", text: "Read the bio, external link and follower counts at the same time." },
    ],
    steps: [
      { title: "Enter the username", text: "Type the Instagram username or paste the profile URL into the box." },
      { title: "Press “View DP”", text: "The HD profile picture, bio and statistics load within a couple of seconds." },
      { title: "Click “Download HD Profile Photo”", text: "The full-size JPG is saved to your device." },
    ],
    faqs: [FAQS[2], FAQS[5], FAQS[7], FAQS[14], FAQS[12]],
  },
  {
    path: "/instagram-story-downloader",
    short: "Story Downloader",
    h1: "Instagram Story Downloader",
    highlight: "Save Stories Anonymously",
    title: "Instagram Story Downloader – Save Stories Anonymously (Photos & Videos)",
    description:
      "Download Instagram stories anonymously in HD. Enter a username to list all active stories (photos & videos) and save them to your device. Free, no login, owner is never notified.",
    keywords:
      "instagram story downloader, download instagram stories, anonymous story viewer, instagram story saver, story download online, ig story downloader",
    placeholder: "Enter Instagram username to see stories…",
    button: "Get Stories",
    initialTab: "stories",
    emoji: "⏱️",
    intro: [
      "Instagram stories disappear after 24 hours. Use the Instagram story downloader to view and save the active stories of any public account – both photo and video stories – in their original quality.",
      "Because you never log in, the account owner can’t see that you looked at their story.",
    ],
    features: [
      { title: "Anonymous", text: "No login, so you are never listed as a story viewer." },
      { title: "Photo & Video Stories", text: "Every active story is shown with its own download button." },
      { title: "HD Files", text: "Stories are saved in the highest resolution available." },
      { title: "Instant Preview", text: "Watch each story in the browser before downloading." },
    ],
    steps: [
      { title: "Type the username", text: "Enter the @username of a public account that posted a story in the last 24 hours." },
      { title: "Press “Get Stories”", text: "All active stories are loaded in the Stories tab." },
      { title: "Download", text: "Open a story for a preview and press the download button." },
    ],
    faqs: [FAQS[3], FAQS[5], FAQS[6], FAQS[9], FAQS[10]],
  },
  {
    path: "/instagram-highlights-downloader",
    short: "Highlights",
    h1: "Instagram Highlights Downloader",
    highlight: "Save Story Highlights",
    title: "Instagram Highlights Downloader – Download Story Highlights in HD",
    description:
      "Download Instagram story highlights in HD. Search a username, open any highlight and save every photo and video inside it. Free, anonymous and works on mobile.",
    keywords:
      "instagram highlights downloader, download instagram highlights, story highlights saver, instagram highlight viewer, save ig highlights",
    placeholder: "Enter username or highlight link…",
    button: "Get Highlights",
    initialTab: "highlights",
    emoji: "🌟",
    intro: [
      "Story highlights are the permanent albums shown under an Instagram bio. This tool lists all public highlights of an account and lets you download every story inside them.",
      "You can also paste a direct highlight link (instagram.com/stories/highlights/…) to jump straight to that album.",
    ],
    features: [
      { title: "All Highlights Listed", text: "See every highlight cover with its title." },
      { title: "Download Every Story", text: "Each photo or video inside a highlight can be saved individually." },
      { title: "Direct Link Support", text: "Paste a highlight URL to open it right away." },
      { title: "Free & Private", text: "No sign-up and no trace for the account owner." },
    ],
    steps: [
      { title: "Enter username or highlight link", text: "Use @username or paste a highlight URL." },
      { title: "Choose a highlight", text: "Click a highlight circle in the Highlights tab to load its stories." },
      { title: "Download your favourites", text: "Press download on any photo or video." },
    ],
    faqs: [FAQS[4], FAQS[5], FAQS[6], FAQS[7], FAQS[10]],
  },
  {
    path: "/instagram-reels-downloader",
    short: "Reels Downloader",
    h1: "Instagram Reels Downloader",
    highlight: "Download Reels in HD (MP4)",
    title: "Instagram Reels Downloader – Download Reels Video in HD MP4 Free",
    description:
      "Instagram reels downloader: paste a reel link and download the video in HD MP4. Or enter a username to browse and save all of their reels. Free, fast, no watermark, no login.",
    keywords:
      "instagram reels downloader, download instagram reels, reel downloader hd, save instagram reels, insta reels download mp4, reels video downloader",
    placeholder: "Paste Instagram reel link or @username…",
    button: "Download Reel",
    initialTab: "reels",
    emoji: "🎬",
    intro: [
      "Found a reel you love? Paste its link and download it as a clean MP4 video in HD – no watermark added, no app needed.",
      "Prefer to browse? Enter a username and open the Reels tab to see their latest reels with view counts, likes and one-click download.",
    ],
    features: [
      { title: "HD MP4 Video", text: "Highest available resolution, plays on every device." },
      { title: "No Watermark", text: "Files come straight from Instagram with nothing added." },
      { title: "Browse a Creator’s Reels", text: "Search by username to list reels with play counts." },
      { title: "Fast & Mobile Friendly", text: "Optimised for Android and iPhone browsers." },
    ],
    steps: [
      { title: "Copy the reel link", text: "In Instagram tap Share → Copy link on the reel." },
      { title: "Paste & press Download Reel", text: "The reel preview loads in a moment." },
      { title: "Save the MP4", text: "Press “Download Video” to store it on your device." },
    ],
    faqs: [FAQS[1], FAQS[7], FAQS[9], FAQS[11], FAQS[13]],
  },
  {
    path: "/instagram-video-downloader",
    short: "Video & Photo",
    h1: "Instagram Video & Photo",
    highlight: "Downloader for Posts",
    title: "Instagram Video & Photo Downloader – Save Posts, IGTV & Carousels",
    description:
      "Download Instagram post videos, photos and multi-image carousels in full quality. Paste the post link and save every image or video. Free online tool, no login required.",
    keywords:
      "instagram video downloader, instagram photo downloader, download instagram post, instagram carousel downloader, igtv downloader, save instagram pictures",
    placeholder: "Paste Instagram post / video link…",
    button: "Download",
    initialTab: "posts",
    emoji: "🖼️",
    intro: [
      "Save Instagram feed posts – single photos, videos and multi-slide carousels – in their original quality. Paste the post link and download each slide with one click.",
      "You can also enter a username to browse recent posts of a public profile.",
    ],
    features: [
      { title: "Carousel Support", text: "Every photo or video in a multi-slide post gets its own download button." },
      { title: "Original Quality", text: "No compression – the same file Instagram serves." },
      { title: "Caption & Stats", text: "See the caption, likes and comments next to the media." },
      { title: "Works Everywhere", text: "Android, iOS, Windows, macOS and Linux browsers." },
    ],
    steps: [
      { title: "Copy the post link", text: "Tap ⋯ on the post and choose “Copy link”." },
      { title: "Paste it here", text: "Press Download and wait for the preview." },
      { title: "Save the photos / videos", text: "Use the download button on each slide." },
    ],
    faqs: [FAQS[1], FAQS[5], FAQS[7], FAQS[8], FAQS[11]],
  },
];

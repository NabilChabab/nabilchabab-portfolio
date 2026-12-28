const asset = import.meta.glob(
  "@/assets/{covers,covers/small,gallery}/*.webp",
  {
    eager: true,
    import: "default",
  },
);
const cover = (name) => asset[`/src/assets/covers/${name}.webp`];
const small = (name) => asset[`/src/assets/covers/small/${name}.webp`];
const shot = (name, alt) => ({
  src: asset[`/src/assets/gallery/${name}.webp`],
  alt,
  wide: !/phone|brimscore|diarna/.test(name),
});

/**
 * One entry = one card on the home page + one page at /projects/:slug.
 * size: "main" (big card), "side" (normal card), "small" (list row).
 * links: only real, public addresses. No link is better than a wrong one.
 */
export const projects = [
  {
    slug: "brimscore",
    name: "BRIMSCORE",
    size: "main",
    type: "Mobile app",
    status: "On the App Store and Google Play",
    tagline: "Live football scores, match stats and goal alerts in one app.",
    cover: cover("brimscore"),
    small: small("brimscore"),
    problem:
      "Football fans want the score now, not in a minute. They also want line-ups, statistics and standings without switching between apps.",
    role: "I built the mobile app and the API behind it, then prepared it for both stores.",
    features: [
      "Live scores and a match feed grouped by league",
      "Match details: momentum, events, line-ups with ratings, heatmaps, shots, head-to-head and commentary",
      "Standings with home and away filters, top scorers and assists",
      "Player and team profiles",
      "Goal and kick-off notifications for favourite teams",
      "Football news and global search",
      "Sign in with Apple or Google to keep favourites in sync",
    ],
    challenge:
      "A live screen asks for new data every second. Sending all of that to the football data provider would be slow and expensive. The API answers from a short shared cache, the app stops asking when the screen is not visible, and a lock makes sure goal alerts are checked by one process at a time.",
    stack: [
      "React Native",
      "Expo",
      "Laravel",
      "Sanctum",
      "Sportmonks API",
      "Firebase",
      "APNs",
      "Google Mobile Ads",
    ],
    links: [
      {
        kind: "appstore",
        label: "App Store",
        href: "https://apps.apple.com/us/app/brimscore/id6844070547",
      },
      {
        kind: "play",
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.brimscore.app",
      },
    ],
    gallery: [
      shot("brimscore-1", "BRIMSCORE home screen with live matches and news"),
      shot("brimscore-2", "BRIMSCORE live match feed"),
      shot("brimscore-3", "BRIMSCORE match momentum"),
      shot("brimscore-4", "BRIMSCORE league details"),
      shot("brimscore-5", "BRIMSCORE standings"),
      shot("brimscore-6", "BRIMSCORE player profile"),
    ],
  },
  {
    slug: "profynd",
    name: "Profynd",
    size: "main",
    type: "Web platform",
    status: "Online",
    tagline:
      "A recruitment platform (ATS) that matches candidates with jobs using AI.",
    cover: cover("profynd"),
    small: small("profynd"),
    problem:
      "Recruiters at IT services and recruitment firms read a lot of CVs, compare them with job offers by hand, and follow every candidate across several tools.",
    role: "I worked on the REST API, the AI matching, the OCR, the AI agent inside the platform, and the automations with Microsoft Teams and Google.",
    features: [
      "REST API of the platform",
      "AI matching between candidates and job offers",
      "OCR that extracts text from documents",
      "An AI agent available inside the ATS",
      "Automations with Microsoft Teams and Google",
    ],
    challenge:
      "Matching, OCR and the AI agent are three different jobs, but recruiters should feel one product. The work was to connect them through one API, so that information read from a document can be used by the rest of the platform.",
    stack: ["Laravel", "Vue.js", "MySQL", "Docker", "OpenAI API"],
    links: [
      { kind: "live", label: "Visit website", href: "https://profynd.fr/" },
    ],
    gallery: [
      shot("profynd-wide", "Profynd website on desktop"),
      shot("profynd-phone", "Profynd website on a phone"),
    ],
  },
  {
    slug: "classiq",
    name: "ClassIQ",
    size: "main",
    type: "Web and mobile platform",
    status: "Online",
    tagline:
      "One platform to run a language centre, from first call to payroll.",
    cover: cover("classiq"),
    small: small("classiq"),
    problem:
      "Many language centres run on spreadsheets, paper registers and chat groups. Students, attendance, invoices and teacher payments live in different places.",
    role: "I develop the API and the app, for web, iOS and Android.",
    features: [
      "Separate areas for admins, teachers, students and parents",
      "Admissions, leads and placement tests",
      "Attendance with QR codes, exams and report cards",
      "Invoices, payments, expenses and payroll",
      "Live video classes and real-time messaging",
      "WhatsApp messages and push notifications",
      "Jasmine, an AI coach for students",
      "Several centres on the same platform, each with its own data",
    ],
    challenge:
      "Many schools share one platform, and a school must never see the data of another one. The API finds the school before it handles any request. If it cannot tell which school is asking, it returns nothing instead of guessing.",
    stack: [
      "Laravel",
      "React Native",
      "Expo",
      "MySQL",
      "Laravel Reverb",
      "LiveKit",
      "WhatsApp API",
      "Docker",
    ],
    links: [
      {
        kind: "live",
        label: "Visit website",
        href: "https://class-iq-chi.vercel.app/",
      },
    ],
    gallery: [
      shot("classiq-wide", "ClassIQ website on desktop"),
      shot("classiq-phone", "ClassIQ website on a phone"),
    ],
  },
  {
    slug: "diarna",
    name: "Diarna",
    size: "main",
    type: "Mobile app",
    status: "On Google Play",
    tagline: "Find, visit and book property in Morocco from your phone.",
    cover: cover("diarna"),
    small: small("diarna"),
    problem:
      "Looking for a home means many listings, many phone calls and visits that are hard to organise. Diarna puts the search, the owner and the booking in one place.",
    role: "I built the Laravel API, the Flutter app and the Vue.js website and dashboard.",
    features: [
      "Listings for rent and for sale, plus hotels and offices",
      "Search by price, type and location, with a map",
      "Bookings and visit requests",
      "Chat and voice calls with the owner",
      "Online payment with Stripe",
      "Favourites, reviews and owner ratings",
      "Areas for agencies and their teams",
      "An AI assistant that helps with the search",
    ],
    challenge:
      "Not every address in a listing can be found on a map. Diarna first searches for the exact address, then falls back to the centre of the city, so a property still appears in the right area instead of disappearing.",
    stack: [
      "Flutter",
      "Laravel",
      "Vue.js",
      "MySQL",
      "Google Maps",
      "Pusher",
      "Agora",
      "Firebase",
      "Stripe",
    ],
    links: [
      {
        kind: "play",
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=ma.diarna.appv2",
      },
    ],
    gallery: [
      shot("diarna-1", "Diarna home screen with recommended properties"),
      shot("diarna-2", "Diarna property details"),
    ],
  },
  {
    slug: "leanwe",
    name: "LeanWe",
    size: "side",
    type: "ERP",
    status: "Private product",
    tagline:
      "An ERP for IT services companies, built with the Inventiv IT team.",
    cover: cover("leanwe"),
    small: small("leanwe"),
    problem:
      "IT services companies manage employees, absences, expenses, contracts and invoices every month. Separate tools for each one cost money and do not talk to each other.",
    role: "I am a full-stack developer in the team: new features, automated tests, code reviews and refactoring.",
    features: [
      "Dashboards for finances, clients, people and missions",
      "Monthly timesheets, absences and expenses",
      "Quotes, orders and invoices",
      "Suppliers and freelancers, with document compliance",
      "Projects and missions",
      "Several companies in one account, with permissions for each module",
    ],
    challenge:
      "People use the ERP for their daily work, so a new version cannot break it. Robot Framework tests run in GitHub Actions, and Rollbar reports errors.",
    stack: [
      "Laravel",
      "Vue.js",
      "AWS",
      "Laravel Vapor",
      "Docker",
      "Robot Framework",
      "GitHub Actions",
    ],
    note: "This is a private company product, so the code is not public. The screens show sample data.",
    links: [],
    gallery: [
      shot("leanwe-dashboard", "LeanWe resources dashboard with sample data"),
      shot("leanwe-suppliers", "LeanWe suppliers list with sample data"),
      shot("leanwe-login", "LeanWe login page"),
    ],
  },
  {
    slug: "rahti-f-dari",
    name: "Rahti F Dari",
    size: "side",
    type: "Web platform",
    status: "Online",
    tagline:
      "Families in Morocco find home help directly, without a middleman.",
    cover: cover("rahti-f-dari"),
    small: small("rahti-f-dari"),
    problem:
      "Families often find cleaners, cooks and nannies through middlemen. Here, workers and families can find each other directly.",
    role: "I built the React website and the Laravel API.",
    features: [
      "Areas for workers, employers and admins",
      "Worker profiles, job offers and work by the hour",
      "Search by city, job and salary type",
      "Plans that unlock phone numbers",
      "Reviews, favourites and reports",
      "Darija and French, with right-to-left layout",
      "Voice help in Darija",
      "Installs on a phone like an app",
    ],
    challenge:
      "A phone number is private, and it is also what a plan unlocks. The API keeps numbers hidden and counts each one an employer opens. For people who prefer listening to reading, the site also explains itself by voice in Darija.",
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Laravel",
      "Sanctum",
      "MySQL",
      "PWA",
    ],
    links: [
      { kind: "live", label: "Visit website", href: "https://rahtifdari.com/" },
    ],
    gallery: [
      shot("rahti-wide", "Rahti F Dari home page on desktop"),
      shot("rahti-phone", "Rahti F Dari home page on a phone"),
      shot("rahti-pricing", "Rahti F Dari plans page"),
    ],
  },
  {
    slug: "defi",
    name: "défi.ma",
    size: "side",
    type: "Web and mobile platform",
    status: "In development",
    tagline: "Runs a billiards club, from the table to the cash desk.",
    cover: cover("defi"),
    small: small("defi"),
    problem:
      "A billiards club has to track table time, waiting lists, drinks, tournaments and staff, all at the same moment on a busy evening.",
    role: "I am building the API, the web app and the mobile app.",
    features: [
      "Tables, sections and waiting lists",
      "Challenges between players and tournament brackets",
      "Food and drink orders linked to a table, with a cash desk",
      "Club store and loyalty tokens",
      "Staff attendance with QR codes, evaluations and salaries",
      "Alerts when a table goes past its planned time",
    ],
    challenge:
      "A table can be free, occupied or waiting for the next player, and several people change it from different screens. The API decides the status in one place: a table stays occupied while a game is running, then the waiting list is checked.",
    stack: ["Laravel", "Sanctum", "React", "React Native", "Expo"],
    links: [],
    gallery: [
      shot("defi-wide", "défi.ma website on desktop"),
      shot("defi-phone", "défi.ma website on a phone"),
    ],
  },
  {
    slug: "tanaqol",
    name: "TanaQol",
    size: "side",
    type: "Web platform",
    status: "Open source",
    tagline: "A ride platform with live requests, in Spring Boot and Angular.",
    cover: cover("tanaqol"),
    small: small("tanaqol"),
    problem:
      "Passengers need a ride now, and drivers need to see the request at the same moment.",
    role: "I built the Spring Boot API and the Angular app.",
    features: [
      "Rides, vehicles and users",
      "Requests to become a driver, reviewed by an admin",
      "Driver and admin areas",
      "Google Maps in the ride flow",
      "Ride requests and notifications in real time",
      "Secure sign-in with JWT and OAuth2",
    ],
    challenge:
      "Ride requests must arrive without refreshing the page, and each person should only reach their own area. WebSocket carries the live updates, and roles protect both the API and the Angular routes.",
    stack: [
      "Java 17",
      "Spring Boot",
      "Spring Security",
      "Angular 17",
      "NgRx",
      "PostgreSQL",
      "Liquibase",
      "Docker",
    ],
    links: [
      {
        kind: "code",
        label: "API code",
        href: "https://github.com/NabilChabab/TanaQol-api",
      },
      {
        kind: "code",
        label: "Angular code",
        href: "https://github.com/NabilChabab/TanaQol_front",
      },
    ],
    gallery: [],
  },
  {
    slug: "s7i7a",
    name: "S7I7A",
    size: "small",
    type: "Web platform",
    status: "Open source",
    tagline: "Online medical consultations, appointments and medical products.",
    cover: cover("s7i7a"),
    small: small("s7i7a"),
    problem:
      "Booking a doctor and buying medical products usually means two different places. S7I7A brings them together.",
    role: "I built the Laravel API and the Vue.js website.",
    features: [
      "Doctor appointments",
      "Online consultations",
      "Medical products, with or without a prescription",
    ],
    challenge:
      "Some medicines need a prescription and some do not, so the same shop has to follow two different paths.",
    stack: ["Laravel", "Vue.js", "MySQL", "Docker"],
    links: [
      {
        kind: "code",
        label: "API code",
        href: "https://github.com/NabilChabab/S7I7A.ma",
      },
      {
        kind: "code",
        label: "Website code",
        href: "https://github.com/NabilChabab/S7i7a.front",
      },
    ],
    gallery: [],
  },
  {
    slug: "citronix",
    name: "Citronix",
    size: "small",
    type: "REST API",
    status: "Open source",
    tagline: "Farm management API for lemon farms, in Spring Boot.",
    cover: cover("citronix"),
    small: small("citronix"),
    problem:
      "A lemon farm needs to know what is planted, what was harvested and what was sold.",
    role: "I designed and built the API.",
    features: [
      "Farms, fields and trees",
      "Harvests and sales",
      "Search with several criteria",
    ],
    challenge:
      "The business rules matter more than the screens here. Farms, fields, trees and harvests depend on each other, so the API checks the rules before it saves anything.",
    stack: [
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Liquibase",
      "MapStruct",
      "Docker",
    ],
    links: [
      {
        kind: "code",
        label: "Code",
        href: "https://github.com/NabilChabab/Citronix",
      },
    ],
    gallery: [],
  },
];

export const findProject = (slug) => projects.find((p) => p.slug === slug);

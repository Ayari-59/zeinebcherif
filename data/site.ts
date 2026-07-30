// Toutes les infos du site sont centralisées ici : modifier ce fichier suffit
// pour mettre à jour les liens, vidéos et sorties, sans toucher au code.

export const artist = {
  name: "Zeineb Cherif",
  nameAr: "زينب الشريف",
  tagline: "Chanteuse tunisienne",
  taglineAr: "القناة الرسمية للفنانة التونسية زينب الشريف",
  bio: "Zeineb Cherif est une chanteuse tunisienne à la voix chaude et lumineuse. Nourrie de tarab et de chant oriental, elle fait revivre les grands airs du répertoire, d'Ahwak aux mouachahat, et écrit son histoire avec des chansons tendres en dialecte tunisien.",
  bioAr:
    "زينب الشريف مغنّية تونسية بصوت دافئ مشرق. نهلت من الطرب العربي الأصيل والغناء الشرقي الكلاسيكي، فتُحيي على الركح روائع الزمن الجميل، من أهواك إلى الموشحات، وتكتب في الوقت نفسه حكايتها الخاصة بأغانٍ باللهجة التونسية، رقيقة صادقة تصل إلى القلب قبل الأذن، بروحٍ تونسيةٍ أصيلة.",
  // Adresse e-mail de booking : laisser vide pour masquer le bouton e-mail.
  bookingEmail: "",
  // Numéro WhatsApp booking (format international) : laisser vide pour masquer
  // le bouton WhatsApp tant que le numéro n'est pas connu.
  whatsapp: "",
  whatsappMessage: "Bonjour Zeineb, je vous contacte pour une demande de booking.",
};

export const socials = [
  { label: "YouTube", url: "https://www.youtube.com/@zeinebcherifartiste" },
  { label: "Instagram", url: "https://www.instagram.com/zeineb_cherif_officiel" },
  { label: "Facebook", url: "https://www.facebook.com/profile.php?id=61589461367670" },
];

export const platforms = [
  { label: "Spotify", url: "https://open.spotify.com/intl-fr/artist/5DsDH29WQwby3ORt6YfJO1" },
  { label: "YouTube", url: "https://www.youtube.com/@zeinebcherifartiste" },
];

// Dernier clip mis en avant sur la page d'accueil.
export const featuredVideo = {
  id: "mz17aPUtueA",
  title: "Sanaani Sanaa",
  titleAr: "صنعني صانع",
  year: 2026,
};

export const videos = [
  { id: "mz17aPUtueA", title: "Sanaani Sanaa", titleAr: "صنعني صانع", year: 2026 },
  { id: "Z8p2NG8xiqA", title: "Hkeyetna Ghneya", titleAr: "حكايتنا غناية", year: 2026 },
  { id: "IjndW4xdA7M", title: "3adet Layali Lkheir", titleAr: "عادت ليالي الخير", year: 2026 },
  { id: "p5JBUiltpAY", title: "Ahwak", titleAr: "أهواك", year: 2025 },
  { id: "6cS7AZSOt_A", title: "Achraq Ya Tal3et El Badr", titleAr: "أشرق يا طلعة البدر", year: 2025 },
  { id: "eezejQHt86s", title: "Hams Edhakira", titleAr: "همس الذاكرة", year: 2025 },
];

export const releases = [
  {
    title: "Shart Lyeli",
    titleAr: "سهرت ليالي",
    year: 2026,
    type: "Single",
    cover: "/covers/shart-lyeli.jpg",
  },
  {
    title: "Hkeyetna Ghneya",
    titleAr: "حكايتنا غناية",
    year: 2026,
    type: "Single",
    cover: "/covers/hkeyetna-ghneya.jpg",
  },
  {
    title: "Alech Mchit",
    titleAr: "علاش مشيت",
    year: 2026,
    type: "Single",
    cover: "/covers/alech-mchit.jpg",
  },
];

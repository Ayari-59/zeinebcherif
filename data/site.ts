// Toutes les infos du site sont centralisées ici : modifier ce fichier suffit
// pour mettre à jour les liens, vidéos et sorties, sans toucher au code.

export const artist = {
  name: "Zeineb Cherif",
  nameAr: "زينب الشريف",
  tagline: "Soprano tunisienne",
  taglineAr: "القناة الرسمية للفنانة التونسية زينب الشريف",
  bio: "Soprano tunisienne formée au chant lyrique, Zeineb Cherif est titulaire d'un master en musicologie de l'Université de Strasbourg. Soliste avec l'Orchestre symphonique tunisien, elle a incarné Mercédès dans Carmen à l'Opéra de Tunis. Un bagage classique qu'elle met au service du tarab, des mouachahat et de ses propres chansons en dialecte tunisien.",
  bioAr:
    "زينب الشريف سوبرانو تونسية متمكّنة من الغناء الأوبرالي، حاصلة على الماجستير في علم الموسيقى من جامعة ستراسبورغ. غنّت منفردةً مع الأوركسترا السمفونية التونسية، وجسّدت دور مرسيدس في أوبرا كارمن على ركح مسرح أوبرا تونس. ومن هذا الرصيد الكلاسيكي تنهل لمسارٍ فنيّ يمتد من الطرب والموشحات إلى أغانيها الخاصة باللهجة التونسية، بصوتٍ يصل إلى القلب قبل الأذن، وحضورٍ مسرحيٍّ يفيض دفئًا وأصالة.",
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

// Encadré « قريبا » du héro : annonce du nouvel album, la vidéo s'ouvre au clic.
export const albumAnnouncement = {
  labelAr: "قريبا : ألبوم «حكايتنا غناية» 🎼",
  hintAr: "اضغطوا هنا لمشاهدة الإعلان 🎬",
  video: "/couverture.mp4",
  poster: "/couverture-poster.jpg",
};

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

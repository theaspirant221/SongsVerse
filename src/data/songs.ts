export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  cover: string;
  url: string;
  duration: number; // seconds
  genre: string;
  year: number;
}

export interface Artist {
  id: string;
  name: string;
  image: string;
  followers: string;
  bio?: string;
}

export interface Playlist {
  id: string;
  title: string;
  description: string;
  cover: string;
  songIds: string[];
  owner: string;
  gradient: string;
}

export interface Album {
  id: string;
  title: string;
  artist: string;
  composer: string;
  cover: string;
  year: number;
  songIds: string[];
}

// Real public domain vintage Indian music from Internet Archive
// These are actual recordings by legendary Indian singers (pre-1970, public domain)
// Source: archive.org — VintageSense.com Vintage Indian Music collection (CC BY 3.0)
const ia = (identifier: string, filename: string) =>
  `https://archive.org/download/${identifier}/${filename}`;

const cover = (seed: string, w = 400, h = 400) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

// Collection identifiers
const C38 = "www.VintageSense.com-Vintage-Indian-Music-38"; // Sahib Bibi Aur Ghulam (1962)
const C90 = "www.VintageSense.com-Vintage-Indian-Music-90n"; // Pyar Ki Bazi (1967)
const C75 = "www.VintageSense.com-Vintage-Indian-Music-75n"; // Benazir (1964)
const C67 = "www.VintageSense.com-Vintage-Indian-Music-67n"; // Saajan, Sachaai, Wapas, Vishwas (1969)

export const SONGS: Song[] = [
  // === Sahib Bibi Aur Ghulam (1962) — Music: Hemant Kumar ===
  {
    id: "s1",
    title: "Meri Baat Rahi Mere Man Mein",
    artist: "Asha Bhosle",
    album: "Sahib Bibi Aur Ghulam",
    cover: cover("meri-baat"),
    url: ia(C38, "10801_indian_music_VintageSense.com_1962_Sahib-Bibi-Aur-Ghulam--1962-_Asha-_1962-Sahib-Bibi-Aur-Ghulam--1962--13-Meri-Baat-Rahi-Mere-Man-Mein_VintageSense.com_song_id_10801.mp3"),
    duration: 210,
    genre: "Bollywood",
    year: 1962,
  },
  {
    id: "s2",
    title: "Na Jao Saiyan Chhuda Ke Baiyan",
    artist: "Geeta Dutt",
    album: "Sahib Bibi Aur Ghulam",
    cover: cover("na-jao-saiyan"),
    url: ia(C38, "10802_indian_music_VintageSense.com_1962_Sahib-Bibi-Aur-Ghulam--1962-_Geeta-Dutt_1962-Sahib-Bibi-Aur-Ghulam--1962--08-Na-Jao-Saiyan-Chhuda-Ke-Baiyan_VintageSense.com_song_id_10802.mp3"),
    duration: 206,
    genre: "Bollywood",
    year: 1962,
  },
  {
    id: "s3",
    title: "Piya Aiso Jiya Mein",
    artist: "Geeta Dutt",
    album: "Sahib Bibi Aur Ghulam",
    cover: cover("piya-aiso"),
    url: ia(C38, "10803_indian_music_VintageSense.com_1962_Sahib-Bibi-Aur-Ghulam--1962-_Geeta-Dutt_1962-Sahib-Bibi-Aur-Ghulam--1962--10-Piya-Aiso-Jiya-Mein_VintageSense.com_song_id_10803.mp3"),
    duration: 207,
    genre: "Bollywood",
    year: 1962,
  },
  {
    id: "s4",
    title: "Sahib Bibi Aur Ghulam — Title Theme",
    artist: "Hemant Kumar",
    album: "Sahib Bibi Aur Ghulam",
    cover: cover("sahib-title"),
    url: ia(C38, "10805_indian_music_VintageSense.com_1962_Sahib-Bibi-Aur-Ghulam--1962-_Hemant-Kumar_1962-Sahib-Bibi-Aur-Ghulam--1962--15-Title-Music_VintageSense.com_song_id_10805.mp3"),
    duration: 152,
    genre: "Bollywood",
    year: 1962,
  },

  // === Pyar Ki Bazi (1967) — Music: Jimmi ===
  {
    id: "s5",
    title: "Pyar Kiya Hai To Yeh Pyar Nibhana",
    artist: "Mohammed Rafi",
    album: "Pyar Ki Bazi",
    cover: cover("pyar-kiya"),
    url: ia(C90, "17802_indian_music_VintageSense.com_Pyar_Ki_Bazi_01__1967_Rafi__Suman_Kalyanpur_Pyar_kiya_hai_to_yeh_pyar_nibhana_Jimmi_VintageSense.com_song_id_17802.mp3"),
    duration: 256,
    genre: "Bollywood",
    year: 1967,
  },
  {
    id: "s6",
    title: "Dilbar Nazar Mila Lo",
    artist: "Suman Kalyanpur",
    album: "Pyar Ki Bazi",
    cover: cover("dilbar-nazar"),
    url: ia(C90, "17803_indian_music_VintageSense.com_Pyar_Ki_Bazi_02_1967_Kamal_Barot__Suman_Kalyanpur_Dilbar_nazar_mila_lo_dum_bhar_to_muskura_ley_Jimmi_VintageSense.com_song_id_17803.mp3"),
    duration: 201,
    genre: "Bollywood",
    year: 1967,
  },
  {
    id: "s7",
    title: "Hamein Pyar Karnay Na Dega Zamana",
    artist: "Mohammed Rafi",
    album: "Pyar Ki Bazi",
    cover: cover("hamein-pyar"),
    url: ia(C90, "17804_indian_music_VintageSense.com_Pyar_Ki_Bazi_03_1967_Rafi__Geeta_Dutt_Hamei-n_pyar_karnay_na_dega_zamana_Jimmi_VintageSense.com_song_id_17804.mp3"),
    duration: 296,
    genre: "Bollywood",
    year: 1967,
  },
  {
    id: "s8",
    title: "Bade Haseen Hain",
    artist: "Mahendra Kapoor",
    album: "Pyar Ki Bazi",
    cover: cover("bade-haseen"),
    url: ia(C90, "17805_indian_music_VintageSense.com_Pyar_Ki_Bazi_04_1967_Mahendar_KapoorUsha_Mangeshkar__chorus_Bade_haseen_hai-n_mera_bus_chalay_to_Jimmi_VintageSense.com_song_id_17805.mp3"),
    duration: 375,
    genre: "Bollywood",
    year: 1967,
  },

  // === Benazir (1964) — Music: S.D. Burman ===
  {
    id: "s9",
    title: "Aaj Sheeshay Mein Dil Mein",
    artist: "Mohammed Rafi",
    album: "Benazir",
    cover: cover("aaj-sheeshay"),
    url: ia(C75, "14801_indian_music_VintageSense.com_Benazir_03_1964_Rafi_Aaj_sheeshay_mei-n_dil_mei-n_ej_jaan-e-tamanna_SD_Burman_VintageSense.com_song_id_14801.mp3"),
    duration: 209,
    genre: "Bollywood",
    year: 1964,
  },
  {
    id: "s10",
    title: "Husn Ki Baharein Liye Aaye Thay",
    artist: "Lata Mangeshkar",
    album: "Benazir",
    cover: cover("husn-ki-baharein"),
    url: ia(C75, "14802_indian_music_VintageSense.com_Benazir_04_1964_Lata_Husn_ki_baharei-n_liye_aaye_thay_sanam_SD_Burman_VintageSense.com_song_id_14802.mp3"),
    duration: 167,
    genre: "Bollywood",
    year: 1964,
  },
  {
    id: "s11",
    title: "Mil Jaa Re Jaan-e-Jaana",
    artist: "Lata Mangeshkar",
    album: "Benazir",
    cover: cover("mil-jaa-re"),
    url: ia(C75, "14803_indian_music_VintageSense.com_Benazir_05_1964_Lata_Mil_jaa_re_jaan-e-jaana_mil_ja_SD_Burman_VintageSense.com_song_id_14803.mp3"),
    duration: 194,
    genre: "Bollywood",
    year: 1964,
  },
  {
    id: "s12",
    title: "Mubarak Ho Woh Dil",
    artist: "Lata Mangeshkar",
    album: "Benazir",
    cover: cover("mubarak-ho"),
    url: ia(C75, "14804_indian_music_VintageSense.com_Benazir_06_1964_LataAshaUsha_Mangeshkar_Mubarak_ho_woh_dil_jis_ko_kisi_se_pyar_ho_jaaye_SD_Burman_VintageSense.com_song_id_14804.mp3"),
    duration: 152,
    genre: "Bollywood",
    year: 1964,
  },

  // === Saajan (1969) ===
  {
    id: "s13",
    title: "Saajan Saajan Pukaroon",
    artist: "Lata Mangeshkar",
    album: "Saajan",
    cover: cover("saajan-pukaroon"),
    url: ia(C67, "13201_indian_music_vintagesense.com_1969_saajan1969_lata_1969Saajan196915SaajanSaajanPukaroon_vintagesense.com_song_id_13201.mp3"),
    duration: 265,
    genre: "Bollywood",
    year: 1969,
  },
  {
    id: "s14",
    title: "Ae Mere Meharbaan",
    artist: "Lata Mangeshkar",
    album: "Saajan",
    cover: cover("ae-mere-meharbaan"),
    url: ia(C67, "13202_indian_music_vintagesense.com_1969_saajan1969_lata_1969Saajan196916AeMereMeharbaan_vintagesense.com_song_id_13202.mp3"),
    duration: 249,
    genre: "Bollywood",
    year: 1969,
  },

  // === Sachaai (1969) ===
  {
    id: "s15",
    title: "Kabse Dhari Hai Saamne Botal",
    artist: "Asha Bhosle",
    album: "Sachaai",
    cover: cover("kabse-dhari"),
    url: ia(C67, "13205_indian_music_vintagesense.com_1969_sachaai1969_ashaRafi_1969Sachaai1969KabseDhariHaiSaamneBotal_vintagesense.com_song_id_13205.mp3"),
    duration: 419,
    genre: "Bollywood",
    year: 1969,
  },

  // === Vishwas (1969) ===
  {
    id: "s16",
    title: "Aap Se Humko Bichhre Huye",
    artist: "Suman Kalyanpur",
    album: "Vishwas",
    cover: cover("aap-se-humko"),
    url: ia(C67, "13265_indian_music_vintagesense.com_1969_vishwas1969_sumanKalyanpurManhar_1969Vishwas196913AapSeHumKoBichhreHuye_vintagesense.com_song_id_13265.mp3"),
    duration: 240,
    genre: "Bollywood",
    year: 1969,
  },

  // === Wapas (1969) ===
  {
    id: "s17",
    title: "Ek Tera Saath Humko",
    artist: "Mohammed Rafi",
    album: "Wapas",
    cover: cover("ek-tera-saath"),
    url: ia(C67, "13267_indian_music_vintagesense.com_1969_wapas1969_rafiLata_1969Wapas1969EkTeraSaathHumko_vintagesense.com_song_id_13267.mp3"),
    duration: 220,
    genre: "Bollywood",
    year: 1969,
  },
  {
    id: "s18",
    title: "Aayee Bahaaron Ki Shaam",
    artist: "Mohammed Rafi",
    album: "Wapas",
    cover: cover("aayee-bahaaron"),
    url: ia(C67, "13268_indian_music_vintagesense.com_1969_wapas1969_rafi_1969Wapas1969AayeeBahaaronKiShaam_vintagesense.com_song_id_13268.mp3"),
    duration: 210,
    genre: "Bollywood",
    year: 1969,
  },
];

export const ARTISTS: Artist[] = [
  { id: "a1", name: "Lata Mangeshkar", image: cover("lata-mangeshkar", 300, 300), followers: "8.2M", bio: "Nightingale of India — the most recorded voice in history." },
  { id: "a2", name: "Mohammed Rafi", image: cover("mohammed-rafi", 300, 300), followers: "7.5M", bio: "Golden voice of Bollywood's golden era." },
  { id: "a3", name: "Asha Bhosle", image: cover("asha-bhosle", 300, 300), followers: "6.1M", bio: "Versatile queen of playback singing." },
  { id: "a4", name: "Geeta Dutt", image: cover("geeta-dutt", 300, 300), followers: "3.4M", bio: "Soulful voice of 1950s-60s Bollywood romance." },
  { id: "a5", name: "Hemant Kumar", image: cover("hemant-kumar", 300, 300), followers: "2.8M", bio: "Composer and singer of haunting melodies." },
  { id: "a6", name: "Suman Kalyanpur", image: cover("suman-kalyanpur", 300, 300), followers: "2.1M", bio: "Sweet-voiced playback singer of the 60s." },
  { id: "a7", name: "Mahendra Kapoor", image: cover("mahendra-kapoor", 300, 300), followers: "1.9M", bio: "Baritone legend of patriotic and film songs." },
  { id: "a8", name: "Usha Mangeshkar", image: cover("usha-mangeshkar", 300, 300), followers: "1.5M", bio: "The youngest Mangeshkar sister's versatile voice." },
  { id: "a9", name: "S.D. Burman", image: cover("sd-burman", 300, 300), followers: "3.2M", bio: "Master composer of melodic film music." },
  { id: "a10", name: "Kishore Kumar", image: cover("kishore-kumar", 300, 300), followers: "9.1M", bio: "The yodeling legend of Indian cinema." },
  { id: "a11", name: "Mukesh", image: cover("mukesh", 300, 300), followers: "3.8M", bio: "The voice of Raj Kapoor's on-screen persona." },
  { id: "a12", name: "Manna Dey", image: cover("manna-dey", 300, 300), followers: "2.5M", bio: "Classical maestro of playback singing." },
];

export const PLAYLISTS: Playlist[] = [
  {
    id: "p1",
    title: "Golden Era Romance",
    description: "Timeless romantic melodies from Bollywood's golden era (1960s).",
    cover: cover("golden-romance", 500, 500),
    songIds: ["s1", "s2", "s3", "s5", "s9", "s10", "s11", "s17"],
    owner: "SongsVerse",
    gradient: "from-blue-700/50 via-indigo-600/30 to-purple-600/20",
  },
  {
    id: "p2",
    title: "Lata Mangeshkar Classics",
    description: "The nightingale's most beloved vintage recordings.",
    cover: cover("lata-classics", 500, 500),
    songIds: ["s10", "s11", "s12", "s13", "s14"],
    owner: "SongsVerse",
    gradient: "from-blue-600/50 via-indigo-600/30 to-violet-600/20",
  },
  {
    id: "p3",
    title: "Mohammed Rafi Essentials",
    description: "The golden voice that defined an era of Bollywood music.",
    cover: cover("rafi-essentials", 500, 500),
    songIds: ["s5", "s7", "s9", "s17", "s18"],
    owner: "SongsVerse",
    gradient: "from-indigo-700/50 via-blue-600/30 to-purple-600/20",
  },
  {
    id: "p4",
    title: "Geeta Dutt Soul",
    description: "Soulful, melancholic melodies from the legendary Geeta Dutt.",
    cover: cover("geeta-dutt-soul", 500, 500),
    songIds: ["s2", "s3", "s7"],
    owner: "SongsVerse",
    gradient: "from-cyan-700/40 via-blue-600/25 to-indigo-600/15",
  },
  {
    id: "p5",
    title: "1960s Bollywood Nostalgia",
    description: "A nostalgic journey through 1960s Hindi film music.",
    cover: cover("60s-nostalgia", 500, 500),
    songIds: ["s1", "s5", "s9", "s13", "s16", "s18"],
    owner: "SongsVerse",
    gradient: "from-purple-700/50 via-blue-600/30 to-indigo-500/20",
  },
  {
    id: "p6",
    title: "S.D. Burman Masterpieces",
    description: "Legendary compositions by the maestro S.D. Burman.",
    cover: cover("sd-burman", 500, 500),
    songIds: ["s9", "s10", "s11", "s12"],
    owner: "SongsVerse",
    gradient: "from-violet-700/50 via-indigo-600/30 to-cyan-500/20",
  },
];

export const ALBUMS: Album[] = [
  { id: "al1", title: "Sahib Bibi Aur Ghulam", artist: "Hemant Kumar", composer: "Hemant Kumar", cover: cover("sahib-bibi-ghulam"), year: 1962, songIds: ["s1", "s2", "s3", "s4"] },
  { id: "al2", title: "Pyar Ki Bazi", artist: "Jimmi", composer: "Jimmi", cover: cover("pyar-ki-bazi"), year: 1967, songIds: ["s5", "s6", "s7", "s8"] },
  { id: "al3", title: "Benazir", artist: "S.D. Burman", composer: "S.D. Burman", cover: cover("benazir"), year: 1964, songIds: ["s9", "s10", "s11", "s12"] },
  { id: "al4", title: "Saajan", artist: "Various", composer: "Various", cover: cover("saajan-1969"), year: 1969, songIds: ["s13", "s14"] },
  { id: "al5", title: "Sachaai", artist: "Various", composer: "Various", cover: cover("sachaai"), year: 1969, songIds: ["s15"] },
  { id: "al6", title: "Vishwas", artist: "Various", composer: "Various", cover: cover("vishwas"), year: 1969, songIds: ["s16"] },
  { id: "al7", title: "Wapas", artist: "Various", composer: "Various", cover: cover("wapas"), year: 1969, songIds: ["s17", "s18"] },
];

export const GENRES = [
  { name: "Bollywood", color: "from-blue-500 via-indigo-500 to-purple-500", cover: cover("bollywood") },
  { name: "Classical", color: "from-indigo-700 via-blue-700 to-cyan-700", cover: cover("classical") },
  { name: "Ghazal", color: "from-purple-700 via-violet-700 to-indigo-700", cover: cover("ghazal") },
  { name: "Sufi", color: "from-cyan-600 via-blue-600 to-indigo-700", cover: cover("sufi") },
  { name: "Devotional", color: "from-blue-600 via-indigo-600 to-violet-700", cover: cover("devotional") },
  { name: "Folk", color: "from-cyan-600 via-teal-600 to-blue-700", cover: cover("folk-in") },
  { name: "Punjabi", color: "from-blue-500 via-indigo-500 to-violet-600", cover: cover("punjabi") },
  { name: "Indie", color: "from-violet-600 via-purple-600 to-fuchsia-600", cover: cover("indie-in") },
];

export function getSongById(id: string): Song | undefined {
  return SONGS.find((s) => s.id === id);
}

export function getSongsByIds(ids: string[]): Song[] {
  return ids.map((id) => getSongById(id)).filter(Boolean) as Song[];
}

export function formatTime(seconds: number): string {
  if (isNaN(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

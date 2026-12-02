import type { RegionId } from "@/types/culture";

export interface StoryBeat {
  year: string;
  title: string;
  body: string;
  region: RegionId;
}

export const STORY_BEATS: StoryBeat[] = [
  {
    year: "1670-an",
    title: "Kanal, benteng, dan kantor dagang",
    body: "VOC memindahkan pusat dagangnya ke sisi utara kota dan menggali kanal sebagai jalan air. Gudang, kantor, dan rumah pedagang berdiri mengelilingi benteng. Dari titik inilah kawasan yang kini disebut Kota Lama mulai terbentuk.",
    region: "kota-lama",
  },
  {
    year: "1741 sampai 1743",
    title: "Geger Pecinan dan kota yang berpindah",
    body: "Kerusuhan besar melanda kota dan memaksa banyak warga Tionghoa meninggalkan rumah mereka di dekat benteng. Mereka menetap lebih ke selatan, di sekitar Gang Pinggir dan Gang Lombok. Perpindahan itu mengubah peta kota sekaligus menumbuhkan Pecinan yang bertahan sampai hari ini.",
    region: "pecinan",
  },
  {
    year: "1753",
    title: "Kubah tembaga di tengah kota",
    body: "Gereja Blenduk selesai dibangun dengan denah salib Yunani dan kubah tembaga yang mencolok. Sampai sekarang jemaatnya masih beribadah di sana, menjadikannya salah satu bangunan tertua di Semarang yang terus dipakai.",
    region: "kota-lama",
  },
  {
    year: "1880-an",
    title: "Serambi masjid dan ulama Kauman",
    body: "Di sekitar Masjid Agung, Kauman tumbuh sebagai kampung santri. Kyai Saleh Darat mengajar, menulis, dan menyusun terjemahan Al-Qur'an berbahasa Jawa. Jejaknya masih terasa pada ritme kampung yang tenang di tengah pusat kota.",
    region: "kauman",
  },
  {
    year: "1904 sampai 1907",
    title: "Seribu pintu untuk kereta api",
    body: "Nederlandsch-Indische Spoorweg Maatschappij membangun kantor pusatnya di atas lahan seluas hampir dua hektar. Bangunan yang kemudian dijuluki Lawang Sewu ini menjadi saksi jaringan kereta api yang menghubungkan kota-kota di Jawa.",
    region: "kota-lama",
  },
  {
    year: "Setiap Ramadan",
    title: "Warak Ngendog turun ke jalan",
    body: "Tradisi Dugderan menutup bulan puasa dengan pasar malam dan arak-arakan. Warak Ngendog, makhluk berkepala naga, berbadan kambing, dan membawa telur, menjadi lambang pertemuan tiga budaya yang membentuk kota ini.",
    region: "warak",
  },
];

export const SEJARAH_INTRO = [
  "Semarang tidak dibangun sekali jadi. Kota ini tumbuh berlapis, seperti endapan sungai: kanal dari masa dagang, gang-gang pecinan, serambi masjid, lalu pasar yang berpindah dan kembali lagi. Setiap lapisan meninggalkan bentuknya sendiri pada wajah kota.",
  "Yang menarik, lapisan-lapisan itu tidak saling menutupi. Mereka berdiri berdampingan. Gereja Blenduk masih beribadah, klenteng Tay Kak Sie masih menyala, Masjid Kauman masih membuka serambinya, dan Warak Ngendog masih dijual setiap Ramadan. Cerita di bawah ini mengikuti enam titik yang membuat kota ini seperti sekarang.",
];

export const SEJARAH_OUTRO =
  "Kalau kamu berjalan dari Kota Lama ke arah selatan, kamu bisa merasakan perpindahan itu dalam satu sore. Bata merah berubah jadi lampion, lalu jadi menara masjid, lalu jadi keramaian pasar. Semarang tidak memilih salah satu lapisan. Ia membiarkan semuanya menumpuk, dan itulah yang membuatnya tetap hidup.";

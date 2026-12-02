import { PHOTOS } from "@/data/credits";
import type { RegionId, RegionLayer } from "@/types/culture";

export const REGION_ORDER: RegionId[] = [
  "kota-lama",
  "pecinan",
  "kauman",
  "warak",
];

export const REGION_FOLDER_LABEL: Record<RegionId, string> = {
  "kota-lama": "Kota Lama",
  pecinan: "Pecinan & Semawis",
  kauman: "Kauman & Dugderan",
  warak: "Warak Ngendog",
};

export const REGIONS: RegionLayer[] = [
  {
    id: "kota-lama",
    number: "01",
    title: "Kota Lama",
    shortTitle: "Kota Lama",
    subtitle: "Jejak kolonial di tepi kanal",
    era: "Abad ke-17 sampai ke-20",
    accentColor: "#D96B43",
    accentInk: "#8F3A1F",
    accentSoft: "#F7E3D9",
    badgeBg: "#F2D3C3",
    summary:
      "Bata merah, kubah tembaga, dan kanal-kanal tua menyimpan cerita kota pelabuhan yang tumbuh dari perdagangan rempah.",
    storyParagraphs: [
      "Kota Lama lahir dari kebutuhan sebuah kota pelabuhan. Pada abad ke-17, VOC membangun benteng dan kanal di sisi utara Semarang. Di dalamnya tumbuh kantor dagang, gudang, gereja, dan rumah tinggal bergaya Indisch, campuran arsitektur Eropa dengan iklim tropis.",
      "Gereja Blenduk menjadi salah satu bangunan yang paling bertahan. Dibangun pada 1753 dengan denah salib Yunani dan kubah tembaga, gereja ini masih digunakan oleh jemaat GPIB Immanuel. Di sekitarnya, Gedung Marba dan deretan ruko tua menjaga garis langit kawasan.",
      "Lawang Sewu berdiri sedikit ke selatan, di kawasan Tugu Muda. Bekas kantor Nederlandsch-Indische Spoorweg Maatschappij ini dibangun pada 1904 sampai 1907. Julukan seribu pintu melekat pada deretan pintu dan jendela tinggi yang membuat bangunan terasa lapang.",
      "Pada 2018 kawasan ini ditata ulang. Kanal dibersihkan, jalan berbatu dikembalikan, dan fasad gedung tua dipugar satu per satu. Hari ini Kota Lama menjadi tempat orang berjalan sore, berfoto di depan Blenduk, lalu duduk di beranda kafe yang menempati gudang berusia ratusan tahun.",
    ],
    highlights: [
      "Gereja Blenduk",
      "Gedung Marba",
      "Lawang Sewu",
      "Kanal Kota Lama",
      "Kopi di gedung tua",
    ],
    mapQuery: "Kota Lama Semarang",
    photos: [
      PHOTOS.marba,
      PHOTOS.blenduk,
      PHOTOS.lawangSewu,
      PHOTOS.tuguMuda,
      PHOTOS.kotaLamaStreet,
    ],
    defaultPosition: { x: 0.22, y: 0.2 },
  },
  {
    id: "pecinan",
    number: "02",
    title: "Pecinan",
    shortTitle: "Pecinan",
    subtitle: "Dagang, klenteng, dan kuliner akulturasi",
    era: "Sejak abad ke-15",
    accentColor: "#E5A236",
    accentInk: "#7A4E08",
    accentSoft: "#FAEBCB",
    badgeBg: "#F5DFAE",
    summary:
      "Dari Gang Lombok sampai Simongan, jejak Tionghoa membentuk rasa, ritual, dan ritme pasar Kota Semarang.",
    storyParagraphs: [
      "Pecinan Semarang tumbuh di sepanjang Gang Pinggir, Gang Lombok, dan Jalan Wotgandul. Sejak abad ke-15, pedagang Tionghoa berperan besar dalam perdagangan kota. Mereka menetap, berdagang, dan membangun klenteng, pasar, serta jaringan komunitas.",
      "Klenteng Tay Kak Sie di Gang Lombok berdiri pada 1746. Awalnya tempat pemujaan Guan Yin, kemudian berkembang menjadi klenteng yang menghormati banyak dewa. Di Simongan, Sam Poo Kong mengenang Laksamana Zheng He yang singgah di Semarang dalam pelayaran besar abad ke-15.",
      "Akulturasi terasa paling jelas di meja makan. Lumpia membungkus rebung dan telur dalam kulit tipis, wingko babat memadukan kelapa dengan ketan, dan tahu pong disajikan dengan petis. Setiap Ramadan dan Imlek, kawasan ini berganti wajah menjadi pasar rakyat yang ramai.",
      "Sejak 2004, Gang Semawis berubah menjadi pasar kuliner pada akhir pekan. Lampu lampion digantung di atas gang yang sempit, dan pedagang menjajakan makanan yang resepnya diwariskan turun-temurun. Warga dari luar kawasan datang untuk satu alasan sederhana: rasa yang tidak bisa ditemukan di tempat lain.",
    ],
    highlights: [
      "Sam Poo Kong",
      "Tay Kak Sie",
      "Pasar Semawis",
      "Lumpia",
      "Wingko babat",
    ],
    mapQuery: "Gang Lombok Semarang",
    photos: [
      PHOTOS.spkRoof,
      PHOTOS.spkStatue,
      PHOTOS.pecinanRoof,
      PHOTOS.semawis,
      PHOTOS.zhengHe,
    ],
    defaultPosition: { x: 0.26, y: 0.22 },
  },
  {
    id: "kauman",
    number: "03",
    title: "Kauman",
    shortTitle: "Kauman",
    subtitle: "Kampung ulama dan denyut Dugderan",
    era: "Sejak abad ke-16",
    accentColor: "#4B7A63",
    accentInk: "#2F5543",
    accentSoft: "#E1EBE2",
    badgeBg: "#CFE0D1",
    summary:
      "Di sekitar masjid dan Pasar Johar, tradisi Islam pesisir bertemu dengan kehidupan dagang yang sibuk.",
    storyParagraphs: [
      "Kauman berasal dari kata kaum, sebutan bagi komunitas santri dan ulama yang tinggal di sekitar masjid. Kampung ini tumbuh di sisi barat alun-alun, berdekatan dengan pasar, kantor pemerintahan, dan jalur dagang.",
      "Masjid Agung Semarang, yang lebih dikenal sebagai Masjid Kauman, menjadi pusat spiritual kampung ini. Bangunannya berlapis atap tumpang, dikelilingi 36 pilar, dan telah beberapa kali dipugar. Di halaman dan serambinya, warga berkumpul, mengaji, dan menyiapkan tradisi tahunan.",
      "Dugderan menandai datangnya Ramadan. Namanya berasal dari bunyi dug dari bedug dan der dari meriam yang ditembakkan. Sejak 1881, festival ini mempertemukan pasar rakyat, kirab, dan Warak Ngendog, sehingga Kauman selalu terhubung dengan kawasan lain di Semarang.",
      "Pasar Johar di seberang masjid pernah menjadi salah satu pasar terbesar di Asia Tenggara. Setelah terbakar pada 2015, bangunannya dibangun kembali dan dibuka bertahap. Kini pedagang lama kembali berjualan di bawah atap beton yang sama, menjaga napas dagang kampung ini tetap hidup.",
    ],
    highlights: [
      "Masjid Kauman",
      "Dugderan",
      "Pasar Johar",
      "Alun-alun Kauman",
      "Kirab budaya",
    ],
    mapQuery: "Masjid Agung Semarang",
    photos: [PHOTOS.pasarJohar, PHOTOS.pasarJoharArcade],
    defaultPosition: { x: 0.3, y: 0.18 },
  },
  {
    id: "warak",
    number: "04",
    title: "Warak Ngendog",
    shortTitle: "Warak",
    subtitle: "Tiga budaya dalam satu tubuh",
    era: "Tradisi Dugderan sejak 1881",
    accentColor: "#3D8387",
    accentInk: "#245558",
    accentSoft: "#DDEDED",
    badgeBg: "#F3D8CE",
    summary:
      "Makhluk mitologi yang menyatukan naga, buraq, dan kambing sebagai metafora kerukunan warga Semarang.",
    storyParagraphs: [
      "Warak Ngendog adalah makhluk imajiner yang muncul setiap Dugderan. Kepalanya menyerupai naga, tubuhnya seperti buraq, dan kakinya menyerupai kambing. Ketiga bentuk itu dipercaya mewakili Tionghoa, Arab, dan Jawa.",
      "Nama warak sering dikaitkan dengan kata Arab yang berarti suci, sedangkan ngendog dalam bahasa Jawa berarti bertelur. Salah satu tafsirnya, Warak Ngendog mengajak warga menjaga kesucian diri selama Ramadan dan berbagi hasil kepada sesama.",
      "Sejak diperkenalkan pada masa Bupati R.M.T. Purbaningrat, Warak Ngendog menjadi wajah Dugderan. Mainan berbentuk makhluk ini dijual di pasar rakyat, diarak dalam kirab, dan kini menjadi salah satu ikon paling dikenal dari Semarang.",
      "Warak dibuat dari kertas, kain, dan rangka bambu. Ukurannya bermacam-macam, dari mainan sepanjang telapak tangan sampai patung setinggi orang dewasa. Setiap tahun bentuk dan warnanya berubah mengikuti tangan pembuatnya, tetapi tiga bagian tubuhnya selalu sama: naga, buraq, dan kambing.",
    ],
    highlights: [
      "Kepala naga",
      "Badan buraq",
      "Kaki kambing",
      "Telur",
      "Kirab Dugderan",
    ],
    mapQuery: "Pasar Johar Semarang",
    photos: [],
    defaultPosition: { x: 0.36, y: 0.235 },
  },
];

export const REGION_MAP: Record<RegionId, RegionLayer> = {
  "kota-lama": REGIONS[0],
  pecinan: REGIONS[1],
  kauman: REGIONS[2],
  warak: REGIONS[3],
};

export function getRegion(id: RegionId): RegionLayer {
  return REGION_MAP[id];
}

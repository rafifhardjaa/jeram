import type { DictionaryEntry } from "@/types/culture";

export const DICTIONARY: DictionaryEntry[] = [
  {
    term: "Warak Ngendog",
    category: "Tradisi",
    meaning:
      "Makhluk mitologi khas Semarang yang muncul setiap Dugderan. Kepalanya menyerupai naga, tubuhnya seperti buraq, dan kakinya menyerupai kambing.",
    note: "Bentuknya dipercaya mewakili budaya Tionghoa, Arab, dan Jawa.",
  },
  {
    term: "Ngendog",
    category: "Bahasa",
    meaning:
      "Kata dalam bahasa Jawa yang berarti bertelur. Dalam nama Warak Ngendog, kata ini dikaitkan dengan harapan memperoleh hasil dan berbagi rezeki.",
  },
  {
    term: "Dugderan",
    category: "Tradisi",
    meaning:
      "Festival menyambut Ramadan di Semarang. Namanya berasal dari bunyi dug dari bedug dan der dari meriam yang ditembakkan.",
    note: "Dirayakan sejak 1881 dan identik dengan pasar rakyat serta Warak Ngendog.",
  },
  {
    term: "Semawis",
    category: "Kawasan",
    meaning:
      "Sebutan untuk kawasan Pecinan Semarang, terutama di sekitar Gang Pinggir dan Gang Wotgandul.",
    note: "Pasar Imlek Semawis rutin digelar menjelang Imlek.",
  },
  {
    term: "Gang Pinggir",
    category: "Kawasan",
    meaning:
      "Gang sempit di kawasan Pecinan yang menjadi salah satu pusat kuliner dan aktivitas warga Tionghoa Semarang.",
  },
  {
    term: "Lumpia",
    category: "Kuliner",
    meaning:
      "Makanan berupa rebung, telur, dan isian savory yang dibungkus kulit tipis lalu digoreng. Lumpia Semarang dikenal dengan cita rasa manis dan gurih.",
  },
  {
    term: "Wingko",
    category: "Kuliner",
    meaning:
      "Kue tradisional dari ketan, kelapa parut, dan gula yang dipanggang di atas cetakan. Wingko babat adalah versi paling dikenal dari Semarang.",
  },
  {
    term: "Tahu Pong",
    category: "Kuliner",
    meaning:
      "Tahu goreng yang bagian dalamnya kopong, disajikan dengan saus petis, kacang, dan cabai. Camilan ini lekat dengan pasar tradisional Semarang.",
  },
  {
    term: "Tay Kak Sie",
    category: "Arsitektur",
    meaning:
      "Klenteng di Gang Lombok yang didirikan pada 1746. Awalnya tempat pemujaan Guan Yin, kini menjadi klenteng yang menghormati banyak dewa.",
  },
  {
    term: "Blenduk",
    category: "Arsitektur",
    meaning:
      "Sebutan warga untuk Gereja GPIB Immanuel di Kota Lama. Nama ini merujuk pada kubah gereja yang membulat.",
    note: "Gereja dibangun pada 1753 dan masih digunakan hingga sekarang.",
  },
  {
    term: "Lawang Sewu",
    category: "Arsitektur",
    meaning:
      "Bekas kantor Nederlandsch-Indische Spoorweg Maatschappij di kawasan Tugu Muda. Dalam bahasa Jawa, lawang berarti pintu dan sewu berarti seribu.",
  },
  {
    term: "Kauman",
    category: "Kawasan",
    meaning:
      "Kampung di sekitar Masjid Agung Semarang yang dahulu menjadi tempat tinggal para ulama, santri, dan keluarga mereka.",
  },
  {
    term: "Pasar Johar",
    category: "Kawasan",
    meaning:
      "Pasar besar di dekat Alun-alun Kauman yang dirancang oleh Thomas Karsten pada 1930-an. Hingga kini menjadi pusat dagang warga Semarang.",
  },
  {
    term: "Kirab",
    category: "Tradisi",
    meaning:
      "Arak-arakan warga yang membawa benda budaya, mainan, atau hasil bumi dalam sebuah perayaan. Kirab Dugderan adalah salah satu yang paling ramai.",
  },
  {
    term: "Bedug",
    category: "Tradisi",
    meaning:
      "Drum besar di masjid yang ditabuh sebagai penanda waktu salat. Bunyi dug dari bedug menjadi asal nama Dugderan.",
  },
];

export interface ConversationLine {
  speaker: string;
  line: string;
  note?: string;
}

export const PERCAKAPAN: ConversationLine[] = [
  {
    speaker: "Pembeli",
    line: "Lumpiane isih anget, Mas?",
    note: "Menanyakan apakah lumpia masih hangat.",
  },
  {
    speaker: "Penjual",
    line: "Isih, mau digoreng. Arep berapa?",
    note: "Baru saja digoreng, ditanya jumlah pesanan.",
  },
  {
    speaker: "Pembeli",
    line: "Loro wae, ditambah wingko babat siji.",
    note: "Memesan dua lumpia dan satu wingko babat.",
  },
  {
    speaker: "Penjual",
    line: "Siap. Matur nuwun, Mas.",
    note: "Ucapan terima kasih yang lazim di Jawa.",
  },
];

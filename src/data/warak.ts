import type { WarakPart } from "@/types/culture";

export const WARAK_PARTS: WarakPart[] = [
  {
    id: "kepala",
    label: "Kepala Naga",
    origin: "Tionghoa",
    description:
      "Kepala naga mewakili budaya Tionghoa. Dalam kepercayaan masyarakat, naga membawa keberuntungan, menjaga air, dan melambangkan kekuatan alam.",
    detail:
      "Bentuk kepala yang gagah dan berjanggut membuat Warak Ngendog mudah dikenali, terutama saat diarak dalam kirab Dugderan.",
    color: "#D96B43",
    inkColor: "#8F3A1F",
    accent: "#F7E3D9",
  },
  {
    id: "badan",
    label: "Badan Buraq",
    origin: "Arab",
    description:
      "Badan buraq mewakili budaya Arab dan Islam. Buraq adalah kendaraan spiritual dalam perjalanan Isra Mikraj Nabi Muhammad.",
    detail:
      "Tubuh yang ramping dengan selimut hias mengingatkan pada tradisi kuda dan unta di jalur dagang pesisir.",
    color: "#E5A236",
    inkColor: "#7A4E08",
    accent: "#FAEBCB",
  },
  {
    id: "kaki",
    label: "Kaki Kambing",
    origin: "Jawa",
    description:
      "Kaki kambing mewakili budaya Jawa. Kambing lekat dengan kehidupan kampung, pasar, dan tradisi berbagi saat hari besar.",
    detail:
      "Empat kaki yang kokoh memberi kesan bahwa Warak Ngendog berpijak pada tanah Semarang sendiri.",
    color: "#4B7A63",
    inkColor: "#2F5543",
    accent: "#E1EBE2",
  },
  {
    id: "endog",
    label: "Telur",
    origin: "Harapan",
    description:
      "Endog atau telur menjadi bagian dari nama Warak Ngendog. Telur melambangkan awal kehidupan, hasil panen, dan harapan yang dibagikan.",
    detail:
      "Dalam beberapa tafsir, telur mengingatkan bahwa menjaga kesucian selama Ramadan akan berbuah pada hari raya.",
    color: "#3D8387",
    inkColor: "#245558",
    accent: "#DDEDED",
  },
];

export const WARAK_PART_MAP: Record<WarakPart["id"], WarakPart> = {
  kepala: WARAK_PARTS[0],
  badan: WARAK_PARTS[1],
  kaki: WARAK_PARTS[2],
  endog: WARAK_PARTS[3],
};

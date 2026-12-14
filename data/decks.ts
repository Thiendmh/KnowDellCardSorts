import type { LucideIcon } from "lucide-react";
import { Compass, Sparkles, Palette, Mountain } from "lucide-react";
import { careerValueCards } from "./careerValueCards";
import { motivatedSkillCards } from "./motivatedSkillCards";
import { occupationalInterestCards } from "./occupationalInterestCards";
import { leisureActivityCards } from "./leisureActivityCards";

export type DeckStatus = "available" | "coming-soon";

export interface Deck {
  id: string;
  nameEn: string;
  nameVi: string;
  purposeEn: string;
  purposeVi: string;
  exampleEn: string;
  exampleVi: string;
  cardCount: number;
  icon: LucideIcon;
  href: string;
  status: DeckStatus;
  swatchColor: string;
  swatchTextColor: string;
}

export const decks: Deck[] = [
  {
    id: "career-values",
    nameEn: "Career Values",
    nameVi: "Giá trị nghề nghiệp",
    purposeEn: "Find the 8 values you won't trade away at work, then check them against the options you are weighing.",
    purposeVi: "Tìm ra 8 giá trị bạn không muốn đánh đổi trong công việc, rồi đối chiếu với những lựa chọn bạn đang cân nhắc.",
    exampleEn: "Achievement · Balance · Creative expression · Recognition",
    exampleVi: "Thành tựu · Cân bằng · Sáng tạo · Được ghi nhận",
    icon: Compass,
    cardCount: careerValueCards.length,
    href: "/instructions",
    status: "available",
    swatchColor: "#078a52",
    swatchTextColor: "#ffffff",
  },
  {
    id: "motivated-skills",
    nameEn: "Motivated Skills",
    nameVi: "Kỹ năng tạo động lực",
    purposeEn: "Tell the skills you are good at and love using from the ones you are good at but that wear you out.",
    purposeVi: "Phân biệt kỹ năng bạn vừa giỏi vừa thích dùng với kỹ năng bạn giỏi nhưng làm mãi sẽ kiệt sức.",
    exampleEn: "Negotiating · Facilitating · Writing · Analyzing data",
    exampleVi: "Đàm phán · Điều phối · Viết · Phân tích dữ liệu",
    icon: Sparkles,
    cardCount: motivatedSkillCards.length,
    href: "/skills",
    status: "available",
    swatchColor: "#fbbd41",
    swatchTextColor: "#000000",
  },
  {
    id: "occupational-interest",
    nameEn: "Occupational Interest",
    nameVi: "Sở thích nghề nghiệp",
    purposeEn: "See which fields of work truly spark your curiosity, and how well you know them so far.",
    purposeVi: "Xem nhóm nghề nào thật sự khiến bạn tò mò, và bạn đã hiểu về chúng đến đâu.",
    exampleEn: "Teaching · Technology · Healthcare · Arts & design",
    exampleVi: "Giảng dạy · Công nghệ · Y tế · Nghệ thuật & thiết kế",
    icon: Palette,
    cardCount: occupationalInterestCards.length,
    href: "/interests",
    status: "available",
    swatchColor: "#43089f",
    swatchTextColor: "#ffffff",
  },
  {
    id: "leisure-activities",
    nameEn: "Leisure / Retirement Activities",
    nameVi: "Hoạt động giải trí / nghỉ hưu",
    purposeEn: "Choose the activities that make life outside work feel full, now and in retirement.",
    purposeVi: "Chọn những hoạt động khiến cuộc sống ngoài giờ làm trọn vẹn hơn, cho hiện tại và cả khi nghỉ hưu.",
    exampleEn: "Gardening · Volunteering · Travel · Learning a language",
    exampleVi: "Làm vườn · Thiện nguyện · Du lịch · Học ngôn ngữ mới",
    icon: Mountain,
    cardCount: leisureActivityCards.length,
    href: "/leisure",
    status: "available",
    swatchColor: "#fc7981",
    swatchTextColor: "#000000",
  },
];

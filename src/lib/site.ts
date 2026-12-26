export const site = {
  url: "https://hung-uet-portfolio.vercel.app",
  name: "Hưng Nguyễn",
  email: "hungvanvip@gmail.com",
  phone: "0868 932 205",
  phoneHref: "tel:0868932205",
  cv: "/assets/cv/resume.pdf",
  github: "https://github.com/23021584-NguyenVanHung-UET",
  githubName: "NguyenVanHung-UET",
  facebook: "https://www.facebook.com/nguyen.van.hung.46654",
  scoreExplorer: "https://thpt2026-iota.vercel.app/",
  smartShop: "https://github.com/23021584-NguyenVanHung-UET/SmartShopAI",
  mathExam: "https://github.com/23021584-NguyenVanHung-UET/math-exam-platform",
};

/* Thứ tự này cũng là thứ tự trên thanh điều hướng */
export const sections = ["projects", "about", "experience", "skills"] as const;
export type SectionId = (typeof sections)[number];

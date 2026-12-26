import { notFound } from "next/navigation";

/* Mọi đường dẫn lạ đều hiện trang 404 của website */
export default function Page() {
  notFound();
}

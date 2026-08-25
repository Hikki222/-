import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Стражи Вердикта — Подача заявок",
  description:
    "Отправьте заявку в Стражей Вердикта. Заполните анкету с вашими данными, расой, навыками и биографией.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body className="bg-stone-950 text-stone-100 antialiased">{children}</body>
    </html>
  );
}

import type { ReactNode } from "react";
import "./globals.css";
import { NavBar } from "../components/ui/NavBar";

export const metadata = {
  title: "Trip Discuss",
  description: "Group Trip Platform frontend",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-50">
        <NavBar />
        {children}
      </body>
    </html>
  );
}

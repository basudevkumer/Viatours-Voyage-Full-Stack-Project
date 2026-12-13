"use client";

import { usePathname } from "next/navigation";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

export default function MainLayoutShell({ children }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <div className={isHome ? "relative" : "relative bg-bg-grey"}>
      <Navbar />
      {children}
      <Footer variant={isHome ? "home" : "inner"} />
    </div>
  );
}

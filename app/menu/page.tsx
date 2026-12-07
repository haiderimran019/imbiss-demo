import type { Metadata } from "next";
import { MenuView } from "@/components/MenuView";

export const metadata: Metadata = { title: "Menu" };

export default function MenuPage() {
  return (
    <>
      <h1 className="sr-only">Menu</h1>
      <MenuView />
    </>
  );
}

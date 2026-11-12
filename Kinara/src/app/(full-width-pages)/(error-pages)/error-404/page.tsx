import type { Metadata } from "next";
import NotFoundView from "@/components/common/NotFoundView";

export const metadata: Metadata = { title: "Halaman Tidak Ditemukan" };

export default function Error404() {
  return <NotFoundView />;
}

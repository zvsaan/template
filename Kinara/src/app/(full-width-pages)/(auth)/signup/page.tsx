import type { Metadata } from "next";
import SignUpForm from "@/components/auth/SignUpForm";

export const metadata: Metadata = { title: "Daftar" };

export default function Page() {
  return <SignUpForm />;
}

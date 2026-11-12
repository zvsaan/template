import type { Metadata } from "next";
import SignInForm from "@/components/auth/SignInForm";

export const metadata: Metadata = { title: "Masuk" };

export default function Page() {
  return <SignInForm />;
}

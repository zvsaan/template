import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import ProfileView from "@/components/user-profile/ProfileView";

export const metadata: Metadata = { title: "Profil" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Profil" />
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3 lg:p-6">
        <h3 className="mb-5 text-lg font-semibold text-(--text-heading) lg:mb-7">Profil</h3>
        <ProfileView />
      </div>
    </div>
  );
}

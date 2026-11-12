import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import VideosExample from "@/components/ui/video/VideosExample";

export const metadata: Metadata = { title: "Videos" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Videos" />
      <VideosExample />
    </div>
  );
}

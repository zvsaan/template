import type { Metadata } from "next";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import ComponentCard from "@/components/common/ComponentCard";
import Avatar, { AvatarGroup } from "@/components/ui/avatar/Avatar";

export const metadata: Metadata = { title: "Avatar" };

export default function Page() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Avatar" />
      <div className="space-y-6">
        <ComponentCard title="Inisial" desc="Ukuran xs sampai xl, dengan indikator status">
          <div className="flex flex-wrap items-end gap-4">
            <Avatar name="Andi Wijaya" size="xs" />
            <Avatar name="Budi Santoso" size="sm" status="online" />
            <Avatar name="Citra Dewi" size="md" status="busy" />
            <Avatar name="Dimas Pratama" size="lg" status="away" />
            <Avatar name="Eka Putri" size="xl" status="offline" />
          </div>
        </ComponentCard>
        <ComponentCard title="Foto">
          <div className="flex flex-wrap items-end gap-4">
            <Avatar src="/images/user/user-01.jpg" name="User 1" size="sm" status="online" />
            <Avatar src="/images/user/user-02.jpg" name="User 2" size="md" status="online" />
            <Avatar src="/images/user/user-03.jpg" name="User 3" size="lg" status="away" />
            <Avatar src="/images/user/user-04.jpg" name="User 4" size="xl" />
          </div>
        </ComponentCard>
        <ComponentCard title="Avatar Group">
          <AvatarGroup
            max={4}
            avatars={[
              { src: "/images/user/user-01.jpg", name: "User 1" },
              { src: "/images/user/user-02.jpg", name: "User 2" },
              { name: "Citra Dewi" },
              { name: "Dimas Pratama" },
              { name: "Eka Putri" },
              { name: "Fajar Ramadhan" },
            ]}
          />
        </ComponentCard>
      </div>
    </div>
  );
}

import { Suspense } from "react";
import { getUserRole } from "@/lib/cookie";
import ManagementContent from "../_components/ManagementContent";
async function ManagementData() {
  const role = await getUserRole();
  return <ManagementContent role={role} />;
}

export default function Page() {
  return (
    <div className="bg-[#6155F508]">
      <Suspense fallback={<div className="p-6">Loading dashboard...</div>}>
        <ManagementData />
      </Suspense>
    </div>
  );
}

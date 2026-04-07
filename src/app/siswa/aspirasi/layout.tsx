import { ReactNode } from "react";
import ListAspirasi from "@/components/datalist"; // halaman kiri

export default function AspirasiLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex h-screen w-full overflow-hidden">
      <div className="border-r flex-none border-[#6FAED9] h-full w-[350px] overflow-hidden">
        <ListAspirasi type="aspirasi"/>
      </div>

        <div className="h-full w-full px-[20px] py-[30px] flex-1">
        {children}
        </div>

    </div>
  );
}
import Image from "next/image";
import { rubik } from "@/libs/font";
import Link from "next/link";

export default function page() {
  return (
    <div className="w-full h-full py-[30px] px-[20px] flex flex-col gap-[15px] text-[#1E3A5F]">
      <div className="flex w-full items-center gap-[20px]">
        <Image src="/icon/data.svg" alt="data logo" width={43} height={43} />
        <h2 className={` text-[32px] font-semibold ${rubik.className}`}>
          Users
        </h2>
      </div>
      <div className="flex gap-[15px]">
        <Link
          href={"/admin/users/admin"}
          className="group w-fit py-[15px] px-[20px] border-2 gap-[20px] border-[#4F7FE5] rounded-[10px] cursor-pointer bg-[#4F7FE5] flex"
        >
          <Image
            src={"/images/profile-avatar.png"}
            alt="Admin"
            width={100}
            height={300}
          />
          <h2 className={`text-[32px] ${rubik.className} text-white`}>Admin</h2>
        </Link>

        <Link
          href={"/admin/users/students"}
          className="group w-fit py-[15px] px-[20px] border-2 gap-[20px] border-[#6FAED9] rounded-[10px] cursor-pointer bg-[#4F7FE5] flex"
        >
          <Image
            src={"/images/profile-avatar-2.png"}
            alt="Admin"
            width={100}
            height={300}
            className="bg-[#8147e8] rounded-[10px]"
          />
          <h2 className={`text-[32px] ${rubik.className} text-white`}>Students</h2>
        </Link>
      </div>
    </div>
  );
}

"use client"
import { rubik } from "@/libs/font"
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { toast,Toaster } from "sonner";
export default function Login() {
    const router = useRouter();
    const [visible, setVisible] = useState(false);
    
    // State untuk input dan feedback
    const [loginInput, setLoginInput] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        // Memanggil NextAuth Credentials Provider
        const loginPromise = await signIn("credentials", {
            login: loginInput,
            password: password,
            redirect: false, 
        });

        const res = await loginPromise;

        if (res?.error) {
            setLoading(false);
            toast.error("Login Gagal! Periksa email atau password."); // Notif Gagal
        } else {
            toast.success("Login Berhasil! Selamat datang."); // Notif Berhasil
            
            router.push("/siswa/aspirasi");
            router.refresh();
        }
    }; // Penutup handleLogin yang tadi terlewat



    const ToogleVisible = () => {
        setVisible(!visible);
    };

    return (
        <div className="overscroll-none relative">
            <Toaster position="top-center" richColors />
            <div className="grid grid-cols-12 items-center justify-center min-h-screen relative">
                <div className="flex justify-center items-center col-span-8">
                    <Image src="/images/dmission.png" alt="College Admission" width={400} height={400} />
                </div>

                <form onSubmit={handleLogin} className="bg-[#4F7FE5] w-full h-full flex flex-col justify-center items-center col-span-4 gap-[15px]">
                    <Image src="/images/logo2.svg" alt="SekoTsū Logo" width={150} height={45} />
                    
                    {/* Error Message */}
                    {error && <p className="text-red-200 text-sm font-bold bg-red-600/20 px-4 py-2 rounded-lg">{error}</p>}

                    <div className="w-[260px] h-[40px] bg-[#F6F8FA] rounded-[10px] flex px-[10px] justify-center items-center ">
                        <input 
                            value={loginInput} 
                            onChange={(e) => setLoginInput(e.target.value)} 
                            type="text" 
                            placeholder="Email or Username" 
                            required
                            className={`w-full h-full focus:outline-none text-[#1E3A5F] placeholder:text-[#1E3A5F] text-[18px] font-normal ${rubik.className}`} 
                        />
                    </div>

                    <div className="w-[260px] h-[40px] bg-[#F6F8FA] rounded-[10px] flex px-[10px] justify-center items-center ">
                        <input 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            type={visible ? "text" : "password"} 
                            placeholder="Password" 
                            required
                            className={`w-full h-full focus:outline-none text-[#1E3A5F] placeholder:text-[#1E3A5F] text-[18px] font-normal ${rubik.className}`} 
                        />
                        <div onClick={ToogleVisible} className="cursor-pointer">
                            {visible ? <FaEyeSlash className="text-[#1E3A5F] text-[20px]"/> : <FaEye className="text-[#1E3A5F] text-[20px]"/>}
                        </div>
                    </div>

                    <div className="w-[260px] h-[40px] bg-[#1E3A5F] rounded-[10px] flex px-[10px] justify-center items-center ">
                        <button 
                            type="submit" 
                            disabled={loading}
                            className={`w-full h-full cursor-pointer text-[#F6F8FA] text-[18px] font-normal disabled:opacity-50 ${rubik.className}`}
                        >
                            {loading ? "Loading..." : "Login"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
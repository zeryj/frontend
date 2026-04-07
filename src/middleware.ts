import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const pathname = req.nextUrl.pathname.toLowerCase();
    const isAuth = !!token;
    console.log("ROLE USER SAAT INI:", token?.role);
    // --- LOGIKA HALAMAN LOGIN ---
    if (pathname === "/Login") {
      if (isAuth) {
        // Jika sudah login, cek role dan arahkan ke dashboard yang sesuai
        const role = token.role === "admin" ? "/admin/Dashboard" : "/siswa/aspirasi";
        return NextResponse.redirect(new URL(role, req.url));
      }
      // Jika belum login, izinkan akses ke halaman login
      return NextResponse.next();
    }

    // --- PROTEKSI ROLE ADMIN ---
    if (pathname.startsWith("/admin") && token?.role !== "admin") {
      return NextResponse.redirect(new URL("/siswa/aspirasi", req.url));
    }

    // --- PROTEKSI ROLE SISWA ---
    if (pathname.startsWith("/siswa") && token?.role !== "student") {
      return NextResponse.redirect(new URL("/admin/Dashboard", req.url));
    }
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const pathname = req.nextUrl.pathname.toLowerCase();
        
        // Halaman login harus diizinkan masuk ke fungsi middleware di atas
        // agar logika pengecekan "if (isAuth)" bisa berjalan.
        if (pathname === "/login" || pathname.startsWith("/api/auth")) {
          return true;
        }

        // Rute lainnya (admin/siswa) wajib punya token
        return !!token;
      },
    },
  }
);

export const config = {
  // Masukkan halaman login ke dalam matcher agar diawasi middleware
  matcher: ["/admin/:path*", "/siswa/:path*", "/Login"],
};
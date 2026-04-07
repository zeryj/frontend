import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import axios from "axios";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Laravel Login",
      credentials: {
        login: { label: "Login", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        try {
          const res = await axios.post("http://127.0.0.1:8000/api/auth/Login", {
            login: credentials?.login,
            password: credentials?.password,
          });

          const user = res.data;
          console.log("Response Laravel:", user);
          if (user && user.token) {
                console.log("Login Laravel Berhasil, Token:", user.token); // Lihat di terminal VS Code
                return user;
            }
            return null;
        } catch (error: any) {
          throw new Error(error.response?.data?.massage || "Login failed");
        }
      },
    }),
  ],
  callbacks: {

    async jwt({ token, user }) {
      if (user) {
        token.accessToken = (user as any).token;
        token.role = (user as any).user.role;
      }
      return token;
    },

    async session({ session, token }) {
      (session as any).token = token.accessToken;
      (session as any).user.role = token.role;
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: "/Login",
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
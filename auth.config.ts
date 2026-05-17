import type { NextAuthConfig } from "next-auth";

// Edge-kompatible Konfiguration (kein Prisma, kein Node.js-only Code)
export const authConfig: NextAuthConfig = {
  pages: {
    signIn: "/login",
    error: "/login",
  },
  session: { strategy: "jwt" },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const path = nextUrl.pathname;

      const isPublic =
        path === "/" ||
        path === "/login" ||
        path === "/register" ||
        path === "/pricing" ||
        path === "/sso" ||
        path.startsWith("/api/auth");

      if (isPublic) return true;
      if (isLoggedIn) return true;

      // Nicht eingeloggt + private Route → zum Login
      return false;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as { role?: string }).role;
        token.plan = (user as { plan?: string }).plan;
      }
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id as string;
        (session.user as { role?: string }).role = token.role as string;
        (session.user as { plan?: string }).plan = token.plan as string;
      }
      return session;
    },
  },
  providers: [],
};

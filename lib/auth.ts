import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { PrismaAdapter } from "@auth/prisma-adapter";
import bcrypt from "bcryptjs";
import { jwtVerify } from "jose";
import { prisma } from "@/lib/prisma";
import { authConfig } from "@/auth.config";

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  adapter: PrismaAdapter(prisma),
  providers: [
    Credentials({
      id: "credentials",
      name: "credentials",
      credentials: {
        email: { label: "E-Mail", type: "email" },
        password: { label: "Passwort", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const user = await prisma.user.findUnique({
          where: { email: credentials.email as string },
        });

        if (!user || !user.passwordHash) return null;

        const valid = await bcrypt.compare(
          credentials.password as string,
          user.passwordHash
        );

        if (!valid) return null;

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          plan: user.plan,
        };
      },
    }),
    Credentials({
      id: "sso",
      name: "sso",
      credentials: { token: {} },
      async authorize(credentials) {
        if (!credentials?.token) return null;

        try {
          const secret = new TextEncoder().encode(process.env.SSO_SECRET!);
          const { payload } = await jwtVerify(credentials.token as string, secret);

          const email = payload.email as string;
          if (!email) return null;

          let user = await prisma.user.findUnique({ where: { email } });

          if (!user) {
            user = await prisma.user.create({
              data: {
                email,
                name: (payload.name as string) ?? null,
                plan: (payload.plan as "FREE" | "STARTER" | "PRO" | "BUSINESS") ?? "FREE",
              },
            });
          } else if (user.plan !== payload.plan) {
            user = await prisma.user.update({
              where: { email },
              data: { plan: (payload.plan as "FREE" | "STARTER" | "PRO" | "BUSINESS") ?? "FREE" },
            });
          }

          return {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
            plan: user.plan,
          };
        } catch {
          return null;
        }
      },
    }),
  ],
});

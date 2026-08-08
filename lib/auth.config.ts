import type { NextAuthConfig } from "next-auth";

export const authConfig: NextAuthConfig = {
    pages: { signIn: "/login" },
    providers: [], // сам провайдер входа с Prisma и bcrypt подключается отдельно в lib/auth.ts
    callbacks: {
        jwt({ token, user }) {
            if (user) {
                token.id = user.id as string;
                token.role = (user as { role: "CUSTOMER" | "ADMIN" }).role;
            }
            return token;
        },
        session({ session, token }) {
            session.user.id = token.id as string;
            session.user.role = token.role as "CUSTOMER" | "ADMIN";
            return session;
        },
    },
};
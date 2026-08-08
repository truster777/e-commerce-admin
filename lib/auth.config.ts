import type { NextAuthConfig } from "next-auth";

export const authConfig: NextAuthConfig = {
    pages: { signIn: "/login" },
    providers: [], // сам провайдер входа с Prisma и bcrypt подключается отдельно в lib/auth.ts
    callbacks: {
        jwt({ token, user }) {
            if (user) {
                token.id = user.id;
                token.role = user.role;
            }
            return token;
        },
        session({ session, token }) {
            session.user.id = token.id;
            session.user.role = token.role;
            return session;
        },
    },
};
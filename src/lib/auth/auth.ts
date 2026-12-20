import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { verifyPassword } from "@/lib/auth/password";
import { checkRateLimit, getClientIp } from "@/lib/security/booking-security";

function getAllowedEmails(): string[] {
  const raw = process.env.ADMIN_ALLOWED_EMAILS || "";
  return raw
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

function getAuthSecret(): string | undefined {
  const secret = process.env.AUTH_SECRET?.trim() || process.env.NEXTAUTH_SECRET?.trim();
  if (secret) return secret;
  if (process.env.NODE_ENV !== "production") {
    return "dev-only-auth-secret-not-for-production";
  }
  return undefined;
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  secret: getAuthSecret(),
  session: { strategy: "jwt", maxAge: 60 * 60 * 8 },
  pages: {
    signIn: "/admin/login",
    error: "/admin/login",
  },
  providers: [
    Credentials({
      name: "Admin Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req) {
        const email =
          typeof credentials?.email === "string" ? credentials.email.trim().toLowerCase() : "";
        const password = typeof credentials?.password === "string" ? credentials.password : "";

        if (!email || !password) return null;

        const ip = req ? getClientIp(req) : "unknown";
        const rateKey = `admin-login:${email}:${ip}`;

        // Brute-force protection: max 5 failed attempts per email+IP per 15 minutes
        const rate = await checkRateLimit(rateKey, 5, 15 * 60_000, {
          peekOnly: true,
        });
        if (!rate.allowed) {
          return null;
        }

        const allowedEmails = getAllowedEmails();
        const passwordHash = process.env.ADMIN_PASSWORD_HASH || "";

        if (allowedEmails.length === 0 || !passwordHash) {
          await checkRateLimit(rateKey, 5, 15 * 60_000);
          return null;
        }

        if (!allowedEmails.includes(email) || !verifyPassword(password, passwordHash)) {
          await checkRateLimit(rateKey, 5, 15 * 60_000);
          return null;
        }

        return {
          id: email,
          email,
          name: "Rabbit Admin",
          role: "admin",
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = "admin";
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.email = token.email ?? session.user.email;
      }
      return session;
    },
  },
});

export async function requireAdminSession() {
  const session = await auth();
  if (!session?.user?.email) {
    return null;
  }
  const allowed = getAllowedEmails();
  if (allowed.length === 0 || !allowed.includes(session.user.email.toLowerCase())) {
    return null;
  }
  return session;
}

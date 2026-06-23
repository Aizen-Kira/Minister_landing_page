import { redirect } from 'next/navigation';
import { getServerSession, type NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import { findUserByEmail } from './db';
import { rateLimit } from './rate-limit';

export const authOptions: NextAuthOptions = {
  session: { strategy: 'jwt' },
  pages: { signIn: '/admin/login' },
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        const email = credentials?.email?.trim().toLowerCase();
        const password = credentials?.password ?? '';
        if (!email || !password) return null;
        const limited = await rateLimit(`login:${email}`, Number(process.env.RATE_LIMIT_MAX ?? 5), Number(process.env.RATE_LIMIT_WINDOW ?? 60) * 1000);
        if (!limited.allowed) return null;

        const user = await findUserByEmail(email);
        if (!user) return null;
        const valid = await bcrypt.compare(password, user.passwordHash);
        if (!valid) return null;

        return { id: user.id, email: user.email, role: user.role };
      }
    })
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.role = (user as { role?: string }).role;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.role = token.role as string;
      }
      return session;
    }
  },
  secret: process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET
};

export async function getAdminSession() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email || !['Admin', 'PA'].includes(session.user.role ?? '')) {
    return null;
  }
  return { email: session.user.email, role: session.user.role ?? 'PA' };
}

export async function requireAdmin() {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');
  return session;
}

export async function requireAdminApi() {
  return getAdminSession();
}

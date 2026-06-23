import { LoginForm } from './LoginForm';
import { TVKLogo } from '@/components/layout/TVKLogo';

export default function AdminLoginPage() {
  return (
    <main className="grid min-h-dvh place-items-center bg-neutral-950 px-4 py-12 text-white">
      <section className="w-full max-w-md">
        <div className="flex flex-col items-center text-center">
          <TVKLogo className="w-[72px] h-[46px] md:w-[96px] md:h-[62px]" />
          <p className="mt-4 text-xs font-bold uppercase tracking-[0.24em] text-accent">Admin Access Portal</p>
          <h1 className="mt-2 font-display text-3xl font-black text-white sm:text-4xl">Minister Office</h1>
          <p className="mt-2 text-sm text-white/60">
            Sign in using credentials to audit and manage public appointment slots.
          </p>
        </div>
        <div className="mt-8 rounded-xl border border-white/10 bg-neutral-900 p-8 shadow-minister ring-1 ring-accent/5">
          <LoginForm />
        </div>
      </section>
    </main>
  );
}


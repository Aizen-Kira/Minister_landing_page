'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Eye, EyeOff } from 'lucide-react';

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError('');
    const form = new FormData(event.currentTarget);
    const email = String(form.get('email') ?? '');
    const password = String(form.get('password') ?? '');

    const result = await signIn('credentials', { email, password, redirect: false });
    setPending(false);
    if (result?.error) {
      setError('Invalid admin credentials');
      return;
    }
    router.push('/admin/dashboard');
    router.refresh();
  }

  const inputClass = 'min-h-12 w-full rounded-md border border-white/10 bg-neutral-800 px-4 py-3 text-base text-white outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/15';

  return (
    <form onSubmit={submit} className="grid gap-5 text-white">
      {error && <p className="rounded-md bg-danger/10 p-3 font-bold text-danger text-sm">{error}</p>}
      
      <label className="grid gap-2 text-sm font-bold text-white/80">
        Admin Email
        <input 
          name="email" 
          type="email" 
          required 
          className={inputClass}
          defaultValue="admin@example.com" 
        />
      </label>
      
      <label className="grid gap-2 text-sm font-bold text-white/80">
        Password
        <div className="relative">
          <input 
            name="password" 
            type={showPassword ? 'text' : 'password'} 
            required 
            className={inputClass}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-3 flex items-center text-white/50 hover:text-white"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>
      </label>
      
      <div className="mt-2">
        <Button type="submit" variant="accent" loading={pending} className="w-full">
          Sign In
        </Button>
      </div>
    </form>
  );
}

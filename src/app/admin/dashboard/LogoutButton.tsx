'use client';

import { signOut } from 'next-auth/react';

export function LogoutButton() {
  return (
    <button onClick={() => signOut({ callbackUrl: '/admin/login' })} className="min-h-11 rounded-md bg-neutral-900 px-5 font-bold text-white">
      Logout
    </button>
  );
}

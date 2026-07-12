import LoginForm from '@/components/features/auth/LoginForm';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="grid gap-6 w-full max-w-xl mx-auto p-4">
      <div className="flex justify-center">
        <Image alt="Fakebuck" src="/logo.png" width={60} height={60} />
      </div>

      <h2 className="font-semibold text-lg">Log in to Facebook</h2>
      <LoginForm />

      <Button
        variant="outline"
        className="rounded-full border-primary text-primary hover:text-primary py-5"
        nativeButton={false}
        render={<Link href="/register">Create new account</Link>}
      />
      <div className="flex justify-center">
        <Image
          alt="Meta"
          src="/meta.svg"
          width={60}
          height={12}
          quality={100}
        />
      </div>
    </div>
  );
}

import RegisterForm from '@/components/features/auth/RegisterForm';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function RegisterPage() {
  return (
    <div className="grid gap-6 w-full max-w-xl mx-auto p-4">
      {/* Back button */}
      <div className="-ml-4">
        <Button
          variant="ghost"
          className="rounded-full size-10"
          nativeButton={false}
          render={
            <Link href="/login">
              <ChevronLeft />
            </Link>
          }
        />
      </div>

      {/* Meta logo */}
      <Image alt="Meta" src="/meta.svg" width={60} height={12} />

      {/* Title */}
      <div className="grid gap-1.5">
        <h1 className="text-2xl font-semibold">Get started on Facebook</h1>
        <p className="text-sm leading-tight">
          Create an account to connect with friends, family and communities of
          people who share your interests.
        </p>
      </div>

      {/* Register form */}
      <RegisterForm />

      {/* Already have account button */}
      <Button
        variant="outline"
        className="rounded-full py-5"
        nativeButton={false}
        render={<Link href="/login">I already have an account</Link>}
      />
    </div>
  );
}

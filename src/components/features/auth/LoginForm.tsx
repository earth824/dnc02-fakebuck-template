import { Button } from '@/components/ui/button';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import Link from 'next/link';

export default function LoginForm() {
  return (
    <form>
      <FieldGroup className="gap-4">
        <Field className="gap-1">
          <FieldLabel>Email address</FieldLabel>
          <Input placeholder="Email address" />
        </Field>
        <Field className="gap-1">
          <FieldLabel>Password</FieldLabel>
          <Input placeholder="Password" />
        </Field>
        <Field>
          {/* <Button className="rounded-full py-5">Log in</Button> */}
          <Button
            className="rounded-full py-5"
            nativeButton={false}
            render={<Link href="/">Log in</Link>}
          ></Button>
        </Field>
      </FieldGroup>
    </form>
  );
}

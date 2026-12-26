import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

// Links are plain <a> so the block runs anywhere React does; in Next.js, swap them for next/link.
export function ForgotPasswordForm() {
  return (
    <Card>
      <CardHeader>
        <h1 data-slot="card-title" className="card-title">Forgot your password</h1>
        <CardDescription>Enter your email and we will send you a link to reset it.</CardDescription>
      </CardHeader>
      <CardContent>
        <form>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <Input id="email" type="email" placeholder="m@example.com" required />
            </Field>
            <Field>
              <Button type="submit">Send reset link</Button>
              <FieldDescription className="text-center">
                Remembered it? <a href="#">Log in</a>
              </FieldDescription>
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}

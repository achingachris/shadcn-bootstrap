<script setup lang="ts">
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <Card>
    <CardHeader>
      <CardTitle>Forgot your password</CardTitle>
      <CardDescription>Enter your email and we will send you a link to reset it.</CardDescription>
    </CardHeader>
    <CardContent>
      <form>
        <FieldGroup>
          <Field>
            <FieldLabel for="email">Email</FieldLabel>
            <Input id="email" type="email" placeholder="m@example.com" required />
          </Field>
          <Field>
            <Button type="submit">Send reset link</Button>
            <FieldDescription class="text-center">
              Remembered it? <a href="#">Log in</a>
            </FieldDescription>
          </Field>
        </FieldGroup>
      </form>
    </CardContent>
  </Card>
</template>

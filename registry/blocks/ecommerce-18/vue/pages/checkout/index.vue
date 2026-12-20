<script setup lang="ts">
import { ref } from "vue";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Col, Row } from "@/components/ui/grid";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Separator } from "@/components/ui/separator";

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

const placed = ref(false);
const sameAsShipping = ref(true);
const subtotal = 170;
const shipping = 12;
const tax = 13.6;
const total = subtotal + shipping + tax;
</script>

<template>
  <main v-if="placed" class="p-4 md:p-7 mx-auto" style="max-width: 32rem">
    <div class="border-top pt-4 d-flex flex-column gap-3">
      <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Order placed</h1>
      <p class="fg-3 mb-0">A confirmation is on its way to your email.</p>
      <Button type="button" variant="outline" class="align-self-start" @click="placed = false">Edit checkout</Button>
    </div>
  </main>

  <main v-else class="p-4 md:p-7 mx-auto" style="max-width: 72rem">
    <header class="border-bottom pb-4 mb-5">
      <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Checkout</h1>
    </header>

    <Row :gutter="6">
      <Col :span="12" :lg="7">
        <form class="d-flex flex-column gap-5" @submit.prevent="placed = true">
          <section class="d-flex flex-column gap-3">
            <h2 class="h5 mb-0">Contact</h2>
            <Field>
              <FieldLabel for="email">Email</FieldLabel>
              <Input id="email" type="email" required autocomplete="email" />
            </Field>
          </section>

          <section class="d-flex flex-column gap-3">
            <h2 class="h5 mb-0">Shipping</h2>
            <FieldGroup>
              <Row :cols="{ base: 1, md: 2 }" :gutter="3">
                <Col>
                  <Field>
                    <FieldLabel for="first">First name</FieldLabel>
                    <Input id="first" required autocomplete="given-name" />
                  </Field>
                </Col>
                <Col>
                  <Field>
                    <FieldLabel for="last">Last name</FieldLabel>
                    <Input id="last" required autocomplete="family-name" />
                  </Field>
                </Col>
              </Row>
              <Field>
                <FieldLabel for="address">Address</FieldLabel>
                <Input id="address" required autocomplete="street-address" />
              </Field>
              <Row :cols="{ base: 1, md: 3 }" :gutter="3">
                <Col>
                  <Field>
                    <FieldLabel for="city">City</FieldLabel>
                    <Input id="city" required autocomplete="address-level2" />
                  </Field>
                </Col>
                <Col>
                  <Field>
                    <FieldLabel for="region">State</FieldLabel>
                    <!-- Uncontrolled, like React's defaultValue="CA": the selected option sets the starting value. -->
                    <NativeSelect id="region" required autocomplete="address-level1">
                      <NativeSelectOption value="CA" selected>California</NativeSelectOption>
                      <NativeSelectOption value="NY">New York</NativeSelectOption>
                      <NativeSelectOption value="TX">Texas</NativeSelectOption>
                    </NativeSelect>
                  </Field>
                </Col>
                <Col>
                  <Field>
                    <FieldLabel for="postal">ZIP</FieldLabel>
                    <Input id="postal" required autocomplete="postal-code" />
                  </Field>
                </Col>
              </Row>
            </FieldGroup>
          </section>

          <section class="d-flex flex-column gap-3">
            <h2 class="h5 mb-0">Payment</h2>
            <FieldGroup>
              <Field>
                <FieldLabel for="card">Card number</FieldLabel>
                <Input id="card" inputmode="numeric" autocomplete="cc-number" required placeholder="4242 4242 4242 4242" />
              </Field>
              <Row :cols="2" :gutter="3">
                <Col>
                  <Field>
                    <FieldLabel for="exp">Expiry</FieldLabel>
                    <Input id="exp" autocomplete="cc-exp" required placeholder="MM/YY" />
                  </Field>
                </Col>
                <Col>
                  <Field>
                    <FieldLabel for="cvc">CVC</FieldLabel>
                    <Input id="cvc" autocomplete="cc-csc" required placeholder="123" />
                  </Field>
                </Col>
              </Row>
            </FieldGroup>
            <div class="d-flex align-items-center gap-2">
              <Checkbox id="billing-same" v-model="sameAsShipping" />
              <Label for="billing-same">Billing address matches shipping</Label>
            </div>
          </section>

          <Button type="submit" class="align-self-start">Pay {{ formatPrice(total) }}</Button>
        </form>
      </Col>
      <Col :span="12" :lg="5">
        <aside class="border p-4 d-flex flex-column gap-3 lg:sticky-top" style="top: 1.5rem">
          <h2 class="h6 mb-0">Summary</h2>
          <div class="d-flex justify-content-between" style="font-variant-numeric: tabular-nums">
            <span class="fg-3">Subtotal</span>
            <span>{{ formatPrice(subtotal) }}</span>
          </div>
          <div class="d-flex justify-content-between" style="font-variant-numeric: tabular-nums">
            <span class="fg-3">Shipping</span>
            <span>{{ formatPrice(shipping) }}</span>
          </div>
          <div class="d-flex justify-content-between" style="font-variant-numeric: tabular-nums">
            <span class="fg-3">Tax</span>
            <span>{{ formatPrice(tax) }}</span>
          </div>
          <Separator />
          <div class="d-flex justify-content-between fw-medium" style="font-variant-numeric: tabular-nums">
            <span>Total</span>
            <span>{{ formatPrice(total) }}</span>
          </div>
        </aside>
      </Col>
    </Row>
  </main>
</template>

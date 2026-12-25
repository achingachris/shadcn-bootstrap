import { ChangeDetectionStrategy, Component } from "@angular/core";
import {
  LucideArrowDownLeft,
  LucideArrowUpRight,
  LucideBuilding2,
  LucideCreditCard,
  LucideDynamicIcon,
  LucidePlus,
  LucideWallet,
} from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCardImports } from "@/components/ui/card";
import { SbGridImports } from "@/components/ui/grid";
import { SbSeparator } from "@/components/ui/separator";

const accounts = [
  { id: "chk", name: "Checking", bank: "Harbor Bank", balance: 4280.12, last4: "4412" },
  { id: "sav", name: "Savings", bank: "Harbor Bank", balance: 12640.0, last4: "1188" },
  { id: "card", name: "Visa Business", bank: "Acme Card", balance: -320.4, last4: "9021" },
];

const actions = [
  { label: "Send", icon: LucideArrowUpRight },
  { label: "Request", icon: LucideArrowDownLeft },
  { label: "Top up", icon: LucidePlus },
  { label: "Cards", icon: LucideCreditCard },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-wallet-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucideBuilding2,
    LucideDynamicIcon,
    LucidePlus,
    LucideWallet,
    SbBadge,
    SbButton,
    SbCardImports,
    SbGridImports,
    SbSeparator,
  ],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 42rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">Wallet</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Balance</h1>
        </div>
        <span sbBadge variant="outline">USD</span>
      </header>

      <section
        class="p-6 md:p-7 d-flex flex-column gap-4 rounded-3"
        style="background: var(--foreground); color: var(--background)"
        aria-labelledby="wallet-total"
      >
        <div class="d-flex align-items-center gap-2" style="opacity: 0.78">
          <svg lucideWallet [size]="16" aria-hidden="true"></svg>
          <span class="small">Available across accounts</span>
        </div>
        <p
          id="wallet-total"
          class="mb-0 fw-semibold"
          style="
            color: inherit;
            font-size: clamp(2.25rem, 6vw, 3rem);
            letter-spacing: -0.05em;
            font-variant-numeric: tabular-nums;
            line-height: 1;
          "
        >
          {{ usd(total) }}
        </p>
        <div class="d-grid grid-cols-2 md:grid-cols-4 gap-2 pt-1">
          @for (action of actions; track action.label) {
            <button
              sbButton
              type="button"
              variant="outline"
              class="w-100 justify-content-center"
              style="
                --bs-btn-color: var(--background);
                --bs-btn-bg: transparent;
                --bs-btn-border-color: color-mix(in oklch, var(--background) 35%, transparent);
                --bs-btn-hover-color: var(--foreground);
                --bs-btn-hover-bg: var(--background);
                --bs-btn-hover-border-color: var(--background);
              "
            >
              <svg [lucideIcon]="action.icon" [size]="15" aria-hidden="true"></svg>
              {{ action.label }}
            </button>
          }
        </div>
      </section>

      <section aria-labelledby="accounts-heading">
        <div class="d-flex align-items-center justify-content-between gap-3 mb-3">
          <h2 id="accounts-heading" class="h5 mb-0">Accounts</h2>
          <button sbButton type="button" variant="ghost" size="sm">
            <svg lucidePlus [size]="14" aria-hidden="true"></svg>
            Link
          </button>
        </div>
        <div sbRow [gutter]="3">
          @for (account of accounts; track account.id) {
            <div sbCol [span]="12">
              <sb-card size="sm">
                <sb-card-header>
                  <sb-card-title class="d-flex align-items-center gap-2">
                    <svg lucideBuilding2 [size]="15" aria-hidden="true"></svg>
                    {{ account.name }}
                  </sb-card-title>
                  <sb-card-description>{{ account.bank }} ···{{ account.last4 }}</sb-card-description>
                </sb-card-header>
                <sb-card-content>
                  <p
                    class="mb-0 fw-semibold"
                    [class.fg-danger]="account.balance < 0"
                    style="font-variant-numeric: tabular-nums; letter-spacing: -0.02em"
                  >
                    {{ usd(account.balance) }}
                  </p>
                </sb-card-content>
              </sb-card>
            </div>
          }
        </div>
        <sb-separator class="my-4" />
        <p class="fg-3 small mb-0">Balances refresh every few minutes. Card balances may include pending charges.</p>
      </section>
    </main>
  `,
})
export class WalletPage {
  protected readonly accounts = accounts;
  protected readonly actions = actions;
  protected readonly total = accounts.reduce((sum, a) => sum + a.balance, 0);

  protected usd(value: number) {
    return value.toLocaleString("en-US", { style: "currency", currency: "USD" });
  }
}

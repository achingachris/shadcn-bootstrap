import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucidePlus } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbChip } from "@/components/ui/chip";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";
import { SbNativeSelectImports } from "@/components/ui/native-select";

type Category = "Travel" | "Software" | "Meals" | "Office";

interface Expense {
  id: string;
  title: string;
  category: Category;
  amount: number;
  date: string;
}

const seed: Expense[] = [
  { id: "1", title: "Airport transfer", category: "Travel", amount: 42.5, date: "Mar 4" },
  { id: "2", title: "Figma seats", category: "Software", amount: 180, date: "Mar 3" },
  { id: "3", title: "Client lunch", category: "Meals", amount: 68.2, date: "Mar 2" },
  { id: "4", title: "Printer paper", category: "Office", amount: 24, date: "Mar 1" },
  { id: "5", title: "Hotel night", category: "Travel", amount: 210, date: "Feb 28" },
];

const categories: Array<Category | "All"> = ["All", "Travel", "Software", "Meals", "Office"];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-expenses-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucidePlus, SbButton, SbChip, SbFieldImports, SbInput, SbNativeSelectImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 40rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">March 2026</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Expenses</h1>
        </div>
        <div class="text-end">
          <p class="fg-3 small mb-1">{{ filter() === "All" ? "Month total" : filter() + " total" }}</p>
          <p class="mb-0 fw-semibold" style="font-size: 1.5rem; letter-spacing: -0.03em; font-variant-numeric: tabular-nums">
            {{ currency(monthly()) }}
          </p>
        </div>
      </header>

      <div class="d-flex flex-wrap gap-2" role="group" aria-label="Category filters">
        @for (cat of categories; track cat) {
          <button sbChip variant="outline" [pressed]="filter() === cat" (pressedChange)="filter.set(cat)">
            {{ cat }}
          </button>
        }
      </div>

      <form class="border rounded-3 p-3 d-grid gap-3" (submit)="addExpense($event)">
        <p class="fw-medium mb-0">Add expense</p>
        <sb-field>
          <label sbFieldLabel for="expense-title">Description</label>
          <input #titleField sbInput id="expense-title" required [value]="title()" (input)="title.set(titleField.value)" />
        </sb-field>
        <div class="d-grid grid-cols-2 gap-3">
          <sb-field>
            <label sbFieldLabel for="expense-category">Category</label>
            <select
              #categoryField
              sbNativeSelect
              id="expense-category"
              [value]="category()"
              (change)="setCategory(categoryField.value)"
            >
              <!-- [selected] too: the options render after the select's [value] is first set. -->
              @for (cat of options; track cat) {
                <option sbNativeSelectOption [value]="cat" [selected]="cat === category()">{{ cat }}</option>
              }
            </select>
          </sb-field>
          <sb-field>
            <label sbFieldLabel for="expense-amount">Amount</label>
            <input
              #amountField
              sbInput
              id="expense-amount"
              inputmode="decimal"
              required
              [value]="amount()"
              (input)="amount.set(amountField.value)"
            />
          </sb-field>
        </div>
        <button sbButton type="submit" class="align-self-start">
          <svg lucidePlus [size]="14" aria-hidden="true"></svg>
          Add
        </button>
      </form>

      <ul class="list-unstyled mb-0">
        @for (expense of visible(); track expense.id) {
          <li class="border-top py-3 d-flex align-items-center justify-content-between gap-3">
            <div class="min-w-0">
              <p class="mb-0 fw-medium text-truncate">{{ expense.title }}</p>
              <p class="fg-3 small mb-0">{{ expense.category }} · {{ expense.date }}</p>
            </div>
            <span class="fw-semibold flex-shrink-0" style="font-variant-numeric: tabular-nums">{{ currency(expense.amount) }}</span>
          </li>
        }
      </ul>
    </main>
  `,
})
export class ExpensesPage {
  protected readonly categories = categories;
  protected readonly options = categories.filter((c): c is Category => c !== "All");
  protected readonly expenses = signal<Expense[]>(seed);
  protected readonly filter = signal<Category | "All">("All");
  protected readonly title = signal("");
  protected readonly category = signal<Category>("Meals");
  protected readonly amount = signal("");

  protected readonly visible = computed(() => {
    const filter = this.filter();
    return this.expenses().filter((e) => filter === "All" || e.category === filter);
  });
  protected readonly monthly = computed(() => this.visible().reduce((sum, e) => sum + e.amount, 0));

  // No FormsModule here, so the submit handler stops the browser's own submit, as React's preventDefault does.
  // The select only offers the categories, so its value is always one of them.
  protected setCategory(value: string) {
    this.category.set(value as Category);
  }

  protected addExpense(event: Event) {
    event.preventDefault();
    const value = Number(this.amount());
    const title = this.title().trim();
    if (!title || !value) return;
    this.expenses.update((prev) => [
      { id: String(Date.now()), title, category: this.category(), amount: value, date: "Today" },
      ...prev,
    ]);
    this.title.set("");
    this.amount.set("");
  }

  protected currency(value: number) {
    return value.toLocaleString("en-US", { style: "currency", currency: "USD" });
  }
}

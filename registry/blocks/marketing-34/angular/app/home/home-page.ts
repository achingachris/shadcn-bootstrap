import { ChangeDetectionStrategy, Component } from "@angular/core";

const people = [
  ["Amina Okonkwo", "Product", "Writes the brief and closes the review."],
  ["Jordan Kim", "Design", "Keeps the interface quieter than the work."],
  ["Mei Lin", "Engineering", "Ships the Friday note from what changed."],
  ["Samir Rahman", "Operations", "Answers the mail the same day."],
  ["Elena Voss", "Editorial", "Edits the journal and the letter."],
  ["Noah Adeyemi", "Support", "Sits with a project until it makes sense."],
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <h2 class="mb-4" style="letter-spacing: -0.03em">Who answers</h2>
      <ul class="list-unstyled mb-0 border-top">
        @for (person of people; track person[0]) {
          <li class="py-3 border-bottom">
            <span class="fw-medium">{{ person[0] }}</span>
            <span class="fg-3 ms-3">{{ person[1] }}</span>
            <p class="mb-0 mt-1" style="max-width: 36rem">{{ person[2] }}</p>
          </li>
        }
      </ul>
    </section>
  `,
})
export class HomePage {
  protected readonly people = people;
}

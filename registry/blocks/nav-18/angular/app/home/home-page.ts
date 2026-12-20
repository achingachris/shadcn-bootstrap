import { ChangeDetectionStrategy, Component } from "@angular/core";
import { StoryList } from "@/components/story-list";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [StoryList],
  host: { class: "d-contents" },
  template: `<app-story-list />`,
})
export class HomePage {}

import { Calendar } from "@/components/ui/calendar";
import { SidebarGroup, SidebarGroupContent } from "@/components/ui/sidebar";
import styles from "./date-picker.module.css";

export function DatePicker() {
  return (
    <SidebarGroup className="px-0">
      <SidebarGroupContent>
        <Calendar className={styles.calendar} />
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

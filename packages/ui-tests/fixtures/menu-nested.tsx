// A Context Menu whose area holds a Dropdown Menu and listens for right clicks itself, and a menu
// with a link component (such as Next.js's <Link>) as a disabled item. The same code runs on both versions.
import * as React from "react";
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "@/components/ui/context-menu";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const Link = ({ to, ...props }: React.ComponentProps<"a"> & { to: string }) => <a href={to} {...props} />;

export default function Example() {
  const [count, setCount] = React.useState(0);
  return (
    <>
      <output>{count}</output>
      <ContextMenu>
        <ContextMenuTrigger asChild>
          <div aria-label="File" className="p-4 border" onContextMenu={() => setCount(count + 1)}>
            report.pdf
            <DropdownMenu>
              <DropdownMenuTrigger data-actions="">Actions</DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>Archive</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem>Open</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
      <DropdownMenu>
        <DropdownMenuTrigger data-links="">Account</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem asChild disabled>
            <Link to="#billing">Billing</Link>
          </DropdownMenuItem>
          <DropdownMenuItem>Profile</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}

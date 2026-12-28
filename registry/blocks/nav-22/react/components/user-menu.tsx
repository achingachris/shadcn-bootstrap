import { CreditCard, LogOut, Settings, User } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function UserMenu() {
  return (
    <div className="d-flex min-vh-100 flex-column">
      <header className="d-flex align-items-center gap-3 border-bottom px-4" style={{ height: "3.5rem" }}>
        <span className="fw-medium">Acme</span>
        <DropdownMenu className="ms-auto">
          <DropdownMenuTrigger asChild data-bs-placement="bottom-end" data-bs-offset="0,8">
            <Button variant="ghost" className="gap-2 px-2">
              <Avatar size="sm">
                <AvatarFallback>AO</AvatarFallback>
              </Avatar>
              <span className="d-none sm:d-inline">Amina Okonkwo</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent style={{ width: "16rem" }}>
            <DropdownMenuLabel className="fw-normal">
              <span className="d-block fw-medium">Amina Okonkwo</span>
              <span className="d-block fg-3">amina@acme.com</span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User />
              Account
            </DropdownMenuItem>
            <DropdownMenuItem>
              <CreditCard />
              Billing
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <LogOut />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </header>
      <main className="p-7">
        <h1 className="visually-hidden">Dashboard</h1>
        <p className="fg-3 mb-0" style={{ maxWidth: "36rem" }}>
          The menu hangs from the avatar. Log out is marked as a destructive action.
        </p>
      </main>
    </div>
  );
}

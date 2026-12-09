"use client";

import { Check, CheckCheck, CornerUpLeft } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import { Message, MessageAvatar, MessageContent, MessageFooter, MessageGroup, MessageHeader } from "@/components/ui/message";

type BubbleItem = {
  id: string;
  text: string;
  time: string;
  receipt: "sent" | "delivered" | "read";
  reply?: string;
};

const groups: {
  id: string;
  align: "start" | "end";
  name: string;
  initials: string;
  items: BubbleItem[];
}[] = [
  {
    id: "g1",
    align: "start",
    name: "Mei Lin",
    initials: "ML",
    items: [
      { id: "1", text: "Pricing sheet is in the drive folder.", time: "09:41", receipt: "read" },
      { id: "2", text: "I flagged the annual discount row in yellow.", time: "09:42", receipt: "read", reply: "Can you check the EU column?" },
    ],
  },
  {
    id: "g2",
    align: "end",
    name: "You",
    initials: "YA",
    items: [
      { id: "3", text: "Got it. I will review before standup.", time: "09:44", receipt: "delivered" },
      { id: "4", text: "The EU column looks right after the tax fix.", time: "09:48", receipt: "sent" },
    ],
  },
];

function Receipt({ state }: { state: "sent" | "delivered" | "read" }) {
  if (state === "read") return <CheckCheck size={12} aria-label="Read" />;
  if (state === "delivered") return <CheckCheck size={12} aria-label="Delivered" className="fg-3" />;
  return <Check size={12} aria-label="Sent" className="fg-3" />;
}

export default function Page() {
  return (
    <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "40rem" }}>
      <header className="mb-4 d-flex align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">Thread</p>
          <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>Message grouping</h1>
        </div>
        <p className="fg-3 small mb-0">Today</p>
      </header>

      <MessageGroup className="d-flex flex-column gap-4">
        {groups.map((group) => (
          <Message key={group.id} align={group.align} className="d-flex gap-2 align-items-end">
            {group.align === "start" ? (
              <MessageAvatar>
                <Avatar>
                  <AvatarFallback>{group.initials}</AvatarFallback>
                </Avatar>
              </MessageAvatar>
            ) : null}
            <MessageContent className="d-flex flex-column gap-1" style={{ maxWidth: "min(100%, 22rem)" }}>
              <MessageHeader className="small fg-3 px-1">{group.name}</MessageHeader>
              <BubbleGroup className="d-flex flex-column gap-1">
                {group.items.map((item) => (
                  <Bubble key={item.id} align={group.align} variant={group.align === "end" ? "default" : "muted"}>
                    {item.reply ? (
                      <div className="px-3 pt-2 small fg-3 border-bottom" style={{ borderColor: "color-mix(in oklab, currentColor 20%, transparent)" }}>
                        <CornerUpLeft size={12} className="me-1" aria-hidden="true" />
                        {item.reply}
                      </div>
                    ) : null}
                    <BubbleContent className="px-3 py-2">
                      <p className="mb-0 small" style={{ lineHeight: 1.5 }}>{item.text}</p>
                    </BubbleContent>
                    <BubbleReactions align={group.align === "end" ? "end" : "start"} className="px-1">
                      <MessageFooter className="d-flex align-items-center gap-1 fg-3" style={{ fontSize: "0.7rem" }}>
                        <span>{item.time}</span>
                        {group.align === "end" ? <Receipt state={item.receipt} /> : null}
                      </MessageFooter>
                    </BubbleReactions>
                  </Bubble>
                ))}
              </BubbleGroup>
              {group.align === "start" ? (
                <Button type="button" variant="ghost" size="sm" className="align-self-start">
                  <CornerUpLeft size={14} aria-hidden="true" />
                  Reply
                </Button>
              ) : null}
            </MessageContent>
          </Message>
        ))}
      </MessageGroup>
    </main>
  );
}

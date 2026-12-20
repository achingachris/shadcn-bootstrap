<script setup lang="ts">
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
</script>

<template>
  <main class="min-vh-100 px-7 py-9">
    <div class="mx-auto" style="max-width: 36rem">
      <p class="fg-3 small mb-2">Activity · Project</p>
      <h1 class="h3 mb-5" style="letter-spacing: -0.03em">Recent updates</h1>

      <ol class="list-unstyled border-top mb-0">
        <li class="border-bottom py-4">
          <p class="mb-1">
            <HoverCard :open-delay="200" :close-delay="150">
              <HoverCardTrigger href="#" class="fw-medium text-decoration-none">Amina Otieno</HoverCardTrigger>
              <HoverCardContent side="top" align="start" style="width: 18rem">
                <div class="d-flex gap-3">
                  <Avatar>
                    <AvatarImage src="/placeholder.svg" alt="" />
                    <AvatarFallback>AO</AvatarFallback>
                  </Avatar>
                  <div class="d-flex flex-column gap-2">
                    <div>
                      <p class="mb-0 fw-medium">Amina Otieno</p>
                      <p class="fg-3 small mb-0">Product · Nairobi</p>
                    </div>
                    <Badge variant="secondary" class="align-self-start">Online</Badge>
                    <Button size="sm" variant="outline" as="a" href="#">View profile</Button>
                  </div>
                </div>
              </HoverCardContent>
            </HoverCard>
            merged the billing export branch.
          </p>
          <p class="fg-3 small mb-0">2 hours ago</p>
        </li>
        <li class="border-bottom py-4">
          <p class="mb-1"><span class="fw-medium">Samir Rahman</span> left a comment on Invoice CSV.</p>
          <p class="fg-3 small mb-0">Yesterday</p>
        </li>
        <li class="border-bottom py-4">
          <p class="mb-1"><span class="fw-medium">Leila Kamau</span> invited three viewers.</p>
          <p class="fg-3 small mb-0">Monday</p>
        </li>
      </ol>
    </div>
  </main>
</template>

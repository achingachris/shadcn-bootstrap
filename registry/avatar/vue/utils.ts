import type { InjectionKey, Ref } from "vue";

export const avatarSizes = { default: "", sm: "avatar-sm", lg: "avatar-lg" } as const;

export type AvatarSize = keyof typeof avatarSizes;

/** Provided by Avatar: whether its image has loaded. AvatarImage sets it, AvatarFallback reads it. */
export const avatarImageLoadedKey: InjectionKey<Ref<boolean>> = Symbol("avatar-image-loaded");

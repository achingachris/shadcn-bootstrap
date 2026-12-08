// Bootstrap's Strength levels, weakest first.
export const strengthLevels = ["weak", "fair", "good", "strong"] as const;

export type StrengthLevel = (typeof strengthLevels)[number];

export { default as PasswordStrength } from "./PasswordStrength.vue";
export { default as PasswordStrengthText } from "./PasswordStrengthText.vue";

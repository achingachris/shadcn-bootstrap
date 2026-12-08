<!--
  The level as text (Weak, Fair, Good, Strong), announced politely. Bootstrap's plugin writes it,
  so it has no slot; with a fixed `value` on PasswordStrength, use FieldDescription instead.
-->
<template>
  <p data-slot="password-strength-text" aria-live="polite" class="strength-text" />
</template>

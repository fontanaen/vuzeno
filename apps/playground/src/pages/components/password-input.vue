<script setup lang="ts">
import { PasswordInput } from "@vuzeno/registry/ui/password-input";
import { ref } from "vue";

definePage({
  name: "components.password-input",
});

const visible = ref<boolean>(false);
</script>

<template>
  <div class="flex flex-col gap-4">
    <PasswordInput.Root v-model:visible="visible">
      <PasswordInput.Input placeholder="Enter your password" />
      <PasswordInput.VisibilityTrigger>
        <PasswordInput.Indicator />
      </PasswordInput.VisibilityTrigger>
    </PasswordInput.Root>

    <p class="text-sm text-muted-foreground">Visible: {{ visible }}</p>
  </div>
</template>

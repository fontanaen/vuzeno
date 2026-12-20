<script setup lang="ts">
import { ActionSheet, useActionSheet } from "@vuzeno/registry/ui/action-sheet";
import { Button } from "@vuzeno/ui/components/button";
import { toast } from "@vuzeno/ui/components/sonner";
import { ref } from "vue";

definePage({
  name: "components.action-sheet",
});

const options = ["option1", "option2", "option3", "option4"];

const isOpen = ref<boolean>(false);
const actionSheet = useActionSheet();

async function openActionSheet() {
  const result = await actionSheet.value.show();

  if (result.cancelled) {
    toast.error(`Action sheet cancelled: ${result.cancelledReason}`);
  } else {
    toast.success(`Selected option: ${result.selectedOption}`);
  }
}
</script>

<template>
  <div class="flex flex-col gap-4">
    <Button @click="openActionSheet()">Open Action Sheet #1</Button>
    <ActionSheet.Provider :value="actionSheet">
      <ActionSheet.Content>
        <ActionSheet.Group>
          <ActionSheet.Item v-for="option in options" :key="option" :value="option">{{ option }}</ActionSheet.Item>
        </ActionSheet.Group>

        <ActionSheet.Cancel>Cancel</ActionSheet.Cancel>
      </ActionSheet.Content>
    </ActionSheet.Provider>

    <ActionSheet.Root v-model:open="isOpen">
      <ActionSheet.Trigger as-child>
        <Button class="w-full">Open Action Sheet #2</Button>
      </ActionSheet.Trigger>

      <ActionSheet.Content>
        <ActionSheet.Group>
          <ActionSheet.Item v-for="option in options" :key="option" :value="option">{{ option }}</ActionSheet.Item>
        </ActionSheet.Group>

        <ActionSheet.Cancel>Cancel</ActionSheet.Cancel>
      </ActionSheet.Content>
    </ActionSheet.Root>
  </div>
</template>

<script setup lang="ts">
const visitType = defineModel("visitType", {
  type: String,
  required: true,
});
const {$client} = useNuxtApp();

const {
  data: items,
  status
} = useAsyncData(
    "visitTypes",
    async () => await $client.getVisitTypes(),
    {
      immediate: true,
      transform: (response) => {
        return response?.data?.data
      },
      default() {
        return [];
      },
      lazy: true,
      server: false
    })
</script>

<template>
  <v-select
      v-model="visitType"
      prepend-inner-icon="mdi-badge-account-alert-outline"
      :loading="status == 'pending'"
      label="Visit type"
      :items="items"
      variant="outlined"
  />
</template>

<style scoped>

</style>
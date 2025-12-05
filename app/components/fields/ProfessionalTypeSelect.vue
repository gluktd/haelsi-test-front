<script setup lang="ts">
const professionalType = defineModel("professionalType", {
  type: String,
  required: true,
});
const {$client} = useNuxtApp();

const {
  data: items,
  status
} = useAsyncData(
    "professionalTypes",
    async () => await $client.getProfessionalTypes(),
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
      v-model="professionalType"
      :loading="status == 'pending'"
      prepend-inner-icon="mdi-doctor"
      label="Professional type"
      :items="items"
      variant="outlined"
  />
</template>

<style scoped>

</style>
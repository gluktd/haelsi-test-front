<script setup lang="ts">
const appointmentType = defineModel("appointmentType", {
  type: String,
  required: true,
});
const {$client} = useNuxtApp();

const {
  data: items,
  status
} = useAsyncData(
    "appointmentTypes",
    async () => await $client.getAppointmentTypes(),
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
      v-model="appointmentType"
      prepend-inner-icon="mdi-clipboard-text-outline"
      :loading="status == 'pending'"
      label="Appointment type"
      :items="items"
      variant="outlined"
  />
</template>

<style scoped>

</style>
<script setup lang="ts">
const props = defineProps(
    {
      limitByVisitType: String
    }
)
const serviceType = defineModel("serviceType", {
  type: String,
  required: true,
});
const {$client} = useNuxtApp();

const {
  data: items,
  status
} = useAsyncData(
    "serviceTypes",
    async () => await $client.getServiceTypes({
      visit_type: props.limitByVisitType
    }),
    {
      immediate: true,
      transform: (response) => {
        return response?.data?.data
      },
      default() {
        return [];
      },
      lazy: true,
      server: false,
      watch: () => props.limitByVisitType
    })
</script>

<template>
  <v-select
      ref="field"
      v-model="serviceType"
      prepend-inner-icon="mdi-needle"
      :loading="status == 'pending'"
      label="Service type"
      :items="items"
      variant="outlined"
  />
</template>

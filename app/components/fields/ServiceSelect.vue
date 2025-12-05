<script setup lang="ts">
const props = defineProps({
  serviceType: String
})
const {$client} = useNuxtApp();
const {data: items} = useAsyncData("services",
    async () => await $client.listServices({
      type: props.serviceType,
    }),
    {
      immediate: true,
      lazy: true,
      server: false,
      transform: (response) => response?.data?.data,
      default() {
        return [];
      },
      watch: () => props.serviceType
    }
);

const serviceId = defineModel("serviceId")
</script>

<template>
  <v-autocomplete
      v-model="serviceId"
      label="Select service"
      prepend-inner-icon="mdi-medical-bag"
      variant="outlined"
      :items="items"
      item-title="name"
      item-value="id"
      item-props
  />
</template>
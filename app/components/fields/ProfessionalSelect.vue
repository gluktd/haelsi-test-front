<script setup lang="ts">
const props = defineProps({
  professionalType: String
})
const {$client} = useNuxtApp();
const {data: items} = useAsyncData("professionals",
    async () => await $client.listHealthProfessionals({
      type: props.professionalType,
    }),
    {
      immediate: true,
      lazy: true,
      server: false,
      transform: (response) => response?.data?.data,
      default() {
        return [];
      },
      watch: () => props.professionalType
    }
);
</script>

<template>
  <v-autocomplete
      label="Select professional"
      prepend-inner-icon="mdi-account"
      variant="outlined"
      :items="items" i
      tem-title="name"
      item-props
  />
</template>
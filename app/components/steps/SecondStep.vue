<script setup lang="ts">
import ServiceSelect from "~/components/fields/ServiceSelect.vue";
import ProfessionalSelect from "~/components/fields/ProfessionalSelect.vue";
import { useAppointmentStore } from "~/store/appointmentStore";

const store = useAppointmentStore()
const { step1, step2 } = storeToRefs(store)
</script>

<template>
  <v-card-text>
    <ServiceSelect :service-type="step1.serviceType" v-model:service-id="step2.serviceId" />
    <ProfessionalSelect :professional-type="step1.professionalType" v-model:professional-id="step2.professionalId"  />
  </v-card-text>
</template>

<style scoped>

</style>
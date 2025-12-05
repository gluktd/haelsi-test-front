<script setup lang="ts">
import VisitTypeSelect from "~/components/fields/VisitTypeSelect.vue";
import ProfessionalTypeSelect from "~/components/fields/ProfessionalTypeSelect.vue";
import AppointmentTypeSelect from "~/components/fields/AppointmentTypeSelect.vue";
import ServiceTypeSelect from "~/components/fields/ServiceTypeSelect.vue";
import { useAppointmentStore } from "~/store/appointmentStore";

const store = useAppointmentStore()
const { step1 } = storeToRefs(store)
</script>

<template>
  <v-card-text>
    <VisitTypeSelect v-model:visit-type="step1.visitType" />
    <ServiceTypeSelect :limit-by-visit-type="step1.visitType" v-model:service-type="step1.serviceType" />
    <ProfessionalTypeSelect v-model:professional-type="step1.professionalType" />
    <AppointmentTypeSelect v-model:appointment-type="step1.appointmentType" />
  </v-card-text>
</template>

<style scoped>

</style>
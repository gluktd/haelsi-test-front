<script setup lang="ts">
import VisitTypeSelect from "~/components/fields/VisitTypeSelect.vue";
import ProfessionalTypeSelect from "~/components/fields/ProfessionalTypeSelect.vue";
import AppointmentTypeSelect from "~/components/fields/AppointmentTypeSelect.vue";
const visitType = ref("");
const professionalType = ref("");
const appointmentType = ref("");
</script>

<template>
  <v-card-text>
    <VisitTypeSelect v-model:visit-type="visitType" />
    <ProfessionalTypeSelect v-model:professional-type="professionalType" />
    <AppointmentTypeSelect v-model:appointment-type="appointmentType" />
  </v-card-text>
</template>

<style scoped>

</style>
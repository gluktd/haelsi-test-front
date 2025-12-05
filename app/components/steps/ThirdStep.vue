<script setup lang="ts">
import {useAppointmentStore} from "~/store/appointmentStore";

const {$client, $toast} = useNuxtApp();
const store = useAppointmentStore()
const { step3, isReadyToSubmit } = storeToRefs(store)

async function submit() {
  return  await $client.createAppointment({
   ...store.payload
  }).then(() => {
    $toast.success('Appointment created successfully')
  }).catch(error => {
    $toast.error(error.response.data.message)
  })
}
</script>

<template>
  <v-card-text>
      <v-text-field
        v-model="step3.email"
        prepend-inner-icon="mdi-email"
        label="Email"
        variant="outlined">
      </v-text-field>
    <v-text-field
        v-model="step3.name"
        prepend-inner-icon="mdi-pen"
        label="Full Name"
        variant="outlined">
    </v-text-field>
    <v-row class="justify-space-around" align="center" no-gutters>
      <v-col cols="auto">
        <v-date-picker v-model="step3.date" range/>
      </v-col>
      <v-col cols="auto">
        <v-time-picker v-model="step3.time" format="24hr" variant="input"/>
        <v-textarea class="mt-4" v-model="step3.notes" label="Notes" variant="outlined"/>
      </v-col>
    </v-row>
  </v-card-text>
  <v-card-actions>
    <v-btn @click="submit" color="primary" :disabled="!isReadyToSubmit">
      Submit
    </v-btn>
  </v-card-actions>
</template>

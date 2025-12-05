<script setup lang="ts">

import FirstStep from "~/components/steps/FirstStep.vue";
</script>

<template>
  <v-container class="fill-height justify-center align-center">
    <v-col cols="auto">
      <v-card min-width="420" variant="outlined">
        <v-card-title class="text-center">
          Make your appointment now.
        </v-card-title>
          <v-stepper :items="['Step 1', 'Step 2', 'Step 3']" flat border>
            <template v-slot:item.1>
              <FirstStep />
            </template>

            <template v-slot:item.2>
              <v-card title="Step Two" flat>...</v-card>
            </template>

            <template v-slot:item.3>
              <v-card title="Step Three" flat>...</v-card>
            </template>
          </v-stepper>
      </v-card>
    </v-col>
  </v-container>
</template>

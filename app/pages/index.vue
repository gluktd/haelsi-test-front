<script setup lang="ts">

import FirstStep from "~/components/steps/FirstStep.vue";
import SecondStep from "~/components/steps/SecondStep.vue";
import ThirdStep from "~/components/steps/ThirdStep.vue";

const steps = [
  {
    title: 'Step 1',
    subtitle: 'General information',
    component: FirstStep,
    value: 1
  },
  {
    title: "Step 2",
    subtitle: 'Select the service and professional',
    component: SecondStep,
    value: 2
  },
  {
    title: 'Step 3',
    subtitle: 'Choose the best date and leave your contact details.',
    component: ThirdStep,
    value: 3
  },
];

const step = ref(1);
</script>

<template>
  <v-container class="fill-height justify-center align-center">
    <v-col cols="auto">
      <v-card min-width="420" variant="outlined">
        <v-card-title class="text-center">
          Make your appointment now.
        </v-card-title>
        <v-stepper-vertical
            v-model="step"
            :items="steps"
            show-actions
            item-props
            editable
            multiple
            non-linear
        >
          <template
              v-for="(item, i) in steps"
              :key="item.value ?? i"
              v-slot:[`item.${item.value}`]
          >
            <component :is="item.component"/>
          </template>
        </v-stepper-vertical>
      </v-card>
    </v-col>
  </v-container>
</template>

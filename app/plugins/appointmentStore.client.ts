import { useAppointmentStore } from '~/store/appointmentStore'

export default defineNuxtPlugin(() => {
  const store = useAppointmentStore()
  store.initReactivity()
})

import {defineStore} from 'pinia'
import {watch} from 'vue'
// Import OpenAPI enums as types only
import type {
    AppointmentTypeEnum,
    ProfessionalTypeEnum,
    ServiceTypeEnum,
    VisitFormatEnum,
} from '~/types/openapi'

export interface Step1Data {
    visitType: VisitFormatEnum | ''
    serviceType: ServiceTypeEnum | ''
    professionalType: ProfessionalTypeEnum | ''
    appointmentType: AppointmentTypeEnum | ''
}

export interface Step2Data {
    serviceId: number | null
    professionalId: number | null
}

export interface Step3Data {
    date: string | null
    time: string | null
    notes: string
    email: string
    name: string
}

export interface AppointmentFormState {
    step1: Step1Data
    step2: Step2Data
    step3: Step3Data
}

export const useAppointmentStore = defineStore('appointment', {
    state: (): AppointmentFormState => ({
        step1: {
            visitType: '',
            serviceType: '',
            professionalType: '',
            appointmentType: '',
        },
        step2: {
            serviceId: null,
            professionalId: null,
        },
        step3: {
            date: null,
            time: null,
            notes: '',
            email: '',
            name: ''
        },
    }),

    getters: {
        step1Complete: (state): boolean => {
            const s = state.step1
            return !!(s.visitType && s.serviceType && s.professionalType && s.appointmentType)
        },
        step2Complete: (state): boolean => {
            const s = state.step2
            return s.serviceId != null && s.professionalId != null
        },
        step3Complete: (state): boolean => {
            const s = state.step3
            return !!(s.date && s.time)
        },
        isReadyToSubmit(): boolean {
            return this.step1Complete && this.step2Complete && this.step3Complete
        },
        // Combined payload that can be sent to the API
        payload: (state) => {
            const {step1, step2, step3} = state
            const d = new Date(step3.date || '');
            d.setHours(step3.time.substr(0,2), step3.time.substr(3,2), 0, 0);
            return {
                visit_format: step1.visitType || null,
                serviceType: step1.serviceType || null,
                professionalType: step1.professionalType || null,
                appointment_type: step1.appointmentType || null,
                service_id: step2.serviceId,
                health_professional_id: step2.professionalId,
                start_date_time: d,
                customer_email: step3.email,
                notes: step3.notes || null,
            }
        },
    },

    actions: {
        initReactivity() {
            // Prevent double-initialization across hot-reloads or multiple calls
            // Use a non-state flag on the store instance
            // @ts-expect-error private flag for internal use
            if (this.__reactionsInited) return
            // @ts-expect-error private flag for internal use
            this.__reactionsInited = true

            watch(
                () => this.step1.visitType,
                (nv, ov) => {
                    if (nv === ov) return
                    // Changing visit type invalidates service type and step 2/3
                    this.setServiceType('')
                    this.resetStep2()
                    this.resetStep3()
                }
            )

            // When service type changes, clear step 2 & 3 (chosen service/professional and date/time)
            watch(
                () => this.step1.serviceType,
                (nv, ov) => {
                    if (nv === ov) return
                    this.resetStep2()
                    this.resetStep3()
                }
            )

            // When professional type changes, clear only selected professional in step 2
            watch(
                () => this.step1.professionalType,
                (nv, ov) => {
                    if (nv === ov) return
                    this.setProfessionalId(null)
                }
            )
        },
        // Step 1 setters
        setVisitType(value: VisitFormatEnum | '') {
            this.step1.visitType = value
        },
        setServiceType(value: ServiceTypeEnum | '') {
            this.step1.serviceType = value
        },
        setProfessionalType(value: ProfessionalTypeEnum | '') {
            this.step1.professionalType = value
        },
        setAppointmentType(value: AppointmentTypeEnum | '') {
            this.step1.appointmentType = value
        },
        setStep1(values: Partial<Step1Data>) {
            this.step1 = {...this.step1, ...values}
        },

        // Step 2 setters
        setServiceId(id: number | null) {
            this.step2.serviceId = id
        },
        setProfessionalId(id: number | null) {
            this.step2.professionalId = id
        },
        setStep2(values: Partial<Step2Data>) {
            this.step2 = {...this.step2, ...values}
        },

        // Step 3 setters
        setDate(date: string | null) {
            this.step3.date = date
        },
        setTime(time: string | null) {
            this.step3.time = time
        },
        setNotes(notes: string) {
            this.step3.notes = notes
        },
        setStep3(values: Partial<Step3Data>) {
            this.step3 = {...this.step3, ...values}
        },

        resetStep1() {
            this.step1 = {
                visitType: '',
                serviceType: '',
                professionalType: '',
                appointmentType: '',
            }
        },
        resetStep2() {
            this.step2 = {serviceId: null, professionalId: null}
        },
        resetStep3() {
            this.step3 = {date: null, time: null, notes: ''}
        },
        resetAll() {
            this.resetStep1()
            this.resetStep2()
            this.resetStep3()
        },
    },
})

export type AppointmentStore = ReturnType<typeof useAppointmentStore>

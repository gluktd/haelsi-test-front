import {defineNuxtPlugin} from "nuxt/app";
import Vue3Toastify, {toast, type ToastContainerOptions} from "vue3-toastify";
import "vue3-toastify/dist/index.css";
import type {VueAppInstance} from "@vue/devtools-kit";

export default defineNuxtPlugin((nuxtApp) => {
    const router = useRouter();

    function resolveGLobalComponents(instance: VueAppInstance) {
        instance.use(router);
    }

    resolveGLobalComponents(nuxtApp.vueApp);
    const toastOptions = {
        transition: toast.TRANSITIONS.SLIDE,
        position: toast.POSITION.TOP_CENTER,
        newestOnTop: true,
        useHandler: resolveGLobalComponents,
        autoClose: 3000,
    } as ToastContainerOptions;
    nuxtApp.vueApp.use(Vue3Toastify, toastOptions);
    return {
        provide: {toast, toastOptions},
    };
});

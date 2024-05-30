import './assets/main.css'

import {createApp} from 'vue'
import App from './App.vue'
import {createI18n} from "vue-i18n";
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap"
import "bootstrap-icons/font/bootstrap-icons.css";

const i18n = createI18n({locale:'nl',fallbackLng:'en',messages:{}});
const app = createApp(App)
app.use(i18n)
app.mount('#app')

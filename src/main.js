import './assets/main.css'

import {createApp} from 'vue'
import App from './App.vue'
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap"
import "bootstrap-icons/font/bootstrap-icons.css";
import {i18n} from "@/i18n";


const app = createApp(App)
app.use(i18n)
app.mount('#app')

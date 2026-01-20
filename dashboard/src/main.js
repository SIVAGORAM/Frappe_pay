import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'

console.log('Vue App Mounting...');
// alert('Vue App Starting...'); // Debugging for user
try {
    const app = createApp(App);
    app.use(router);
    app.mount('#app');
    console.log('Vue App Mounted Successfully');
} catch (e) {
    console.error('Vue App Mount Failed', e);
}

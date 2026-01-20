
import { createRouter, createWebHistory, createWebHashHistory } from 'vue-router'

import AppLayout from '@/components/layout/AppLayout.vue'

// Placeholder components (will be replaced by Layouts/Features)
const Dashboard = { template: '<AppLayout><div class="p-10">Dashboard Home</div></AppLayout>', components: { AppLayout } }

import CompanyPage from '@/features/company/CompanyPage.vue'
import SetupPage from '@/features/setup/SetupPage.vue'

const routes = [
  { path: '/', component: Dashboard },
  { path: '/company', component: CompanyPage },
  { path: '/setup', component: SetupPage },
]

const router = createRouter({
  history: createWebHistory('/dashboard'),
  routes,
})

export default router

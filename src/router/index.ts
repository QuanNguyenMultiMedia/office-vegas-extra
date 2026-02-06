import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/login'
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/auth/LoginPage.vue'),
      meta: { public: true }
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('@/views/auth/RegisterPage.vue'),
      meta: { public: true }
    },
    {
      path: '/onboarding',
      name: 'onboarding',
      component: () => import('@/views/auth/RoleSelectionPage.vue'),
      meta: { requiresAuth: true }
    },
    // Employee routes
    {
      path: '/employee',
      name: 'employee',
      component: () => import('@/views/employee/EmployeeDashboard.vue'),
      meta: { requiresAuth: true, role: 'employee' }
    },
    {
      path: '/employee/leaderboard',
      name: 'employee-leaderboard',
      component: () => import('@/views/employee/EmployeeLeaderboard.vue'),
      meta: { requiresAuth: true, role: 'employee' }
    },
    {
      path: '/employee/lottery',
      name: 'employee-lottery',
      component: () => import('@/views/employee/EmployeeLottery.vue'),
      meta: { requiresAuth: true, role: 'employee' }
    },
    {
      path: '/employee/redeem',
      name: 'employee-redeem',
      component: () => import('@/views/employee/EmployeeRedeem.vue'),
      meta: { requiresAuth: true, role: 'employee' }
    },
    // Manager routes
    {
      path: '/manager',
      name: 'manager',
      component: () => import('@/views/manager/ManagerDashboard.vue'),
      meta: { requiresAuth: true, role: 'manager' }
    },
    {
      path: '/manager/reviews',
      name: 'manager-reviews',
      component: () => import('@/views/manager/ManagerReviews.vue'),
      meta: { requiresAuth: true, role: 'manager' }
    },
    {
      path: '/manager/leaderboard',
      name: 'manager-leaderboard',
      component: () => import('@/views/manager/ManagerLeaderboard.vue'),
      meta: { requiresAuth: true, role: 'manager' }
    },
    {
      path: '/manager/rewards',
      name: 'manager-rewards',
      component: () => import('@/views/manager/ManagerRewards.vue'),
      meta: { requiresAuth: true, role: 'manager' }
    },
    // Settings (accessible to both roles)
    {
      path: '/settings',
      name: 'settings',
      component: () => import('@/views/settings/AccountSettings.vue'),
      meta: { requiresAuth: true }
    },
  ],
})

router.beforeEach(async (to, from, next) => {
  const userStore = useUserStore()


  // Ensure users are fetched (handled by App.vue mostly, but we might need a check here)
  // For now, reliance on App.vue or store state
  const currentUser = userStore.currentUser

  const requiresAuth = to.matched.some(record => record.meta.requiresAuth)
  const isPublic = to.matched.some(record => record.meta.public)

  if (requiresAuth && !currentUser) {
    next('/login')
  } else if (currentUser && (to.path === '/login' || to.path === '/register')) {
    // Redirect to dashboard if already logged in
    if (!currentUser.role) {
      next('/onboarding')
    } else if (currentUser.role === 'manager') {
      next('/manager')
    } else {
      next('/employee')
    }
  } else if (requiresAuth && currentUser && !currentUser.role && to.path !== '/onboarding') {
    // Force onboarding if no role
    next('/onboarding')
  } else if (to.path === '/onboarding' && currentUser && currentUser.role) {
    // Skip onboarding if role exists
    if (currentUser.role === 'manager') {
      next('/manager')
    } else {
      next('/employee')
    }
  } else {
    next()
  }
})

export default router

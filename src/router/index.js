import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '../layouts/MainLayout.vue'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import DashboardView from '@/views/DashboardView.vue'
import WaterInflowView from '@/views/WaterInflowView.vue'
import WaterDemandView from '@/views/WaterDemandView.vue'
import IrrigationView from '@/views/IrrigationView.vue'
import IrrigationDecisionView from '@/views/IrrigationDecisionView.vue'
import WaterDistributionView from '@/views/WaterDistributionView.vue'
import TeamView from '@/views/TeamView.vue'

// 配置 NProgress
NProgress.configure({
  showSpinner: false,
  easing: 'ease',
  speed: 500
})

const routes = [

  {
    path: '/',
    component: MainLayout,
    children: [
      {
        path: '',
        name: 'Home',
        component: DashboardView,
        meta: {
          title: '首页',
          requiresAuth: true
        }
      },
      {
        path: 'water-inflow',
        name: 'WaterInflow',
        component: WaterInflowView,
        meta: {
          title: '来水预报',
          requiresAuth: true
        }
      },
      {
        path: 'water-demand',
        name: 'WaterDemand',
        component: WaterDemandView,
        meta: {
          title: '需水量预报',
          requiresAuth: true
        }
      },
      {
        path: 'irrigation',
        name: 'Irrigation',
        component: IrrigationView,
        meta: {
          title: '实时灌溉预报',
          requiresAuth: true
        }
      },
      {
        path: 'irrigation-decision',
        name: 'IrrigationDecision',
        component: IrrigationDecisionView,
        meta: {
          title: '智能灌溉决策',
          requiresAuth: true
        }
      },
      {
        path: 'water-distribution',
        name: 'WaterDistribution',
        component: WaterDistributionView,
        meta: {
          title: '水量调配',
          requiresAuth: true
        }
      },
      {
        path: 'water-resource',
        name: 'WaterResource',
        component: () => import('../views/GISView.vue'),
        meta: {
          title: '水资源智能可视化',
          requiresAuth: true
        }
      }
    ]
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/LoginView.vue'),
    meta: {
      title: '登录 - 智能灌溉管理系统'
    }
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('../views/RegisterView.vue'),
    meta: {
      title: '注册 - 智能灌溉管理系统'
    }
  },
    {
    path: '/team',
    name: 'Team',
    component: TeamView,
    meta: {
      title: '课题组介绍',
      requiresAuth: false
    }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('../views/NotFoundView.vue'),
    meta: {
      title: '404 - 页面未找到'
    }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

// 单一的路由守卫
router.beforeEach((to, from, next) => {
  NProgress.start()
  document.title = to.meta.title || '智能灌溉管理系统'

  const token = localStorage.getItem('access_token')
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth)

  if (requiresAuth && !token) {
    next({
      path: '/login',
      query: { redirect: to.fullPath }
    })
  } else if (token && (to.path === '/login' || to.path === '/register')) {
    next({ path: '/' })
  } else {
    next()
  }
})

router.onError((error) => {
  console.error('Router error:', error)
  NProgress.done()
})

router.afterEach(() => {
  NProgress.done()
})

export default router

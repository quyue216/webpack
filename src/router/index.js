// 1. 引入的是 vue-router 4 的 API
import { createRouter, createWebHashHistory } from 'vue-router'

// 2. 页面组件（Vue 3 单文件组件，无需再 Vue.use）
import Login from '@/login.vue'
import Index from '@/Index.vue'

// 3. 路由表写法不变，但组件字段保持 component 而不是 components
const routes = [
  { path: '/', redirect: '/home' },
  { path: '/home', component: Index },
  { path: '/login', component: Login }
]

// 4. 创建并导出 router 实例
const router = createRouter({
  history: createWebHashHistory(),   // 默认 HTML5 模式
  routes
})

export default router
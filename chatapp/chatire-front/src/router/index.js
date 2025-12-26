import Vue from 'vue'
import Router from 'vue-router'
import Chat from '@/components/Chat.vue'
import UserAuth from '@/components/UserAuth.vue'

Vue.use(Router)

const router = new Router({
  mode: 'history',
  routes: [
    {
      path: '/chats',
      name: 'Chat',
      component: Chat
    },
    {
      path: '/auth',
      name: 'UserAuth',
      component: UserAuth
    },
    {
      path: '/chats/:uri?',
      name: 'Chat',
      component: Chat
    }
  ]
})

router.beforeEach((to, from, next) => {
  const token = sessionStorage.getItem('authToken')

  if (token || to.path === '/auth') {
    next()
  } else {
    next('/auth')
  }
})



export default router

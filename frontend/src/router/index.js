import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import TimetablesShow from '@/views/TimetablesShow.vue'
import InsertTimetable from '@/views/InsertTimetable.vue'
//import TimetableInsert from '../views/TimetableInsert.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },
    {
      path:'/timetables',
      name:'timetables',
      component:TimetablesShow
    },

        {
      path:'/timetables/insert',
      name:'timetablesinsert',
      component:InsertTimetable
    }

  ],
})

export default router

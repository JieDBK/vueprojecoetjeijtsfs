import { createRouter, createWebHistory } from "vue-router";
import type { RouteRecordRaw } from "vue-router";

import HomePage from "../pages/HomePage.vue";
const AboutPage = () => import('../pages/AboutPage.vue');
import ProductManagementPage from "../pages/ProductManagementPage.vue";
import ProductDetailPage from "../pages/ProductDetailPage.vue";
import NotFoundPage from "../pages/NotFoundPage.vue";
import LoginPage from "@/pages/LoginPage.vue";
import { useAuth } from "@/composables/useAuth.ts";

const routes: RouteRecordRaw[] = [
  { path: "/", component: HomePage },
  { path: "/about", component: AboutPage },
  {
    path: '/products', component: ProductManagementPage, meta: {
      requiresAuth:
        true
    }
  },
  {
    path: '/products/:id', component: ProductDetailPage, meta: {
      requiresAuth:
        true
    }
  },

  { path: '/login', component: LoginPage },
  { path: "/:pathMatch(.*)*", component: NotFoundPage },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, _from) => {
  const { isLoggedIn } = useAuth()
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth)
  if (requiresAuth && !isLoggedIn.value) {
    return {
      path: '/login',
      query: { redirect: to.fullPath }

    }
  }
})

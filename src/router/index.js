import Vue from "vue";
import VueRouter from "vue-router";

Vue.use(VueRouter);

const routes = [
  {
    path: "/",
    name: "compare",
    component: () => import("@/views/Compare.vue")
  },
  {
    path: "/test",
    name: "test",
    component: () => import("@/views/test.vue")
  }
];

const router = new VueRouter({
  routes
});

export default router;

import Vue from "vue";
import Router from "vue-router";
import Login from "../login.vue";
import Index from "../Index.vue";

Vue.use(Router);

export default new Router({
  routes: [
    {
      path: "/",
      redirect: "/home",
    },
    {
      path:'/home',
      component:Index
    },
    {
      path:"/login",
      component:Login
    },
  ],
});

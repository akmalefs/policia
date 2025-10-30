import { createWebHistory, createRouter } from "vue-router";
import MainSplashScreen from "@/pages/MainSplashScreen.vue";
import SecondSplashScreen from "@/pages/SecondSplashScreen.vue";
import ThirdSplashScreen from "@/pages/ThirdSplashScreen.vue";

const routes = [
  { path: "/", component: MainSplashScreen },
  { path: "/second-splash-screen", component: SecondSplashScreen },
  { path: "/third-splash-screen", component: ThirdSplashScreen },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});

import Vue from 'vue';
// 从一个单文件组件中导入根组件
import App from './App.vue'
import  './css/public.css'

import router  from './router/index.js'
//TODO  为什么Vue3不直接调用构造函数   why?
new Vue({
  el: '#app',
  router,
  render: (h) => h(App),
});

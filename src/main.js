import Vue from 'vue';
// 从一个单文件组件中导入根组件
import App from './App.vue'

//TODO  为什么Vue3不是直接调用构造函数   why?
new Vue({
  el: '#app',
  render: (h) => h(App),
});

import Vue from 'vue';
// 从一个单文件组件中导入根组件
import Login from './login.vue'

new Vue({
  el: '#app',
  render: (h) => h(Login),
});

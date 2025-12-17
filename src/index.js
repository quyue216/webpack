import  './css/public.css'
import   './css/index.css'

//引入js

import  './js/jquery.flexslider-min.js'
import  './js/public.js'
import  './js/nav.js'
// import _ from "lodash-es";

import treeShaking from  "./js/treeShaking.js"

import Vue from 'vue';
// 从一个单文件组件中导入根组件
import Index from './Index.vue'

new Vue({
  el: '#app',
  render: (h) => h(Index),
});


/*  */
// import  from ''
// console.log('你好世界',gd);
// console.log('lodash',_.get({a:'1'},'a'));

console.log('----',treeShaking.a);
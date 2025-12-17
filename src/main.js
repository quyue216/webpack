import { createApp } from 'vue'
// 从一个单文件组件中导入根组件
import App from './App.vue'
//TODO  为什么他不是直接通过构造函数调用   why?
const app = createApp(App)
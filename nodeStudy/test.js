const path = require("path");

function resolve() {
  let a = path.resolve("foo/bar", "./baz");
  // 返回: '/foo/bar/baz'

  let b = path.resolve("/foo/bar", "../tmp/file/");
  // 返回: '/tmp/file'

  // let c = path.resolve('wwwroot', 'static_files/png/', '../gif/image.gif');
  // 如果当前工作目录是 /home/myself/node，
  // 则返回 '/home/myself/node/wwwroot/static_files/gif/image.gif'
  /* 
1. 从右往左处理路径片段。
2. 一旦某个片段是绝对路径（以 / 或 C:\ 开头），就停止拼接，前面的路径被忽略。
3. 如果所有片段都不是绝对路径，就拼上当前工作目录（process.cwd()）。
4. 自动处理 . 和 ..，并规范化路径。
*/

  console.log("a b c", a, b);
  console.log("__dirname", __dirname);
}


// path-api-demo.js
// const path = require('path');

const filePath = '/usr/local/lib/node/jquery.min.js';

console.log('1. path.basename  —— 最后一部分');
console.log('   结果：', path.basename(filePath));        // jquery.min.js
console.log('   带后缀剔除：', path.basename(filePath, '.js')); // jquery.min

console.log('\n2. path.delimiter —— 系统路径分隔符（PATH 环境变量里用）');
console.log('   结果：', JSON.stringify(path.delimiter));   // POSIX 下 ":"

console.log('\n3. path.dirname   —— 目录名');
console.log('   结果：', path.dirname(filePath));          // /usr/local/lib/node

console.log('\n4. path.extname   —— 扩展名');
console.log('   结果：', path.extname(filePath));          // .js

console.log('\n5. path.isAbsolute—— 是否绝对路径');
console.log('   结果：', path.isAbsolute(filePath));       // true

console.log('\n6. path.sep       —— 路径分段分隔符');
console.log('   结果：', JSON.stringify(path.sep));        // POSIX 下 "/"
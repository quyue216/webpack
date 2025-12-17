const path = require("path")
 
let a = path.resolve('foo/bar', './baz');
// 返回: '/foo/bar/baz'

let b = path.resolve('/foo/bar', '../tmp/file/');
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

console.log('a b c',a,b);
console.log('__dirname',__dirname);

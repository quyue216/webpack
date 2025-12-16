import lodash from 'lodash-es'


console.log('----',lodash.get({a:1},'a'));


export function treeShaking() {
    console.log('qy-1');
}

export function treeShaking2() {
    console.log('qy-2');
}

export default {
    a:'123',
    b:'456',
}

/* 
1. 开发模式, 同一文件tree shaking不会生效

*/
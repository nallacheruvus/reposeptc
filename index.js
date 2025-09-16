let arr = ['Physics', 'Nuclear Physics', 'Geo Physics', 'Quantum Electronics', 'Nano Physics'];
let iter = arr[Symbol.iterator]();
for (let i = iter.next(); i.done !== true; i = iter.next()){
    console.log(i.value.toUpperCase());
}
let arr2 = [1, 1, 1, 1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 5, 6, 6, 7, 7, 8, 9, 9, 10];
let set = new Set(arr2);
// console.log(set);
let itera = set.keys();
for (let i = itera.next(); i.done !== true; i = itera.next()){
    console.log(i.value);
}
let arr3 = [1, 2, 3, 4, 5];
let map = new Map();
for (let i = 0; i < arr3.length; i++) {
    map.set(arr3[i], arr[i]);
}
console.log(map);
let mIter = map.entries();
for (let i = mIter.next(); i.done !== true; i = mIter.next()){
    console.log(i.value[0]+" "+i.value[1]);
}

async function myFun(a) {
    return Math.sqrt(a);
}

let aa = myFun(21);
aa.then((result) => {
    console.log(result);
}).catch((err) => {
    console.log(err);
});

var prom = new Promise((resolve, reject) => {
    resolve(myFun(21));
});
prom.then(a => console.log(a));
Blog - 1: *Interface vs Type*

*Interface*
Oop এর একটা গুরুত্বপূর্ণ একটি পিলার। Object structure define করতে interference ব্যবহৃত হয়ে থাকে।এটা ব্যবহার করে  সহজেই extend করা যায়। তাছাড়া Re-open/merge করতে interference ব্যবহৃত হয়।

Example:
```
interface User {
  name: string;
  age: number;
}
const person: User = { name: "Imon", age: 23 };
```

*Type*
এটি , premitive, union , function সব define করা যায়
তবে merg হয় না. তুলনামূলক ভাবে এটা অধিক flexible।

*Example:*
```
type Student = {
  name: string;
  gpa: number;
};

const st: Student = { name: "Tanif", gpa: 3.5 };
```




Blog - 2: *any vs unknown vs never*

*any*
যেকোন type allow করে, তবে এটা safety কম।

*Example:*
```
let x: any = "Hello";
x = 100;// allowed
```

*unknown*
* যেকোনো ভ্যালু রাখা যায়, কিন্তু ব্যবহার করার আগে check করতে হয়

*Example:*
```
let data: unknown = "Hi";
if (typeof data === "string") { console.log(data.toUpperCase());
}
```

*never*
 এটা Function কখনো value return করে না

*Example:*
```
function throwError(msg: string): never {
  throw new Error(msg);
}
```

// Problem - 1 ------------------------------
const formatValue = (
  input: string | number | boolean
): string | number | boolean => {
  if (typeof input === "string") {
    return input.toUpperCase();
  } else if (typeof input === "number") {
    return input * 10;
  } else if (typeof input === "boolean") {
    return !input;
  }
  return input;
};
console.log(formatValue("hello"));
console.log(formatValue(5));
console.log(formatValue(true));


// Problem - 2 ------------------------------
const getLength  = (input: string | number[]): number =>{
    if (typeof input === "string"){
        return input.length
    } else if(Array.isArray(input)){
        return input.length;
    }
    return 0
}
console.log(getLength("typescript")); 
console.log(getLength([10, 20, 30, 40])); 


// Problem - 3 ------------------------------
class Person{
    name:string;
    age:number;
    constructor(name:string,age:number){
        this.name = name,
        this.age = age
    }
    getDetails():string{
        return`Name: ${this.name}, Age: ${this.age}`;
    }
}
const person1 = new Person('John Doe', 30);
console.log(person1.getDetails());
const person2 = new Person('Alice', 25);
console.log(person2.getDetails());



// Problem - 4 ------------------------------
type Item = {
  title: string;
  rating: number;
};
const filterByRating = (items: Item[]): Item[] => {
  const filtered = items.filter(ele => ele.rating >=4)
  return filtered;
};
const books: Item[] = [
  { title: "Book A", rating: 4.5 },
  { title: "Book B", rating: 3.2 },
  { title: "Book C", rating: 5.0 },
];
console.log(filterByRating(books));



// Problem - 5 ------------------------------
type User = {
  id:number;
  name: string;
  email : string;
  isActive: boolean;
};
const filterActiveUsers = (users: User[]): User[] => {
  const filtered = users.filter(ele => ele.isActive === true)
  return filtered;
};
const users: User[] = [
  { id: 1, name: 'Rakib', email: 'rakib@example.com', isActive: true },
  { id: 2, name: 'Asha', email: 'asha@example.com', isActive: false },
  { id: 3, name: 'Rumi', email: 'rumi@example.com', isActive: true },
];
console.log(filterActiveUsers(users));



// Problem - 6 ------------------------------
interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
} 
const printBookDetails = (book: Book): void => { 
   const availability = book.isAvailable? 'Yes' : 'No';
  console.log(
    `Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${availability}`
  );
};
const myBook: Book = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  publishedYear: 1925,
  isAvailable: true,
};
printBookDetails(myBook);



// Problem - 7 ------------------------------
const getUniqueValues = (arr1: number[], arr2: number[]): void => {
  let result: number[] = [];
  let resultLength = 0;
  const addUnique = (val: number): void => {
    let exists = false;
    for (let i = 0; i < resultLength; i++) {
      if (result[i] === val) {
        exists = true;
        break;
      }
    }
    if (!exists) {
      result[resultLength] = val;
      resultLength++;
    }
  };
  for (let i = 0; i < arr1.length; i++) {
    addUnique(arr1[i]!); 
  }
  for (let i = 0; i < arr2.length; i++) {
    addUnique(arr2[i]!);  
  }
  for (let i = 0; i < resultLength; i++) {
    console.log(result[i]);
  }
};
const array1 = [1, 2, 3, 4, 5];
const array2 = [3, 4, 5, 6, 7];
getUniqueValues(array1, array2);




// Problem - 8 ------------------------------
type Product = {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
};
const calculateTotalPrice = (products: Product[]): number => {
  const total = products.map((product) => {
    const base = product.price * product.quantity;
    let discountPercent = product.discount ?? 0;
    if (discountPercent < 0) {
      discountPercent = 0;
    } else if (discountPercent > 100) {
      discountPercent = 100;
    }
    const finalPrice = base * (1 - discountPercent / 100);
    return finalPrice;
  });
  return total.reduce((sum, val) => sum + val, 0);
};
const products = [
  { name: "Pen", price: 10, quantity: 2 },
  { name: "Notebook", price: 25, quantity: 3, discount: 10 },
  { name: "Bag", price: 50, quantity: 1, discount: 20 },
];
console.log(calculateTotalPrice(products));

class Product {
  constructor(name, price, qnt) {
    this.name = name;
    this.price = price;
    this.qnt = qnt;
  }
  total() {
    return this.price * this.qnt;
  }
  updatePrice(percentage) {
    this.price = this.price * (1 + percentage / 100);
  }

  toString() {
    return `${this.name}, ${this.price.toFixed(2)}, ${this.qnt}`;
  }
}

function total(product) {
  return product.price * product.qnt;
}

function updatePrice(product, percentage) {
  product.price = product.price * (1 + percentage / 100);
}

const p1 = new Product("notebook", 5, 10);
console.log(p1.name);
console.log(p1.price);
console.log(p1.qnt);
console.log(p1);
const total1 = p1.total();
console.log(total1, "total");
updatePrice(p1, 10);
console.log(p1.price, "preço atualizado");

const p2 = new Product("pencil", 2, 20);
console.log(p2.name);
console.log(p2.price);
console.log(p2.toString());

function ProductWithFunction(name, price, qnt) {
  this.name = name;
  this.price = price;
  this.qnt = qnt;

  this.toString = function () {
    return `${this.name}, ${this.price.toFixed(2)}, ${this.qnt}`;
  };
}

const p3 = new ProductWithFunction("notebook", 5, 10);
console.log(p3.name);
console.log(p3.price);
console.log(p3.qnt);

const p4 = new ProductWithFunction("pencil", 2, 20);
console.log(p4.name);
console.log(p4.price);
console.log(p4.toString());

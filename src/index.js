import * as cartService from "./services/cart.js";
import createItem from "./services/item.js";
const myCart = [];

const item1 = await createItem("hotweels ferrari", 20.99, 1);
const item2 = await createItem("hotweels lamborghini", 39.99, 3);

await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);

console.log("shopee cart total is: ");
await cartService.calculateTotal(myCart);

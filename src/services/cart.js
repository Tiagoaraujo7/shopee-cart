// adicionar item
async function addItem(userCart, item) {
  userCart.push(item);
}

// deletar item
async function deleteItem(userCart, name) {
  const index = userCart.findIndex((item) => item.name === name);
  if (index !== 1) {
    userCart.splice(index, 1);
  }
}

// remover item
// remover item
async function removeItem(userCart, index) {
  const deleteIndex = index - 1;

  if (deleteIndex >= 0 && deleteIndex < userCart.length) {
    userCart.splice(deleteIndex, 1);
  }
}

// calcular total
async function calculateTotal(userCart) {
  const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
  console.log(result);
}

export { addItem, deleteItem, removeItem, calculateTotal };

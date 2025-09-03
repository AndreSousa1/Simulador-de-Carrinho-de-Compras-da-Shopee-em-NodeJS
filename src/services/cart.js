async function addItem(userCart, item) {
  userCart.push(item);
}
async function deleteItem(userCart, nameItem) {
  const index = userCart.findIndex((item) => item.name === nameItem);
  if (index !== -1) {
    userCart.splice(index, 1);
  }
}

async function removeItem(userCart, nameItem) {
  const index = userCart.findIndex((item) => item.name === nameItem);
  if (index === -1) {
    console.log("Item não encontrado");
    return;
  }
  if (index >= 0 && index < userCart.length) {
    if (userCart[index].quantity > 1) {
      userCart[index].quantity -= 1;
    } else {
      userCart.splice(index, 1);
    }
  }
}

async function calculateTotal(userCart) {
  console.log("Shopee Cart total is:");
  const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
  console.log(`R$ ${result}`);
}

async function displayCart(userCart) {
  console.log("Shopee Cart List");
  userCart.forEach((item, index) => {
    console.log(
      `${index + 1}.${item.name} - R$ ${item.price} | ${
        item.quantity
      }x | Subtotal ${item.subtotal()}`
    );
  });
}

export { addItem, deleteItem, removeItem, calculateTotal, displayCart };

const orders = [
{
  id:1,
  price: 255,
  isPaid: true
},
{
  id:2,
  price: 1000,
  isPaid: false
},
{
  id:3,
  price: 100,
  isPaid: true
},
{
  id:4,
  price: 550,
  isPaid: true
}
]

function getOrdersInfo(orders) {
  let paidOrderIds = [];
  let totalSum = 0;
  let paidSum = 0;

  for (const order of orders) {
    totalSum = totalSum + order.price;

    if (order.isPaid === true) {
      paidOrderIds.push(order.id);
      paidSum = paidSum + order.price;
    }
  }

  return {
    paidOrderIds,
    totalSum,
    paidSum
  };
}

const result = getOrdersInfo(orders);
console.log(result);
type DeliveryMethod = "pickup" | "courier";

interface Order {
    name: string;
    price: number;
    quantity: number;
    delivery: DeliveryMethod;
    Urgent: boolean;
}

function calculateOrder(order: Order) {
  let res = {
    subtotal: 0,
    deliveryCost: 0,
    urgencyBonus: 0,
    total: 0,
  };

  res.subtotal = order.quantity * order.price;
  res.deliveryCost = order.delivery === "courier" ? 300 : 0;
  res.urgencyBonus = order.Urgent ? 500 : 0;
  res.total = res.subtotal + res.deliveryCost + res.urgencyBonus;

  return res;
}

function printOrder(order: Order): void {
    let orderCost = calculateOrder(order);
    let out = `${order.name} | подытог: ${orderCost.subtotal} | доставка: ${orderCost.deliveryCost} | срочность: ${orderCost.urgencyBonus}; | итого: ${orderCost.total}`
    console.log(out)
}

const order1: Order = {
  name: "Набор стикеров",
  price: 250,
  quantity: 4,
  delivery: "pickup",
  Urgent: false,
};

const order2: Order = {
  name: "Фуболка",
  price: 1200,
  quantity: 2,
  delivery: "courier",
  Urgent: true,
};

const order3: Order = {
  name: "Значок",
  price: 150,
  quantity: 0,
  delivery: "pickup",
  Urgent: false,
};

const order4: Order = {
  name: "Плакат",
  price: -100,
  quantity: 1,
  delivery: "courier",
  Urgent: false,
};

printOrder(order1);
printOrder(order2);
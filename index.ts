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
  let error = validateOrder(order);
  let out = "";
  if (error != null) {
    out = `Ошибка  заказа ${order.name}: ${error}`;
  } else {
    let orderCost = calculateOrder(order);
    out = `${order.name} | подытог: ${orderCost.subtotal} | доставка: ${orderCost.deliveryCost} | срочность: ${orderCost.urgencyBonus}; | итого: ${orderCost.total}`;
  }
  console.log(out);
}

function validateOrder(order: Order): string | null {
  let errors = [];

  if (typeof order.name !== "string" || order.name.trim() === "") {
    errors.push("название не должно быть пустым");
  }

  if (
    typeof order.price !== "number" ||
    !Number.isFinite(order.price) ||
    order.price < 0
  ) {
    errors.push("цена должна быть неотрицательным конечным числом");
  }

  if (
    typeof order.quantity !== "number" ||
    !Number.isInteger(order.quantity) ||
    order.quantity <= 0
  ) {
    errors.push("количество должно быть целым числом больше 0");
  }

  if (order.delivery !== "pickup" && order.delivery !== "courier") {
    errors.push("способ получения должен быть 'pickup' или 'courier'");
  }

  if (typeof order.Urgent !== "boolean") {
    errors.push("срочность должна быть логическим значением");
  }

  if (errors.length != 0) {
    return errors.join(",");
  }

  return null;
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
printOrder(order3);
printOrder(order4);
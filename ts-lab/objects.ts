type OrderStatus = "new" | "cooking" | "delivering" | "done" | "cancelled"

interface IMenuItem {
  readonly id: string
  title: string
  price: number
  tags?: string[]
  label(): string
}

const menu: IMenuItem[] = [
  {
    id: "m1",
    title: "Капучино",
    price: 250,
    label() {
      return `${this.title} — ${this.price} ₽`
    },
  },
  {
    id: "m2",
    title: "Круассан",
    price: 180,
    label() {
      return `${this.title} — ${this.price} ₽`
    },
  },
  {
    id: "m3",
    title: "Чизкейк",
    price: 320,
    label() {
      return `${this.title} — ${this.price} ₽`
    },
  },
]

for (const item of menu) {
  console.log(item.label())
}

interface IOrderItem {
  menuItemId: string
  title: string
  price: number
  quantity: number
  comment?: string
}

function itemTotal(item: IOrderItem): number {
  return item.price * item.quantity
}

const cappuccinoItem: IOrderItem = {
  menuItemId: "m1",
  title: "Капучино",
  price: 250,
  quantity: 2,
}

console.log(itemTotal(cappuccinoItem))

interface ICustomer {
  name: string
  phone: string
}

interface IOrder {
  id: string
  customer: ICustomer
  items: IOrderItem[]
  status: OrderStatus
  createdAt: string
}

function orderTotal(order: IOrder): number {
  let sum = 0
  for (const item of order.items) {
    sum += item.price * item.quantity
  }
  return sum
}

const order: IOrder = {
  id: "o1",
  customer: {
    name: "Анна",
    phone: "+7 900 000-00-01",
  },
  items: [
    { menuItemId: "m1", title: "Капучино", price: 250, quantity: 2 },
    { menuItemId: "m2", title: "Круассан", price: 180, quantity: 1 },
  ],
  status: "new",
  createdAt: "2026-11-24T10:00:00",
}

console.log(orderTotal(order))

const {
  id,
  status,
  customer: { name },
} = order

const { title, comment = "без комментария" } = order.items[0]

console.log(id, status, name)
console.log(title, comment)

function canAfford(wallet: { balance: number }, price: number): boolean {
  return wallet.balance >= price
}

const wallet = { balance: 500, currency: "RUB" }
canAfford(wallet, 300)
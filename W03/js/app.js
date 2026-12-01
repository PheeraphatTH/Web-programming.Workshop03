// W02: ทดลอง console.log และตัวแปร
console.log("JavaScript Ready : ผู้พัฒนาโดย นายพีรพัฒน์ ธงศรี");

// W03: สร้าง products (Array of Objects) ตาม README
const products = [
  { id: 1, name: "Keyboard", price: 450, quantity: 3 },
  { id: 2, name: "Mouse", price: 250, quantity: 5 },
  { id: 3, name: "Monitor", price: 3500, quantity: 2 },
];

// W04: calculateTotal(), checkStock(), for...of
console.table(products);

function calculateTotal(price, quantity) {
  return price * quantity;
}

function checkStock(quantity) {
  if (quantity === 0) {
    return "สินค้าหมด";
  }
  if (quantity < 5) {
    return "สินค้าใกล้หมด";
  }
  return "สินค้าพร้อมขาย";
}

for (const product of products) {
  const total = calculateTotal(product.price, product.quantity);
  const status = checkStock(product.quantity);
  console.log(product.name, total, status);
}

// W05-W06: renderProducts() ด้วย DOM และ textContent
const list = document.querySelector("#productList");

function renderProducts() {
  list.replaceChildren();

  for (const product of products) {
    const row = document.createElement("tr");
    const rowValues = [
      product.name,
      product.price,
      product.quantity,
      calculateTotal(product.price, product.quantity),
      checkStock(product.quantity),
    ];

    for (const value of rowValues) {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    }

    list.appendChild(row);
  }
}

renderProducts();

// W07-W08: submit event, อ่านค่า, push และ render
const form = document.querySelector("#productForm");
const message = document.querySelector("#message");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const name = String(data.get("name")).trim();
  const price = Number(data.get("price"));
  const quantity = Number(data.get("quantity"));
  console.log(name, price, quantity);

  if (
    !name ||
    !Number.isFinite(price) ||
    price <= 0 ||
    !Number.isInteger(quantity) ||
    quantity < 0
  ) {
    message.textContent = "ข้อมูลไม่ถูกต้อง";
    return;
  }

  products.push({
    id: products.length + 1,
    name,
    price,
    quantity,
  });

  renderProducts();
  updateSummary();
  form.reset(); // เคลียร์ฟอร์มให้เป็นพื้นที่ว่างหลังจากเพิ่มสินค้าแล้ว
  message.textContent = "เพิ่มสินค้าแล้ว (ข้อมูลในหน่วยความจำ)";
});

// W09-W10: updateSummary() และนับสินค้าใกล้หมดด้วยตนเอง
function updateSummary() {
  let total = 0;
  let units = 0;
  let lowStock = 0;

  for (const p of products) {
    total += calculateTotal(p.price, p.quantity);
    units += p.quantity;

    if (checkStock(p.quantity) === "สินค้าใกล้หมด") {
      lowStock++;
    }
  }

  document.querySelector("#count").textContent = products.length;
  document.querySelector("#units").textContent = units;
  document.querySelector("#total").textContent = total.toLocaleString("en-US", {
    maximumFractionDigits: 2,
  });
  document.querySelector("#lowStock").textContent = lowStock;
}

updateSummary();
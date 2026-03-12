// test-api.js
const test = async () => {
  console.log("--- Testing GET /products ---");
  const prodRes = await fetch('http://localhost:3000/api/products');
  console.log(await prodRes.json());

  console.log("\n--- Testing POST /orders ---");
  const orderRes = await fetch('http://localhost:3000/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ product: "Nitro Cold Brew", size: "Large", quantity: 2 })
  });
  console.log(await orderRes.json());

  console.log("\n--- Testing GET /orders (Final Check) ---");
  const finalRes = await fetch('http://localhost:3000/api/orders');
  console.log(await finalRes.json());
};

test();
export default async function handler(req, res) {

  if (req.method !== "POST") {
    return res.status(405).send("Method Not Allowed");
  }

  const data = req.body;

  console.log("Webhook Received");

  if (data.event === "payment.captured") {

    const payment = data.payload.payment.entity;

    const amount = payment.amount / 100;
    const paymentId = payment.id;

    console.log("Payment ID:", paymentId);
    console.log("Amount:", amount);

   
  }

  return res.status(200).json({status:"ok"});
}
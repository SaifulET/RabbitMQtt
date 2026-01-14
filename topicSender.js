import amqp from "amqplib";

const NotificationSender = async (routingKey, message) => {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();

    const exchange = "notification_exchange";
    const exchange_type = "topic";

    await channel.assertExchange(exchange, exchange_type, { durable: true });

    channel.publish(
      exchange,
      routingKey,
      Buffer.from(JSON.stringify(message)),
      { persistent: true } // VERY important
    );

    console.log("Sent:", routingKey, message);

    setTimeout(() => {
      connection.close();
    }, 500);
  } catch (error) {
    console.error("Sender error:", error);
  }
};

NotificationSender("order.placed", { orderId: 123, user: "karim" });
NotificationSender("payment.completed", { transactionId: 123, user: "karim" });

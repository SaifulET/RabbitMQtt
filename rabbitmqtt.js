
import  amqp  from 'amqplib';
const sendMail=async()=>{

    try {
        const connection = await amqp.connect("amqp://localhost");
        const channel= await connection.createChannel();

        const exchange= "mail_exchangess";
        const routingKey="send_mail";

        const message={
            from:"si912999@gamil.com",
            to:"support@amqp.com",
            subject:"Confirmation",
            body:"durability test"
        }
        await channel.assertExchange(exchange,'direct',{durable:true})
        await channel.assertQueue("mail_queues" ,{durable:true});
        await channel.bindQueue("mail_queues",exchange,routingKey);

        channel.publish(exchange,routingKey,Buffer.from(JSON.stringify(message)))
console.log("mail data was sent",message)
        setTimeout(() => {
            connection.close();
        },500);
    } catch (error) {
        // console.log(error)
    }
}
sendMail()
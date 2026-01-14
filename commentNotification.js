import amqp from "amqplib";
const Comment_Service=async()=>{
    try {
        const connection = await amqp.connect("amqp://localhost");
        const channel= await connection.createChannel();
        const exchange="headerExchange";
        const exchangeType="headers";
        const q= channel.assertQueue("",{exclusive:true})
        await channel.assertExchange(exchange,exchangeType,{durable:true});
        console.log("waiting for new Comment notifications");
        await channel.bindQueue(q.queue,exchange,"",
            {
                "x-match":"any",
                "notification-type-comment":"comment",
                "notification-type-like":"like",
                "content-type":"vlog"
            })
        channel.consume(q.queue,(msg)=>{
            if(msg){
                console.log(msg.content.toString())
                channel.ack(msg)
            }
        })



    } catch (error) {
        console.log(error);
    }
}
Comment_Service();
import amqp from "amqplib";
const Live_Streaming_Service=async()=>{
    try {
        const connection = await amqp.connect("amqp://localhost");
        const channel= await connection.createChannel();
        const exchange="headerExchange";
        const exchangeType="headers";
        const q= channel.assertQueue("",{exclusive:true})
        await channel.assertExchange(exchange,exchangeType,{durable:true});
        console.log("waiting for new live streaming notifications");
        await channel.bindQueue(q.queue,exchange,"",
            {
                "x-match":"all",
                "notification-type":"live_Streaming",
                "content-type":"gaming"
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
Live_Streaming_Service();
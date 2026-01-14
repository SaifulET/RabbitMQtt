import amqp from "amqplib";
const newVideoService=async()=>{
    try {
        const connection= await amqp.connect("amqp://localhost");
        const channel= await connection.createChannel();
        const exchange= "headerExchange";
        const exchangeType= "headers"
        await channel.assertExchange(exchange,exchangeType,{durable:true});
        const q= await channel.assertQueue("",{exclusive:true});
        await channel.bindQueue(q.queue,exchange,"",{
            "x-match":"all",
            "notification-type":"new_video",
            "content-type":"video"
        })
        console.log("waiting for new video notifications");
        channel.consume(q.queue,(msg)=>{
            if(msg){
                console.log(msg.content.toString());
                channel.ack(msg)
            }
            
        })
    } catch (error) {
        console.log(error);
    }
}

newVideoService()
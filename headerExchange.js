import amqp from "amqplib";
const headerExchange=async(Headers,message)=>{
    try {
        const connection= await amqp.connect("amqp://localhost");
        const channel= await connection.createChannel();
        const exchange= "headerExchange";
        const exchangeType="headers";
        await  channel.assertExchange(exchange,exchangeType,{durable:true});
     channel.publish(exchange,"",Buffer.from(message),{persistent:true,headers:Headers}); 
     console.log("sent Notification with headers");
     setTimeout(() => {
         connection.close()
     }, 500);    
    } catch (error) {
        console.log(error)
    }



}

headerExchange({"x-match":"all","notification-type":"new_video","content-type":"video"},"New video has Submitted");
headerExchange({"x-match":"all","notification-type":"live_Streaming","content-type":"gaming"},"Live Streaming has Started");
headerExchange({"x-match":"any","notification-type-comment":"comment","content-type":"vlog"},"An User Has Commented");
headerExchange({"x-match":"any","notification-type-like":"like","content-type":"vlog"},"SomeOne liked your comment");
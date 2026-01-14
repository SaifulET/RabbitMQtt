import  amqp  from 'amqplib';

const payment_Notification=async()=>{
    try {
        const connection= await amqp.connect("amqp://localhost")
        const channel= await connection.createChannel();
        const exchange= "notification_exchange"
        const exchange_type="topic";
        const routingKey="payment.*";
        const queue="payment_queue";
        

        await channel.assertExchange(exchange,exchange_type,{durable:true});
        await channel.assertQueue(queue,{durable:true});
        await channel.bindQueue(queue,exchange,routingKey); 
        channel.consume(queue,(msg)=>{
            if(msg){

                console.log(JSON.parse(msg.content));
                channel.ack(msg)
            }
            
        },{noAck:false})



    } catch (error) {
        
    }
}
payment_Notification();

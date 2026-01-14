import  amqp  from 'amqplib';
const recvMail=async()=>{
    try {
        const connection= await amqp.connect("amqp://localhost");
        const channel = await connection.createChannel();
        await channel.assertQueue("mail_queues",{durable:true});
        channel.consume("mail_queues",(message)=>{
            console.log("me")
            if(message){
                console.log("Recv message", JSON.parse(message.content));
                channel.ack(message);
            }
        })
    } catch (error) {
        
    }
}
recvMail()
import { Controller, Inject, OnModuleInit } from '@nestjs/common';
import { ClientKafka, EventPattern, Payload } from '@nestjs/microservices';

@Controller()
export class AppController implements OnModuleInit {
    constructor(
        @Inject('KAFKA_SERVICE') private readonly kafkaClient: ClientKafka,
    ) { }

    async onModuleInit() {
        await this.kafkaClient.connect();
    }

    @EventPattern('order-created')
    async handleOrderCreated(@Payload() data: any) {
        console.log('--- EVENT RECEIVED: order-created ---');
        console.log('Payload:', JSON.stringify(data));

        // Simulate some processing
        await new Promise(resolve => setTimeout(resolve, 500));

        console.log('--- EMITTING EVENT: payment-initiated ---');
        console.log('Order ID:', data.orderId);

        // Send to 'payment-initiated' topic
        this.kafkaClient.emit('payment-initiated', {
            orderId: data.orderId,
            amount: Math.floor(Math.random() * 100) + 1,
            currency: 'USD',
            status: 'PENDING',
            source: 'order-service'
        });
    }
}

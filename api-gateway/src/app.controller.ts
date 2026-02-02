import { Controller, Get, Inject, Query, OnModuleInit } from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';
import { ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';

@ApiTags('orders')
@Controller()
export class AppController implements OnModuleInit {
    constructor(
        @Inject('KAFKA_SERVICE') private readonly kafkaClient: ClientKafka,
    ) { }

    async onModuleInit() {
        await this.kafkaClient.connect();
    }

    @Get('create-order')
    @ApiOperation({ summary: 'Create a new order and initiate tracing' })
    @ApiQuery({ name: 'id', required: false, description: 'Optional Tracking ID' })
    async createOrder(@Query('id') id: string) {
        const orderId = id || Math.random().toString(36).substring(7);
        console.log(`--- EMITTING EVENT: order-created ---`);
        console.log(`Order ID: ${orderId}`);

        // We send to 'order-created' topic. 
        // OTel instrumentation for KafkaJS will automatically inject the trace context into headers.
        this.kafkaClient.emit('order-created', {
            orderId: orderId,
            status: 'CREATED',
            timestamp: new Date().toISOString(),
        });

        return { message: 'Order creation initiated', orderId };
    }
}

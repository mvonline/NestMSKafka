import sdk from './tracer';

async function bootstrap() {
    await sdk.start();
    console.log('OpenTelemetry initialized');

    const { NestFactory } = await import('@nestjs/core');
    const { AppModule } = await import('./app.module');
    const { Transport } = await import('@nestjs/microservices');

    const app = await NestFactory.createMicroservice(AppModule, {
        transport: Transport.KAFKA,
        options: {
            client: {
                brokers: [process.env.KAFKA_BROKER || 'kafka:9092'],
            },
            consumer: {
                groupId: 'order-consumer',
            },
        },
    });

    await app.listen();
    console.log('Order Service Microservice is listening');
}

bootstrap().catch((err) => {
    console.error('Error starting server', err);
});

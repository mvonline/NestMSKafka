import sdk from './tracer';

async function bootstrap() {
    await sdk.start();
    console.log('OpenTelemetry initialized');

    // Dynamically import to ensure OTel starts before NestJS
    const { NestFactory } = await import('@nestjs/core');
    const { AppModule } = await import('./app.module');

    const app = await NestFactory.create(AppModule);

    const { SwaggerModule, DocumentBuilder } = await import('@nestjs/swagger');
    const config = new DocumentBuilder()
        .setTitle('Distributed Tracing PoC')
        .setDescription('The API Gateway for Tracing PoC')
        .setVersion('1.0')
        .build();
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api', app, document);

    await app.listen(3000);
    console.log('API Gateway is running on port 3000');
    console.log('Swagger UI available at http://localhost:3000/api');
}

bootstrap().catch((err) => {
    console.error('Error starting server', err);
});

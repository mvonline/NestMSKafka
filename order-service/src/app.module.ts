import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AppController } from './app.controller';

@Module({
    imports: [
        ClientsModule.register([
            {
                name: 'KAFKA_SERVICE',
                transport: Transport.KAFKA,
                options: {
                    client: {
                        clientId: 'order-service',
                        brokers: [process.env.KAFKA_BROKER || 'kafka:9092'],
                    },
                },
            },
        ]),
    ],
    controllers: [AppController],
})
export class AppModule { }

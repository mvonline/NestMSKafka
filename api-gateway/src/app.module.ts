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
                        clientId: 'api-gateway',
                        brokers: [process.env.KAFKA_BROKER || 'kafka:9092'],
                    },
                    producer: {
                        allowAutoTopicCreation: true,
                    }
                },
            },
        ]),
    ],
    controllers: [AppController],
})
export class AppModule { }

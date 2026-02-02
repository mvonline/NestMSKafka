import { NodeSDK } from '@opentelemetry/sdk-node';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-grpc';
import { KafkaJsInstrumentation } from '@opentelemetry/instrumentation-kafkajs';
import { Resource } from '@opentelemetry/resources';
import { SemanticResourceAttributes } from '@opentelemetry/semantic-conventions';
import { getNodeAutoInstrumentations } from '@opentelemetry/auto-instrumentations-node';

const exporter = new OTLPTraceExporter({
    url: process.env.OTEL_EXPORTER_OTLP_ENDPOINT || 'http://jaeger:4317',
});

const sdk = new NodeSDK({
    resource: new Resource({
        [SemanticResourceAttributes.SERVICE_NAME]: process.env.SERVICE_NAME || 'api-gateway',
    }),
    traceExporter: exporter,
    instrumentations: [
        getNodeAutoInstrumentations({
            // We manually add or configure instrumentations if needed
            '@opentelemetry/instrumentation-fs': { enabled: false },
        }),
        new KafkaJsInstrumentation({
            // KafkaJS instrumentation is key for context propagation
        }),
    ],
});

export default sdk;

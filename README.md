# Distributed Tracing PoC (NestJS, Spring Boot, Kafka, OpenTelemetry)

This project demonstrates distributed tracing across NestJS and Spring Boot microservices using Kafka as the message broker and OpenTelemetry (OTLP) for observability.

## Architecture

1.  **API Gateway (NestJS)**: Receives HTTP requests, initiates an OTel trace, and emits an `order-created` event to Kafka.
2.  **Order Service (NestJS)**: Consumes the `order-created` event, simulates processing, and emits a `payment-initiated` event.
3.  **Payment Service (Spring Boot)**: Consumes the `payment-initiated` event and logs the context (Trace ID).
4.  **Infrastructure**:
    *   **Kafka**: Single-node KRaft mode (no Zookeeper).
    *   **Jaeger**: All-in-one OTLP trace collector and visualizer.
    *   **AKHQ**: Web-based Kafka GUI for topic inspection.
    *   **K6**: Load testing tool to simulate traffic.

## Getting Started

### Prerequisites
- Docker and Docker Compose installed.

### Start the Stack
```powershell
docker-compose up --build
```

## Useful Endpoints

| Service | URL | Description |
|---|---|---|
| **API Gateway** | [http://localhost:3000](http://localhost:3000) | Main entrance |
| **Swagger UI** | [http://localhost:3000/api](http://localhost:3000/api) | API Documentation |
| **Jaeger UI** | [http://localhost:16686](http://localhost:16686) | Trace Visualizer |
| **Kafka GUI (AKHQ)** | [http://localhost:8081](http://localhost:8081) | Kafka Topic Inspector |

## Testing

### 1. Trigger a Single Trace
```bash
curl "http://localhost:3000/create-order?id=order-$(date +%s)"
```

### 2. Run Load Test (K6)
To simulate concurrent users and generate significant trace data:
```powershell
docker-compose --profile test up load-tester
```

### 3. Using Postman
Import the `Tracing_PoC.postman_collection.json` file located in the root directory.

## Technical Notes

- **Context Propagation**: Handled via W3C `traceparent` headers automatically injected into and extracted from Kafka message headers.
- **NestJS Instrumentation**: Uses `@opentelemetry/sdk-node` with `KafkaJsInstrumentation`.
- **Spring Boot Instrumentation**: Uses **Micrometer Tracing** with the OTel bridge.
- **Logging**: The Payment Service logs are configured to include the Trace ID: `%mdc{traceId}`.

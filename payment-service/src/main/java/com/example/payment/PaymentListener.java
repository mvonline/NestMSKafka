package com.example.payment;

import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Slf4j
@Service
public class PaymentListener {

    private final KafkaTemplate<String, String> kafkaTemplate;

    public PaymentListener(KafkaTemplate<String, String> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }

    @jakarta.annotation.PostConstruct
    public void init() {
        log.info("PaymentListener initialized and ready to consume from payment-initiated topic");
    }

    @KafkaListener(topics = "payment-initiated", groupId = "payment-group")
    public void consume(String message) {
        log.info("--- KAFKA MESSAGE RECEIVED ---");
        log.info("Payload: {}", message);
        
        // The traceId will be automatically printed in logs due to Micrometer + logging.pattern.level
        
        log.info("Processing payment for order...");
        try {
            Thread.sleep(300);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }

        log.info("Payment processed. Completing order...");
        kafkaTemplate.send("order-completed", "Order completed for payload: " + message);
    }
}

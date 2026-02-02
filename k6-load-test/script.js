import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = {
    stages: [
        { duration: '30s', target: 5000 }, // Ramp up to 5 concurrent users over 30s
        { duration: '1m', target: 5000 },  // Stay at 5 users for 1 minute
        { duration: '30s', target: 0 }, // Ramp down to 0
    ],
    thresholds: {
        http_req_failed: ['rate<0.01'], // http errors should be less than 1%
        http_req_duration: ['p(95)<500'], // 95% of requests should be below 500ms
    },
};

export default function () {
    const timestamp = Math.floor(Date.now() / 1000);
    const id = `order-loadtest-${timestamp}-${__VU}-${__ITER}`;
    const url = `http://api-gateway:3000/create-order?id=${id}`;

    const res = http.get(url);

    check(res, {
        'status is 200': (r) => r.status === 200,
        'order initiated': (r) => r.body.includes('Order creation initiated'),
    });

    sleep(1); // Wait 1 second between requests per virtual user
}

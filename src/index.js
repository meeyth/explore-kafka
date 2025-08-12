import { KafkaClient, Producer, Consumer } from 'kafka-node';

// src/index.js
// This code sets up a Kafka producer and consumer using kafka-node.
const client = new KafkaClient(
    { kafkaHost: 'localhost:9092' }
);

const producer = new Producer(client);
const consumer = new Consumer(
    client,
    [{ topic: 'hello-world', partition: 0 }],
    { autoCommit: true }
);

producer.on('ready', () =>
    producer.send(
        [{ topic: 'hello-world', messages: ['Hello World'] }],
        () => console.log('Message Sent')
    )
);

consumer.on('message', (message) =>
    console.log('Received: ', message.value)
);

import { Kafka } from "kafkajs";

export const kafka = new Kafka({
    clientId: "192.168.0.181",
    brokers: [":9092"],
});
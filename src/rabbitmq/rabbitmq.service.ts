import { Injectable, Logger } from '@nestjs/common';
import { AmqpConnection } from '@golevelup/nestjs-rabbitmq';
import { RabbitSubscribe } from '@golevelup/nestjs-rabbitmq';

@Injectable()
export class RabbitmqService {
  private readonly logger = new Logger(RabbitmqService.name);

  constructor(private readonly amqpConnection: AmqpConnection) {}

  // ارسال پیام تست
  async sendTestMessage() {
    this.amqpConnection.publish(
      'xray_exchange', // نام exchange
      'test_routing_key', // routing key
      { text: 'Hello from NestJS!' }, // پیام
    );
    this.logger.log('Test message sent!');
  }

  // دریافت پیام
  @RabbitSubscribe({
    exchange: 'xray_exchange',
    routingKey: 'test_routing_key',
    queue: 'test_queue',
  })
  public async handleMessage(msg: any) {
    this.logger.log(`Received message: ${JSON.stringify(msg)}`);
  }
}

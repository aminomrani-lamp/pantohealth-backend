import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { RabbitmqService } from './rabbitmq/rabbitmq.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const rabbitService = app.get(RabbitmqService);

  await rabbitService.sendTestMessage(); // تست اتصال
  await app.listen(3000);
}

bootstrap();

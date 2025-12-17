import { LoggingInterceptor, TransformInterceptor, TimeoutInterceptor } from '@models/common/interceptors';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe());
  app.useGlobalInterceptors(new LoggingInterceptor(), new TransformInterceptor(), new TimeoutInterceptor());

  await app.listen(process.env.PORT ?? 3000);
  console.log(process.env.PORT);

}
bootstrap();



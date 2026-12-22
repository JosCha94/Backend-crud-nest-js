import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Permite que navegadores en otro origen (p. ej. tu frontend en otro puerto) llamen a esta API.
  app.enableCors();
  await app.listen(3000);
}
bootstrap();


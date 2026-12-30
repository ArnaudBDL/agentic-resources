import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

// Point d'entrée NestJS — squelette. Préfixe et version d'API
// se règlent ici selon les décisions d'interview.
async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? '<port>');
}

void bootstrap();

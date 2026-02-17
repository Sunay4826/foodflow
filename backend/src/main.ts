import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const explicitOrigins = process.env.FRONTEND_URL
    ? process.env.FRONTEND_URL.split(',').map((origin) => origin.trim())
    : ['http://localhost:3000', 'http://localhost:3001'];

  app.enableCors({
    credentials: true,
    origin: (origin: string | undefined, callback: (err: Error | null, allow?: boolean) => void) => {
      if (!origin) return callback(null, true);

      const isLocalhost = /^http:\/\/localhost:\d+$/.test(origin);
      const isExplicitlyAllowed = explicitOrigins.includes(origin);

      if (isLocalhost || isExplicitlyAllowed) return callback(null, true);
      return callback(new Error(`CORS blocked for origin: ${origin}`));
    }
  });
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  const port = Number(process.env.PORT || 4000);
  await app.listen(port);
  console.log(`Backend running on http://localhost:${port}/graphql`);
}

bootstrap();

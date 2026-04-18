import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module';
import { APP_CONSTANTS } from './config/app.constants';
import { getCorsOptions } from './config/cors.config';
import { registerExpressBodyParsers } from './config/express-body.config';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    bodyParser: false,
  });

  const expressApp = app.getHttpAdapter().getInstance();
  registerExpressBodyParsers(expressApp, APP_CONSTANTS.uploadRawBodyPath);

  app.enableCors(getCorsOptions());
  app.setGlobalPrefix(APP_CONSTANTS.globalPrefix);

  const port = Number(process.env.PORT) || APP_CONSTANTS.defaultPort;
  const host = process.env.HOST ?? APP_CONSTANTS.defaultHost;

  try {
    await app.listen(port, host);
  } catch (err: unknown) {
    const e = err as NodeJS.ErrnoException;
    if (e?.code === 'EADDRINUSE') {
      console.error(
        `Port ${port} is already in use. Stop the other process using it, or run with a different port, e.g. set PORT=3001 in the environment.`,
      );
    }
    throw err;
  }

  const displayHost =
    host === APP_CONSTANTS.defaultHost ? '0.0.0.0 (all interfaces)' : host;
  console.log(
    `API listening on http://${displayHost}:${port}/${APP_CONSTANTS.globalPrefix}`,
  );
}

bootstrap().catch((err) => {
  console.error(err);
  process.exit(1);
});

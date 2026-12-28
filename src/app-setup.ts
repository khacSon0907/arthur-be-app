import { INestApplication, RequestMethod, ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { HttpErrorFilter } from './common/filters/http-error.filter.js';

export function configureApplication(app: INestApplication): void {
  app.setGlobalPrefix('api/v1', { exclude: [{ path: 'health', method: RequestMethod.GET }] });
  app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true }));
  app.useGlobalFilters(new HttpErrorFilter());

  if (process.env.NODE_ENV !== 'production') {
    const options = new DocumentBuilder().setTitle('Arthur-App API').setVersion('1.0').build();
    SwaggerModule.setup('api/docs', app, SwaggerModule.createDocument(app, options));
  }
}

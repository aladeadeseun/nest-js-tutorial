import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { UnprocessableEntityException, ValidationPipe } from '@nestjs/common';
import { formatErrors } from './common/util';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = app.get(ConfigService)

  const appName = config.getOrThrow<string>("app.name")

  app.useGlobalPipes(
		new ValidationPipe({
			stopAtFirstError: true,
      		//This tells NestJS to remove properties that do not have validation decorators in the DTO.
			whitelist: true,
			/**
			 * This enables transformation of incoming values into the expected DTO types where possible.
			 * 
			 * For example, URL parameters and query parameters normally arrive as strings.
			 * 
			 * With transformation enabled, NestJS can convert suitable primitive values into their expected types.
			 * 
			 * However, don't assume that every string will automatically become a valid number or date. Use explicit transformation or pipes where you need predictable behaviour.
			 */
			transform: true,
			//Instead of silently removing unknown properties, NestJS rejects the request.
			forbidNonWhitelisted: true,
			exceptionFactory: (validationErrors = []) => {
				return new UnprocessableEntityException({
					success: false,
					message: 'Validation failed',
					errors:formatErrors(validationErrors),
				});
			},
		}),
	);

  app.enableShutdownHooks(['SIGINT', 'SIGTERM'])

  // setTimeout(()=>{
  //   app.close().catch(console.error)
  // }, 10_000)
  //For global middleware
  //app.use(new RequestLoggerMiddleware())

  //
  const port = config.getOrThrow<number>("PORT")
  await app.listen(port);
  console.log(`App ${appName} is currently  running on port: ${port}`)
}
void bootstrap();

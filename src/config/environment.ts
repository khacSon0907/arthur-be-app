import { plainToInstance } from 'class-transformer';
import {
  IsInt,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  Min,
  validateSync,
} from 'class-validator';

class Environment {
  @IsString()
  @IsNotEmpty()
  DATABASE_URL!: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  DATABASE_URL_UNPOOLED?: string;

  @IsInt()
  @Min(1)
  @Max(65535)
  PORT = 3000;

  @IsString()
  FRONTEND_URLS = 'http://localhost:5173';

  @IsIn(['development', 'test', 'production'])
  NODE_ENV = 'development';
}

export function validateEnvironment(input: Record<string, unknown>): Environment {
  const values = plainToInstance(Environment, {
    DATABASE_URL: input.DATABASE_URL,
    DATABASE_URL_UNPOOLED: input.DATABASE_URL_UNPOOLED,
    PORT: input.PORT ?? 3000,
    FRONTEND_URLS: input.FRONTEND_URLS ?? 'http://localhost:5173',
    NODE_ENV: input.NODE_ENV ?? 'development',
  });
  values.PORT = Number(values.PORT);
  const errors = validateSync(values, { forbidUnknownValues: true });
  if (errors.length) {
    throw new Error(
      `Invalid environment variables: ${errors.map((error) => error.property).join(', ')}`,
    );
  }
  return values;
}

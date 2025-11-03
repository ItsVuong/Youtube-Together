import { Module } from '@nestjs/common';
import { RedisService } from './redis.service';

@Module({
  providers: [RedisService],
})
// eslint-disable-next-line prettier/prettier
export class RedisModule { }

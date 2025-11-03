import { Module } from '@nestjs/common';
import { EventsGateway } from './events.gateway';

@Module({
  providers: [EventsGateway],
})
// eslint-disable-next-line prettier/prettier
export class EventsModule { }

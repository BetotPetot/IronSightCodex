
import { Module } from '@nestjs/common'
import { CollectionsService } from './collections.service.js'
import { CollectionsController } from './collections.controller.js'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js'

@Module({
  controllers: [CollectionsController],
  providers: [CollectionsService, JwtAuthGuard],
})
export class CollectionsModule {}

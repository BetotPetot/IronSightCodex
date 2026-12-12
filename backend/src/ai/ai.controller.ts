
import {
    Body,
    Controller,
    Post,
    BadRequestException,
    UseGuards,
} from '@nestjs/common'
import { AiService } from './ai.service.js'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js'

@Controller('ai')
export class AiController {
    constructor(private readonly aiService: AiService) { }

    @Post('suggest')
    @UseGuards(JwtAuthGuard)
    async suggestCollection(@Body('name') name: string) {
        if (!name || typeof name !== 'string' || !name.trim()) {
            throw new BadRequestException('Collection name is required')
        }

        return this.aiService.suggestCollection(name.trim())
    }
}

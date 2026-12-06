import { Module } from '@nestjs/common';
import { TestimonialsService } from './testimonials.service.js';
import { TestimonialsController } from './testimonials.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';
import { AuthModule } from '../modules/auth/auth.module.js';

@Module({
  imports: [PrismaModule, AuthModule],
  controllers: [TestimonialsController],
  providers: [TestimonialsService],
})
export class TestimonialsModule {}

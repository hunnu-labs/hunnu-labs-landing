import { Controller, Get, Res } from '@nestjs/common';
import type { Response } from 'express';
import { join } from 'path';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('/api/health')
  getHealth(): { status: string } {
    return { status: 'ok' };
  }

  @Get('/api/projects')
  getProjects() {
    return this.appService.getProjects();
  }

  @Get('*')
  serveFrontend(@Res() res: Response) {
    res.sendFile(join(__dirname, '..', '..', 'frontend', 'dist', 'index.html'));
  }
}

import { Controller, Get, Post, Query, Req, Res } from '@nestjs/common';
import type { Request, Response } from 'express';
import { SpeedService } from './speed.service';
import { UploadResultDto } from './dto/upload-result.dto';

@Controller('speed')
export class SpeedController {
  constructor(private readonly speed: SpeedService) {}

  @Get('download')
  async download(
    @Query('mb') mbParam: string | undefined,
    @Res() res: Response,
  ): Promise<void> {
    const mb = this.speed.parseMegabytesQuery(mbParam);
    const total = Math.floor(mb * 1024 * 1024);
    await this.speed.writeDownloadStream(res, total);
  }

  @Post('upload')
  upload(@Req() req: Request): UploadResultDto {
    const bytes = this.speed.countUploadBytes(req.body);
    return { bytes };
  }
}

import { Controller, Get, Req, Res, UseInterceptors } from '@nestjs/common';
import { UserInterceptor } from './user.interceptor';
import type { Request, Response } from 'express';

@Controller('user')
export class UserController {
    @Get()
    @UseInterceptors(UserInterceptor)
    getAll(@Req() req: Request, @Res() res: Response): any {
        return res.json({data:req.body});
    }
}

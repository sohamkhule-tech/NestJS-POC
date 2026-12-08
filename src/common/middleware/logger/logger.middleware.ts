import {Injectable,NestMiddleware,} from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

//custom middleware for logging incomin requests and outgoing responses.
@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const startTime = Date.now();

    //request logging for the different methods and urls. 
    console.log('------ Incoming Request ------');
    console.log('Method:', req.method);
    console.log('URL:', req.originalUrl);

    //response logging for the status code and response time. 
    res.on('finish', () => {
      const duration = Date.now() - startTime;

      console.log('Status Code:', res.statusCode);
      console.log('Response Time:', `${duration}ms`);
      console.log('-------------Request Completed -------------');
    });

    next();
  }
}

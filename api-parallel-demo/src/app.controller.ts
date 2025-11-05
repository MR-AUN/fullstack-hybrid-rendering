import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('user')
  async getUser() {
    await sleep(1000); // 0.5s
    return { id: 1, name: 'Kiattisak', role: 'Admin' };
  }

  @Get('posts')
  async getPosts() {
    await sleep(3000); // 0.8s
    return [
      { id: 1, title: 'Hello Parallel Fetching' },
      { id: 2, title: 'Streaming with Suspense' },
    ];
  }

  @Get('comments')
  async getComments() {
    await sleep(5000); // 2.5s (ช้าที่สุด ให้เห็นสตรีม)
    return [
      { id: 1, text: 'Nice demo!' },
      { id: 2, text: 'Page still feels fast 🔥' },
    ];
  }
}

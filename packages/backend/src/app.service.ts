import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getProjects() {
    return [
      {
        name: 'hunnu-lang',
        description: 'A lightweight, expression-oriented programming language',
        url: 'https://github.com/hunnu-labs/hunnu-lang',
      },
    ];
  }
}

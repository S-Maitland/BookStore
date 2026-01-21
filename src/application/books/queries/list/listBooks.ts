import { Inject, Injectable, Scope } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';

@Injectable({ scope: Scope.REQUEST })
export class ListBooksQueryHandler {
  constructor(@Inject(REQUEST) private request: Request) {}

  handle(): string[] {
    return ['Book 1', 'Book 2', 'Book 3'];
  }
}

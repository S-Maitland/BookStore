export class AppResponse {
  status: number;
  message?: string | null;

  constructor(status: number, message: string) {
    this.status = status;
    this.message = message;
  }
}

export class AppResponseContent<TContent> extends AppResponse {
  content?: TContent | null;

  constructor(status: number, content: TContent, message: string) {
    super(status, message);

    this.content = content;
  }
}

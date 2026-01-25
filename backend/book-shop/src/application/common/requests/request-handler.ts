import { AppResponse, AppResponseContent } from './app-response';

export interface RequestHandler<TRequest> {
  handle(request: TRequest): Promise<AppResponse>;
}

export interface ContentRequestHandler<TRequest, TResponse> {
  handle(request: TRequest): Promise<AppResponseContent<TResponse>>;
}

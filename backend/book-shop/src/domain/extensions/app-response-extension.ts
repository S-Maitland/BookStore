import { Response } from 'express';
import { AppResponse } from '../../application/common/requests/app-response';

const ToExpressResponse = (
  appResponse: AppResponse,
  response: Response,
): Response => {
  return response.status(appResponse.status).json(appResponse);
};
export default ToExpressResponse;

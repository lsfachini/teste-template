export enum ErrorType {
  Authorization = 'Authorization',
  BadRequest = 'BadRequest',
  Connection = 'Connection',
  NotFound = 'NotFound',
  Internal = 'Internal',
  Timeout = 'Timeout',
  Unknown = 'Unknown',
}

export class AppError extends Error {
  type: ErrorType;
  message: string;

  constructor(type?: ErrorType, message?: string) {
    super(message);
    this.type = type ?? ErrorType.Internal;
    this.message = message ?? '';
  }
}

type InAppErrorType = 'sample_error';

export interface InAppErrorEvent {
  origin: 'in_app';
  message: string;
  type: InAppErrorType;
  additionalInfo?: string;
}

export interface ApiAppErrorEvent {
  origin: 'api';
  message: string;
  type: ErrorType;
  path?: string;
  baseUrl?: string;
  code?: string;
}

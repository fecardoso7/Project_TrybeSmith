export type ServiceResponseError =
  | { status: 'INVALID_DATA'; data: { message: string } }
  | { status: 'UNAUTHORIZED'; data: { message: string } }
  | { status: 'NOT_FOUND'; data: { message: string } };

export type ServiceResponseSuccess<T> =
  | { status: 'SUCCESSFUL' | 'CREATED'; data: T };

export type ServiceResponse<T> = ServiceResponseError | ServiceResponseSuccess<T>;

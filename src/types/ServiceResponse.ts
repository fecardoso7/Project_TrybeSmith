// Represents an error service response with a specific status and error message.
export type ServiceResponseError = {
  status: 'BAD_REQUEST' | 'UNAUTHORIZED' | 'NOT_FOUND' | 'UNPROCESSABLE'; 
  data: { message: string };
};

// Represents a success service response with a specific status and data.
export type ServiceResponseSuccess<T> = {
  status: 'SUCCESSFUL' | 'CREATED'; 
  data: T;
};

// Represents a generic service response that can be either an error or success response.
export type ServiceResponse<T> = ServiceResponseError | ServiceResponseSuccess<T>;

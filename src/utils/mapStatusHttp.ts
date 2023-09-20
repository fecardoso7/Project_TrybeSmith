// Map custom service status to HTTP status code
export default function mapStatusHttp(status: string): number {
  const statusHTTPMap: Record<string, number> = {
    UNAUTHORIZED: 401,
    UNPROCESSABLE: 422,
    BAD_REQUEST: 400,
    CREATED: 201,
    NOT_FOUND: 404,
    SUCCESSFUL: 200,
  };

  // Return the mapped HTTP status code, or 500 if not found
  return statusHTTPMap[status] ?? 500;
}

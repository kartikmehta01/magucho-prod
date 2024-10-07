export interface PlatformError {
  data: {
    message: string;
    statusCode: number;
  };
  status: number;
}

export interface StandardResponse<T = any> {
  success: boolean;
  message: string;
  data: T | null;
}

export class ApiResponse {
  static success<T>(data: T, message: string = 'Your request was successful'): StandardResponse<T> {
    return {
      success: true,
      message,
      data
    };
  }

  static error(message: string, data: any = null): StandardResponse {
    return {
      success: false,
      message,
      data
    };
  }
}

export type ApiResponseType<T> = StandardResponse<T>;
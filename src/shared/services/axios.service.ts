import axios, {
  AxiosError,
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  CreateAxiosDefaults,
} from 'axios';

export class AxiosService {
  public axiosInstance: AxiosInstance;

  constructor(config?: CreateAxiosDefaults) {
    this.axiosInstance = axios.create(config);
    this.axiosInstance.interceptors.response.use(
      response => response,
      async (error: AxiosError) => await this.formatError(error),
    );
  }

  private formatError(error: AxiosError) {
    const statusCode = error.response?.status || 400;
    const responseData = error.response?.data as {message?: string};
    const message =
      responseData?.message || error.message || 'Ocurrió un error inesperado.';
    return Promise.reject({...error, message, statusCode});
  }

  async get<TResponse = unknown>(
    url: string,
    config?: AxiosRequestConfig,
  ): Promise<AxiosResponse<TResponse>> {
    return await this.axiosInstance.get<TResponse>(url, config);
  }

  async post<TResponse = unknown, TRequest = unknown>(
    url: string,
    data?: TRequest,
    config?: AxiosRequestConfig,
  ): Promise<AxiosResponse<TResponse>> {
    return await this.axiosInstance.post<TResponse>(url, data, config);
  }

  async put<TResponse = unknown, TRequest = unknown>(
    url: string,
    data?: TRequest,
    config?: AxiosRequestConfig,
  ): Promise<AxiosResponse<TResponse>> {
    return await this.axiosInstance.put<TResponse>(url, data, config);
  }

  async delete<TResponse = unknown>(
    url: string,
    config?: AxiosRequestConfig,
  ): Promise<AxiosResponse<TResponse>> {
    return await this.axiosInstance.delete<TResponse>(url, config);
  }

  async patch<TResponse = unknown, TRequest = unknown>(
    url: string,
    data?: TRequest,
    config?: AxiosRequestConfig,
  ): Promise<AxiosResponse<TResponse>> {
    return await this.axiosInstance.patch<TResponse>(url, data, config);
  }

  async head<TResponse = unknown>(
    url: string,
    config?: AxiosRequestConfig,
  ): Promise<AxiosResponse<TResponse>> {
    return await this.axiosInstance.head<TResponse>(url, config);
  }
}

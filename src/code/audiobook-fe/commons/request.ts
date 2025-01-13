import axios, { AxiosRequestConfig } from 'axios';
import { message } from 'antd';

interface RequestOptions extends AxiosRequestConfig {
  prefix?: string;
  requestType?: 'json' | 'form';
}

export const request = async (url: string, { requestType, headers, ...options }: RequestOptions) => {

  const contentType =
    requestType === 'form'
      ? 'application/x-www-form-urlencoded'
      : 'application/json';

  const response = await axios(url, {
    withCredentials: true,
    headers: {
      'Content-Type': contentType,
      ...headers,
    },
    ...options,
  }).catch(e => {
    if (e?.status === 401 && url !== '/login') {
      message.error('登录已过期，请重新登录');
    }

    throw e;
  })

  return response.data;
};

export const get = async (
  url: string,
  params = {},
  options: RequestOptions = {},
) => {
  return request(url, {
    method: 'GET',
    params,
    ...options,
  });
};

export const post = async (
  url: string,
  data = {},
  options: RequestOptions = {},
) => {
  return request(url, {
    method: 'POST',
    data,
    ...options,
  });
};

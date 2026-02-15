import axiosLib from 'axios'
import { env } from './env'

export const axios = axiosLib.create({
  baseURL: env.apiUrl,
  timeout: 15000,
})

axios.interceptors.response.use(
  (res) => res,
  (error) => {
    const status = error?.response?.status ?? 0
    const message =
      error?.response?.data?.message ?? error?.message ?? 'Unknown error while calling API'
    return Promise.reject({ status, message })
  },
)



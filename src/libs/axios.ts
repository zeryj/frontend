  import axios, { AxiosError } from "axios";
  import env from "@/config/env";
  import { getSession } from "next-auth/react";
  import { Session } from "next-auth";

  interface CustomSession extends Session {
    token?: string;
  }

  const headers = {
    "Content-Type": "application/json",
  };

  const instance = axios.create({
    baseURL:  'http://127.0.0.1:8000/api',
    headers,
    timeout: 60 * 3000,
  });

  instance.interceptors.request.use(
    async (request) => {
      const session: CustomSession | null = await getSession();
      if (session?.token) {
        request.headers.Authorization = `Bearer ${session.token}`;
      }
      return request;
    },
    (error) => Promise.reject(error),
  );

  // normalize error dari backend
  instance.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
      return Promise.reject(error);
    },
  );

  export default instance;

"use client";

import axios from "axios";
import { useSession, signOut } from "next-auth/react";
import { useEffect } from "react";

const axiosSecure = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
});

const useAxiosSecure = () => {
  const { data: session, status } = useSession();

  useEffect(() => {
    // request interceptor
    const requestInterceptor = axiosSecure.interceptors.request.use(
      async (config) => {
        // যদি user logged in না থাকে → request block
        if (status !== "authenticated") {
          return Promise.reject("User not authenticated");
        }

        // NextAuth session থেকে accessToken নাও
        if (session?.accessToken) {
          config.headers.Authorization = `Bearer ${session.accessToken}`;
        }

        return config;
      },
      (error) => Promise.reject(error)
    );

    // response interceptor
    const responseInterceptor = axiosSecure.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (error.response?.status === 401) {
          await signOut({ callbackUrl: "/login" });
        }
        return Promise.reject(error);
      }
    );

    return () => {
      axiosSecure.interceptors.request.eject(requestInterceptor);
      axiosSecure.interceptors.response.eject(responseInterceptor);
    };
  }, [session, status]);

  return axiosSecure;
};

export default useAxiosSecure;
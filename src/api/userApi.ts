import type { IUser } from "../type/user";
import { baseApi } from "./baseApi";

export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get all users
    getUsers: builder.query<IUser[], void>({
      query: () => `/users`,
      providesTags: ["User"],
      transformResponse: (response: IUser[]) => response,
    }),
  }),
});

export const { useGetUsersQuery } = userApi;

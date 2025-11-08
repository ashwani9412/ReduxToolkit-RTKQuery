import type { IProduct, PaginatedResponse } from "../type/product";
import { baseApi } from "./baseApi";
export const productApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get all products
    getProducts: builder.query<PaginatedResponse, void>({
      query: () => `/products`,
      // providesTags: ["Product"],
      transformResponse: (response: IProduct[]) => ({
        products: response,
        total: response.length,
        data: response,
      }),
    }),
    // Get product by ID
    getProductById: builder.query<IProduct, number>({
      query: (id: number) => `${/products/}${id}`,
    }),
    // Update product by ID
    updateProductById: builder.mutation<
      IProduct,
      Partial<IProduct> & { id: number }
    >({
      query: ({ id, ...patch }) => ({
        url: `/products/${id}`,
        method: "PATCH",
        body: patch,
      }),
      invalidatesTags: ["Product"],
    }),
    // Delete product by ID
    deleteProductById: builder.mutation<IProduct, number>({
      query: (id: number) => ({
        url: `/products/${id}`,
        method: "DELETE",
      }),
      // Use onQueryStarted for manual cache updates
      async onQueryStarted(id, {dispatch, queryFulfilled}) {
        const patchedResult = dispatch(
          productApi.util.updateQueryData('getProducts', undefined, (draft:any) => {
            const index = draft.data.findIndex((product:any) => product.id === id);
            console.log(index, "ooo")
            if (index !== -1) {
          draft.data.splice(index, 1);
          draft.products.splice(index, 1);
          draft.total -= 1;
        }
          })
        )
        try {
          await queryFulfilled;
        } catch {
          patchedResult.undo()
        }
      },
      // invalidatesTags: ["Product"],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useUpdateProductByIdMutation,
  useDeleteProductByIdMutation,
} = productApi;

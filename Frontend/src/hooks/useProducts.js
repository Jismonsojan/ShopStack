import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getAllProducts, createProduct, getProductById, updateProduct, deleteProduct, getMyProducts } from "../lib/api";

//Hook for Get all products
export const useProducts = () => {
    const result = useQuery( { queryKey: ["products"], queryFn: getAllProducts });
    return result;
}

//Hook for Create a product
export const useCreateProduct = () => {
    return useMutation( { mutationFn: createProduct });
}

//Hook for Get product Details
export const useProduct = (id) => {
    return useQuery( {queryKey:["product",id], queryFn: () => getProductById(id),enabled: !!id});
}

//Hook for update a product
export const useUpdateProduct = () => {
    return useMutation( { mutationFn: updateProduct });
}

//Hook for Delete product Details
export const useDeleteProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myProducts"] });
    },
  });
};

export const useMyProducts = () => {
  return useQuery({ queryKey: ["myProducts"], queryFn: getMyProducts });
};



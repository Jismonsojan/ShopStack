import api from "./axios";

//User API
export const syncUser = async (userData) => {
    const { data } = await api.post("/users/sync", userData);
    return data;
}

//Products API
export const getAllProducts = async () => {
    const { data } = await api.get("/products");
    return data;
}

export const getAllProductById = async (id) => {
    const { data } = await api.get(`/products/${id}`);
    return data;
}

export const getMyProducts = async () => {
    const { data } = await api.get("/products/my");
    return data;
}

export const createProducts = async (productData) => {
    const { data } = await api.post("/products",productData);
    return data;
}

export const updateProducts = async ({ id, ...productData}) => {
    const { data } = await api.put(`/products/${id}`,productData);
    return data;
}

export const deleteProducts = async (id) => {
    const { data } = await api.delete(`/products/${id}`);
    return data;
}


//Comments API
export const updateComment = async ({ productId, ...content}) => {
    const { data } = await api.put(`/comments/${productId}`,content);
    return data;
}

export const deleteComments = async (commentId) => {
    const { data } = await api.delete(`/comments/${commentId}`);
    return data;
}
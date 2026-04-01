import { BASE_URL } from "../../environment";

export const fetchData = async (endpoint: string, options: RequestInit = {}) => {
  try {
    const url = `${BASE_URL.replace(/\/$/, "")}/${endpoint.replace(/^\//, "")}`;
    const response = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.status} ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`API call failed to ${endpoint}:`, error);
    throw error;
  }
};

export const postData = async (endpoint: string, data: any) => {
  return fetchData(endpoint, {
    method: "POST",
    body: JSON.stringify(data),
  });
};

export const getData = async (endpoint: string) => {
  return fetchData(endpoint, {
    method: "GET",
  });
};

export const uploadFile = async (endpoint: string, formData: FormData) => {
  try {
    const url = `${BASE_URL.replace(/\/$/, "")}/${endpoint.replace(/^\//, "")}`;
    const response = await fetch(url, {
      method: "POST",
      body: formData,
      // Note: Don't set Content-Type header; fetch will set it with boundary
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.status} ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`File upload failed to ${endpoint}:`, error);
    throw error;
  }
};

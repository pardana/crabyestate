import customAPI from "../configs/axios";
import { DetailPropertyResponse, PropertyResponse } from "../types/property";

export interface PropertyParams {
  search?: string;
  description?: string;
  property_type?: string;
  listing_type?: string;
  status?: string;
  minPrice?: number;
  maxPrice?: number;
  city?: string;
  state?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export const getProperties = async (
  params: PropertyParams,
): Promise<PropertyResponse> => {
  const response = await customAPI.get<PropertyResponse>("/property", {
    params,
  });

  return response.data;
};

export const getDetailProperty = async (
  id: string,
): Promise<DetailPropertyResponse> => {
  const response = await customAPI.get<DetailPropertyResponse>(
    `/property/${id}`,
  );
  return response.data;
};

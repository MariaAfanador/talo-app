import {api} from '@/shared/clients/api.client';
import {API} from '@/shared/constants/api.constant';
import {ICategories} from '@/shared/interfaces/entities.interface';
import {IPagination} from '@/shared/interfaces/pagination.interface';
import {useQuery} from '@tanstack/react-query';

export const useCategoriesQuery = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const response = await api.get<IPagination<ICategories>>(
        API.CATEGORIES.LIST,
        {
          params: {
            page: 1,
            limit: 4,
          },
        },
      );
      return response.data.items;
    },
  });
};

export const useGetUsersByCategory = (
  search: string,
  city?: string,
  municipio?: string,
  categoryId?: string,
) => {
  return useQuery({
    queryKey: ['usersByCategory', {search, city, municipio, categoryId}],
    queryFn: async () => {
      const response = await api.get<IPagination<any>>(
        `${API.USERS.BY_CATEGORIES}`,
        {
          params: {
            search,
            city,
            municipio,
            categoryId,
            page: 1,
            limit: 10,
          },
        },
      );
      return response.data.items;
    },
    enabled: true,
  });
};

export const useCitiesQuery = () => {
  return useQuery({
    queryKey: ['cities'],
    queryFn: async () => {
      const response = await api.get<{id: string; name: string}[]>(
        API.CITIES.FIND,
        {
          params: {
            page: 1,
            limit: 100,
          },
        },
      );
      return response.data;
    },
  });
};

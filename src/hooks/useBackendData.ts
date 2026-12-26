import { useQuery } from '@tanstack/react-query';
import {
  serviceApi,
  projectApi,
  careerApi,
  pagesApi,
  type ServiceItem,
  type ProjectItem,
  type CareerItem,
  type ServicesPageMeta,
} from '@/lib/api';

export const useServices = () => {
  return useQuery<ServiceItem[]>({
    queryKey: ['services'],
    queryFn: () => serviceApi.getAllServices(),
    staleTime: 5 * 60 * 1000,
  });
};

export const useProjects = () => {
  return useQuery<ProjectItem[]>({
    queryKey: ['projects'],
    queryFn: () => projectApi.getAllProjects(),
    staleTime: 5 * 60 * 1000,
  });
};

export const useCareers = () => {
  return useQuery<CareerItem[]>({
    queryKey: ['careers'],
    queryFn: () => careerApi.getAllCareers(),
    staleTime: 5 * 60 * 1000,
  });
};

export const usePageMeta = (page: string) => {
  return useQuery<ServicesPageMeta>({
    queryKey: ['page-meta', page],
    queryFn: () => pagesApi.getPage(page),
    staleTime: 10 * 60 * 1000,
    retry: 1,
  });
};

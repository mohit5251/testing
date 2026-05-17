import { useGetMeQuery } from "../features/apis/userApi";

const useAuth = () => {
  const { data, isLoading, isError } = useGetMeQuery();

  return {
    user: data?.data || null,
    isLoading,
    isAuthenticated: !!data?.data && !isError,
  };
};

export default useAuth;

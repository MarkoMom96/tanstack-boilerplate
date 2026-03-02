import { mutationOptions, queryOptions } from '@tanstack/react-query'

export const getUser = () =>
  queryOptions({
    queryKey: ['user'],
    queryFn: (): Promise<User> =>
      new Promise((resolve) =>
        setTimeout(() => resolve({ id: '1', name: 'John Doe', email: 'john.doe@example.com' }), 1000)
      )
  })

type User = {
  id: string
  name: string
  email: string
}
type UpdateUserDTO = Partial<User>

export const updateUser = () => {
  return mutationOptions({
    mutationFn: (data: UpdateUserDTO & Pick<User, 'id'>, context): Promise<User> => {
      return new Promise((resolve) =>
        setTimeout(() => resolve({ id: '1', name: 'John Doe', email: 'john.doe@example.com' }), 1000)
      )
    },
    onMutate: (variables, context) => {
      //optimisticly updating the data as soon as the mutation is started
      const old = context.client.getQueryData(getUser().queryKey)
      context.client.setQueryData(getUser().queryKey, (old) => ({ ...old!, ...variables }))
      return {
        previousData: old,
        client: context.client
      }
    },
    onSuccess: (data, _variables, context) => {
      //update the data in the cache
      context?.client.setQueryData(getUser().queryKey, data)
    },
    onError: (_error, _variables, context) => {
      //roll back to the previous data if the mutation fails
      context?.client.setQueryData(getUser().queryKey, context.previousData)
    }
  })
}

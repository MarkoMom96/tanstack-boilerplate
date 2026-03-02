import api from '@/config/axios'
import { queryOptions } from '@tanstack/react-query'

type Data = {
  message: string
}

export const getData = () =>
  queryOptions({
    queryKey: ['data'],
    queryFn: () => {
      console.log('getData')
      return api.get<Data>('/api/data').then((res) => res.data)
    }
  })
export const getChildData = () =>
  queryOptions({
    queryKey: ['child-data'],
    queryFn: () => {
      console.log('getChildData')
      return api.get<Data>('/api/data/child').then((res) => res.data)
    }
  })

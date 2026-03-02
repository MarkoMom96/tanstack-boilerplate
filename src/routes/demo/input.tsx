import { TextInput } from '@/components/input'
import { createFileRoute } from '@tanstack/react-router'
import { Search } from 'lucide-react'
import { useForm } from 'react-hook-form'

export const Route = createFileRoute('/demo/input')({
  component: RouteComponent
})

function RouteComponent() {
  const { register } = useForm({
    defaultValues: {
      email: '',
      name: ''
    }
  })

  return (
    <div className='flex max-w-sm flex-col gap-2 p-2'>
      <TextInput
        label='Email'
        autoComplete='email'
        description='Please enter your email in the field above this message.'
        placeholder='Enter your email'
        {...register('email')}
      />
      <TextInput
        label='Name'
        icon={<Search />}
        placeholder='Search for a user'
      />
    </div>
  )
}

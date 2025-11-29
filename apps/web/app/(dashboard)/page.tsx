'use client'

import { useQuery, useMutation } from 'convex/react'
import { api } from '@workspace/backend/_generated/api'
import { OrganizationSwitcher, UserButton } from '@clerk/nextjs'

import { Button } from '@workspace/ui/components/button'

export default function Page() {
  const users = useQuery(api.users.getMany)
  const addUser = useMutation(api.users.add)

  return (
    <div className='flex min-h-svh flex-col items-center justify-center'>
      <p>apps/web</p>
      <UserButton />

      <OrganizationSwitcher hidePersonal />

      <Button onClick={() => addUser()}>Add</Button>

      <div className='mx-auto w-full max-w-sm'>
        <pre>{JSON.stringify(users, null, 2)}</pre>
      </div>
    </div>
  )
}

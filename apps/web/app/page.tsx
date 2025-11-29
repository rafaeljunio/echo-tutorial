'use client'

import {
  useQuery,
  useMutation,
  Authenticated,
  Unauthenticated,
} from 'convex/react'
import { api } from '@workspace/backend/_generated/api'
import { SignInButton, UserButton } from '@clerk/nextjs'

import { Button } from '@workspace/ui/components/button'

export default function Page() {
  const users = useQuery(api.users.getMany)
  const addUser = useMutation(api.users.add)

  return (
    <>
      <Authenticated>
        <div className='flex min-h-svh flex-col items-center justify-center'>
          <p>apps/web</p>
          <UserButton />
          <Button onClick={() => addUser()}>Add</Button>
          <div className='mx-auto w-full max-w-sm'>
            <pre>{JSON.stringify(users, null, 2)}</pre>
          </div>
        </div>
      </Authenticated>

      <Unauthenticated>
        <p>Must be signed in!</p>
        <SignInButton>Sign in</SignInButton>
      </Unauthenticated>
    </>
  )
}

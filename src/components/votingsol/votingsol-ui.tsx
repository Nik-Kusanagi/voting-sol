import { ellipsify } from '@wallet-ui/react'
import {
  useVotingsolAccountsQuery,
  useVotingsolCloseMutation,
  useVotingsolDecrementMutation,
  useVotingsolIncrementMutation,
  useVotingsolInitializeMutation,
  useVotingsolProgram,
  useVotingsolProgramId,
  useVotingsolSetMutation,
} from './votingsol-data-access'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ExplorerLink } from '../cluster/cluster-ui'
import { VotingsolAccount } from '@project/anchor'
import { ReactNode } from 'react'

export function VotingsolProgramExplorerLink() {
  const programId = useVotingsolProgramId()

  return <ExplorerLink address={programId.toString()} label={ellipsify(programId.toString())} />
}

export function VotingsolList() {
  const votingsolAccountsQuery = useVotingsolAccountsQuery()

  if (votingsolAccountsQuery.isLoading) {
    return <span className="loading loading-spinner loading-lg"></span>
  }

  if (!votingsolAccountsQuery.data?.length) {
    return (
      <div className="text-center">
        <h2 className={'text-2xl'}>No accounts</h2>
        No accounts found. Initialize one to get started.
      </div>
    )
  }

  return (
    <div className="grid lg:grid-cols-2 gap-4">
      {votingsolAccountsQuery.data?.map((votingsol) => (
        <VotingsolCard key={votingsol.address} votingsol={votingsol} />
      ))}
    </div>
  )
}

export function VotingsolProgramGuard({ children }: { children: ReactNode }) {
  const programAccountQuery = useVotingsolProgram()

  if (programAccountQuery.isLoading) {
    return <span className="loading loading-spinner loading-lg"></span>
  }

  if (!programAccountQuery.data?.value) {
    return (
      <div className="alert alert-info flex justify-center">
        <span>Program account not found. Make sure you have deployed the program and are on the correct cluster.</span>
      </div>
    )
  }

  return children
}

function VotingsolCard({ votingsol }: { votingsol: VotingsolAccount }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Votingsol: {votingsol.data.count}</CardTitle>
        <CardDescription>
          Account: <ExplorerLink address={votingsol.address} label={ellipsify(votingsol.address)} />
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex gap-4 justify-evenly">
          <VotingsolButtonIncrement votingsol={votingsol} />
          <VotingsolButtonSet votingsol={votingsol} />
          <VotingsolButtonDecrement votingsol={votingsol} />
          <VotingsolButtonClose votingsol={votingsol} />
        </div>
      </CardContent>
    </Card>
  )
}

export function VotingsolButtonInitialize() {
  const mutationInitialize = useVotingsolInitializeMutation()

  return (
    <Button onClick={() => mutationInitialize.mutateAsync()} disabled={mutationInitialize.isPending}>
      Initialize Votingsol {mutationInitialize.isPending && '...'}
    </Button>
  )
}

export function VotingsolButtonIncrement({ votingsol }: { votingsol: VotingsolAccount }) {
  const incrementMutation = useVotingsolIncrementMutation({ votingsol })

  return (
    <Button variant="outline" onClick={() => incrementMutation.mutateAsync()} disabled={incrementMutation.isPending}>
      Increment
    </Button>
  )
}

export function VotingsolButtonSet({ votingsol }: { votingsol: VotingsolAccount }) {
  const setMutation = useVotingsolSetMutation({ votingsol })

  return (
    <Button
      variant="outline"
      onClick={() => {
        const value = window.prompt('Set value to:', votingsol.data.count.toString() ?? '0')
        if (!value || parseInt(value) === votingsol.data.count || isNaN(parseInt(value))) {
          return
        }
        return setMutation.mutateAsync(parseInt(value))
      }}
      disabled={setMutation.isPending}
    >
      Set
    </Button>
  )
}

export function VotingsolButtonDecrement({ votingsol }: { votingsol: VotingsolAccount }) {
  const decrementMutation = useVotingsolDecrementMutation({ votingsol })

  return (
    <Button variant="outline" onClick={() => decrementMutation.mutateAsync()} disabled={decrementMutation.isPending}>
      Decrement
    </Button>
  )
}

export function VotingsolButtonClose({ votingsol }: { votingsol: VotingsolAccount }) {
  const closeMutation = useVotingsolCloseMutation({ votingsol })

  return (
    <Button
      variant="destructive"
      onClick={() => {
        if (!window.confirm('Are you sure you want to close this account?')) {
          return
        }
        return closeMutation.mutateAsync()
      }}
      disabled={closeMutation.isPending}
    >
      Close
    </Button>
  )
}

import {
  VotingsolAccount,
  getCloseInstruction,
  getVotingsolProgramAccounts,
  getVotingsolProgramId,
  getDecrementInstruction,
  getIncrementInstruction,
  getInitializeInstruction,
  getSetInstruction,
} from '@project/anchor'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useMemo } from 'react'
import { toast } from 'sonner'
import { generateKeyPairSigner } from 'gill'
import { useWalletUi } from '@wallet-ui/react'
import { useWalletTransactionSignAndSend } from '../solana/use-wallet-transaction-sign-and-send'
import { useClusterVersion } from '@/components/cluster/use-cluster-version'
import { toastTx } from '@/components/toast-tx'
import { useWalletUiSigner } from '@/components/solana/use-wallet-ui-signer'
import { install as installEd25519 } from '@solana/webcrypto-ed25519-polyfill'

// polyfill ed25519 for browsers (to allow `generateKeyPairSigner` to work)
installEd25519()

export function useVotingsolProgramId() {
  const { cluster } = useWalletUi()
  return useMemo(() => getVotingsolProgramId(cluster.id), [cluster])
}

export function useVotingsolProgram() {
  const { client, cluster } = useWalletUi()
  const programId = useVotingsolProgramId()
  const query = useClusterVersion()

  return useQuery({
    retry: false,
    queryKey: ['get-program-account', { cluster, clusterVersion: query.data }],
    queryFn: () => client.rpc.getAccountInfo(programId).send(),
  })
}

export function useVotingsolInitializeMutation() {
  const { cluster } = useWalletUi()
  const queryClient = useQueryClient()
  const signer = useWalletUiSigner()
  const signAndSend = useWalletTransactionSignAndSend()

  return useMutation({
    mutationFn: async () => {
      const votingsol = await generateKeyPairSigner()
      return await signAndSend(getInitializeInstruction({ payer: signer, votingsol }), signer)
    },
    onSuccess: async (tx) => {
      toastTx(tx)
      await queryClient.invalidateQueries({ queryKey: ['votingsol', 'accounts', { cluster }] })
    },
    onError: () => toast.error('Failed to run program'),
  })
}

export function useVotingsolDecrementMutation({ votingsol }: { votingsol: VotingsolAccount }) {
  const invalidateAccounts = useVotingsolAccountsInvalidate()
  const signer = useWalletUiSigner()
  const signAndSend = useWalletTransactionSignAndSend()

  return useMutation({
    mutationFn: async () => await signAndSend(getDecrementInstruction({ votingsol: votingsol.address }), signer),
    onSuccess: async (tx) => {
      toastTx(tx)
      await invalidateAccounts()
    },
  })
}

export function useVotingsolIncrementMutation({ votingsol }: { votingsol: VotingsolAccount }) {
  const invalidateAccounts = useVotingsolAccountsInvalidate()
  const signAndSend = useWalletTransactionSignAndSend()
  const signer = useWalletUiSigner()

  return useMutation({
    mutationFn: async () => await signAndSend(getIncrementInstruction({ votingsol: votingsol.address }), signer),
    onSuccess: async (tx) => {
      toastTx(tx)
      await invalidateAccounts()
    },
  })
}

export function useVotingsolSetMutation({ votingsol }: { votingsol: VotingsolAccount }) {
  const invalidateAccounts = useVotingsolAccountsInvalidate()
  const signAndSend = useWalletTransactionSignAndSend()
  const signer = useWalletUiSigner()

  return useMutation({
    mutationFn: async (value: number) =>
      await signAndSend(
        getSetInstruction({
          votingsol: votingsol.address,
          value,
        }),
        signer,
      ),
    onSuccess: async (tx) => {
      toastTx(tx)
      await invalidateAccounts()
    },
  })
}

export function useVotingsolCloseMutation({ votingsol }: { votingsol: VotingsolAccount }) {
  const invalidateAccounts = useVotingsolAccountsInvalidate()
  const signAndSend = useWalletTransactionSignAndSend()
  const signer = useWalletUiSigner()

  return useMutation({
    mutationFn: async () => {
      return await signAndSend(getCloseInstruction({ payer: signer, votingsol: votingsol.address }), signer)
    },
    onSuccess: async (tx) => {
      toastTx(tx)
      await invalidateAccounts()
    },
  })
}

export function useVotingsolAccountsQuery() {
  const { client } = useWalletUi()

  return useQuery({
    queryKey: useVotingsolAccountsQueryKey(),
    queryFn: async () => await getVotingsolProgramAccounts(client.rpc),
  })
}

function useVotingsolAccountsInvalidate() {
  const queryClient = useQueryClient()
  const queryKey = useVotingsolAccountsQueryKey()

  return () => queryClient.invalidateQueries({ queryKey })
}

function useVotingsolAccountsQueryKey() {
  const { cluster } = useWalletUi()

  return ['votingsol', 'accounts', { cluster }]
}

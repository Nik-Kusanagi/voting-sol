// Here we export some useful types and functions for interacting with the Anchor program.
import { Account, address, getBase58Decoder, SolanaClient } from 'gill'
import { SolanaClusterId } from '@wallet-ui/react'
import { getProgramAccountsDecoded } from './helpers/get-program-accounts-decoded'
import { Votingsol, VOTINGSOL_DISCRIMINATOR, VOTINGSOL_PROGRAM_ADDRESS, getVotingsolDecoder } from './client/js'
import VotingsolIDL from '../target/idl/votingsol.json'

export type VotingsolAccount = Account<Votingsol, string>

// Re-export the generated IDL and type
export { VotingsolIDL }

// This is a helper function to get the program ID for the Votingsol program depending on the cluster.
export function getVotingsolProgramId(cluster: SolanaClusterId) {
  switch (cluster) {
    case 'solana:devnet':
    case 'solana:testnet':
      // This is the program ID for the Votingsol program on devnet and testnet.
      return address('6z68wfurCMYkZG51s1Et9BJEd9nJGUusjHXNt4dGbNNF')
    case 'solana:mainnet':
    default:
      return VOTINGSOL_PROGRAM_ADDRESS
  }
}

export * from './client/js'

export function getVotingsolProgramAccounts(rpc: SolanaClient['rpc']) {
  return getProgramAccountsDecoded(rpc, {
    decoder: getVotingsolDecoder(),
    filter: getBase58Decoder().decode(VOTINGSOL_DISCRIMINATOR),
    programAddress: VOTINGSOL_PROGRAM_ADDRESS,
  })
}

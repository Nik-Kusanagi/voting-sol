import { WalletButton } from '../solana/solana-provider'
import { VotingsolButtonInitialize, VotingsolList, VotingsolProgramExplorerLink, VotingsolProgramGuard } from './votingsol-ui'
import { AppHero } from '../app-hero'
import { useWalletUi } from '@wallet-ui/react'

export default function VotingsolFeature() {
  const { account } = useWalletUi()

  return (
    <VotingsolProgramGuard>
      <AppHero
        title="Votingsol"
        subtitle={
          account
            ? "Initialize a new votingsol onchain by clicking the button. Use the program's methods (increment, decrement, set, and close) to change the state of the account."
            : 'Select a wallet to run the program.'
        }
      >
        <p className="mb-6">
          <VotingsolProgramExplorerLink />
        </p>
        {account ? (
          <VotingsolButtonInitialize />
        ) : (
          <div style={{ display: 'inline-block' }}>
            <WalletButton />
          </div>
        )}
      </AppHero>
      {account ? <VotingsolList /> : null}
    </VotingsolProgramGuard>
  )
}

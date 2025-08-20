#![allow(clippy::result_large_err)]

use anchor_lang::prelude::*;

declare_id!("JAVuBXeBZqXNtS73azhBDAoYaaAFfo4gWXoZe2e7Jf8H");

#[program]
pub mod votingsol {
    use super::*;

    pub fn close(_ctx: Context<CloseVotingsol>) -> Result<()> {
        Ok(())
    }

    pub fn decrement(ctx: Context<Update>) -> Result<()> {
        ctx.accounts.votingsol.count = ctx.accounts.votingsol.count.checked_sub(1).unwrap();
        Ok(())
    }

    pub fn increment(ctx: Context<Update>) -> Result<()> {
        ctx.accounts.votingsol.count = ctx.accounts.votingsol.count.checked_add(1).unwrap();
        Ok(())
    }

    pub fn initialize(_ctx: Context<InitializeVotingsol>) -> Result<()> {
        Ok(())
    }

    pub fn set(ctx: Context<Update>, value: u8) -> Result<()> {
        ctx.accounts.votingsol.count = value.clone();
        Ok(())
    }
}

#[derive(Accounts)]
pub struct InitializeVotingsol<'info> {
    #[account(mut)]
    pub payer: Signer<'info>,

    #[account(
  init,
  space = 8 + Votingsol::INIT_SPACE,
  payer = payer
    )]
    pub votingsol: Account<'info, Votingsol>,
    pub system_program: Program<'info, System>,
}
#[derive(Accounts)]
pub struct CloseVotingsol<'info> {
    #[account(mut)]
    pub payer: Signer<'info>,

    #[account(
  mut,
  close = payer, // close account and return lamports to payer
    )]
    pub votingsol: Account<'info, Votingsol>,
}

#[derive(Accounts)]
pub struct Update<'info> {
    #[account(mut)]
    pub votingsol: Account<'info, Votingsol>,
}

#[account]
#[derive(InitSpace)]
pub struct Votingsol {
    count: u8,
}

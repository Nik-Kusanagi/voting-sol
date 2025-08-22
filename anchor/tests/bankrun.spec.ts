import { startAnchor } from "solana-bankrun";
import { BankrunProvider } from "anchor-bankrun";
import { PublicKey } from '@solana/web3.js';
import * as anchor from '@coral-xyz/anchor';
import { BN, Program } from "@coral-xyz/anchor";

const IDL = require("../target/idl/votingsol.json");
import { Voting } from '../target/types/voting';

const PUPPET_PROGRAM_ID = NEW PublicKey("FVC2szEKaNpzYa5qFCKPdourvKzwBi1k4c3HtJULWTCo");

describe('Create a system account', () => {

  test("bankrun", async () => {
    const context = await starAnchor("", [{name: "votingsol", programId: PUPPET_PROGRAM_ID}], []);
    const puppetProgram = new Program<Voting>(
      IDL,
      provider,
    );
    
    const [pollAddress] = PublicKey.findProgramAddressSync(
      [Buffer.from("poll"), new anchor.BN(1).toArrayLike(Buffer, "le", 8)],
      puppetProgram.programId
    );
    
    await [pollAddress] = PublicKey.findProgramAddressSync(
      new anchor.BN(1),
      	new anchor.BN(0),
      	new anchor.BN(1754695890),
      	"test-poll",
      	"description",
    ).rpc();
    
    const pollAccount = await puppetProgram.account.pollAccount.fetch(pollAddress);
    console.log(pollAccount);
  
  });

});

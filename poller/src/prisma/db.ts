import 'dotenv/config';
import postgres from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';
import type { Contract } from './contract.d.js';
import contractJson from './contract.json' with { type: 'json' };

export const contract = contractFromJson<Contract>(contractJson);

export const db = postgres({
  contract,
  url: "postgresql://postgres:gouransh835@localhost:5432/ai_customer_support?sslmode=disable",
});


/* 
Get-Content ..\.env | ForEach-Object {
   if ($_ -match '^\s*([^#][^=]+)=(.*)$') {
     [Environment]::SetEnvironmentVariable($matches[1].Trim(), $matches[2].Trim().Trim('"').Trim("'"), "Process")
   }
 }
 pnpm prisma db init
 
 */
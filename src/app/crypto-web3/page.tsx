import type { Metadata } from "next";
import SolutionPageTemplate from "@/components/SolutionPageTemplate";

export const metadata: Metadata = {
  title: "Crypto & Web3 | PARTH CODEX – Software Solutions",
  description:
    "Crypto Exchange Platforms, Crypto Wallets, Blockchain Applications, Token Dashboards, Staking Platforms & Web3 Apps by PARTH CODEX.",
};

export default function CryptoWeb3Page() {
  return (
    <SolutionPageTemplate
      badge="Crypto & Web3 Development"
      title="Next-Generation Crypto Exchanges, Wallets & Web3 Apps"
      subtitle="Secure blockchain applications, multi-chain wallets, token dashboards, staking platforms, and high-speed trading interfaces."
      mockupKind="crypto-exchange"
      mockupTitle="Crypto Exchange Dashboard"
      capabilities={[
        {
          title: "Crypto Exchange Platforms",
          desc: "Spot orderbook interfaces, liquidity integration, market/limit orders, and real-time price charts.",
        },
        {
          title: "Crypto Wallet Solutions",
          desc: "Custodial and non-custodial multi-chain wallets with QR transfers, swap, and transaction history.",
        },
        {
          title: "Blockchain Applications",
          desc: "Smart contract-powered dApps across EVM chains with transparent on-chain verification.",
        },
        {
          title: "Token Dashboards",
          desc: "ICO/IDO presale portals, vesting schedules, referral rewards, and holder analytics.",
        },
        {
          title: "Staking Platforms",
          desc: "Flexible and locked APY staking pools with automated reward distribution and claim flows.",
        },
        {
          title: "Web3 Integrations",
          desc: "WalletConnect, MetaMask, and multi-chain RPC integrations with hardened security practices.",
        },
      ]}
      deliverables={[
        "Trading / Staking / Token Dashboard Frontend",
        "Smart Contract & Web3 Wallet Integration",
        "Multi-Chain Deposit & Withdrawal Workflows",
        "Admin Compliance, KYC & Liquidity Controls",
        "Security-First Architecture & Audit Readiness",
        "24/7 Monitoring & Technical Support",
      ]}
    />
  );
}

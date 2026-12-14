import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";
import contractJson from "../prisma/contract.json" with { type: "json" };
import { randomUUID } from "crypto";

const contract = contractFromJson(contractJson);
const db = postgres({
    contract,
    url: "postgresql://postgres:gouransh835@localhost:5432/ai_customer_support?sslmode=disable",
});
function randomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomBool(trueProbability = 0.75): boolean {
    return Math.random() < trueProbability;
}

function randomFutureDate(minDays = 7, maxDays = 60): Date {
    const date = new Date();
    date.setDate(date.getDate() + randomInt(minDays, maxDays));
    return date;
}

const jobSeeds = [
    {
        title: "Frontend Engineer (React & TypeScript)",
        descriptions: "Build responsive web interfaces, reusable UI components, and smooth client-side state flows.",
        category: "web_front_end" as const,
    },
    {
        title: "Backend API Developer (Node.js & PostgreSQL)",
        descriptions: "Design REST/RPC services, optimize SQL queries, and maintain reliable authentication and queues.",
        category: "web_back_end" as const,
    },
    {
        title: "Full-Stack Web Engineer",
        descriptions: "Own features end-to-end across frontend UI, server APIs, and relational database schemas.",
        category: "web_full_stack" as const,
    },
    {
        title: "Android UI Developer (Kotlin)",
        descriptions: "Craft smooth Android screens, handle navigation flows, and integrate local and remote data sources.",
        category: "android_front_end" as const,
    },
    {
        title: "Android Systems & Sync Engineer",
        descriptions: "Build background workers, offline-first sync engines, and device telemetry pipelines on Android.",
        category: "android_back_end" as const,
    },
    {
        title: "Full-Stack Android Engineer",
        descriptions: "Develop end-to-end Android applications along with supporting backend endpoints and release pipelines.",
        category: "android_full_stack" as const,
    },
    {
        title: "Systems Programmer (Rust / C++)",
        descriptions: "Work on low-latency daemons, memory-safe parsers, and high-throughput networking primitives.",
        category: "system_programing" as const,
    },
    {
        title: "Junior DevOps Engineer",
        descriptions: "Assist with CI/CD pipelines, container builds, Linux server monitoring, and staging deployments.",
        category: "devops_junior" as const,
    },
    {
        title: "Senior DevOps & Cloud Infrastructure Engineer",
        descriptions: "Architect zero-downtime deployments, observability stacks, automated rollbacks, and cloud security.",
        category: "devops_senior" as const,
    },
    {
        title: "Smart Contract & Web3 Integration Engineer",
        descriptions: "Write and test EVM smart contracts and connect wallet/transaction flows cleanly to web apps.",
        category: "web3" as const,
    },
    {
        title: "Applied AI Engineer",
        descriptions: "Build retrieval pipelines, structured output workflows, tool-calling agents, and evaluation harnesses.",
        category: "applied_ai" as const,
    },
    {
        title: "AI Data & Model Training Specialist",
        descriptions: "Curate domain datasets, design evaluation rubrics, and audit model responses for accuracy.",
        category: "ai_training" as const,
    },
];

const productTitles = [
    "Cloud Backup & Snapshot Suite",
    "Automated Invoice Reconciliation Add-on",
    "Priority SLA Technical Support Pack",
    "Custom API Webhook Connector",
    "Security Audit & Hardening Session",
    "Dedicated Staging Environment Cluster",
    "Automated QA Test Runner License",
    "Data Migration & Schema Sync Service",
    "Real-Time Log Retention Add-on",
    "Onboarding & Team Training Workshop",
    "Mechanical Tactile Keyboard",
    "USB-C 100W GaN Charging Brick",
    "Noise-Cancelling Over-Ear Headset",
    "Ergonomic Vertical Wireless Mouse",
    "27-Inch IPS Monitor Arm Mount",
    "Braided USB-C Thunderbolt Cable (2m)",
    "Portable NVMe SSD Enclosure",
    "Deskmat Extended Micro-Weave",
    "Webcam 1080p Low-Light Camera",
    "Smart Surge Protector Power Strip",
];

async function main() {
    const jobs = jobSeeds.map((job) => ({
        id: randomUUID(),
        ...job,
        openings: randomInt(1, 6),
        isOpen: randomBool(0.8),
        lastDate: randomFutureDate(10, 45),
    }));

    const productRows = productTitles.map((title, idx) => ({
        id: randomUUID(),
        title,
        category: idx % 2 === 0 ? ("service" as const) : ("finished_product" as const),
        remainingQuantity: randomInt(0, 150),
    }));

    await db.orm.public.jobsListings.createAll(jobs);
    await db.orm.public.products.createAll(productRows);

    console.log(
        `Seeded ${jobs.length} job listings and ${productRows.length} products.`
    );
}
main()
    .catch((err) => {
        console.error("Seed failed:", err);
        process.exit(1);
    })
    .finally(async () => {
        await db.close();
    });
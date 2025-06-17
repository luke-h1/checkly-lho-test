import { defineConfig } from "checkly";
import {
  AlertEscalationBuilder,
  RetryStrategyBuilder,
} from "checkly/constructs";

/**
 * See https://www.checklyhq.com/docs/cli/project-structure/
 */
const config = defineConfig({
  projectName: "Advanced Example Project",
  logicalId: "advanced-example-project",
  checks: {
    frequency: 360, // every 6 hours
    locations: ["us-east-1", "eu-west-1"],
    tags: ["lho-web"],
    runtimeId: "2024.09",
    retryStrategy: RetryStrategyBuilder.fixedStrategy({
      baseBackoffSeconds: 60,
      maxRetries: 4,
      sameRegion: true,
    }),
    alertEscalationPolicy: AlertEscalationBuilder.runBasedEscalation(1),
    checkMatch: "**/__checks__/**/*.check.ts",
    playwrightConfig: {
      timeout: 30000,
      use: {
        baseURL: "https://lhowsam.com",
        viewport: { width: 1280, height: 720 },
      },
    },
    browserChecks: {
      testMatch: "**/__checks__/**/*.spec.ts",
    },
  },
  cli: {
    runLocation: "eu-west-1",
    reporters: ["list"],
    retries: 0,
  },
});

export default config;

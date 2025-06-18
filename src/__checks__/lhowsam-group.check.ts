import { CheckGroup, RetryStrategyBuilder } from "checkly/constructs";

export const lhoWebGroup = new CheckGroup("lho-web-group", {
  name: "lho-checks",
  activated: false,
  muted: false,
  runtimeId: "2024.09",
  locations: ["us-east-1", "eu-west-1"],
  tags: ["mac", "group"],
  environmentVariables: [],
  apiCheckDefaults: {},
  browserChecks: {
    testMatch: "./lho/*.spec.ts",
  },
  concurrency: 100,
  retryStrategy: RetryStrategyBuilder.linearStrategy({
    baseBackoffSeconds: 30,
    maxRetries: 3,
    sameRegion: false,
  }),
  runParallel: true,
});

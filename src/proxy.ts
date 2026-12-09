import { createExperimentProxy } from '@delmaredigital/payload-experiments/proxy'
import { proxyRuntime } from '@/experiments/proxyRuntime'

/** Assigns each visitor a version of every running test. */
export const proxy = createExperimentProxy(proxyRuntime)

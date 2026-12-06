import type { MDXComponents } from 'mdx/types';
import { Callout } from './src/app/docs/components/Callout';
import { CodeBlock } from './src/app/docs/components/CodeBlock';
import {
  TierComparisonCharts,
  HomelabPacketFlowSvg,
  MidrangeArchitectureSvg,
  DatacenterHaArchitectureSvg,
} from './src/app/docs/components/DeploymentCharts';

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    Callout,
    CodeBlock,
    TierComparisonCharts,
    HomelabPacketFlowSvg,
    MidrangeArchitectureSvg,
    DatacenterHaArchitectureSvg,
    ...components,
  };
}

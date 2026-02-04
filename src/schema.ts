/**
 * AIS Protocol Zod Schemas
 * Runtime validation for .ais.yaml files
 */

import { z } from 'zod';

// ============ Primitive Schemas ============

const AddressSchema = z.string().regex(/^0x[a-fA-F0-9]{40}$/, 'Invalid address');
const ChainIdSchema = z.number().int().positive();

const AssetSchema = z.object({
  chain: ChainIdSchema,
  address: AddressSchema,
  symbol: z.string().optional(),
  decimals: z.number().int().min(0).max(18).optional(),
});

// ============ Parameter Schemas ============

const ParamTypeSchema = z.enum([
  'address', 'uint256', 'int256', 'bool', 
  'bytes', 'bytes32', 'string', 'asset', 'token_amount'
]);

const ParameterConstraintsSchema = z.object({
  min: z.union([z.string(), z.number()]).optional(),
  max: z.union([z.string(), z.number()]).optional(),
  enum: z.array(z.unknown()).optional(),
  pattern: z.string().optional(),
}).strict().optional();

const ParameterSchema = z.object({
  name: z.string().min(1),
  type: ParamTypeSchema,
  description: z.string().optional(),
  required: z.boolean().optional(),
  default: z.unknown().optional(),
  constraints: ParameterConstraintsSchema,
});

// ============ Query Schemas ============

const CallSpecSchema = z.object({
  to: z.string(),
  method: z.string(),
  args: z.array(z.string()).optional(),
  returns: z.array(z.string()).optional(),
});

const QuerySchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  type: z.enum(['eth_call', 'multicall', 'subgraph', 'api']),
  inputs: z.array(ParameterSchema).optional(),
  outputs: z.array(ParameterSchema).optional(),
  call: CallSpecSchema.optional(),
});

// ============ Action Schemas ============

const CalculatedFieldSchema = z.object({
  name: z.string().min(1),
  expr: z.string(),
  description: z.string().optional(),
});

const ConsistencySpecSchema = z.object({
  block_tag: z.enum(['latest', 'pending', 'safe', 'finalized']).optional(),
  require_same_block: z.boolean().optional(),
});

const ActionStepSchema = z.object({
  name: z.string().optional(),
  type: z.enum(['approve', 'call', 'multicall']),
  to: z.string(),
  method: z.string().optional(),
  args: z.array(z.string()).optional(),
  value: z.string().optional(),
  condition: z.string().optional(),
});

const ActionSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  inputs: z.array(ParameterSchema),
  outputs: z.array(ParameterSchema).optional(),
  requires_queries: z.array(z.string()).optional(),
  calculated_fields: z.array(CalculatedFieldSchema).optional(),
  consistency: ConsistencySpecSchema.optional(),
  steps: z.array(ActionStepSchema).min(1),
});

// ============ Protocol Spec Schema ============

const ProtocolMetaSchema = z.object({
  name: z.string().min(1),
  version: z.string(),
  description: z.string().optional(),
  website: z.string().url().optional(),
  docs: z.string().url().optional(),
  tags: z.array(z.string()).optional(),
});

const ChainConfigSchema = z.object({
  chain_id: ChainIdSchema,
  contracts: z.record(z.string(), AddressSchema),
});

export const ProtocolSpecSchema = z.object({
  ais: z.literal('1.0'),
  type: z.literal('protocol'),
  protocol: ProtocolMetaSchema,
  chains: z.array(ChainConfigSchema).min(1),
  queries: z.array(QuerySchema).optional(),
  actions: z.array(ActionSchema).min(1),
});

// ============ Pack Schema ============

const UiHintsSchema = z.object({
  icon: z.string().optional(),
  color: z.string().optional(),
  category: z.string().optional(),
});

const SkillSchema = z.object({
  name: z.string().min(1),
  description: z.string(),
  protocol: z.string(),
  action: z.string(),
  defaults: z.record(z.string(), z.unknown()).optional(),
  ui_hints: UiHintsSchema.optional(),
});

const PackMetaSchema = z.object({
  name: z.string().min(1),
  version: z.string(),
  description: z.string().optional(),
});

export const PackSchema = z.object({
  ais: z.literal('1.0'),
  type: z.literal('pack'),
  pack: PackMetaSchema,
  protocols: z.array(z.string()).min(1),
  skills: z.array(SkillSchema).min(1),
});

// ============ Workflow Schema ============

const WorkflowStepSchema = z.object({
  id: z.string().min(1),
  skill: z.string(),  // "pack:skill" format
  params: z.record(z.string(), z.string()),
  condition: z.string().optional(),
  on_error: z.enum(['abort', 'skip', 'retry']).optional(),
});

const WorkflowMetaSchema = z.object({
  name: z.string().min(1),
  version: z.string(),
  description: z.string().optional(),
});

export const WorkflowSchema = z.object({
  ais: z.literal('1.0'),
  type: z.literal('workflow'),
  workflow: WorkflowMetaSchema,
  inputs: z.array(ParameterSchema),
  steps: z.array(WorkflowStepSchema).min(1),
});

// ============ Union Schema ============

export const AisDocumentSchema = z.discriminatedUnion('type', [
  ProtocolSpecSchema,
  PackSchema,
  WorkflowSchema,
]);

// ============ Exports ============

export {
  AddressSchema,
  ChainIdSchema,
  AssetSchema,
  ParameterSchema,
  QuerySchema,
  ActionSchema,
};

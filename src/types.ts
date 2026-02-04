/**
 * AIS Protocol Types
 * Based on AIS-1.0 Core Specification
 */

// ============ Primitive Types ============

export type ChainId = number;
export type Address = string; // 0x-prefixed hex address
export type TokenAmount = string; // e.g., "1.5 ETH", "100 USDC"

export interface Asset {
  chain: ChainId;
  address: Address;
  symbol?: string;
  decimals?: number;
}

// ============ Parameter Types ============

export type ParamType = 
  | 'address'
  | 'uint256'
  | 'int256'
  | 'bool'
  | 'bytes'
  | 'bytes32'
  | 'string'
  | 'asset'
  | 'token_amount';

export interface Parameter {
  name: string;
  type: ParamType;
  description?: string;
  required?: boolean;
  default?: unknown;
  constraints?: ParameterConstraints;
}

export interface ParameterConstraints {
  min?: string | number;
  max?: string | number;
  enum?: unknown[];
  pattern?: string;
}

// ============ Query Types ============

export interface Query {
  name: string;
  description?: string;
  type: 'eth_call' | 'multicall' | 'subgraph' | 'api';
  inputs?: Parameter[];
  outputs?: Parameter[];
  call?: CallSpec;
}

export interface CallSpec {
  to: string;           // Address or expression
  method: string;       // Function signature
  args?: string[];      // Argument expressions
  returns?: string[];   // Return value names
}

// ============ Action Types ============

export interface Action {
  name: string;
  description?: string;
  inputs: Parameter[];
  outputs?: Parameter[];
  requires_queries?: string[];
  calculated_fields?: CalculatedField[];
  consistency?: ConsistencySpec;
  steps: ActionStep[];
}

export interface CalculatedField {
  name: string;
  expr: string;
  description?: string;
}

export interface ConsistencySpec {
  block_tag?: 'latest' | 'pending' | 'safe' | 'finalized';
  require_same_block?: boolean;
}

export interface ActionStep {
  name?: string;
  type: 'approve' | 'call' | 'multicall';
  to: string;
  method?: string;
  args?: string[];
  value?: string;
  condition?: string;
}

// ============ Top-Level Document Types ============

export interface ProtocolSpec {
  ais: '1.0';
  type: 'protocol';
  protocol: ProtocolMeta;
  chains: ChainConfig[];
  queries?: Query[];
  actions: Action[];
}

export interface ProtocolMeta {
  name: string;
  version: string;
  description?: string;
  website?: string;
  docs?: string;
  tags?: string[];
}

export interface ChainConfig {
  chain_id: ChainId;
  contracts: Record<string, string>;
}

// ============ Pack Types ============

export interface Pack {
  ais: '1.0';
  type: 'pack';
  pack: PackMeta;
  protocols: string[];  // Protocol references
  skills: Skill[];
}

export interface PackMeta {
  name: string;
  version: string;
  description?: string;
}

export interface Skill {
  name: string;
  description: string;
  protocol: string;
  action: string;
  defaults?: Record<string, unknown>;
  ui_hints?: UiHints;
}

export interface UiHints {
  icon?: string;
  color?: string;
  category?: string;
}

// ============ Workflow Types ============

export interface Workflow {
  ais: '1.0';
  type: 'workflow';
  workflow: WorkflowMeta;
  inputs: Parameter[];
  steps: WorkflowStep[];
}

export interface WorkflowMeta {
  name: string;
  version: string;
  description?: string;
}

export interface WorkflowStep {
  id: string;
  skill: string;        // "pack:skill" reference
  params: Record<string, string>;  // Expressions
  condition?: string;
  on_error?: 'abort' | 'skip' | 'retry';
}

// ============ Union Type ============

export type AisDocument = ProtocolSpec | Pack | Workflow;

/**
 * @ais-protocol/sdk
 * Parse, validate, and work with AIS Protocol documents
 */

// Types
export type {
  // Primitives
  ChainId,
  Address,
  TokenAmount,
  Asset,
  
  // Parameters
  ParamType,
  Parameter,
  ParameterConstraints,
  
  // Queries
  Query,
  CallSpec,
  
  // Actions
  Action,
  CalculatedField,
  ConsistencySpec,
  ActionStep,
  
  // Protocol Spec
  ProtocolSpec,
  ProtocolMeta,
  ChainConfig,
  
  // Pack
  Pack,
  PackMeta,
  Skill,
  UiHints,
  
  // Workflow
  Workflow,
  WorkflowMeta,
  WorkflowStep,
  
  // Union
  AisDocument,
} from './types.js';

// Schemas (Zod)
export {
  AisDocumentSchema,
  ProtocolSpecSchema,
  PackSchema,
  WorkflowSchema,
  AddressSchema,
  ChainIdSchema,
  AssetSchema,
  ParameterSchema,
  QuerySchema,
  ActionSchema,
} from './schema.js';

// Parser
export {
  parseAisString,
  parseAisFile,
  validateAisDocument,
  parseProtocolSpec,
  parsePack,
  parseWorkflow,
  detectDocumentType,
  isValidAisDocument,
  AisParseError,
  AisValidationError,
} from './parser.js';

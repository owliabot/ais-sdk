/**
 * AIS Protocol Parser
 * Load and validate .ais.yaml files
 */

import { parse as parseYaml } from 'yaml';
import { readFileSync } from 'fs';
import { 
  AisDocumentSchema, 
  ProtocolSpecSchema, 
  PackSchema, 
  WorkflowSchema 
} from './schema.js';
import type { AisDocument, ProtocolSpec, Pack, Workflow } from './types.js';
import { ZodError } from 'zod';

// ============ Error Types ============

export class AisParseError extends Error {
  constructor(
    message: string,
    public readonly source?: string,
    public readonly cause?: Error
  ) {
    super(message);
    this.name = 'AisParseError';
  }
}

export class AisValidationError extends Error {
  constructor(
    message: string,
    public readonly errors: ZodError['errors']
  ) {
    super(message);
    this.name = 'AisValidationError';
  }
}

// ============ Parse Functions ============

/**
 * Parse YAML string into AIS document
 */
export function parseAisString(content: string, source?: string): AisDocument {
  let parsed: unknown;
  
  try {
    parsed = parseYaml(content);
  } catch (err) {
    throw new AisParseError(
      `Failed to parse YAML: ${err instanceof Error ? err.message : 'Unknown error'}`,
      source,
      err instanceof Error ? err : undefined
    );
  }

  return validateAisDocument(parsed, source);
}

/**
 * Parse AIS document from file path
 */
export function parseAisFile(filePath: string): AisDocument {
  let content: string;
  
  try {
    content = readFileSync(filePath, 'utf-8');
  } catch (err) {
    throw new AisParseError(
      `Failed to read file: ${err instanceof Error ? err.message : 'Unknown error'}`,
      filePath,
      err instanceof Error ? err : undefined
    );
  }

  return parseAisString(content, filePath);
}

/**
 * Validate parsed object against AIS schema
 */
export function validateAisDocument(data: unknown, source?: string): AisDocument {
  const result = AisDocumentSchema.safeParse(data);
  
  if (!result.success) {
    const errorMessages = result.error.errors
      .map(e => `  - ${e.path.join('.')}: ${e.message}`)
      .join('\n');
    
    throw new AisValidationError(
      `Invalid AIS document${source ? ` (${source})` : ''}:\n${errorMessages}`,
      result.error.errors
    );
  }

  return result.data;
}

// ============ Type-Specific Parsers ============

/**
 * Parse and validate as Protocol Spec
 */
export function parseProtocolSpec(content: string, source?: string): ProtocolSpec {
  const parsed = parseYaml(content);
  const result = ProtocolSpecSchema.safeParse(parsed);
  
  if (!result.success) {
    throw new AisValidationError(
      `Invalid Protocol Spec${source ? ` (${source})` : ''}`,
      result.error.errors
    );
  }
  
  return result.data;
}

/**
 * Parse and validate as Pack
 */
export function parsePack(content: string, source?: string): Pack {
  const parsed = parseYaml(content);
  const result = PackSchema.safeParse(parsed);
  
  if (!result.success) {
    throw new AisValidationError(
      `Invalid Pack${source ? ` (${source})` : ''}`,
      result.error.errors
    );
  }
  
  return result.data;
}

/**
 * Parse and validate as Workflow
 */
export function parseWorkflow(content: string, source?: string): Workflow {
  const parsed = parseYaml(content);
  const result = WorkflowSchema.safeParse(parsed);
  
  if (!result.success) {
    throw new AisValidationError(
      `Invalid Workflow${source ? ` (${source})` : ''}`,
      result.error.errors
    );
  }
  
  return result.data;
}

// ============ Utilities ============

/**
 * Detect document type from parsed YAML
 */
export function detectDocumentType(data: unknown): 'protocol' | 'pack' | 'workflow' | null {
  if (typeof data !== 'object' || data === null) return null;
  
  const obj = data as Record<string, unknown>;
  if (obj.type === 'protocol') return 'protocol';
  if (obj.type === 'pack') return 'pack';
  if (obj.type === 'workflow') return 'workflow';
  
  return null;
}

/**
 * Quick validation check (returns boolean)
 */
export function isValidAisDocument(data: unknown): data is AisDocument {
  return AisDocumentSchema.safeParse(data).success;
}

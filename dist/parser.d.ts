/**
 * AIS Protocol Parser
 * Load and validate .ais.yaml files
 */
import type { AisDocument, ProtocolSpec, Pack, Workflow } from './types.js';
import { ZodError } from 'zod';
export declare class AisParseError extends Error {
    readonly source?: string | undefined;
    readonly cause?: Error | undefined;
    constructor(message: string, source?: string | undefined, cause?: Error | undefined);
}
export declare class AisValidationError extends Error {
    readonly errors: ZodError['errors'];
    constructor(message: string, errors: ZodError['errors']);
}
/**
 * Parse YAML string into AIS document
 */
export declare function parseAisString(content: string, source?: string): AisDocument;
/**
 * Parse AIS document from file path
 */
export declare function parseAisFile(filePath: string): AisDocument;
/**
 * Validate parsed object against AIS schema
 */
export declare function validateAisDocument(data: unknown, source?: string): AisDocument;
/**
 * Parse and validate as Protocol Spec
 */
export declare function parseProtocolSpec(content: string, source?: string): ProtocolSpec;
/**
 * Parse and validate as Pack
 */
export declare function parsePack(content: string, source?: string): Pack;
/**
 * Parse and validate as Workflow
 */
export declare function parseWorkflow(content: string, source?: string): Workflow;
/**
 * Detect document type from parsed YAML
 */
export declare function detectDocumentType(data: unknown): 'protocol' | 'pack' | 'workflow' | null;
/**
 * Quick validation check (returns boolean)
 */
export declare function isValidAisDocument(data: unknown): data is AisDocument;

import { describe, it, expect } from 'vitest';
import { parseAisString, isValidAisDocument, AisValidationError } from '../src/index.js';

describe('parseAisString', () => {
  it('parses a valid protocol spec', () => {
    const yaml = `
ais: "1.0"
type: protocol
protocol:
  name: test-protocol
  version: "1.0.0"
chains:
  - chain_id: 1
    contracts:
      router: "0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D"
actions:
  - name: swap
    inputs:
      - name: tokenIn
        type: address
      - name: amountIn
        type: uint256
    steps:
      - type: call
        to: "contracts.router"
        method: "swap(address,uint256)"
        args:
          - "inputs.tokenIn"
          - "inputs.amountIn"
`;
    const doc = parseAisString(yaml);
    expect(doc.type).toBe('protocol');
    expect(doc.ais).toBe('1.0');
    if (doc.type === 'protocol') {
      expect(doc.protocol.name).toBe('test-protocol');
      expect(doc.actions).toHaveLength(1);
      expect(doc.actions[0].name).toBe('swap');
    }
  });

  it('parses a valid pack', () => {
    const yaml = `
ais: "1.0"
type: pack
pack:
  name: defi-basics
  version: "1.0.0"
protocols:
  - "./uniswap-v3.ais.yaml"
skills:
  - name: swap
    description: Swap tokens
    protocol: uniswap-v3
    action: exactInputSingle
`;
    const doc = parseAisString(yaml);
    expect(doc.type).toBe('pack');
    if (doc.type === 'pack') {
      expect(doc.pack.name).toBe('defi-basics');
      expect(doc.skills).toHaveLength(1);
    }
  });

  it('parses a valid workflow', () => {
    const yaml = `
ais: "1.0"
type: workflow
workflow:
  name: swap-to-eth
  version: "1.0.0"
inputs:
  - name: token
    type: address
  - name: amount
    type: token_amount
steps:
  - id: swap
    skill: "defi:swap"
    params:
      tokenIn: "inputs.token"
      amountIn: "inputs.amount"
`;
    const doc = parseAisString(yaml);
    expect(doc.type).toBe('workflow');
    if (doc.type === 'workflow') {
      expect(doc.workflow.name).toBe('swap-to-eth');
      expect(doc.steps).toHaveLength(1);
    }
  });

  it('throws on invalid document', () => {
    const yaml = `
ais: "1.0"
type: protocol
protocol:
  name: missing-required-fields
`;
    expect(() => parseAisString(yaml)).toThrow(AisValidationError);
  });

  it('throws on invalid YAML', () => {
    const badYaml = `
ais: "1.0"
type: protocol
  broken: indentation
`;
    expect(() => parseAisString(badYaml)).toThrow();
  });
});

describe('isValidAisDocument', () => {
  it('returns true for valid documents', () => {
    const doc = {
      ais: '1.0',
      type: 'pack',
      pack: { name: 'test', version: '1.0.0' },
      protocols: ['./test.yaml'],
      skills: [{ name: 'test', description: 'Test', protocol: 'test', action: 'test' }],
    };
    expect(isValidAisDocument(doc)).toBe(true);
  });

  it('returns false for invalid documents', () => {
    expect(isValidAisDocument({})).toBe(false);
    expect(isValidAisDocument(null)).toBe(false);
    expect(isValidAisDocument({ ais: '1.0' })).toBe(false);
  });
});

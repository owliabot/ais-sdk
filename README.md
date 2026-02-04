# @ais-protocol/sdk

> Parse, validate, and work with AIS Protocol documents

## Installation

```bash
npm install @ais-protocol/sdk
# or
pnpm add @ais-protocol/sdk
```

## Usage

### Parse AIS Files

```typescript
import { parseAisFile, parseAisString } from '@ais-protocol/sdk';

// From file
const doc = parseAisFile('./uniswap-v3.ais.yaml');

// From string
const yaml = `
ais: "1.0"
type: protocol
...
`;
const doc = parseAisString(yaml);
```

### Type-Specific Parsing

```typescript
import { parseProtocolSpec, parsePack, parseWorkflow } from '@ais-protocol/sdk';

const protocol = parseProtocolSpec(protocolYaml);
const pack = parsePack(packYaml);
const workflow = parseWorkflow(workflowYaml);
```

### Validation

```typescript
import { isValidAisDocument, validateAisDocument } from '@ais-protocol/sdk';

// Quick check
if (isValidAisDocument(data)) {
  // data is typed as AisDocument
}

// With errors
try {
  const doc = validateAisDocument(data);
} catch (err) {
  if (err instanceof AisValidationError) {
    console.log(err.errors); // Zod errors
  }
}
```

### Using Zod Schemas Directly

```typescript
import { ProtocolSpecSchema, PackSchema } from '@ais-protocol/sdk';

const result = ProtocolSpecSchema.safeParse(data);
if (result.success) {
  // result.data is ProtocolSpec
}
```

### TypeScript Types

```typescript
import type { 
  ProtocolSpec, 
  Pack, 
  Workflow, 
  Action,
  Parameter 
} from '@ais-protocol/sdk';
```

## Document Types

The SDK supports three AIS document types:

- **Protocol Spec** (`type: protocol`) — Defines a DeFi protocol's queries and actions
- **Pack** (`type: pack`) — Bundles multiple protocols into reusable skills
- **Workflow** (`type: workflow`) — Chains skills into multi-step operations

## Error Handling

```typescript
import { AisParseError, AisValidationError } from '@ais-protocol/sdk';

try {
  const doc = parseAisFile('./bad.yaml');
} catch (err) {
  if (err instanceof AisParseError) {
    // YAML syntax error or file not found
    console.log(err.source); // file path
  }
  if (err instanceof AisValidationError) {
    // Schema validation failed
    console.log(err.errors); // detailed errors
  }
}
```

## License

MIT

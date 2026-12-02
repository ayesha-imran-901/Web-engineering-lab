
# Rendering Strategies Notes

## Task 3: Rendering Comparison

| Route | Time in source? | Changes on refresh? | Works without JavaScript? |
|---|---|---|---|
| CSR | No, only Loading... | Yes | No, shows Loading... |
| SSR | Yes | Yes | Yes |
| SSG | Yes | No | Yes |
| ISR | Yes | After 5 seconds | Yes |

## Task 4: Streaming

- Time to first byte (TTFB): 1.14 seconds
- Total time: 4.34 seconds

Streaming helps users see the first content while the remaining content is still loading.

## Task 5: Rendering Strategy Choices

### 1. Blog Post
Strategy: SSG

Reason: Blog posts usually contain static information, so they can be generated once and loaded quickly.

### 2. Live Stock-Price Dashboard
Strategy: CSR

Reason: Stock prices change frequently, so JavaScript can update the information in the browser.

### 3. User Account Page
Strategy: SSR

Reason: User-specific information can be generated for each request on the server.

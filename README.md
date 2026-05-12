# Guest_Message_Handler

## Confidence Scoring Logic

The system returns a confidence score between `0` and `1` alongside every AI-generated draft reply.

The confidence score is generated using multiple signals instead of using a fixed hardcoded value.

### Factors Considered

| Factor | Description |
|---|---|
| Query clarity | Longer and clearer guest messages increase confidence |
| Question structure | Messages containing proper questions improve confidence |
| Query classification certainty | Successfully classified queries score higher than vague/general enquiries |
| Keyword matching | Hospitality-related keywords improve confidence |
| AI response quality | More detailed and contextual AI replies increase confidence |
| Vague input penalties | Very short or unclear messages reduce confidence |

### Example Cases

| Guest Message | Confidence |
|---|---|
| `"hi"` | Low |
| `"wifi password?"` | Medium |
| `"is the villa available from april 20-24 for 2 adults?"` | High |

### Final Scoring

The final score is normalized and capped between:

```js
0.4 → minimum confidence
0.99 → maximum confidence
```

This prevents unrealistic extremes while still reflecting response quality and classification certainty.
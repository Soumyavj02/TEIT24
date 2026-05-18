# Stage 1

## Priority Inbox Architectural Design Approach

### Processing Strategy & Sorting Criterion
To construct an optimized Priority Inbox capable of selecting the top $n$ notifications dynamically, processing engine applies a composite ranking calculation. Notifications are classified using strict tiered domain type weights combined with structural timeline properties:

$$\text{Priority Rank} = f(\text{Type Weight}, \text{Recency})$$

- **Tier 1 (Weight: 3):** `Placement` — Mission-critical career and academic alignment actions.
- **Tier 2 (Weight: 2):** `Result` — Mid-term evaluations, project reviews, and testing milestones.
- **Tier 3 (Weight: 1):** `Event` — Campus culture updates and general activities.

When multiple notifications share identical type configurations, a chronological tiebreaker is introduced, prioritizing the maximum UNIX timestamp value (newest records first).


# Premium Motion · 1.7
## Interaction contracts / 交互契约

|ID|Input|Feedback|Commit|Failure / Cancel|Recovery|
|---|---|---|---|---|---|
|43|Grip, arrows, nav|Sample under lens, highlight|Bounded x/y or selected view|Escape or pointer cancel restores position, no filter gives basic glass|Home or reset|
|44|Decimal, feed or step|Roll changed places only|Latest formatted target in live region|Reject invalid or out-of-range input|Restore last valid target|
|45|Handle, hold or keyboard|Gap, shifting neighbours, lifted item|Persist copied lane data by stable ID|Escape, lost pointer, outside or rejected save discards proposal|Restore order and focus, allow retry|
|46|Replay, edit, action|Stagger heading then support text|Local section opens, action event|Offscreen pauses, reduced motion settles|Resume, replay or close|
|47|Control points, fields, preset|Plot and preview independently|Valid numeric tuple and spring settings|Cancel restores points, reject illegal fields|Stop or reset|

Timings / 标尺 · tap 150 ms · state 280 ms · layout 420 ms · narrative 720 ms. Use spring mass 1, stiffness 245, damping 24 as the layout starting point. Match shorter moves to shorter intervals. Respect reduced motion before scheduling. Never let a decorative completion callback commit business data.

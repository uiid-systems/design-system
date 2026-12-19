/** How long the stream pace takes to show what has arrived but not been shown yet, in ms. */
export const REVEAL_STREAM_CATCH_UP = 250;
/** How far each released word moves the stream pace toward the one its backlog asks for, from 0 to 1. */
export const REVEAL_STREAM_EASE = 0.3;
/** The fastest the stream pace releases words, in words per second, while the backlog is within `REVEAL_STREAM_MAX_LAG`. */
export const REVEAL_STREAM_MAX_RATE = 40;
/** How far behind the stream the top speed may leave the reveal before it rises to keep up, in ms. */
export const REVEAL_STREAM_MAX_LAG = 1000;

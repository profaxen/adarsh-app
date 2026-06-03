# Debug Session: reanimated-value-runtime-error

## Status: [OPEN]

## Symptoms
- Render Error: `[Reanimated] Reading from '_value' directly is only possible on the UI runtime.`
- Stack trace points to `mutable.get__value` and `deepFreezeAndThrowOnMutationInDev`.

## Hypotheses
1. `reanimated-value-js-access-skills`: In `SkillsScreen.tsx`, `width.value` or `opacity.value` is being accessed in a way that Reanimated tries to resolve on the JS thread.
2. `reanimated-value-js-access-home`: In `HomeScreen.tsx`, `scrollY.value` is accessed in `heroImageStyle`.
3. `reanimated-value-js-access-card`: In `Card.tsx`, shared values are accessed in `animatedStyle`.
4. `reanimated-value-js-access-wrapper`: In `ScreenWrapper.tsx`, the scroll handler in `scrollViewProps` is accessed incorrectly.

## Evidence Collection Plan
1. Start Debug Server.
2. Instrument `SkillsScreen.tsx`, `HomeScreen.tsx`, and `Card.tsx` with logs to see where the value access is happening.
3. Observe which logs appear before the crash.

## Progress
- [x] Hypotheses formulated.
- [x] Debug file initialized.
- [ ] Debug server started.
- [ ] Instrumentation added.
- [ ] Logs analyzed.
- [ ] Fix implemented.
- [ ] Verified.

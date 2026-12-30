# Accessibility checks before submitting a UI change

Run the [local preview](README.md#local-preview). Test with a keyboard and repeat at a narrow viewport.

- Reload at the top and press Tab. The skip link should become visible above the navigation. Press Enter and check that focus moves to the main content.
- At mobile width, focus the menu toggle. Press Space and inspect the accessibility tree. The name should change from “Open menu” to “Close menu” and the expanded state should become true. Press Space again to collapse it.
- Enable reduced motion in the operating system or browser developer tools. The scroll cue should stop pulsing and hover transitions should be immediate.
- Submit the newsletter form with reader@example.org. A screen reader should announce that the demo completed without creating a subscription. Confirm the form becomes usable again after the temporary confirmation clears.

For a failed check, record the browser, viewport width, input method and the first step that differed from the expected result. Use fictional addresses in reports.

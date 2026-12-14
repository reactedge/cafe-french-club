import { Widget as mount } from "./widget.js";

// The static preview differs from the interactive widget's initial markup.
export function Widget(options) {
    return mount({ ...options, hydrate: false });
}

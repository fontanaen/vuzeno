/**
 * Problems the examples had when the tests were added, by `component/example`. The tests fail when an example gets a
 * problem that is not listed here, and also when a listed one is gone, so this file can only shrink.
 */
export const knownIssues: Record<string, string[]> = {
  "accordion/context": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "accordion/item-context": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "alert-dialog/basic": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "autocomplete/basic": ["axe: aria-allowed-attr"],
  "avatar/basic": ["axe: image-alt"],
  "breadcrumb/dropdown": [
    "axe: button-name",
    "warn: Extraneous non-props attributes (align) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "button-group/nested": ["warn: Invalid vnode type when creating vnode: undefined."],
  "button-group/orientation": ["axe: button-name"],
  "button-group/select": ["axe: button-name"],
  "button-group/sizes": ["axe: button-name"],
  "button/sizes": ["axe: button-name"],
  "carousel/basic": ['warn: Missing required prop: "index"'],
  "carousel/pause-on-hover": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "carousel/scroll-to-slide": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "carousel/slides-per-page": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "carousel/spacing": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "carousel/variable-sizes": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "checkbox/group-provider": ["warn: toRefs() expects a reactive object but received a plain one."],
  "clipboard/basic": ["axe: button-name", "axe: label", "axe: nested-interactive"],
  "clipboard/context": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "clipboard/controlled": ["axe: button-name", "axe: label", "axe: nested-interactive"],
  "clipboard/copy-status": ["axe: button-name", "axe: nested-interactive"],
  "clipboard/root-provider": ["axe: button-name", "axe: label", "axe: nested-interactive"],
  "clipboard/timeout": ["axe: button-name", "axe: label", "axe: nested-interactive"],
  "clipboard/value-text": ["axe: button-name", "axe: nested-interactive"],
  "color-picker/disabled": ["axe: color-contrast"],
  "color-picker/form-usage": ["axe: label"],
  "color-picker/inline": ["axe: label"],
  "color-picker/slider-only": ["axe: label"],
  "color-picker/swatch-only": ["axe: label"],
  "color-picker/swatches": ["axe: label"],
  "color-picker/value-swatch": ["axe: label"],
  "date-input/invalid": ["axe: color-contrast"],
  "date-input/with-date-picker": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "date-picker/basic": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "date-picker/controlled": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "date-picker/custom-parsing": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "date-picker/default-value": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "date-picker/default-view": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "date-picker/fixed-weeks": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "date-picker/form": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "date-picker/inline": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "date-picker/locale": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "date-picker/max-selected-dates": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "date-picker/min-and-max": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "date-picker/month-and-year-select": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "date-picker/month-picker": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "date-picker/month-picker-range": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "date-picker/multiple": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "date-picker/multiple-months": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "date-picker/presets": [
    "axe: label-content-name-mismatch",
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "date-picker/range": [
    "axe: label-content-name-mismatch",
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "date-picker/root-provider": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "date-picker/select-today": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "date-picker/unavailable": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "date-picker/with-time": [
    "axe: label-content-name-mismatch",
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "date-picker/year-picker": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "date-picker/year-range": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "dialog-caller/basic": ["axe: button-name"],
  "dialog/confirmation": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "dialog/context": ["warn: Extraneous non-props attributes (data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "dialog/nested": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "dialog/root-provider": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "drawer/basic": ["axe: nested-interactive"],
  "drawer/indent-background": [
    "axe: nested-interactive",
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "drawer/modal": ["axe: nested-interactive"],
  "drawer/no-drag-area": ["axe: nested-interactive"],
  "drawer/non-draggable": ["axe: nested-interactive"],
  "drawer/root-provider": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "drawer/scrollable": ["axe: nested-interactive"],
  "drawer/snap-points": [
    "axe: nested-interactive",
    "warn: Extraneous non-props attributes (default-active-snap-point) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "drawer/swipe-direction": ["axe: nested-interactive"],
  "editable/basic": ["axe: nested-interactive", "warn: The `innerHTML` prop on <span> will override its children. Remove either the `innerHTML` prop or the children."],
  "editable/context": ["axe: button-name", "axe: nested-interactive", "warn: The `innerHTML` prop on <span> will override its children. Remove either the `innerHTML` prop or the children."],
  "editable/controlled": ["axe: button-name", "axe: nested-interactive", "warn: The `innerHTML` prop on <span> will override its children. Remove either the `innerHTML` prop or the children."],
  "editable/controls": ["axe: button-name", "axe: nested-interactive", "warn: The `innerHTML` prop on <span> will override its children. Remove either the `innerHTML` prop or the children."],
  "editable/field": ["warn: The `innerHTML` prop on <span> will override its children. Remove either the `innerHTML` prop or the children."],
  "editable/root-provider": ["axe: button-name", "axe: nested-interactive", "warn: The `innerHTML` prop on <span> will override its children. Remove either the `innerHTML` prop or the children."],
  "editable/textarea": ["warn: The `innerHTML` prop on <span> will override its children. Remove either the `innerHTML` prop or the children."],
  "field/custom-control": [
    "axe: color-contrast",
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "fieldset/input-with-select": ["axe: button-name", "axe: label"],
  "file-upload/accepted-file-types": [
    "axe: label-content-name-mismatch",
    "warn: Extraneous non-props attributes (data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "file-upload/basic": ["warn: Extraneous non-props attributes (data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "file-upload/clear-trigger": ["warn: Extraneous non-props attributes (data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "file-upload/directory-upload": [
    "warn: Extraneous non-props attributes (data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "file-upload/dropzone": [
    "axe: label-content-name-mismatch",
    "warn: Extraneous non-props attributes (data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "file-upload/error-handling": [
    "axe: color-contrast",
    "axe: list",
    "warn: Extraneous non-props attributes (data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "file-upload/file-transformations": [
    "warn: Extraneous non-props attributes (data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "file-upload/initial-files": ["warn: Extraneous non-props attributes (data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "file-upload/media-capture": ["warn: Extraneous non-props attributes (data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "file-upload/rejected-files": [
    "axe: color-contrast",
    "axe: label-content-name-mismatch",
    "axe: list",
    "warn: Extraneous non-props attributes (data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "file-upload/root-provider": [
    "axe: label-content-name-mismatch",
    "warn: Extraneous non-props attributes (data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "filters/basic": [
    "axe: label-content-name-mismatch",
    "warn: Extraneous non-props attributes (class) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
    "warn: Extraneous non-props attributes (operator) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "filters/short": [
    "axe: label",
    "warn: Extraneous non-props attributes (class) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
    "warn: Extraneous non-props attributes (operator) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "floating-panel/anchor-position": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "floating-panel/basic": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "floating-panel/context": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "floating-panel/controlled-position": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "floating-panel/controlled-size": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "floating-panel/lazy-mount": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "floating-panel/open-state": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "hover-card/basic": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "hover-card/context": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "hover-card/controlled": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "hover-card/delay": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "hover-card/multiple-triggers": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "hover-card/positioning": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "hover-card/root-provider": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "image-cropper/context": [
    "axe: button-name",
    "warn: Extraneous non-props attributes (data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "image-cropper/controlled-zoom": ["axe: button-name"],
  "image-cropper/reset": ["axe: button-name"],
  "image-cropper/root-provider": ["axe: button-name"],
  "image-cropper/rotation": ["axe: button-name"],
  "image-cropper/zoom-limits": ["axe: button-name"],
  "input-group/button": ["axe: button-name", "axe: label"],
  "input-group/tooltip": ["warn: Invalid vnode type when creating vnode: undefined."],
  "input/field": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "json-tree-view/array-data": ["axe: label-content-name-mismatch"],
  "json-tree-view/basic": ["axe: label-content-name-mismatch"],
  "json-tree-view/errors": ["axe: label-content-name-mismatch"],
  "json-tree-view/expand-level": ["axe: label-content-name-mismatch"],
  "json-tree-view/functions": ["axe: label-content-name-mismatch"],
  "json-tree-view/map-and-set": ["axe: label-content-name-mismatch"],
  "json-tree-view/regex": ["axe: label-content-name-mismatch"],
  "json-tree-view/render-value": ["axe: label-content-name-mismatch"],
  "json-tree-view/root-provider": ["axe: label-content-name-mismatch"],
  "kbd/basic": ["axe: color-contrast"],
  "kbd/button": ["axe: color-contrast"],
  "kbd/group": ["axe: color-contrast"],
  "listbox/select-all": [
    "axe: aria-input-field-name",
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "marquee/speed": ["axe: landmark-unique"],
  "menu/checkbox": ['warn: Missing required prop: "modelValue"'],
  "menu/filterable-multiple": ['warn: Missing required prop: "modelValue"'],
  "menu/multiple-triggers": ["axe: button-name"],
  "menu/root-provider": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "pagination/basic": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "pagination/context": [
    "axe: button-name",
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "pagination/controlled": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "pagination/customized": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "pagination/data-slicing": [
    "axe: color-contrast",
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "pagination/page-range": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "pagination/page-size": [
    "axe: select-name",
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "pagination/root-provider": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "password-input/field": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "password-input/validation": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "popover/root-provider": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "progress-circular/root-provider": ["axe: button-name"],
  "qr-code/download": ["axe: nested-interactive"],
  "rating-group/basic": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "rating-group/controlled": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "rating-group/disabled": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "rating-group/field": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "rating-group/forms": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "rating-group/half-rating": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "rating-group/root-provider": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "scroll-area/basic": ["axe: scrollable-region-focusable"],
  "scroll-area/horizontal": ["axe: scrollable-region-focusable"],
  "scroll-area/nested": ["axe: scrollable-region-focusable"],
  "scroll-area/shadow": ["axe: scrollable-region-focusable"],
  "scroll-spy/basic": ["axe: scrollable-region-focusable"],
  "select/overflow": ["warn: Extraneous non-props attributes (style) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "select/root-provider": ["axe: button-name"],
  "select/select-all": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "select/select-on-highlight": ["axe: button-name"],
  "splitter/context": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "steps/circular-progress": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "steps/controlled": ["axe: nested-interactive"],
  "steps/linear-progress": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "switch/context": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "table/basic": ["throw: ReferenceError: computed is not defined", "warn: Component is missing template or render function: [object Object]"],
  "table/with-filters": [
    "axe: label-content-name-mismatch",
    "warn: Extraneous non-props attributes (class) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "tags-input/autocomplete": ["axe: label"],
  "tags-input/field": ["axe: label-title-only"],
  "textarea/disabled": ["axe: color-contrast"],
  "textarea/invalid": ["axe: color-contrast"],
  "timeline/basic": ["axe: color-contrast"],
  "toc/basic": ["axe: scrollable-region-focusable"],
  "toc/indicator-modes": ["axe: scrollable-region-focusable"],
  "toc/turn-sharp": ["axe: scrollable-region-focusable"],
  "toc/turn-straight": ["axe: scrollable-region-focusable"],
  "toggle-group/basic": ["axe: button-name"],
  "toggle-group/controlled": ["axe: button-name"],
  "toggle-group/multiple": ["axe: button-name"],
  "toggle-group/root-provider": ["axe: button-name"],
  "toggle-group/sizes": ["axe: button-name"],
  "toggle-group/variants": ["axe: button-name"],
  "toggle/basic": ["axe: button-name"],
  "toggle/controlled": ["axe: button-name"],
  "toggle/disabled": ["axe: button-name"],
  "toggle/indicator": ["axe: button-name"],
  "toggle/sizes": ["axe: button-name"],
  "toggle/variants": ["axe: button-name"],
  "tooltip/root-provider": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "tour/async": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "tour/basic": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "tour/events": [
    "axe: color-contrast",
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "tour/keyboard-navigation": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "tour/progress": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "tour/skip": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "tour/step-types": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "tour/wait-for-click": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "tour/wait-for-element": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "tour/wait-for-input": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
    "warn: Failed to resolve component: Label If this is a native custom element, make sure to exclude it from component resolution via compilerOptions.isCustomElement.",
  ],
  "tree-view/basic": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "tree-view/checkbox-tree": [
    "axe: nested-interactive",
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "tree-view/controlled-expanded": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "tree-view/controlled-selection": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "tree-view/expand-collapse-all": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "tree-view/filtering": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "tree-view/lazy-loading": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "tree-view/lazy-mount": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "tree-view/links": ["warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes."],
  "tree-view/mutation": [
    "axe: button-name",
    "axe: nested-interactive",
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "tree-view/rename-node": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
  "tree-view/root-provider": [
    "warn: Extraneous non-props attributes (class, data-slot) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.",
  ],
};

/** Examples that throw while rendering on the server, with the message of the error. */
export const knownServerErrors: Record<string, string> = {
  "button-group/nested": "src.replace is not a function",
  "input-group/tooltip": "src.replace is not a function",
  "table/basic": "computed is not defined",
  "toc/basic": "document is not defined",
  "toc/indicator-modes": "document is not defined",
  "toc/turn-sharp": "document is not defined",
  "toc/turn-straight": "document is not defined",
};

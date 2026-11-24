// Turns the registry's HTML examples into component usage for each framework:
//   React / Next.js  <Button variant="outline" size="sm">   (components/ui/*.tsx)
//   Vue              <Button variant="outline" size="sm">   (components/ui/*/*.vue)
//   Angular          <button sbButton variant="outline">    (ui/*.ts)
// Plain HTML projects keep the HTML as written. One HTML source per example means the
// four versions can't drift apart.

export type Framework = "react" | "vue" | "angular";

type Attr = [name: string, value: string | null];
type Node =
  | { type: "text"; value: string }
  | { type: "comment"; value: string }
  | { type: "el"; tag: string; attrs: Attr[]; children: Node[] };

const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);

// ---------------------------------------------------------------------------
// Parser (for the docs' own, well-formed example markup)
// ---------------------------------------------------------------------------

const TOKEN = /<!--([\s\S]*?)-->|<\/([a-zA-Z][\w-]*)\s*>|<([a-zA-Z][\w-]*)((?:\s+[^\s=>/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'))?)*)\s*(\/?)>|([^<]+)/g;
const ATTR = /([^\s=>/]+)(?:\s*=\s*("[^"]*"|'[^']*'))?/g;

function parse(html: string): Node[] {
  const root: Node[] = [];
  const stack: { tag: string; children: Node[] }[] = [{ tag: "#root", children: root }];
  const top = () => stack[stack.length - 1].children;
  for (const m of html.matchAll(TOKEN)) {
    const [, comment, closeTag, openTag, rawAttrs, selfClose, text] = m;
    if (comment !== undefined) top().push({ type: "comment", value: comment });
    else if (text !== undefined) top().push({ type: "text", value: text });
    else if (closeTag) {
      while (stack.length > 1 && stack[stack.length - 1].tag !== closeTag) stack.pop();
      if (stack.length > 1) stack.pop();
    } else if (openTag) {
      const attrs: Attr[] = [...(rawAttrs ?? "").matchAll(ATTR)].map((a) => [a[1], a[2] === undefined ? null : a[2].slice(1, -1)]);
      const el: Node = { type: "el", tag: openTag, attrs, children: [] };
      top().push(el);
      if (!VOID.has(openTag.toLowerCase()) && !selfClose) stack.push({ tag: openTag, children: el.children });
    }
  }
  return root;
}

// ---------------------------------------------------------------------------
// Mapping: Bootstrap 6 markup -> shadcn-style component
// ---------------------------------------------------------------------------

interface ComponentInfo {
  module: string;
  /** Angular: attribute directive on the native element, a custom element, or the plain element. */
  angular: { directive: string } | { element: string } | { plain: true };
  angularImport: string;
}

const COMPONENTS: Record<string, ComponentInfo> = {
  Button: { module: "button", angular: { directive: "sbButton" }, angularImport: "SbButton" },
  Badge: { module: "badge", angular: { directive: "sbBadge" }, angularImport: "SbBadge" },
  Card: { module: "card", angular: { element: "sb-card" }, angularImport: "SbCard" },
  CardHeader: { module: "card", angular: { element: "sb-card-header" }, angularImport: "SbCardHeader" },
  CardTitle: { module: "card", angular: { element: "sb-card-title" }, angularImport: "SbCardTitle" },
  CardDescription: { module: "card", angular: { element: "sb-card-description" }, angularImport: "SbCardDescription" },
  CardAction: { module: "card", angular: { element: "sb-card-action" }, angularImport: "SbCardAction" },
  CardContent: { module: "card", angular: { element: "sb-card-content" }, angularImport: "SbCardContent" },
  CardFooter: { module: "card", angular: { element: "sb-card-footer" }, angularImport: "SbCardFooter" },
  Alert: { module: "alert", angular: { element: "sb-alert" }, angularImport: "SbAlert" },
  AlertTitle: { module: "alert", angular: { element: "sb-alert-title" }, angularImport: "SbAlertTitle" },
  AlertDescription: { module: "alert", angular: { element: "sb-alert-description" }, angularImport: "SbAlertDescription" },
  Input: { module: "input", angular: { directive: "sbInput" }, angularImport: "SbInput" },
  Label: { module: "label", angular: { directive: "sbLabel" }, angularImport: "SbLabel" },
  Checkbox: { module: "checkbox", angular: { directive: "sbCheckbox" }, angularImport: "SbCheckbox" },
  Switch: { module: "switch", angular: { element: "sb-switch" }, angularImport: "SbSwitch" },
  Textarea: { module: "textarea", angular: { directive: "sbTextarea" }, angularImport: "SbTextarea" },
  NativeSelect: { module: "native-select", angular: { directive: "sbNativeSelect" }, angularImport: "SbNativeSelect" },
  NativeSelectOption: { module: "native-select", angular: { plain: true }, angularImport: "" },
  NativeSelectOptGroup: { module: "native-select", angular: { plain: true }, angularImport: "" },
  RadioGroup: { module: "radio-group", angular: { directive: "sbRadioGroup" }, angularImport: "SbRadioGroup" },
  RadioGroupItem: { module: "radio-group", angular: { directive: "sbRadioGroupItem" }, angularImport: "SbRadioGroupItem" },
  Slider: { module: "slider", angular: { element: "sb-slider" }, angularImport: "SbSlider" },
  FieldSet: { module: "field", angular: { directive: "sbFieldSet" }, angularImport: "SbFieldSet" },
  FieldLegend: { module: "field", angular: { directive: "sbFieldLegend" }, angularImport: "SbFieldLegend" },
  FieldGroup: { module: "field", angular: { element: "sb-field-group" }, angularImport: "SbFieldGroup" },
  Field: { module: "field", angular: { element: "sb-field" }, angularImport: "SbField" },
  FieldContent: { module: "field", angular: { element: "sb-field-content" }, angularImport: "SbFieldContent" },
  FieldLabel: { module: "field", angular: { directive: "sbFieldLabel" }, angularImport: "SbFieldLabel" },
  FieldTitle: { module: "field", angular: { element: "sb-field-title" }, angularImport: "SbFieldTitle" },
  FieldDescription: { module: "field", angular: { element: "sb-field-description" }, angularImport: "SbFieldDescription" },
  FieldSeparator: { module: "field", angular: { element: "sb-field-separator" }, angularImport: "SbFieldSeparator" },
  FieldError: { module: "field", angular: { element: "sb-field-error" }, angularImport: "SbFieldError" },
  InputGroup: { module: "input-group", angular: { element: "sb-input-group" }, angularImport: "SbInputGroup" },
  InputGroupAddon: { module: "input-group", angular: { element: "sb-input-group-addon" }, angularImport: "SbInputGroupAddon" },
  Toggle: { module: "toggle", angular: { directive: "sbToggle" }, angularImport: "SbToggle" },
  ToggleGroup: { module: "toggle-group", angular: { element: "sb-toggle-group" }, angularImport: "SbToggleGroup" },
  ToggleGroupItem: { module: "toggle-group", angular: { directive: "sbToggleGroupItem" }, angularImport: "SbToggleGroupItem" },
  ButtonGroup: { module: "button-group", angular: { element: "sb-button-group" }, angularImport: "SbButtonGroup" },
  ButtonGroupSeparator: { module: "button-group", angular: { element: "sb-button-group-separator" }, angularImport: "SbButtonGroupSeparator" },
  ButtonGroupText: { module: "button-group", angular: { element: "sb-button-group-text" }, angularImport: "SbButtonGroupText" },
};

interface Mapped {
  comp: string;
  /** Native element the component renders (used for Angular directives and asChild links). */
  tag: string;
  props: [string, string][];
  attrs: Attr[];
  classes: string[];
  children: Node[];
  asChild: boolean;
  /** Boolean "checked" state passed as a prop (Checkbox, Switch). */
  checked: boolean;
  /** Non-string props: React `name={expr}`, Vue `:name="expr"`, Angular `[name]="expr"`. */
  exprProps?: [string, string][];
  /** Boolean props set to true: React/Vue bare attribute, Angular `[name]="true"`. */
  bools?: string[];
  /** Angular overrides, where the Angular API differs from React/Vue. */
  ng?: { props?: [string, string][]; exprProps?: [string, string][]; bools?: string[]; attrs?: Attr[]; children?: Node[] };
}

type El = Extract<Node, { type: "el" }>;
const isEl = (n: Node): n is El => n.type === "el";
const childEls = (el: El) => el.children.filter(isEl);
function findAll(nodes: Node[], pred: (el: El) => boolean, out: El[] = []): El[] {
  for (const n of nodes) {
    if (!isEl(n)) continue;
    if (pred(n)) out.push(n);
    findAll(n.children, pred, out);
  }
  return out;
}
const attr = (el: El, name: string) => el.attrs.find(([n]) => n === name)?.[1];
const hasAttr = (el: El, name: string) => el.attrs.some(([n]) => n === name);
/** Number literal if the string is one, else a quoted string (for expression props). */
const literal = (v: string) => (/^-?\d+(\.\d+)?$/.test(v) ? v : JSON.stringify(v));

const classesOf = (el: Extract<Node, { type: "el" }>) => (el.attrs.find(([n]) => n === "class")?.[1] ?? "").split(/\s+/).filter(Boolean);
const without = (attrs: Attr[], ...names: string[]) => attrs.filter(([n]) => n !== "class" && !names.includes(n));

function map(el: El, parent: El | null = null): Mapped | null {
  const cls = classesOf(el);
  const parentHas = (c: string) => (parent ? classesOf(parent).includes(c) : false);
  const has = (c: string) => cls.includes(c);
  const rest = (consumed: string[]) => cls.filter((c) => !consumed.includes(c));
  const base = (comp: string, consumed: string[], extra: Partial<Mapped> = {}): Mapped => ({
    comp,
    tag: el.tag,
    props: [],
    attrs: without(el.attrs),
    classes: rest(consumed),
    children: el.children,
    asChild: false,
    checked: false,
    ...extra,
  });

  // Toggle: a pressed-state button (before Button, which also matches .btn).
  if (el.tag === "button" && has("toggle")) {
    const props: [string, string][] = [];
    if (has("toggle-outline")) props.push(["variant", "outline"]);
    if (has("btn-sm")) props.push(["size", "sm"]);
    if (has("btn-lg")) props.push(["size", "lg"]);
    return base("Toggle", ["btn", "toggle", "toggle-outline", "btn-sm", "btn-lg"], {
      props,
      attrs: without(el.attrs, "type", "data-bs-toggle", "aria-pressed"),
      bools: attr(el, "aria-pressed") === "true" ? ["defaultPressed"] : [],
    });
  }
  // Toggle Group items: <label class="btn toggle btn-check"><input …>…</label>
  if (el.tag === "label" && has("btn-check") && has("toggle")) {
    const input = childEls(el).find((c) => c.tag === "input");
    const siblings = parent ? childEls(parent).filter((c) => classesOf(c).includes("btn-check")) : [el];
    const shared = (c: string) => siblings.every((s) => classesOf(s).includes(c));
    const props: [string, string][] = [];
    const ngProps: [string, string][] = [];
    for (const [c, k, v] of [["toggle-outline", "variant", "outline"], ["btn-sm", "size", "sm"], ["btn-lg", "size", "lg"]] as const) {
      if (has(c)) ngProps.push([k, v]);
      if (has(c) && !shared(c)) props.push([k, v]);
    }
    if (input) props.unshift(["value", attr(input, "value") ?? ""]);
    const inputAttrs = input ? input.attrs.filter(([n]) => ["aria-label", "id"].includes(n)) : [];
    return base("ToggleGroupItem", ["btn", "toggle", "toggle-outline", "btn-check", "btn-sm", "btn-lg"], {
      props,
      attrs: [...without(el.attrs), ...inputAttrs],
      bools: input && hasAttr(input, "disabled") ? ["disabled"] : [],
      children: el.children.filter((c) => c !== input),
      ng: { props: ngProps, bools: [], attrs: without(el.attrs), children: el.children },
    });
  }
  if (has("toggle-group")) {
    const items = childEls(el).filter((c) => classesOf(c).includes("btn-check"));
    const inputs = items.map((i) => childEls(i).find((c) => c.tag === "input")).filter((i): i is El => Boolean(i));
    const multiple = inputs.some((i) => attr(i, "type") === "checkbox");
    const checked = inputs.filter((i) => hasAttr(i, "checked")).map((i) => attr(i, "value") ?? "");
    const shared = (c: string) => items.length > 0 && items.every((i) => classesOf(i).includes(c));
    const props: [string, string][] = [["type", multiple ? "multiple" : "single"]];
    const exprProps: [string, string][] = [];
    if (shared("toggle-outline")) props.push(["variant", "outline"]);
    if (shared("btn-sm")) props.push(["size", "sm"]);
    if (shared("btn-lg")) props.push(["size", "lg"]);
    if (multiple && checked.length) exprProps.push(["defaultValue", `[${checked.map((v) => JSON.stringify(v).replace(/"/g, "'")).join(", ")}]`]);
    if (!multiple && checked.length) props.push(["defaultValue", checked[0]]);
    // Spacing: .btn-group joins the items (spacing 0); --sb-toggle-group-spacing sets any other step.
    const spacingVar = /--sb-toggle-group-spacing:\s*([\d.]+);?\s*/;
    const style = attr(el, "style") ?? "";
    const spacing = has("btn-group") ? "0" : style.match(spacingVar)?.[1];
    const spacingProps: [string, string][] = spacing !== undefined ? [["spacing", spacing]] : [];
    const restStyle = style.replace(spacingVar, "").trim();
    const attrs = without(el.attrs, "role", "style").concat(restStyle ? [["style", restStyle]] : []);
    return base("ToggleGroup", ["btn-group", "toggle-group"], {
      props,
      exprProps: [...spacingProps, ...exprProps],
      attrs,
      ng: { props: [], exprProps: spacingProps },
    });
  }
  if (has("btn-group") || has("btn-group-vertical")) {
    return base("ButtonGroup", ["btn-group", "btn-group-vertical"], {
      props: has("btn-group-vertical") ? [["orientation", "vertical"]] : [],
      attrs: without(el.attrs, "role"),
    });
  }
  if (has("btn-group-separator")) {
    return base("ButtonGroupSeparator", ["btn-group-separator"], { attrs: without(el.attrs, "role", "aria-orientation") });
  }
  if (has("btn-group-text")) return base("ButtonGroupText", ["btn-group-text"]);

  // Input Group
  if (has("input-group")) return base("InputGroup", ["input-group"], { attrs: without(el.attrs, "role") });
  if (has("input-group-text")) {
    const align = has("input-group-text-block-start") ? "block-start" : has("input-group-text-block-end") ? "block-end" : null;
    return base("InputGroupAddon", ["input-group-text", "input-group-text-block-start", "input-group-text-block-end"], {
      props: align ? [["align", align]] : [],
    });
  }

  // Field
  if (el.tag === "fieldset" && has("field-set")) return base("FieldSet", ["field-set"]);
  if (el.tag === "legend" && has("field-legend")) {
    return base("FieldLegend", ["field-legend", "field-legend-label"], {
      props: has("field-legend-label") ? [["variant", "label"]] : [],
    });
  }
  if (has("field-group")) return base("FieldGroup", ["field-group"]);
  if (has("form-field")) {
    return base("Field", ["form-field", "form-field-horizontal"], {
      props: has("form-field-horizontal") ? [["orientation", "horizontal"]] : [],
      attrs: without(el.attrs, "role"),
    });
  }
  if (has("form-field-content")) return base("FieldContent", ["form-field-content"]);
  const inField = parentHas("form-field") || parentHas("form-field-content") || parentHas("field-set");
  if (el.tag === "label" && has("form-label") && inField) return base("FieldLabel", ["form-label"]);
  if (has("field-title")) return base("FieldTitle", ["field-title"]);
  if (has("form-text") && inField) return base("FieldDescription", ["form-text"]);
  if (has("field-separator")) {
    const span = childEls(el).find((c) => c.tag === "span");
    return base("FieldSeparator", ["field-separator"], { children: span ? span.children : [] });
  }
  if (has("field-error")) return base("FieldError", ["field-error"], { attrs: without(el.attrs, "role") });

  // Textarea, Native Select
  if (el.tag === "textarea" && has("form-control")) return base("Textarea", ["form-control"]);
  if (el.tag === "select" && has("form-control")) {
    const size: [string, string][] = has("form-control-sm") ? [["size", "sm"]] : [];
    return base("NativeSelect", ["form-control", "form-control-sm"], {
      props: size,
      ng: { props: has("form-control-sm") ? [["controlSize", "sm"]] : [] },
    });
  }
  if (el.tag === "option" && parent && (parent.tag === "select" || parent.tag === "optgroup")) return base("NativeSelectOption", []);
  if (el.tag === "optgroup") return base("NativeSelectOptGroup", []);

  // Radio Group
  if (has("radio-group")) {
    const checked = findAll(el.children, (c) => c.tag === "input" && classesOf(c).includes("radio") && hasAttr(c, "checked"))[0];
    return base("RadioGroup", ["radio-group"], {
      props: checked ? [["defaultValue", attr(checked, "value") ?? ""]] : [],
      attrs: without(el.attrs, "role"),
      ng: { props: [] },
    });
  }
  if (el.tag === "input" && has("radio")) {
    return base("RadioGroupItem", ["radio"], {
      attrs: without(el.attrs, "type", "name", "checked"),
      ng: { attrs: [["type", "radio"], ...without(el.attrs, "type")] },
    });
  }

  // Slider: <div class="form-range"><input type="range" class="form-range-input" …></div>
  if (has("form-range")) {
    const input = childEls(el).find((c) => c.tag === "input");
    if (input) {
      const exprProps: [string, string][] = [];
      const value = attr(input, "value");
      if (value !== undefined) exprProps.push(["defaultValue", literal(value)]);
      for (const [n, dflt] of [["min", "0"], ["max", "100"], ["step", "1"]] as const) {
        const v = attr(input, n);
        if (v !== undefined && v !== dflt) exprProps.push([n, literal(v)]);
      }
      const rest = input.attrs.filter(([n]) => !["type", "class", "min", "max", "step", "value"].includes(n));
      return base("Slider", ["form-range"], {
        exprProps,
        attrs: [...without(el.attrs), ...rest.filter(([n]) => n !== "disabled")],
        bools: hasAttr(input, "disabled") ? ["disabled"] : [],
        children: [],
      });
    }
  }

  if ((el.tag === "button" || el.tag === "a") && has("btn")) {
    const variant = has("btn-outline") ? "outline" : has("btn-text") ? "ghost" : has("btn-link") ? "link"
      : has("theme-secondary") ? "secondary" : has("theme-danger") ? "destructive" : "default";
    const size = has("btn-icon") ? (has("btn-sm") ? "icon-sm" : has("btn-lg") ? "icon-lg" : "icon")
      : has("btn-sm") ? "sm" : has("btn-lg") ? "lg" : "default";
    const props: [string, string][] = [];
    if (variant !== "default") props.push(["variant", variant]);
    if (size !== "default") props.push(["size", size]);
    return base("Button", ["btn", "btn-solid", "btn-outline", "btn-text", "btn-link", "btn-icon", "btn-sm", "btn-lg", "theme-primary", "theme-secondary", "theme-danger"], {
      props,
      asChild: el.tag === "a",
    });
  }
  if ((el.tag === "span" || el.tag === "a") && has("badge")) {
    const variant = has("badge-outline") ? "outline" : has("theme-secondary") ? "secondary" : has("theme-danger") ? "destructive" : "default";
    return base("Badge", ["badge", "badge-outline", "theme-primary", "theme-secondary", "theme-danger"], {
      props: variant === "default" ? [] : [["variant", variant]],
      asChild: el.tag === "a",
    });
  }
  const simple: [string, string][] = [
    ["card", "Card"], ["card-header", "CardHeader"], ["card-title", "CardTitle"], ["card-description", "CardDescription"],
    ["card-action", "CardAction"], ["card-body", "CardContent"], ["card-footer", "CardFooter"],
    ["alert-title", "AlertTitle"], ["alert-heading", "AlertTitle"], ["alert-description", "AlertDescription"],
  ];
  for (const [c, comp] of simple) if (has(c)) return base(comp, [c]);
  if (has("alert")) {
    const m = base("Alert", ["alert", "theme-danger"], { props: has("theme-danger") ? [["variant", "destructive"]] : [] });
    m.attrs = m.attrs.filter(([n, v]) => !(n === "role" && v === "alert"));
    return m;
  }
  if (el.tag === "input" && has("form-control")) return base("Input", ["form-control"]);
  if (el.tag === "label" && (has("form-label") || cls.length === 0)) return base("Label", ["form-label"]);
  if (el.tag === "input" && has("check")) {
    const checked = el.attrs.some(([n]) => n === "checked");
    return base("Checkbox", ["check"], { attrs: without(el.attrs, "type", "checked"), checked });
  }
  if (has("switch")) {
    const input = el.children.find((c): c is Extract<Node, { type: "el" }> => c.type === "el" && c.tag === "input");
    if (input) {
      const size = has("switch-sm") ? "sm" : has("switch-lg") ? "lg" : null;
      return base("Switch", ["switch", "switch-sm", "switch-lg"], {
        props: size ? [["size", size]] : [],
        attrs: without(input.attrs, "type", "role", "checked"),
        checked: input.attrs.some(([n]) => n === "checked"),
        children: [],
      });
    }
  }
  return null;
}

// ---------------------------------------------------------------------------
// Serializers
// ---------------------------------------------------------------------------

const JSX_ATTRS: Record<string, string> = {
  class: "className", for: "htmlFor", tabindex: "tabIndex", readonly: "readOnly", autocomplete: "autoComplete",
  autofocus: "autoFocus", maxlength: "maxLength", minlength: "minLength", crossorigin: "crossOrigin",
  colspan: "colSpan", rowspan: "rowSpan", inputmode: "inputMode", spellcheck: "spellCheck",
  "stroke-width": "strokeWidth", "stroke-linecap": "strokeLinecap", "stroke-linejoin": "strokeLinejoin",
  "fill-rule": "fillRule", "clip-rule": "clipRule",
};

function styleObject(css: string): string {
  const entries = css.split(";").map((d) => d.trim()).filter(Boolean).map((d) => {
    const i = d.indexOf(":");
    return `${d.slice(0, i).trim().replace(/-([a-z])/g, (_, c: string) => c.toUpperCase())}: ${JSON.stringify(d.slice(i + 1).trim())}`;
  });
  return `{{ ${entries.join(", ")} }}`;
}

function attrString(attrs: Attr[], fw: Framework | "html", formField = false): string {
  return attrs
    .map(([name, value]) => {
      if (fw !== "react") return value === null ? ` ${name}` : ` ${name}="${value}"`;
      if (name === "style" && value !== null) return ` style=${styleObject(value)}`;
      let n = JSX_ATTRS[name] ?? name;
      if (formField && name === "value") n = "defaultValue";
      if (formField && name === "checked") n = "defaultChecked";
      return value === null ? ` ${n}` : ` ${n}="${value}"`;
    })
    .join("");
}

const classAttr = (classes: string[]): Attr[] => (classes.length ? [["class", classes.join(" ")]] : []);

function serialize(nodes: Node[], fw: Framework, used: Set<string>, parent: El | null = null): string {
  return nodes
    .map((node) => {
      if (node.type === "text") return node.value;
      if (node.type === "comment") return fw === "react" ? `{/*${node.value}*/}` : `<!--${node.value}-->`;
      const m = map(node, parent);
      if (!m || (fw === "angular" && "plain" in COMPONENTS[m.comp].angular)) {
        if (m && fw !== "angular") used.add(m.comp);
        const formField = ["input", "select", "textarea"].includes(node.tag);
        const attrs = attrString(node.attrs, fw, formField);
        const isVoid = VOID.has(node.tag.toLowerCase());
        if (isVoid) return fw === "react" ? `<${node.tag}${attrs} />` : `<${node.tag}${attrs}>`;
        return `<${node.tag}${attrs}>${serialize(node.children, fw, used, node)}</${node.tag}>`;
      }
      used.add(m.comp);
      return fw === "angular" ? angularElement(m, used, node) : componentElement(m, fw, used, node);
    })
    .join("");
}

const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

function componentElement(m: Mapped, fw: "react" | "vue", used: Set<string>, node: El): string {
  const name = (k: string) => (fw === "vue" ? kebab(k) : k);
  const props = m.props.map(([k, v]) => ` ${name(k)}="${v}"`).join("");
  const exprs = (m.exprProps ?? []).map(([k, v]) => (fw === "react" ? ` ${k}={${v}}` : ` :${kebab(k)}="${v}"`)).join("");
  const bools = (m.bools ?? []).map((b) => ` ${name(b)}`).join("");
  const checked = m.checked ? (fw === "react" ? " defaultChecked" : " default-checked") : "";
  const children = serialize(m.children, fw, used, node);
  if (m.asChild && fw === "react") {
    // <Button asChild><a href="…">…</a></Button>
    const inner = `<${m.tag}${attrString([...classAttr(m.classes), ...m.attrs], fw)}>${children}</${m.tag}>`;
    return `<${m.comp}${props} asChild>${inner}</${m.comp}>`;
  }
  const as = m.asChild ? ` as="${m.tag}"` : "";
  const formField = ["Input", "Textarea", "NativeSelect"].includes(m.comp);
  const attrs = attrString([...classAttr(m.classes), ...m.attrs], fw, formField);
  const open = `<${m.comp}${props}${exprs}${as}${attrs}${bools}${checked}`;
  return m.children.length || children.trim() ? `${open}>${children}</${m.comp}>` : `${open} />`;
}

function angularElement(m: Mapped, used: Set<string>, node: El): string {
  const info = COMPONENTS[m.comp];
  const props = (m.ng?.props ?? m.props).map(([k, v]) => ` ${k}="${v}"`).join("");
  const exprs = (m.ng?.exprProps ?? m.exprProps ?? []).map(([k, v]) => ` [${k === "defaultValue" ? "value" : k}]="${v.replace(/"/g, "'")}"`).join("");
  const bools = (m.ng?.bools ?? m.bools ?? []).map((b) => ` [${b === "defaultPressed" ? "pressed" : b}]="true"`).join("");
  const attrs0 = m.ng?.attrs ?? m.attrs;
  const children = serialize(m.ng?.children ?? m.children, "angular", used, node);
  if ("directive" in info.angular) {
    const typeAttr: Attr[] = m.comp === "Checkbox" ? [["type", "checkbox"]] : [];
    const attrs = attrString([...typeAttr, ...classAttr(m.classes), ...attrs0], "angular");
    const checked = m.checked ? " checked" : "";
    const open = `<${m.tag} ${info.angular.directive}${props}${exprs}${attrs}${bools}${checked}>`;
    return VOID.has(m.tag) ? open : `${open}${children}</${m.tag}>`;
  }
  const tag = "element" in info.angular ? info.angular.element : m.tag;
  if (m.comp === "Switch" || m.comp === "Slider") {
    // Inner-input attributes become component inputs.
    const renamed: Attr[] = attrs0.map(([n, v]) => [n === "id" ? "inputId" : n === "aria-label" ? "ariaLabel" : n, v]);
    const checked = m.checked ? ` [checked]="true"` : "";
    return `<${tag}${props}${exprs}${attrString([...classAttr(m.classes), ...renamed], "angular")}${bools}${checked} />`;
  }
  return `<${tag}${props}${exprs}${attrString([...classAttr(m.classes), ...attrs0], "angular")}${bools}>${children}</${tag}>`;
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

export interface FrameworkSnippets {
  react: string;
  vue: string;
  angular: string;
  /** Component names used, e.g. ["Button", "Card", …]. */
  components: string[];
  /** The pieces, for embedding in a larger file. */
  parts: {
    reactImports: string[];
    reactMarkup: string;
    vueImports: string[];
    vueMarkup: string;
    angularImports: string[];
    angularNames: string[];
    angularMarkup: string;
  };
}

function importLines(used: Set<string>, fw: Framework): string[] {
  const byModule = new Map<string, string[]>();
  for (const comp of Object.keys(COMPONENTS)) {
    if (!used.has(comp)) continue;
    const info = COMPONENTS[comp];
    const names = byModule.get(info.module) ?? [];
    if (fw === "angular" && !info.angularImport) continue;
    names.push(fw === "angular" ? info.angularImport : comp);
    byModule.set(info.module, names);
  }
  return [...byModule].map(([mod, names]) =>
    fw === "angular"
      ? `import { ${names.join(", ")} } from "./ui/${mod}";`
      : `import { ${names.join(", ")} } from "@/components/ui/${mod}";`,
  );
}

const indent = (s: string, n: number) => s.split("\n").map((l) => (l.trim() ? " ".repeat(n) + l : l)).join("\n");

/** Component usage for each framework, with imports. */
export function toFrameworks(html: string): FrameworkSnippets {
  const tree = parse(html.trim());
  const reactUsed = new Set<string>();
  const react = serialize(tree, "react", reactUsed);
  const vueUsed = new Set<string>();
  const vue = serialize(tree, "vue", vueUsed);
  const ngUsed = new Set<string>();
  const angular = serialize(tree, "angular", ngUsed);

  const reactImports = importLines(reactUsed, "react");
  const vueImports = importLines(vueUsed, "vue");
  const ngImports = importLines(ngUsed, "angular");
  const ngNames = Object.keys(COMPONENTS).filter((c) => ngUsed.has(c) && COMPONENTS[c].angularImport).map((c) => COMPONENTS[c].angularImport);

  return {
    react: reactImports.length ? `${reactImports.join("\n")}\n\n${react}` : react,
    vue: vueImports.length
      ? `<script setup lang="ts">\n${vueImports.join("\n")}\n</script>\n\n<template>\n${indent(vue, 2)}\n</template>`
      : `<template>\n${indent(vue, 2)}\n</template>`,
    angular: ngImports.length
      ? `<!-- In the component's .ts file:\n${ngImports.map((l) => `     ${l}`).join("\n")}\n     @Component({ imports: [${ngNames.join(", ")}], … }) -->\n${angular}`
      : angular,
    components: Object.keys(COMPONENTS).filter((c) => reactUsed.has(c)),
    parts: {
      reactImports,
      reactMarkup: react,
      vueImports,
      vueMarkup: vue,
      angularImports: ngImports,
      angularNames: ngNames,
      angularMarkup: angular,
    },
  };
}

/** Just the markup, no imports (for short inline usage like tables). */
export function usageOnly(html: string, fw: Framework): string {
  return serialize(parse(html.trim()), fw, new Set(), null);
}

/** Registry components (by module name, e.g. "input") that the markup uses. */
export function componentsIn(html: string): string[] {
  const used = new Set<string>();
  serialize(parse(html.trim()), "react", used, null);
  return [...new Set([...used].map((c) => COMPONENTS[c].module))];
}

/** Plain JSX (no component mapping), for snippets that aren't component examples. */
export function htmlToJsx(html: string): string {
  const plain = (nodes: Node[]): string =>
    nodes
      .map((n) => {
        if (n.type === "text") return n.value;
        if (n.type === "comment") return `{/*${n.value}*/}`;
        const attrs = attrString(n.attrs, "react", ["input", "select", "textarea"].includes(n.tag));
        return VOID.has(n.tag.toLowerCase()) ? `<${n.tag}${attrs} />` : `<${n.tag}${attrs}>${plain(n.children)}</${n.tag}>`;
      })
      .join("");
  return plain(parse(html.trim()));
}

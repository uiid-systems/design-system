"use client";

import { paletteClassName } from "@uiid/tokens";
import { cx, definedProps, prepareComponentProps } from "@uiid/utils";

import { Field } from "../field/field";
import { FieldControl } from "../field/subcomponents";
import { hasInputSlots, isInputDisabled } from "../input/input.utils";
import { InputWrapper } from "../input/subcomponents";
import { TEXTAREA_DEFAULT_ROWS } from "./textarea.constants";
import type { TextareaProps } from "./textarea.types";
import { textareaVariants } from "./textarea.variants";

import styles from "./textarea.module.css";

export const Textarea = ({
  label,
  description,
  action,
  required,
  name,
  size,
  resize,
  w,
  variant,
  color,
  rows = TEXTAREA_DEFAULT_ROWS,
  before,
  after,
  id,
  value,
  defaultValue,
  autoFocus,
  disabled,
  onValueChange,
  FieldProps,
  className,
  ref,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ...props
}: TextareaProps) => {
  /* With a slot, the wrapper paints the surface and takes the props that shape
     it. The textarea drops its own surface but keeps its tier for font-size and
     padding, and its resize. */
  const hasSlots = hasInputSlots({ before, after });

  /* `w` sizes the field root and whichever element wears the surface: the
     wrapper with a slot, the bare `<textarea>` without one. */
  const textareaProps = prepareComponentProps({
    componentName: "textarea",
    styleProps: ["w"],
    props: { ...props, w: hasSlots ? undefined : w },
  });

  return (
    <Field
      {...FieldProps}
      {...definedProps({
        name,
        label,
        description,
        action,
        required,
        disabled,
        size,
        w,
      })}
    >
      <InputWrapper
        orientation="vertical"
        before={before}
        after={after}
        size={size}
        w={w}
        variant={variant}
        color={color}
        disabled={isInputDisabled(disabled, props["aria-disabled"])}
      >
        {/*
          `id`, `value`, `defaultValue`, `autoFocus` and `disabled` must reach
          FieldControl itself, not the render element: it reads them to wire the
          label, track filled and focused state, and register the value for
          validation. `aria-describedby` and `aria-invalid` go to it too: it
          merges them with the field's, where the render element's would replace
          them. Anything left in `props` is DOM-only and rides the render
          `<textarea>`.
        */}
        <FieldControl
          data-slot="textarea"
          id={id}
          name={name}
          value={value}
          defaultValue={defaultValue}
          autoFocus={autoFocus}
          disabled={disabled}
          required={required}
          onValueChange={onValueChange}
          aria-describedby={ariaDescribedBy}
          aria-invalid={ariaInvalid}
          className={cx(
            hasSlots
              ? cx(styles["textarea-inner"], textareaVariants({ size, resize }))
              : cx(
                  styles["textarea"],
                  textareaVariants({ size, resize, variant }),
                  paletteClassName(color, styles["color"]),
                ),
            className,
          )}
          render={<textarea ref={ref} rows={rows} {...textareaProps} />}
        />
      </InputWrapper>
    </Field>
  );
};
Textarea.displayName = "Textarea";

"use client";

import { definedProps, hasTrigger } from "@uiid/utils";

import { composeOpenChange } from "../shared/compose-open-change";
import type { PopoverProps } from "./popover.types";
import {
  PopoverRoot,
  PopoverTrigger,
  PopoverPortal,
  PopoverBackdrop,
  PopoverPositioner,
  PopoverPopup,
} from "./subcomponents";

export const Popover = ({
  trigger,
  open,
  defaultOpen,
  onOpenChange,
  modal,
  backdrop,
  spotlight,
  title,
  description,
  action,
  footer,
  RootProps,
  TriggerProps,
  PortalProps,
  BackdropProps,
  PositionerProps,
  PopupProps,
  children,
}: PopoverProps) => {
  // A popover that opens on hover comes and goes with the pointer, so it only
  // dims the page when asked to.
  const hasBackdrop = backdrop ?? !TriggerProps?.openOnHover;
  // Top-level `modal` wins over `RootProps.modal`, as on the root below.
  const isModal = (modal ?? RootProps?.modal) === true;

  return (
    <PopoverRoot
      {...RootProps}
      {...definedProps({ open, defaultOpen, modal })}
      onOpenChange={composeOpenChange(RootProps?.onOpenChange, onOpenChange)}
    >
      {hasTrigger(trigger, TriggerProps?.render) && (
        <PopoverTrigger {...TriggerProps}>{trigger}</PopoverTrigger>
      )}
      <PopoverPortal {...PortalProps}>
        {hasBackdrop && (
          <PopoverBackdrop
            data-modal={isModal ? "" : undefined}
            {...BackdropProps}
            {...definedProps({ spotlight })}
          />
        )}
        <PopoverPositioner {...PositionerProps}>
          <PopoverPopup
            {...PopupProps}
            {...definedProps({ title, description, action, footer })}
          >
            {children}
          </PopoverPopup>
        </PopoverPositioner>
      </PopoverPortal>
    </PopoverRoot>
  );
};
Popover.displayName = "Popover";

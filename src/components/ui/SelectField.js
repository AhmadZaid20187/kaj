"use client";

import { Label, ListBox, Select } from "@heroui/react";

// A list to choose one thing from. options is [{ id, label }]. The secondary look is
// for white boxes, and the primary look is for the gray page.
export default function SelectField({ label, value, onChange, options, variant = "secondary" }) {
  return (
    <Select value={value} onChange={onChange} fullWidth variant={variant}>
      <Label>{label}</Label>
      <Select.Trigger>
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover>
        <ListBox>
          {options.map((option) => (
            <ListBox.Item key={option.id} id={option.id} textValue={option.label}>
              {option.label}
              <ListBox.ItemIndicator />
            </ListBox.Item>
          ))}
        </ListBox>
      </Select.Popover>
    </Select>
  );
}

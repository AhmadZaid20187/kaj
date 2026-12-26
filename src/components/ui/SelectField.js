"use client";

import { Label, ListBox, Select } from "@heroui/react";

// A list to choose one thing from. options is [{ id, label }].
export default function SelectField({ label, value, onChange, options }) {
  return (
    <Select value={value} onChange={onChange} fullWidth variant="secondary">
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

"use client";

import { Controller, Control } from "react-hook-form";
import { Input } from "@/components/ui/input";
import {
  Field,
  FieldError,
  FieldLabel,
  FieldDescription
} from "@/components/ui/field";

interface BaseInputProps {
  name: string;
  control: Control<any>;
  label: string;
  type?: string;
  placeholder?: string;
  description?: string;
  disabled?: boolean;
}

export function BaseInput({
  name,
  control,
  label,
  type = "text",
  placeholder,
  disabled = false,
}: BaseInputProps) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={name}>{label}</FieldLabel>
          <Input
            {...field}
            id={name}
            type={type}
            placeholder={placeholder}
            disabled={disabled}
            aria-invalid={fieldState.invalid}
            className={`${
              fieldState.invalid
                ? "border-destructive focus-visible:ring-destructive"
                : ""
            }`}
          />
          {fieldState.invalid && ( <FieldError errors={[fieldState.error]} />)}
        </Field>
      )}
    />
  );
}

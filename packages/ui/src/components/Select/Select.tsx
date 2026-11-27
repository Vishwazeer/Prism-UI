import * as RSelect from '@radix-ui/react-select';
import { forwardRef, type ReactNode } from 'react';
import { cx } from '../../internal/cx';
import { CheckIcon, ChevronDownIcon } from '../../internal/icons';
import { Field, useFieldIds } from '../Field/Field';
import styles from './Select.module.css';

export interface SelectOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export interface SelectProps {
  label: ReactNode;
  options: SelectOption[];
  /** Controlled value. */
  value?: string;
  /** Uncontrolled initial value. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  hint?: ReactNode;
  error?: ReactNode;
  disabled?: boolean;
  required?: boolean;
  /** Form field name; a hidden native select is rendered for form submission. */
  name?: string;
  size?: 'sm' | 'md' | 'lg';
  hideLabel?: boolean;
  id?: string;
  className?: string;
}

/**
 * A single-choice dropdown for short, known lists (under ~15 options).
 * For long or searchable lists use `Combobox`. Built on Radix Select: arrow keys,
 * typeahead, Home/End and Escape all work.
 */
export const Select = forwardRef<HTMLButtonElement, SelectProps>(function Select(
  {
    label,
    options,
    value,
    defaultValue,
    onValueChange,
    placeholder = 'Select…',
    hint,
    error,
    disabled,
    required,
    name,
    size = 'md',
    hideLabel,
    id,
    className,
  },
  ref,
) {
  const ids = useFieldIds(id, hint, error);
  return (
    <Field
      label={label}
      htmlFor={ids.controlId}
      hint={hint}
      error={error}
      hintId={ids.hintId}
      errorId={ids.errorId}
      required={required}
      hideLabel={hideLabel}
      className={className}
    >
      <RSelect.Root
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        disabled={disabled}
        required={required}
        name={name}
      >
        <RSelect.Trigger
          ref={ref}
          id={ids.controlId}
          className={cx(styles.trigger, styles[size], error && styles.invalid)}
          aria-invalid={error ? true : undefined}
          aria-describedby={ids.describedBy}
        >
          <RSelect.Value placeholder={placeholder} />
          <RSelect.Icon className={styles.chevron}>
            <ChevronDownIcon />
          </RSelect.Icon>
        </RSelect.Trigger>
        <RSelect.Portal>
          <RSelect.Content className={styles.content} position="popper" sideOffset={4}>
            <RSelect.Viewport className={styles.viewport}>
              {options.map((o) => (
                <RSelect.Item key={o.value} value={o.value} disabled={o.disabled} className={styles.item}>
                  <RSelect.ItemText>{o.label}</RSelect.ItemText>
                  <RSelect.ItemIndicator className={styles.indicator}>
                    <CheckIcon size={14} />
                  </RSelect.ItemIndicator>
                </RSelect.Item>
              ))}
            </RSelect.Viewport>
          </RSelect.Content>
        </RSelect.Portal>
      </RSelect.Root>
    </Field>
  );
});

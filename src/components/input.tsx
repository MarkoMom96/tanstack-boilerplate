import { Field as BaseUiField } from '@base-ui/react/field'
import { Input } from '@base-ui/react/input'
import { type ReactElement } from 'react'
import { cn } from 'tailwind-variants'

//PRIMITIVES
const TextInputRoot = ({ className, ...rest }: BaseUiField.Root.Props) => {
  return (
    <BaseUiField.Root
      className={cn('flex flex-col gap-1 data-disabled:opacity-50', className)}
      {...rest}
    />
  )
}

const TextInputLabel = ({ className, ...rest }: BaseUiField.Label.Props) => {
  return (
    <BaseUiField.Label
      className={cn('text-sm font-medium text-neutral-200', className)}
      {...rest}
    />
  )
}

const TextInputDescription = ({
  className,
  ...rest
}: BaseUiField.Description.Props) => {
  return (
    <BaseUiField.Description
      className={cn('text-sm text-neutral-400', className)}
      {...rest}
    />
  )
}

const TextInputError = ({ className, ...rest }: BaseUiField.Error.Props) => {
  return (
    <BaseUiField.Error
      className={cn('text-sm text-destructive', className)}
      match={true}
      render={(props) => <p {...props}>{props.children}</p>}
      {...rest}
    />
  )
}

const TextInputControl = ({ className, ...rest }: Input.Props) => {
  return (
    <Input
      className={cn(
        'h-10 w-full rounded-md border-2 pl-3 text-base text-neutral-200 focus:border-primary-500 focus:-outline-offset-1 focus:outline-none data-invalid:border-destructive',
        className
      )}
      {...rest}
    />
  )
}

//COMPONENTS

// Full text input with optional icon
type TextInputProps = {
  label: string
  description?: string
  error?: string
  icon?: ReactElement<SVGElement>
} & Input.Props &
  Pick<BaseUiField.Root.Props, 'touched' | 'dirty' | 'invalid'>

export function TextInput({
  label,
  description,
  icon,
  disabled,
  error,
  className,
  touched,
  dirty,
  invalid,
  ...rest
}: TextInputProps) {
  return (
    <TextInputRoot
      disabled={disabled}
      invalid={invalid}
      touched={touched}
      dirty={dirty}
      name={rest.name}
    >
      <TextInputLabel>{label}</TextInputLabel>
      <div className='relative'>
        <TextInputControl
          className={cn(icon && 'pl-10', className)}
          {...rest}
        />
        {icon && (
          <div className='absolute top-1/2 left-2 -translate-y-1/2 text-neutral-400 [&_*:not([class*="size-"])]:size-6'>
            {icon}
          </div>
        )}
      </div>
      {error && <TextInputError>{error}</TextInputError>}
      {description && !error && (
        <TextInputDescription>{description}</TextInputDescription>
      )}
    </TextInputRoot>
  )
}

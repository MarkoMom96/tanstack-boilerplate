import { tv, type VariantProps } from 'tailwind-variants'
import { Button as BaseUiButton } from '@base-ui/react/button'

/* 

focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:aria-invalid:border-destructive/50 rounded-lg border border-transparent bg-clip-padding text-sm font-medium focus-visible:ring-3 aria-invalid:ring-3 [&_svg:not([class*='size-'])]:size-4 inline-flex items-center justify-center whitespace-nowrap transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none shrink-0 [&_svg]:shrink-0 outline-none group/button select-none
*/

const buttonVariants = tv({
  base: 'relative inline-flex w-full max-w-fit items-center justify-center gap-2 rounded-md bg-clip-padding text-sm font-medium shadow-md outline-inherit transition-all duration-300 select-none hover:cursor-pointer focus-visible:outline-1 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg:not([class*="size-"])]:size-4',
  variants: {
    variant: {
      default: 'border-0',
      outline: 'border-2',
      ghost: 'border-0 shadow-none'
    },
    color: {
      primary: '',
      secondary: '',
      destructive: ''
    },
    size: {
      default: 'h-8 px-3',
      sm: 'h-7 px-2 text-xs',
      icon: 'size-8 min-w-8 rounded-full [&_svg:not([class*="size-"])]:size-4'
    }
  },
  compoundVariants: [
    {
      variant: 'default',
      color: 'primary',
      className:
        'bg-primary-500 text-white outline-primary-500 hover:bg-primary-600'
    },
    {
      variant: 'default',
      color: 'secondary',
      className:
        'bg-secondary-500 text-white outline-secondary-500 hover:bg-secondary-600'
    },
    {
      variant: 'default',
      color: 'destructive',
      className:
        'bg-destructive-500 outline-destructive-500 hover:bg-destructive-600 text-white'
    },
    {
      variant: 'outline',
      color: 'primary',
      className: 'border-primary-500 text-primary-500 hover:bg-primary-500/15'
    },
    {
      variant: 'outline',
      color: 'secondary',
      className:
        'border-secondary-500 text-secondary-500 hover:bg-secondary-500/15'
    },
    {
      variant: 'outline',
      color: 'destructive',
      className: 'border-red-500 text-red-500 hover:bg-red-500/15'
    },
    {
      variant: 'ghost',
      color: 'primary',
      className: 'text-primary-500 hover:bg-primary-500/15'
    },
    {
      variant: 'ghost',
      color: 'secondary',
      className: 'text-secondary-500 hover:bg-secondary-500/15'
    },
    {
      variant: 'ghost',
      color: 'destructive',
      className: 'text-red-500 hover:bg-red-500/15'
    }
  ],
  defaultVariants: {
    variant: 'default',
    size: 'default',
    color: 'primary'
  }
})

type ButtonProps = BaseUiButton.Props &
  VariantProps<typeof buttonVariants> & {
    className?: string // overriding the className props to avoid type errors, this will disable the function type for className from base-ui, u can use data attributes to achieve the same effect
  }

export const Button = ({
  children,
  variant,
  size,
  disabled,
  color,
  className,
  ...props
}: ButtonProps) => {
  return (
    <BaseUiButton
      className={buttonVariants({ variant, size, color, className })}
      {...props}
    >
      {children}
    </BaseUiButton>
  )
}

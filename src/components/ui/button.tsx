import type {ButtonHTMLAttributes,ReactNode} from 'react';
import {Slot} from '@radix-ui/react-slot';
import {cn} from '@/lib/utils';
export type ButtonVariant='primary'|'secondary'|'ghost';
export type ControlSize='sm'|'md'|'lg';
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>{variant?:ButtonVariant;size?:ControlSize;asChild?:boolean;fullWidth?:boolean}
export function Button({variant='primary',size='md',asChild=false,fullWidth=false,className,type='button',disabled,...props}:ButtonProps){
 const Comp=asChild?Slot:'button';
 return <Comp data-slot="button" data-variant={variant} data-size={size} className={cn('gai-button',fullWidth&&'gai-full',className)} {...(asChild?{'aria-disabled':disabled||undefined,tabIndex:disabled?-1:props.tabIndex,onClick:disabled?(e:React.MouseEvent)=>{e.preventDefault();e.stopPropagation();}:props.onClick}:{type,disabled})} {...props} {...(asChild&&disabled?{onClick:(e:React.MouseEvent)=>{e.preventDefault();e.stopPropagation();},tabIndex:-1,'aria-disabled':true}:{})}/>;
}
export function IconButton({label,children,size='md',className,...props}:Omit<ButtonProps,'children'|'asChild'|'fullWidth'|'variant'>&{label:string;children:ReactNode}){return <Button aria-label={label} title={label} variant="ghost" size={size} className={cn('gai-icon-button',className)} {...props}>{children}</Button>}

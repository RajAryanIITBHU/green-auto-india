import {ChevronDown} from 'lucide-react';
import {cn} from '@/lib/utils';

export const observatoryFilterLabels = ['All workstreams','All geographies','Reference year','Eligibility status','Quality grade'] as const;

type FilterDropdownProps = {
  label: string;
  value: string;
  options: readonly string[];
  optionCounts?: ReadonlyMap<string,number>;
  onChange?: (value: string) => void;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
};

export function FilterDropdown({label,value,options,optionCounts,onChange,disabled=false,loading=false,className}:FilterDropdownProps){
  return <div className={cn('gai-filter-dropdown',className)} aria-busy={loading}>
    <select aria-label={label} value={value} onChange={e=>onChange?.(e.target.value)} disabled={disabled||loading}>
      <option value="">{label}</option>
      {options.map(option=><option key={option} value={option}>{option==='unknown'?'Unspecified':option}{optionCounts?` (${optionCounts.get(option)??0})`:''}</option>)}
    </select>
    <ChevronDown size={14} aria-hidden="true"/>
  </div>;
}

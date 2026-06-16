export interface DatePicker{
  minDate?:Date,
  maxDate?:Date,
  startView?:StartView
}

export type StartView='month' | 'year' | 'multi-year'
import {Component, Input,Output, EventEmitter, OnChanges, SimpleChanges, OnInit} from '@angular/core';
import {FormBuilder,FormGroup,ReactiveFormsModule,Validators} from '@angular/forms';
import { FormConfiguration } from '../sharedModels/formConfiguration';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { NgSelectComponent } from '@ng-select/ng-select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ControllerServices } from '../../services/controller-services';

@Component({
  selector: 'app-shared-form',
  imports: [
    ReactiveFormsModule,
    CommonModule,
    MatInputModule,
    NgSelectComponent,
    MatDatepickerModule,
    MatFormFieldModule
  ],
  templateUrl: './shared-form.html',
  styleUrl: './shared-form.css',
})
export class SharedForm implements OnChanges , OnInit{

  @Input() fields: FormConfiguration[] = [];
  @Output() valueChanged = new EventEmitter<FormGroup>();
  @Input() formTitle: string = '';
  @Input() isVerticalForm: boolean = false;
  @Input() initialData?: any;

  form!: FormGroup;
  sortedFields: FormConfiguration[] = [];

  constructor(
    private fb: FormBuilder,
    private controllerServices: ControllerServices
  ) {}
ngOnInit(): void {
    this.form.valueChanges.subscribe(() => {
    this.valueChanged.emit(this.form);
  });
}
  ngOnChanges(changes: SimpleChanges): void {

    const fieldsReady = changes['fields'] && this.fields?.length;
    const dataReady = changes['initialData'];

    console.log("changes",changes)

    if (fieldsReady) {
      this.sortFields();
      this.buildForm();
      this.loadSelectOption();

      console.log("fieldsReadychanges",changes)
      console.log("fieldsReadychanges",this.fields)
    }

    if (this.form && dataReady && this.initialData) {
      console.log("initialData",changes)
      console.log("initialData2",this.initialData)

      this.form.patchValue(this.initialData, {
        emitEvent: false
      });
    }
  }

  buildForm() {
    const group: any = {};

    this.sortedFields.forEach(field => {

      let controlValue = field.value ?? '';

      if (field.type === 'checkbox') {
        controlValue = field.value ?? false;
      }

      const validators = [];

      if (field.required) validators.push(Validators.required);
      if (field.type === 'email') validators.push(Validators.email);
      if (field.min !== undefined) validators.push(Validators.min(field.min));
      if (field.max !== undefined) validators.push(Validators.max(field.max));
      if (field.minLength !== undefined) validators.push(Validators.minLength(field.minLength));
      if (field.maxLength !== undefined) validators.push(Validators.maxLength(field.maxLength));
      if (field.pattern !== undefined) validators.push(Validators.pattern(field.pattern));

      group[field.key] = [controlValue, validators];
    });

    this.form = this.fb.group(group);
    this.form.valueChanges.subscribe(() => {
  this.valueChanged.emit(this.form);
});
  }

  sortFields() {
    this.sortedFields = [...this.fields].sort(
      (a, b) => (a.order ?? 0) - (b.order ?? 0)
    );
  }

  isInvalid(fieldName: string): boolean {
    const control = this.form.get(fieldName);
    return !!(control && (control.touched || control.dirty) && control.invalid);
  }

  getInvalidMessage(field: any): string {
    const control = this.form.get(field.key);
    if (!control || !control.errors) return '';

    if (control.errors['required']) {
      return 'This field is required';
    }

    if (control.errors['min']) {
      return `Minimum value is ${field.min}`;
    }

    if (control.errors['max']) {
      return `Maximum value is ${field.max}`;
    }

    if (control.errors['email']) {
      return 'Invalid email format';
    }

    if (control.errors['minlength']) {
      return `Minimum value is ${field.minLength}`;
    }

    if (control.errors['maxlength']) {
      return `Maximum value is ${field.maxLength}`;
    }

    if (control.errors['matDatepickerMin']) {
      return `Date must be after ${field.datePicker?.minDate}`;
    }

    if (control.errors['matDatepickerMax']) {
      return `Date must be before ${field.datePicker?.maxDate}`;
    }

    return 'Invalid value';
  }

  getReletedFields(key: string) {
    const value = this.form.get(key)?.value;

    this.sortedFields.forEach(field => {
      if (field.dependancy?.dependsOn == key) {
        this.getReletedFieldValue(field, value);
      }
    });
  }

  getReletedFieldValue(field: FormConfiguration, value: any) {
    const op = field.option;

    if (op && op.controller && op.method) {
      this.controllerServices.request(
        op.controller,
        op.method,
        { payload: value }
      ).subscribe({
        next: res => {
          if (res.success && field.option) {
            field.option = {
              ...field.option,
              options: res.data
            };
          }
        },
        error: () => {
          console.log('something wrong happened while getting data');
        }
      });
    }
  }

loadSelectOption() {
  this.sortedFields.forEach(field => {

    if (field.type == 'select' && !field.dependancy) {
      const fieldOP = field.option;

      if (fieldOP && fieldOP.controller && fieldOP.method) {
        this.controllerServices.request(
          fieldOP.controller,
          fieldOP.method,
          {}
        ).subscribe({
          next: res => {
            if (res.success && field.option) {
              field.option = {
                ...field.option,
                options: res.data
              };

           
            }
          }
        });
      }
    }
  });
}
}
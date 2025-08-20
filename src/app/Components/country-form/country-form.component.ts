import { Component,OnInit } from '@angular/core';

import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CountryService } from '../../Services/country.service';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-country-form',
  standalone: false,
  templateUrl: './country-form.component.html',
  styleUrl: './country-form.component.css'
})
export class CountryFormComponent implements OnInit {
  countryForm!: FormGroup;
  isEditMode = false;
  countryId!: number;


  constructor(
    private fb: FormBuilder,
    private countryService: CountryService,
    private route: ActivatedRoute,
    private router: Router,
    private snackBar:MatSnackBar
  ) {}

  
  ngOnInit(): void {
   
     this.countryForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      code: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(5)]],
     })

    this.countryId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.countryId) {
      this.isEditMode = true;
      this.countryService.getCountryById(this.countryId).subscribe(country => {
        this.countryForm.patchValue(country);
      });
    }
  }

   onSubmit(): void {
    if (this.countryForm.invalid) return;

    console.log('Form submitted:', this.countryForm.value);
    if (this.isEditMode) {
      this.countryService.updateCountry(this.countryId, this.countryForm.value).subscribe({
        next: () => {
          this.snackBar.open('Country Updated successfully!', 'Close', { duration: 3000 });
          this.router.navigate(['/home']);
        },
        error: err => {
          this.snackBar.open(err.error || 'Failed to Update country', 'Close', { duration: 3000 });
        }
      });
    } else {
     this.countryService.addCountry({
        id: 0,
        ...this.countryForm.value,
        createdDate:Date,
        isDeleted:false,
      }).subscribe({
        next: () => {
          this.snackBar.open('Country added successfully!', 'Close', { duration: 3000 });
          this.router.navigate(['/home']);
        },
        error: err => {
          this.snackBar.open(err.error || 'Failed to add country', 'Close', { duration: 3000 });
        }
      });
    }
  }

  onCancel(): void {
    this.router.navigate(['/home']);
  }
}

import { Component,OnInit } from '@angular/core';

import { CountryService } from '../../Services/country.service';
import { MatDialog } from '@angular/material/dialog';
import { DeleteConfirmationDialogComponent } from '../delete-confirmation-dialog/delete-confirmation-dialog.component';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-country-list',
  standalone: false,
  templateUrl: './country-list.component.html',
  styleUrls: ['./country-list.component.css']
})
export class CountryListComponent implements OnInit{
  countries: any[] = [];
  searchTerm: string = '';
  filteredCountries: any[] = [];

  constructor(private countryService: CountryService,private dialog: MatDialog, private snackBar:MatSnackBar) {}

  ngOnInit(){
    this.loadCountries()
  }

  loadCountries(){
    this.countryService.getCountries().subscribe(data=>{
      this.countries=data.filter(c=> c.isDeleted == false);
      this.filteredCountries = [...this.countries];
      error:()=>{
        this.snackBar.open('Failed to Load Countries', 'Close', { duration: 3000 });
      }
    })
  }

  openDeleteDialog(country: any) {
  const dialogRef = this.dialog.open(DeleteConfirmationDialogComponent, {
    width: '350px',
    data: { id: country.id, name: country.name }
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result) {
      this.countryService.softDeleteCountry(country.id).subscribe({
        next: () => {
          this.snackBar.open('Country Deleted successfully!', 'Close', { duration: 3000 });
          this.loadCountries();
        },
        error: err => {
          this.snackBar.open(err.error || 'Failed to Delete country', 'Close', { duration: 3000 });
        }
        
      });
    }
  });
}

searchCountries() {
  if (!this.searchTerm.trim()) {
    this.filteredCountries = [...this.countries];
    return;
  }

  this.filteredCountries = this.countries.filter(country =>
    country.name.toLowerCase().includes(this.searchTerm.toLowerCase())
  );
}

  
}

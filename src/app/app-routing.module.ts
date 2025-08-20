import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CountryListComponent } from './Components/country-list/country-list.component';
import { CountryFormComponent } from './Components/country-form/country-form.component';
import { DeleteConfirmationDialogComponent } from './Components/delete-confirmation-dialog/delete-confirmation-dialog.component';

const routes: Routes = [
  {path : '',redirectTo:'/home', pathMatch: 'full'},
  {path: 'home', component:CountryListComponent},
  {path: 'Create',component:CountryFormComponent},
  {path: 'Update/:id',component:CountryFormComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

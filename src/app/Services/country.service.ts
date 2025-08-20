import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CountryService {

  private apiUrl = 'https://localhost:7240/api/Country';

  constructor(private http: HttpClient) { }

  getCountries(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getCountryById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }
  
  addCountry(country: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, country);
  }

  softDeleteCountry(id: number): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/softdelete/${id}`, {});
  }

  updateCountry(id: number, country: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, country);
  }
  
}

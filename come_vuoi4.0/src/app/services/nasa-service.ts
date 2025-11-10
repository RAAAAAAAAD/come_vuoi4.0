import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environment';
@Injectable({
providedIn: 'root'
})
export class NasaService {
constructor(private http: HttpClient) {}
getApod() {
return this.http.get(`https://api.nasa.gov/DONKI/CME?startDate=2017-01-03&endDate=2017-01-03&api_key=${environment.nasaKey}`);
}
}
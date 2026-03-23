import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'; // Imports HTTP client from main.ts
import { Observable } from 'rxjs'; // Imports observable for async

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  constructor(private httpClient:HttpClient) {} // Http in constructor to be called on start of app

  getShrekMovieData():Observable<any>{
    return this.httpClient.get('https://www.omdbapi.com/?apikey=3a763dbf&s=%27shrek%27'); // Gets .json data from the omdb website
  }
}

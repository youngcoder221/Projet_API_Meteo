import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  private apiKey = 'ee5a40aa4c86d0f7f41666e6099e3910';
  private apiUrl = 'https://api.openweathermap.org/data/2.5/weather';


  constructor(private readonly httpClientService: HttpClient) { }

  getWeather(cityName: string): Observable<any> {
    const url = `${this.apiUrl}?q=${cityName}&appid=${this.apiKey}&units=metric&lang=fr`;

    return this.httpClientService.get(url);

  }

}

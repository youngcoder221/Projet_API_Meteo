import { Component, OnInit } from '@angular/core';
import { WeatherService } from '../../services/weather.service';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-weather-card',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './weather-card.component.html',
  styleUrl: './weather-card.component.css',
  providers: [WeatherService],
})
export class WeatherCardComponent implements OnInit {


  cityName = 'Dakar';

  data  = {
    temp: '',
    feelslike: '',
    pressure: '',
    humidity: '',
    city: '',
    description: '',
    imageURL: '',
    

  }


  

constructor(private readonly weatherService: WeatherService) {}

  ngOnInit(): void {
      this.loadData();
  }


  loadData() {
    if (this.cityName) {
      this.weatherService.getWeather(this.cityName).subscribe({
        next: (data: any) => {

          this.data.temp = data.main.temp;
          this.data.feelslike = data.main.feels_like;
          this.data.pressure = data.main.pressure;
          this.data.humidity = data.main.humidity;
          this.data.city = data.name;
          this.data.imageURL = data.weather[0].icon;
          this.data.description = data.weather[0].description;
    


          console.log(data);
          
        },

        error: (err) => {
          console.log('Il y a une erreur ', err);

        },
      });
    }
  }
}

import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular/standalone';
import { IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle } from '@ionic/angular/standalone'; // Imports the card from ion
import { MovieService } from '../services/movie-service'; // Imports custom service

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle], // Adds custom imports from ion cards
})
export class HomePage {
  movies:any[]=[]; // Array to store movies

  constructor(private service:MovieService) {} 

  ionViewWillEnter(){
    this.service.getShrekMovieData().subscribe( // Watches the data that it gets from the .json file
      (data)=>{
        this.movies=data.Search; // Only adds "Search" from the json file
        console.log(this.movies); // For bug testing to see if they get recieved
      }
    );
  }
}

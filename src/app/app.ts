import { Component, signal } from '@angular/core'; 
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms'; 
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from 
'@angular/fire/firestore'; 
import { Router, RouterModule } from '@angular/router';
import { DailyComponent } from './daily/daily'; 
import { RabiesComponent } from './rabies/rabies'; 
import { WaterComponent } from './water/water'; 
@Component({ 
selector: 'app-root', 
standalone: true, 
imports: [CommonModule, FormsModule, RouterModule, DailyComponent, RabiesComponent, WaterComponent], 
templateUrl: './app.html', 
styleUrls: ['./app.css'] 
}) 
export class App { 
} 

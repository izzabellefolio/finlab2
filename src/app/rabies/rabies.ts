import { Component, signal } from '@angular/core'; 
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms'; 
import { Router, RouterModule } from '@angular/router';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from 
'@angular/fire/firestore'; 
@Component({ 
 selector: 'app-rabies', 
    standalone: true,
 imports: [CommonModule, FormsModule, RouterModule], 
 templateUrl: './rabies.html', 
 styleUrls: ['./rabies.css'] 
}) 
export class RabiesComponent {
 title = signal('APPDEV Angular with Firebase Demonstration on Rabies Cases'); 
 date = signal(''); 
 patientName = signal(''); 
 patientAge = signal(''); 
 patientGender = signal(''); 
 animalType = signal(''); 
 status = signal(''); 
 treatmentProvided = signal(''); 
 rabies_cases: any[] = []; 
 constructor(private firestore: Firestore) { 
 const rabies_casesCollection = collection(this.firestore, 'rabies_cases');  collectionData(rabies_casesCollection, { idField: 'id' }) 
 .subscribe(data => { 
 this.rabies_cases = data; // Assign to array so Angular detects changes  
 }); 
 } 
 addP() { 
 const date = this.date(); 
 const name = this.patientName(); 
 const age = this.patientAge(); 
 const gender = this.patientGender(); 
 const status = this.status(); 
 const treatP = this.treatmentProvided(); 
 if (date && name && age && gender && status && treatP) { 
 const rabies_casesCollection = collection(this.firestore, 'rabies_cases');  addDoc(rabies_casesCollection, { date, name, age, gender, status, treatP });  this.date.set(''); 
 this.patientName.set(''); 
 this.patientAge.set(''); 
 this.patientGender.set(''); 
 this.status.set(''); 
 this.treatmentProvided.set('') 
 } 
 } 
 deleteP(id: string) { 
 const rabies_casesCollectionDoc = doc(this.firestore, `rabies_cases/${id}`);  deleteDoc(rabies_casesCollectionDoc); 
 } 
 updateP(id: string, newDate: string, newName: string, newAge: string, newG: string, newS: string, newT: string) { 
 const rabies_casesCollectionDoc = doc(this.firestore, `rabies_cases/${id}`);  updateDoc(rabies_casesCollectionDoc, { date: newDate, name: newName, age: newAge, gender: newG, status: newS, treatP: newT}); 
 } 
}

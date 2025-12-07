import { Component, signal } from '@angular/core'; 
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms'; 
import { Router, RouterModule } from '@angular/router';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from 
'@angular/fire/firestore'; 
@Component({ 
 selector: 'app-daily', 
standalone: true,
 imports: [CommonModule, FormsModule, RouterModule], 
 templateUrl: './daily.html', 
 styleUrl: './daily.css' 
}) 
export class DailyComponent { 
 title = signal('APPDEV Angular with Firebase Demonstration on Health Management System'); 
 date = signal(''); 
 patientName = signal(''); 
 patientAge = signal(''); 
 patientGender = signal(''); 
 sicknessDiagnosed = signal(''); 
 treatmentProvided = signal(''); 
 physician = signal(''); 
 daily_service_records: any[] = []; 
 constructor(private firestore: Firestore) { 
 const daily_service_recordsCollection = collection(this.firestore, 'patients');  collectionData(daily_service_recordsCollection, { idField: 'id' })  .subscribe(data => { 
 this.daily_service_records = data; // Assign to array so Angular detects changes  
 }); 
 } 

 addP() { 
 const date = this.date(); 
 const name = this.patientName(); 
 const age = this.patientAge(); 
 const gender = this.patientGender(); 
 const sickD = this.sicknessDiagnosed(); 
 const treatP = this.treatmentProvided(); 
 const physician = this.physician(); 
 if (date && name && age && gender && sickD && treatP && physician) {
 const daily_service_recordsCollection = collection(this.firestore, 'patients');  addDoc(daily_service_recordsCollection, { date, name, age, gender, sickD, treatP, physician }); 
 this.date.set(''); 
 this.patientName.set(''); 
 this.patientAge.set(''); 
 this.patientGender.set(''); 
 this.sicknessDiagnosed.set(''); 
 this.treatmentProvided.set(''); 
 this.physician.set(''); 
 } 
 } 
 deleteP(id: string) { 
 const daily_service_recordsCollectionDoc = doc(this.firestore, `patients/${id}`);  deleteDoc(daily_service_recordsCollectionDoc); 
 } 
 updateP(id: string, newDate: string, newName: string, newAge: string, newG: string, newS: string, newT: string, newP: string) { 
 const daily_service_recordsCollectionDoc = doc(this.firestore, `patients/${id}`);  updateDoc(daily_service_recordsCollectionDoc, { date: newDate, name: newName, age: newAge, gender: newG, sickD: newS, treatP: newT, physician: newP});  } 
} 
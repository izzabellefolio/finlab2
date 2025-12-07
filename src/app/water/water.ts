import { Component, signal } from '@angular/core'; 
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms'; 
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from 
'@angular/fire/firestore'; 
import { Router, RouterModule } from '@angular/router';
@Component({ 
 selector: 'app-water', 
    standalone: true,
 imports: [CommonModule, FormsModule, RouterModule], 
 templateUrl: './water.html', 
 styleUrls: ['./water.css'] 
}) 
export class WaterComponent { 
 title = signal('APPDEV Angular with Firebase Demonstration on Water Cases');  date = signal(''); 
 sourceAddress = signal(''); 
 status = signal(''); 
 remarks = signal(''); 
 water_analysis_results: any[] = []; 
 constructor(private firestore: Firestore) { 
 const water_analysis_resultsCollection = collection(this.firestore, 'water_analysis_results');  collectionData(water_analysis_resultsCollection, { idField: 'id' })  .subscribe(data => { 
 this.water_analysis_results = data; // Assign to array so Angular detects changes  
 }); 
 } 
 addP() { 
 const date = this.date(); 
 const sourceAddress = this.sourceAddress(); 
 const status = this.status(); 
 const remarks = this.remarks();
 if (date && sourceAddress && status && remarks) { 
 const water_analysis_resultsCollection = collection(this.firestore, 'water_analysis_results'); 
 addDoc(water_analysis_resultsCollection, { date, sourceAddress, status, remarks }); 
 this.date.set(''); 
 this.sourceAddress.set(''); 
 this.status.set(''); 
 this.remarks.set('') 
 } 
 } 
 deleteP(id: string) { 
 const water_analysis_resultsCollectiontDoc = doc(this.firestore, `water_analysis_results/${id}`); 
 deleteDoc(water_analysis_resultsCollectiontDoc); 
 } 
 updateP(id: string, newDate: string, newSourceAddress: string, newStatus: string, newRemarks: string) { 
 const water_analysis_resultsCollectiontDoc = doc(this.firestore, `water_analysis_results/${id}`); 
 updateDoc(water_analysis_resultsCollectiontDoc, { date: newDate, address: newSourceAddress, status: newStatus, remarks: newRemarks }); 
 } 
} 
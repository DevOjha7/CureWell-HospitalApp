import { Injectable } from '@angular/core';
import { Doctor } from '../curewell-interfaces/doctor';
import { DoctorSpecialization } from '../curewell-interfaces/doctorspecialization';
import { Specialization } from '../curewell-interfaces/specialization';
import { Surgery } from '../curewell-interfaces/surgery';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class CurewellService {

  url = "https://localhost:7029/api/CureWell/";

  doctorList: Doctor[] = [];
  surgeryList: Surgery[] = [];
  specializationList: Specialization[] = [];
  doctorSpecializationList: DoctorSpecialization[] = [];

  constructor(private http: HttpClient) { }

  getDoctors(): Observable<Doctor[]> {
    return this.http.get<Doctor[]>(this.url + "GetDoctors")
      .pipe(catchError(this.errorHandler));
  }

  getAllSpecializations(): Observable<Specialization[]> {
    return this.http.get<Specialization[]>(this.url + "GetSpecializations")
      .pipe(catchError(this.errorHandler));
  }

  getAllSurgeriesForToday(): Observable<Surgery[]> {
    return this.http.get<Surgery[]>(this.url + "GetAllSurgeryTypeForToday")
      .pipe(catchError(this.errorHandler));
  }

  addDoctor(doctorName: string): Observable<boolean> {
    return this.http.post<boolean>(
      this.url + "AddDoctor",
      { doctorName: doctorName }
    ).pipe(catchError(this.errorHandler));
  }

  editDoctorDetails(doctorId: number, doctorName: string): Observable<boolean> {
    return this.http.put<boolean>(
      this.url + "UpdateDoctorDetails",
      {
        doctorId: doctorId,
        doctorName: doctorName
      }
    ).pipe(catchError(this.errorHandler));
  }

  editSurgery(
    doctorId: number,
    endTime: number,
    startTime: number,
    surgeryCategory: string,
    surgeryDate: Date,
    surgeryId: number
  ): Observable<boolean> {

    const formattedDate =
      surgeryDate.getFullYear() + '-' +
      String(surgeryDate.getMonth() + 1).padStart(2, '0') + '-' +
      String(surgeryDate.getDate()).padStart(2, '0');

    return this.http.put<boolean>(
      this.url + "UpdateSurgery",
      {
        surgeryId: surgeryId,
        doctorId: doctorId,
        surgeryDate: formattedDate,
        startTime: startTime,
        endTime: endTime,
        surgeryCategory: surgeryCategory
      }
    ).pipe(
      catchError(this.errorHandler)
    );
  }

  deleteDoctor(doctor: Doctor): Observable<boolean> {
    return this.http.request<boolean>(
      'delete',
      this.url + "DeleteDoctor",
      { body: doctor }
    ).pipe(catchError(this.errorHandler));
  }

  errorHandler(error: HttpErrorResponse) {
    return throwError(() => error.message || 'ERROR');
  }
}

import { ActivatedRoute, Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { Injectable } from '@angular/core';
import { CurewellService } from '../../curewell-services/curewell.service';
import { Doctor } from '../../curewell-interfaces/doctor';

@Component({
  templateUrl: './update-doctor.component.html'
})
export class UpdateDoctorComponent implements OnInit {

  doctorId: number=0;
  doctorName: string="";
  status: boolean=false;
  errorMsg: string ="";

  constructor(private route: ActivatedRoute, private _cureWellService: CurewellService, private router: Router) { }

  ngOnInit() {
    this.doctorId = Number(this.route.snapshot.paramMap.get('doctorId'));
    this.doctorName = this.route.snapshot.paramMap.get('doctorName') || '';
  }

  editDoctorDetails(doctorname: string) {

    this._cureWellService
      .editDoctorDetails(this.doctorId, doctorname)
      .subscribe(
        data => {

          this.status = data;

          if (this.status) {
            alert("Doctor details updated successfully");
            this.router.navigate(['/viewDoctors']);
          }
          else {
            alert("Doctor details not updated");
          }
        },
        error => {
          this.errorMsg = error;
        }
      );
  }
}

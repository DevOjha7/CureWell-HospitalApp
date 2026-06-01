import { ActivatedRoute, Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { CurewellService } from '../../curewell-services/curewell.service';

@Component({
  templateUrl: './update-surgery.component.html'
})
export class UpdateSurgeryComponent implements OnInit {

  doctorId: number = 0;
  surgeryId: number = 0;
  surgeryDate: Date = new Date();
  startTime: number = 0;
  endTime: number = 0;
  surgeryCategory: string = "";
  status: boolean = false;
  errorMsg: string = "";

  constructor(
    private route: ActivatedRoute,
    private _cureWellService: CurewellService,
    private router: Router
  ) { }

  ngOnInit() {

    this.route.params.subscribe(params => {

      this.doctorId = +params['doctorId'];
      this.endTime = +params['endTime'];
      this.startTime = +params['startTime'];
      this.surgeryCategory = params['surgeryCategory'];
      this.surgeryDate = new Date(params['surgeryDate']);
      this.surgeryId = +params['surgeryId'];

    });

  }

  editSurgery(startTime: number, endTime: number) {

    this._cureWellService.editSurgery(
      this.doctorId,
      endTime,
      startTime,
      this.surgeryCategory,
      this.surgeryDate,
      this.surgeryId
    )
      .subscribe(

        data => {

          this.status = data;

          if (this.status) {

            alert("Surgery details updated successfully!");
            this.router.navigate(['/viewTodaySurgery']);

          }
          else {

            alert("Surgery details not updated");
            this.router.navigate(['/viewTodaySurgery']);

          }

        },

        error => {

          this.errorMsg = error;
          alert("Some error occurred");
          this.router.navigate(['/viewTodaySurgery']);

        },

        () => {

          console.log("Updated surgery details successfully");

        }

      );
  }

}

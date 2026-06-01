import { Component, OnInit } from '@angular/core';
import { Specialization } from '../../curewell-interfaces/specialization';
import { CurewellService } from '../../curewell-services/curewell.service';
import { Router } from '@angular/router';

@Component({
  templateUrl: './view-specialization.component.html',
})
export class ViewSpecializationComponent implements OnInit {

  specializationList: Specialization[] = [];
  showMsgDiv: boolean = false;
  errorMsg: string = "";

  constructor(
    private _curewellService: CurewellService,
    private router: Router
  ) { }

  ngOnInit() {
    this.getSpecialization();
  }

  getSpecialization() {

    this._curewellService.getAllSpecializations()
      .subscribe(
        data => {

          this.specializationList = data;
          this.showMsgDiv = false;

        },
        error => {

          this.specializationList = null;
          this.errorMsg = error;
          this.showMsgDiv = true;

        }
      );

    console.log("Specialization Fetched Successfully");
  }
}

import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { LeavesService } from 'src/app/services/leaves.service';
import { ApplyLeavesComponent } from '../apply-leaves/apply-leaves.component';
import { LeavesHistoryComponent } from '../leaves-history/leaves-history.component';

@Component({
  standalone: false,
  selector: 'app-leaves-overview',
  templateUrl: './leaves-overview.component.html',
  styleUrls: ['./leaves-overview.component.css']
})
export class LeavesOverviewComponent implements OnInit {

  constructor(private leavesService: LeavesService, public dialog: MatDialog, private fb: FormBuilder,
    private changeDetector: ChangeDetectorRef) { }

  leaves: any;
  isDataLoaded: boolean = false;
  errorMessage = '';

  ngOnInit(): void {

    this.fetchLeaves();
  }

  private fetchLeaves() {
    this.isDataLoaded = false;
    this.errorMessage = '';
    let user: any = JSON.parse(localStorage.getItem("user") || '{}');
    this.leavesService.fetchEmpLeaves(user.empId)
      .subscribe({
        next: data => {
          this.leaves = data;
          this.isDataLoaded = true;
          console.log(" this.leaves ........." + this.leaves);
          this.changeDetector.markForCheck();
        },
        error: (error: HttpErrorResponse) => {
          this.errorMessage = error.status === 404
            ? 'Leave balance for the current year has not been set up. Please contact your administrator.'
            : 'Unable to load leave balance. Please try again later.';
          this.changeDetector.markForCheck();
        }
      });
  }

  openApplyLeaveDialog() {
    const dialogRef = this.dialog.open(ApplyLeavesComponent, {
      height: '80%',
      width: '80%',
      data: this.leaves
    });
    dialogRef.afterClosed().subscribe((result: any) => {
      this.fetchLeaves();
    });
  }


  openHistDialog() {
    const dialogRef = this.dialog.open(LeavesHistoryComponent, {
      height: '80%',
      width: '80%',
      data: this.leaves
    });
    dialogRef.afterClosed().subscribe((result: any) => {
      this.fetchLeaves();
    });
  }

}

import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { LeavesService } from 'src/app/services/leaves.service';

@Component({
  standalone: false,
  selector: 'app-holiday-list',
  templateUrl: './holiday-list.component.html',
  styleUrls: ['./holiday-list.component.css'],
})
export class HolidayListComponent implements OnInit {
  constructor(
    private leavesService: LeavesService,
    private changeDetector: ChangeDetectorRef
  ) {}

  holidaysList: any[] = [];

  ngOnInit(): void {
    this.leavesService.fetchCompanyHolidays().subscribe((data) => {
      this.holidaysList = data;
      this.changeDetector.markForCheck();
    });
  }
}

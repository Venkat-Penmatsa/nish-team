import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { AssetsService } from 'src/app/services/assets.service';

@Component({
  standalone: false,
  selector: 'app-asset-details',
  templateUrl: './asset-details.component.html',
  styleUrls: ['./asset-details.component.css']
})
export class AssetDetailsComponent implements OnInit {

  constructor(private assetsService : AssetsService, private changeDetector: ChangeDetectorRef) { }

  holidaysList : any[] = [];

 ngOnInit(): void {
  let user :any = JSON.parse(localStorage.getItem("user") || '{}');
   this.assetsService.fetchEmployeeAssets(user.empId)
   .subscribe(data => {
       console.log("holiday date ... " + data);
       this.holidaysList = data
       this.changeDetector.markForCheck();
   });

}
}
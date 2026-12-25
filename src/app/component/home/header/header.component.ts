import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { SharedService } from 'src/app/services/shared.service';
import { ChangePwdComponent } from '../../login/change-pwd/change-pwd.component';
import { Observable } from 'rxjs';
import { NotificationService } from 'src/app/services/notification.service';
import { PolicyComponent } from '../policy/policy.component';
import { EmployeeService } from 'src/app/services/employee.service';

@Component({
  standalone: false,
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
})
export class HeaderComponent implements OnInit {
  dataFromServer: Observable<any> | undefined;
  notification: any;
  notificationCount: string | undefined;
  policies: any;
  base64Data: any;
  retrievedImage: any;
  imageLoading = false;

  constructor(
    private router: Router,
    public shared: SharedService,
    private employeeService: EmployeeService,
    public dialog: MatDialog,
    public authService: AuthService,
    private notificationService: NotificationService,
    private changeDetector: ChangeDetectorRef
  ) {}

  userDet: any;
  userName: any;

  private updateUserName(dataSub?: any): void {
    const fallbackUser = JSON.parse(localStorage.getItem('user') || '{}');
    const fallbackEmpName = localStorage.getItem('empName') || '';

    const firstName =
      dataSub?.firstName ??
      fallbackUser?.firstName ??
      fallbackUser?.first_name ??
      fallbackEmpName.split(' ')[0] ??
      '';
    const lastName =
      dataSub?.lastName ??
      fallbackUser?.lastName ??
      fallbackUser?.last_name ??
      fallbackEmpName.split(' ').slice(1).join(' ') ??
      '';

    this.userName = [firstName, lastName].filter(Boolean).join(' ') || 'User';
  }

  ngOnInit(): void {
    this.shared.currentData.subscribe((dataSub: any) => {
      if (dataSub) {
        this.updateUserName(dataSub);
        this.changeDetector.markForCheck();
      }
    });

    this.updateUserName();
    this.getDataServer();
  }

  openPolicyDialog() {
    const dialogRef = this.dialog.open(PolicyComponent, {
      height: '80%',
      width: '80%',
      data: this.policies,
    });

    dialogRef.afterClosed().subscribe((result) => {
      console.log(`Dialog result: ${result}`);
    });
  }

  openDialog() {
    const dialogRef = this.dialog.open(ChangePwdComponent, {
      height: '100%',
      width: '100%',
      data: this.userDet,
    });

    dialogRef.afterClosed().subscribe((result) => {
      console.log(`Dialog result: ${result}`);
    });
  }

  public isLoggedIn() {
    //return this.userAuthService.isLoggedIn();
  }

  public logout() {
    this.authService.logout();
  }

  getDataServer() {
    this.notificationService.getNotification().subscribe((res: any) => {
      this.notification = res;
      this.notificationCount = this.notification?.length;
      this.changeDetector.markForCheck();
    });
  }
}

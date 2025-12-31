import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { UsersService } from '../../services/users.service';
import { UserTO } from '../../types/user.type';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-userdetail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './userdetail.component.html',
  styleUrl: './userdetail.component.css'
})
export class UserdetailComponent implements OnInit{

  activeUserId: string | null = '';
  activatedUser: UserTO | null = null;
  errorMessage: string = '';
  isLoading: boolean = true;

  constructor(
    private route: ActivatedRoute, 
    private userService: UsersService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.activeUserId = this.route.snapshot.paramMap.get('id');

    if (this.activeUserId) {
      this.userService.getUserById(this.activeUserId).subscribe({
        next: (res) => {
          this.activatedUser = res;
          this.isLoading = false;
          this.errorMessage = '';
        },
        error: (err) => {
          this.errorMessage = err.message || 'Failed to load user details';
          this.isLoading = false;
          this.activatedUser = null;
        }
      });
    } else {
      this.errorMessage = 'Invalid user ID';
      this.isLoading = false;
    }
  }

  goBack(): void {
    this.router.navigate(['/users']);
  }
}

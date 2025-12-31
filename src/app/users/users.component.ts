import { Component, OnInit } from '@angular/core';
import { UsersService } from '../services/users.service';
import { CommonModule } from '@angular/common';
import { UserTO } from '../types/user.type';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, map, startWith } from 'rxjs';
import { RouterModule } from "@angular/router";

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css',
})
export class UsersComponent implements OnInit {
  search = new FormControl('');
  allUsers: UserTO[] = [];
  userDatas: UserTO[] = [];
  errorMessage: string = '';

  constructor(private usersService: UsersService) {}

  ngOnInit(): void {
    this.usersService.getUsers().subscribe({
      next: (res) => {
        this.allUsers = res;
        this.userDatas = res;
        this.errorMessage = '';
      },
      error: (err) => {
        this.errorMessage = err.message || 'Failed to load users';
        this.userDatas = [];
      }
    });

    this.search.valueChanges
      .pipe(
        startWith(''),
        debounceTime(300),
        distinctUntilChanged(),
        map((query) => {
          if (!query || query.trim() === '') {
            return this.allUsers;
          }
          const searchTerm = query.toLowerCase().trim();
          return this.allUsers.filter(
            (user) =>
              user.name.toLowerCase().includes(searchTerm) ||
              user.email.toLowerCase().includes(searchTerm)
          );
        })
      )
      .subscribe({
        next: (filteredUsers) => {
          this.userDatas = filteredUsers;
        },
      });
  }
}

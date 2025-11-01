import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  
  // Properties
  isMenuOpen = false;
  currentUser = 'John Doe';
  searchQuery = '';
  
  // Navigation menu items
  menuItems = [
    { label: 'Home', route: '/home', icon: 'home' },
    { label: 'Todo List', route: '/todo', icon: 'list' },
    { label: 'Users', route: '/users', icon: 'people' },
    { label: 'Counter', route: '/counter', icon: 'calculator' }
  ];

  add(){
    console.log('Add button clicked');
    // Add your logic here
    
  }

  // Toggle mobile menu
  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
    console.log('Menu toggled:', this.isMenuOpen);
  }

  // Handle search functionality
  onSearch(): void {
    if (this.searchQuery.trim()) {
      console.log('Searching for:', this.searchQuery);
      // Implement search logic here
    }
  }

  // Clear search
  clearSearch(): void {
    this.searchQuery = '';
    console.log('Search cleared');
  }

  // Handle navigation
  navigateTo(route: string): void {
    console.log('Navigating to:', route);
    // Add router navigation logic here
    this.isMenuOpen = false; // Close menu after navigation
  }

  // User profile actions
  openProfile(): void {
    console.log('Opening user profile');
    // Add profile logic here
  }

  // Logout functionality
  logout(): void {
    console.log('User logged out');
    // Add logout logic here
  }

  // Get greeting based on time
  getGreeting(): string {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  }
}

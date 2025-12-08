import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class HelperService {

  capitalizeFirstLetter(currentRoute: string): string {
    return currentRoute.charAt(0).toUpperCase() + currentRoute.slice(1);
  }
}

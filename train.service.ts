import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../../models/api-response.model';
import { Train, TrainRegistrationRequest, TrainUpdateRequest } from '../../models/train.model';

@Injectable({ providedIn: 'root' })
export class TrainService {

  private apiUrl = `${environment.apiUrl}/api/trains`;
  private adminUrl = `${environment.apiUrl}/api/admin/trains`;

  constructor(private http: HttpClient) {}

  getAllTrains(): Observable<ApiResponse<Train[]>> {
    return this.http.get<ApiResponse<Train[]>>(this.apiUrl);
  }

  getTrainsByRoute(origin: string, destination: string): Observable<ApiResponse<Train[]>> {
    const params = new HttpParams().set('origin', origin).set('destination', destination);
    return this.http.get<ApiResponse<Train[]>>(`${this.apiUrl}/route`, { params });
  }

  getTrainsSortedByDeparture(origin: string, destination: string): Observable<ApiResponse<Train[]>> {
    const params = new HttpParams().set('origin', origin).set('destination', destination);
    return this.http.get<ApiResponse<Train[]>>(`${this.apiUrl}/sorted`, { params });
  }

  getTrainsWithAvailableSeats(origin: string, destination: string, requiredSeats: number): Observable<ApiResponse<Train[]>> {
    const params = new HttpParams()
      .set('origin', origin)
      .set('destination', destination)
      .set('requiredSeats', requiredSeats.toString());
    return this.http.get<ApiResponse<Train[]>>(`${this.apiUrl}/available-seats`, { params });
  }

  getTrainByNumber(trainNumber: string): Observable<ApiResponse<Train>> {
    return this.http.get<ApiResponse<Train>>(`${this.apiUrl}/${trainNumber}`);
  }

  // Admin
  registerTrain(request: TrainRegistrationRequest): Observable<ApiResponse<Train>> {
    return this.http.post<ApiResponse<Train>>(this.adminUrl, request);
  }

  updateTrain(trainNumber: string, request: TrainUpdateRequest): Observable<ApiResponse<Train>> {
    return this.http.put<ApiResponse<Train>>(`${this.adminUrl}/${trainNumber}`, request);
  }

  deleteTrain(trainNumber: string): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.adminUrl}/${trainNumber}`);
  }
}

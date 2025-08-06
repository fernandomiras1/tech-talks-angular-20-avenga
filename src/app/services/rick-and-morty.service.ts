import { inject, Injectable, signal } from '@angular/core';
import { HttpClient, httpResource } from '@angular/common/http';
import { delay, finalize, Observable, tap } from 'rxjs';

export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  image: string;
}

@Injectable({
  providedIn: 'root',
})
export class RickAndMortyService {
  private apiUrl = 'https://rickandmortyapi.com/api/character/?page=1';
  readonly http = inject(HttpClient);

  private _loading = signal(false);
  private _characters = signal<Character[]>([]);

  readonly loading = this._loading.asReadonly();
  readonly characters = this._characters.asReadonly();

  getCharacters(): Observable<{ results: Character[] }> {
    this._loading.set(true);
    return this.http.get<{ results: Character[] }>(this.apiUrl).pipe(
      delay(5000),
      tap((data) => {
        this._characters.set(data.results);
      }),
      finalize(() => this._loading.set(false))
    );
  }

  getCharactersRs() {
    return httpResource(() => `${this.apiUrl}`, {
      defaultValue: [],
      parse: (value: unknown) => {
        const apiResponse = value as { results: Character[] };
        return apiResponse?.results ?? [];
      },
    });
  }
}

// rick-and-morty-picker.component.ts
import {
  Component,
  computed,
  input,
  linkedSignal,
  signal,
} from "@angular/core";
import { Character } from "../../services/rick-and-morty.service";
import { CommonModule } from "@angular/common";

/**
 *
 * linkedSignal (Final version)
 */
// @Component({
//   selector: "rick-and-morty-picker",
//   template: `
//     <ul class="character-list">
//       @for (character of characters(); track character.id) {
//       <li
//         [class.selected]="isSelected(character)"
//         (click)="selectedCharacter.set(character)"
//       >
//         <img [src]="character.image" [alt]="character.name" width="50" />
//         {{ character.name }}
//       </li>
//       }
//     </ul>

//     <div class="detail" *ngIf="selectedCharacter()">
//       <h3>{{ selectedCharacter()?.name }}</h3>
//       <p>
//         {{ selectedCharacter()?.species }} - {{ selectedCharacter()?.status }}
//       </p>
//     </div>
//   `,
//   styleUrl: "./rick-and-morty-picker.component.scss",
//   imports: [CommonModule],
// })
// export class RickAndMortyPickerComponent {
//   readonly characters = input<Character[]>([]);

//   selectedCharacter = linkedSignal(() => this.characters().at(-1) || null);

//   protected isSelected(character: Character) {
//     return this.selectedCharacter()?.id === character.id;
//   }
// }

/**
 *
 * COMPUTED (Initial version)
 */

@Component({
  selector: "rick-and-morty-picker",
  standalone: true,
  imports: [CommonModule],
  styleUrl: "./rick-and-morty-picker.component.scss",
  template: `
    <ul class="character-list">
      @for (character of characters(); track character.id) {
      <li
        [class.selected]="isSelected(character)"
        (click)="selectedCharacter.set(character)"
      >
        <img [src]="character.image" [alt]="character.name" width="50" />
        {{ character.name }}
      </li>
      }
    </ul>

    <div class="detail" *ngIf="activeCharacter()">
      <h3>{{ activeCharacter()?.name }}</h3>
      <p>{{ activeCharacter()?.species }} - {{ activeCharacter()?.status }}</p>
    </div>
  `,
})
export class RickAndMortyPickerComponent {
  readonly characters = input<Character[]>([]);
  selectedCharacter = signal<Character | null>(null);

  /**
   * computed que muestra el personaje seleccionado, o si no hay ninguno,
   * muestra el último de la lista automáticamente.
   */
  readonly activeCharacter = computed(() => {
    console.log(
      "%c this.selectedCharacter():",
      "background: #222; color: #bada55",
      this.selectedCharacter()
    );
    return this.selectedCharacter() ?? this.characters().at(-1) ?? null;
  });

  protected isSelected(character: Character): boolean {
    return this.activeCharacter()?.id === character.id;
  }
}

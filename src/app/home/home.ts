import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IgxDateTimeEditorDirective } from '@infragistics/igniteui-angular/directives';
import { IgxInputDirective, IgxInputGroupComponent } from '@infragistics/igniteui-angular/input-group';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, IgxInputGroupComponent, IgxInputDirective, IgxDateTimeEditorDirective],
})
export class Home {
  protected readonly date = signal<Date | null>(null);
}

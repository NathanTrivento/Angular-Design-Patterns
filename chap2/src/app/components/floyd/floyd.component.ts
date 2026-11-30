import { Component, inject, ViewEncapsulation } from '@angular/core';
import { TriangleService } from '../../services/triangle.service';
import { AngularPreDirective } from '../../directives/angular-pre.directive';
import { ParagraphPipe } from '../../pipes/paragraph.pipe';
import { ReplaceAllPipe } from '../../pipes/replace-all.pipe';

@Component({
  selector: 'floyd',
  standalone: true,
  imports: [AngularPreDirective, ParagraphPipe, ReplaceAllPipe],
  template: `
    <p>
      <input #checkbox type="checkbox" value="even" />Even?<br />
      <input #rows type="text" name="rows" />
      <button (click)="onClick(rows.value, checkbox.checked)">CLICK</button>
    </p>
    <pre AngularPre [highlightColor]="color">
      {{ floydString | paragraph: '¶' | replaceAll: { from: '¶', to: '¶ piped' } }} 
    </pre>
  `,
  styleUrls: ['./floyd.component.css'],
  providers: [TriangleService],
  encapsulation: ViewEncapsulation.None,
})
export class FloydComponent {
  floydString = '';
  private static startOfAlphabet = 97;
  color: 'yellow' | 'red' = 'yellow';
  private triangleService = inject(TriangleService);

  onClick(rows: string, checked: boolean) {
    const rowCount = Number(rows);

    if (checked) {
      this.floydString = this.triangleService.evenFloydTriangle(rowCount);
      this.color = 'red';
    } else {
      this.floydString = this.triangleService.floydTriangle(rowCount);
      this.color = 'yellow';
    }
  }
}

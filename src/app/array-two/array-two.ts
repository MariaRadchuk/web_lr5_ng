import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ArrayService } from '../services/array';

@Component({
  selector: 'app-array-two',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './array-two.html',
  styleUrls: ['./array-two.css']
})
export class ArrayTwoComponent {
  matrix: number[][] = [];
  duplicate: { value: number; indices: string[] } | null = null;

  constructor(private arrayService: ArrayService) {
    this.generateNewMatrix();
  }

  generateNewMatrix() {
    this.matrix = this.arrayService.generateMatrix(3, 15);
    this.duplicate = this.arrayService.findDuplicateIndices(this.matrix);
  }
}
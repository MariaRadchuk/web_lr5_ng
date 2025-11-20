import { Injectable } from '@angular/core';
import { RandomInt } from '../models/random-int';

@Injectable({ providedIn: 'root' })
export class ArrayService {

  calculateFreeFallDistances(): number[] {
    const g = 9.81;
    const distances: number[] = [];
    for (let t = 1; t <= 10; t++) {
      distances.push(+(g * t * t / 2).toFixed(2));
    }
    return distances;
  }

  generateMatrix(rows = 3, cols = 15): number[][] {
    const matrix: number[][] = Array.from({ length: rows }, () =>
      Array.from({ length: cols }, () => RandomInt.get(-50, 50))
    );

    // гарантовано два однакових
    const r1 = RandomInt.get(0, 2), c1 = RandomInt.get(0, 14);
    let r2: number, c2: number;
    do {
      r2 = RandomInt.get(0, 2); c2 = RandomInt.get(0, 14);
    } while (r1 === r2 && c1 === c2);
    const value = RandomInt.get(-50, 50);
    matrix[r1][c1] = matrix[r2][c2] = value;

    return matrix;
  }

  findDuplicateIndices(matrix: number[][]): { value: number; indices: string[] } | null {
    const map = new Map<number, string[]>();

    for (let i = 0; i < matrix.length; i++) {
      for (let j = 0; j < matrix[i].length; j++) {
        const val = matrix[i][j];
        const pos = `(${i + 1},${j + 1})`;
        if (!map.has(val)) map.set(val, []);
        map.get(val)!.push(pos);
      }
    }

    for (const [val, pos] of map) {
      if (pos.length >= 2) {
        return { value: val, indices: pos.slice(0, 2) };
      }
    }
    return null;
  }
}